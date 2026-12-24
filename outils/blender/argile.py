# Contes pop-up — modèle chaque dessin en argile 3D et le photographie.
#   blender -b --factory-startup -P argile.py -- <dossier-de-travail> <dossier-images> [i/n | id | type]…
# Chaque morceau du dessin devient un volume : les aplats gonflent comme des boules écrasées (équation de Poisson),
# les traits deviennent des boudins, et chaque pièce est posée sur celles d'en dessous.
import bpy, json, math, os, sys, time, traceback
import numpy as np
a = sys.argv[sys.argv.index('--') + 1:]
TRAVAIL, SORTIE = a[0], a[1]
os.makedirs(SORTIE, exist_ok=True); os.makedirs(TRAVAIL + '/meta', exist_ok=True)

lin = lambda h: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)

# ------------------------------------------------------------------ champs
def distance(X, Y, subs, trait):
    """Distance au contour, point du contour le plus proche, intérieur."""
    D = np.full(X.shape, 1e18); PX = np.zeros(X.shape); PY = np.zeros(X.shape); IN = np.zeros(X.shape, bool)
    for s in subs:
        p = s['p']; q = p + ([p[0]] if (s['f'] or not trait) else [])
        if len(q) == 1: q = q * 2
        for (x0, y0), (x1, y1) in zip(q, q[1:]):
            dx, dy = x1 - x0, y1 - y0; L = dx * dx + dy * dy
            if L < 1e-12:
                if len(q) > 2: continue
                t = 0
            else: t = np.clip(((X - x0) * dx + (Y - y0) * dy) / L, 0, 1)
            cx, cy = x0 + t * dx, y0 + t * dy; d = (X - cx) ** 2 + (Y - cy) ** 2
            m = d < D; D = np.where(m, d, D); PX = np.where(m, cx, PX); PY = np.where(m, cy, PY)
            if not trait and dy: IN ^= ((y0 > Y) != (y1 > Y)) & (X < (Y - y0) * dx / dy + x0)
    return np.sqrt(D), PX, PY, IN

def gonfle(D, IN, h, tours):
    """Résout Δu = -4 (u = 0 au bord) : √u est une demi-sphère pour un disque, un coussin pour le reste."""
    d = np.maximum(D, h * .08); u = np.where(IN, D * 2, 0.)
    diag = np.full(D.shape, 4.); W = []
    for ax, dr in ((0, 1), (0, -1), (1, 1), (1, -1)):
        v = np.roll(IN, -dr, ax); W.append((ax, dr, v)); r = np.minimum(np.roll(d, -dr, ax) / d, 6)
        diag += np.where(v, 0, r)
    ii, jj = np.indices(D.shape); damier = [(((ii + jj) % 2) == k) & IN for k in (0, 1)]
    n = max(4, 2 * D[IN].max() / h if IN.any() else 4); w = 2 / (1 + math.pi / (n + 2))
    for _ in range(int(min(tours, 3 * n + 12))):
        for k in damier:
            s = 4 * h * h
            for ax, dr, v in W: s = s + np.where(v, np.roll(u, -dr, ax), 0)
            u = np.where(k, u + w * (s / diag - u), u)
    return np.sqrt(np.maximum(u, 0))

def dilate(Z, n):
    for _ in range(n):
        Z = np.maximum.reduce([Z, np.roll(Z, 1, 0), np.roll(Z, -1, 0), np.roll(Z, 1, 1), np.roll(Z, -1, 1)])
    return Z
def flou(Z, n):
    for _ in range(3):
        for ax in (0, 1):
            c = np.cumsum(np.pad(Z, [(n + 1, n) if i == ax else (0, 0) for i in (0, 1)], mode='edge'), ax)
            Z = (np.take(c, np.arange(2 * n + 1, c.shape[ax]), ax) - np.take(c, np.arange(0, c.shape[ax] - 2 * n - 1), ax)) / (2 * n + 1)
    return Z
def lire(Z, i, j):
    i = np.clip(i, 0, Z.shape[0] - 1.001); j = np.clip(j, 0, Z.shape[1] - 1.001); a, b = i.astype(int), j.astype(int); u, v = i - a, j - b
    return (Z[a, b] * (1 - u) + Z[a + 1, b] * u) * (1 - v) + (Z[a, b + 1] * (1 - u) + Z[a + 1, b + 1] * u) * v

# ------------------------------------------------------------------ matières
GRAIN = None
def grain():
    """Texture répétable (256 unités) : pentes du relief (creux de doigts, grain, empreintes digitales) et nuance de teinte."""
    global GRAIN
    if GRAIN is None and os.path.exists(TRAVAIL + '/grain.npy'): GRAIN = np.load(TRAVAIL + '/grain.npy')
    if GRAIN is None:
        n, u = 1024, 256; g = np.random.default_rng(7); fx, fy = np.meshgrid(np.fft.fftfreq(n, u / n), np.fft.fftfreq(n, u / n), indexing='ij'); fr = np.hypot(fx, fy)
        def bruit(onde, larg=.6):
            z = np.fft.ifft2(np.fft.fft2(g.standard_normal((n, n))) * np.exp(-((np.log(np.maximum(fr, 1e-6) * onde)) / larg) ** 2)).real; return z / z.std()
        Z = .19 * bruit(13) + .075 * bruit(4.5) + .028 * bruit(1.5) + .011 * bruit(.7)
        x, y = np.meshgrid(np.arange(n) * u / n, np.arange(n) * u / n, indexing='ij'); tord = 1.2 * bruit(16)
        for _ in range(75):   # empreintes de pouce, enfoncées ici et là
            cx, cy, an = g.uniform(0, u, 2).tolist() + [g.uniform(0, 3.14)]
            dx, dy = (x - cx + u / 2) % u - u / 2, (y - cy + u / 2) % u - u / 2; p, q = dx * np.cos(an) + dy * np.sin(an), -dx * np.sin(an) + dy * np.cos(an)
            e = np.sqrt((p / 8.5) ** 2 + (q / 6) ** 2); m = np.clip(1.15 - e, 0, .5) * 2; r = np.hypot(p * .75, q + 3) + tord
            Z += m * (.045 * np.sin(r * 6.28 / 1.25) - .10)
        gx = (np.roll(Z, -1, 0) - np.roll(Z, 1, 0)) / (2 * u / n); gy = (np.roll(Z, -1, 1) - np.roll(Z, 1, 1)) / (2 * u / n); t = np.clip(.5 + .16 * bruit(30), 0, 1)
        GRAIN = np.stack([np.clip(.5 - gx / 2, 0, 1), np.clip(.5 - gy / 2, 0, 1), t, np.ones_like(t)], -1).transpose(1, 0, 2).astype(np.float32); np.save(TRAVAIL + '/grain.npy', GRAIN)
    im = bpy.data.images.new('grain', 1024, 1024, float_buffer=True, is_data=True); im.pixels.foreach_set(GRAIN.ravel()); im.pack(); return im

def matiere(c, op, br, ech, IM, fond=0):
    m = bpy.data.materials.new('p'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; N = t.nodes.new; K = t.links.new
    col = tuple(min(v, .80) for v in lin(c)[:3]) + (1,); lum = .2126 * col[0] + .7152 * col[1] + .0722 * col[2]; lisse = br or (lum < .02 and ech == 'petit')
    b.inputs['Base Color'].default_value = col
    b.inputs['Roughness'].default_value = .12 if lisse else .5
    b.inputs['Coat Weight'].default_value = 1 if lisse else .12; b.inputs['Coat Roughness'].default_value = .08 if lisse else .35
    if not lisse:
        def V(op, x, y=None):
            q = N('ShaderNodeVectorMath'); q.operation = op
            for i, s in enumerate((x, y)):
                if s is None: continue
                if isinstance(s, tuple): q.inputs[i].default_value = s
                else: K(s, q.inputs[i])
            return q.outputs[0]
        k = 1 if ech == 'grand' else 1.7; co = N('ShaderNodeTexCoord'); tx = N('ShaderNodeTexImage'); tx.image = IM; K(V('MULTIPLY', co.outputs['Object'], (k / 256,) * 3), tx.inputs['Vector'])
        f = .5 if fond or ech != 'grand' else .85; d = V('MULTIPLY', V('SUBTRACT', tx.outputs['Color'], (.5, .5, 0)), (2 * f, 2 * f, 0))
        ge = N('ShaderNodeNewGeometry'); nn = V('NORMALIZE', V('ADD', ge.outputs['Normal'], d)); K(nn, b.inputs['Normal']); K(nn, b.inputs['Coat Normal'])
        # teinte légèrement irrégulière, comme une pâte mal mélangée
        sp = N('ShaderNodeSeparateColor'); K(tx.outputs['Color'], sp.inputs[0]); mr = N('ShaderNodeMapRange'); mr.inputs['To Min'].default_value, mr.inputs['To Max'].default_value = .80, 1.16; K(sp.outputs['Blue'], mr.inputs['Value'])
        hs = N('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = col; K(mr.outputs['Result'], hs.inputs['Value']); K(hs.outputs['Color'], b.inputs['Base Color'])
    if op < .97: b.inputs['Alpha'].default_value = op
    return m

# ------------------------------------------------------------------ un morceau → un volume
def onde(X, Y):   # petites irrégularités du modelage à la main, communes à tout le dessin
    return (.34 * np.sin(X * .31 + 1.3 * np.sin(Y * .17)) + .22 * np.sin(Y * .53 + X * .11 + 2), .34 * np.sin(Y * .29 + 1.1 * np.sin(X * .19) + 1) + .22 * np.sin(X * .47 - Y * .13))

def piece(f, G, fond):
    trait = f['k'] == 't'; P = np.array([q for s in f['s'] for q in s['p']]); r = f.get('w', 0) / 2
    x0, y0 = P.min(0) - r; x1, y1 = P.max(0) + r; petit = min(x1 - x0, y1 - y0) if not trait else 2 * r
    if x1 - x0 < .05 and y1 - y0 < .05: return None
    k = 1
    while G['h'] / k > max(.12, petit / 22) and k < 8: k *= 2
    if fond: k = min(k, 4)
    h = G['h'] / k; marge = 3
    i0 = int((x0 - G['x']) / G['h']) - marge; j0 = int((y0 - G['y']) / G['h']) - marge
    ni = (int((x1 - x0) / G['h']) + 2 + 2 * marge) * k + 1; nj = (int((y1 - y0) / G['h']) + 2 + 2 * marge) * k + 1
    X, Y = np.meshgrid(G['x'] + i0 * G['h'] + np.arange(ni) * h, G['y'] + j0 * G['h'] + np.arange(nj) * h, indexing='ij')
    D, PX, PY, IN = distance(X, Y, f['s'], trait)
    if trait:
        IN = D < r; H = np.sqrt(np.maximum(r * r - D * D, 0)); e = np.maximum(D, 1e-6)
        PX, PY = PX + (X - PX) / e * r, PY + (Y - PY) / e * r; rayon = r
    else:
        if not IN.any(): return None
        rayon = D[IN].max(); H = gonfle(D, IN, h, 160 if fond else 400)
        # les murs et les planches restent des plaques aux bords arrondis ; les corps restent dodus
        cap = (4.5 if f['plat'] else 9) if fond else (min(7, 1.5 + rayon * .45) if f['plat'] else 24)
        H = H / (1 + (H / cap) ** 3) ** (1 / 3)
        if .3 < f['op'] <= .5: H = H * .22          # joues : une pastille à peine posée
    if not IN.any(): return None
    # base : la surface du dessous, adoucie
    I = i0 + np.arange(ni) / k; J = j0 + np.arange(nj) / k; I, J = np.meshgrid(I, J, indexing='ij'); g = G['Z']; m2 = 14
    a0, b0 = max(0, i0 - m2), max(0, j0 - m2); Zs = g[a0:i0 + ni // k + m2, b0:j0 + nj // k + m2]
    n = int(np.clip(rayon * .55 / G['h'], 1, 9)); Zb = flou(dilate(Zs, n), max(1, n // 2 + 1))
    base = lire(Zb, I - a0, J - b0); sous = lire(Zs, I - a0, J - b0)
    Zt = np.maximum(base + H * .92, np.where(IN, sous + np.minimum(.5, .15 + H * .3), 0)) + .25
    # grille → maillage, dont le bord est recalé exactement sur le contour
    C = IN[:-1, :-1] | IN[1:, :-1] | IN[:-1, 1:] | IN[1:, 1:]; ci, cj = np.nonzero(C)
    U = np.zeros(IN.shape, bool); U[ci, cj] = U[ci + 1, cj] = U[ci, cj + 1] = U[ci + 1, cj + 1] = True
    num = np.full(IN.shape, -1); num[U] = np.arange(U.sum()); hors = U & ~IN
    VX, VY = np.where(hors, PX, X)[U], np.where(hors, PY, Y)[U]; VZ = np.where(hors, np.maximum(base, sous) + .12, Zt)[U]
    F = np.stack([num[ci, cj], num[ci, cj + 1], num[ci + 1, cj + 1], num[ci + 1, cj]], 1)   # y vers le bas → face vers +z
    # jupe : ferme le tour vers l'arrière
    E = np.concatenate([F[:, [q, (q + 1) % 4]] for q in range(4)]); cle = np.sort(E, 1); cle = cle[:, 0].astype(np.int64) * (len(VX) + 1) + cle[:, 1]
    _, idx, nb = np.unique(cle, return_index=True, return_counts=True); bord = E[idx[nb == 1]]; bv = np.unique(bord); av = np.zeros(len(VX), int); av[bv] = len(VX) + np.arange(len(bv))
    if f['op'] > .97:
        prof = np.minimum(VZ[bv] + 3, 7); ox, oy = VX[bv], VY[bv]
        VX, VY, VZ = np.r_[VX, ox], np.r_[VY, oy], np.r_[VZ, VZ[bv] - prof]
        F = np.r_[F, np.stack([bord[:, 1], bord[:, 0], av[bord[:, 0]], av[bord[:, 1]]], 1)]
    # mise à jour du relief général
    sI, sJ = np.arange(0, ni, k), np.arange(0, nj, k); ok = IN[::k, ::k]; gi, gj = np.meshgrid(i0 + sI // 1 // k, j0 + sJ // k, indexing='ij')
    v = ok & (gi >= 0) & (gj >= 0) & (gi < g.shape[0]) & (gj < g.shape[1]); g[gi[v], gj[v]] = np.maximum(g[gi[v], gj[v]], Zt[::k, ::k][v])
    wx, wy = onde(VX, VY); q = .6 if not fond else 1
    V = np.stack([VX + wx * q, -(VY + wy * q), VZ], 1)
    me = bpy.data.meshes.new('m'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel())
    me.loops.add(4 * len(F)); me.loops.foreach_set('vertex_index', F.astype(np.int32).ravel())
    me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, 4 * len(F), 4, dtype=np.int32)); me.polygons.foreach_set('loop_total', np.full(len(F), 4, np.int32))
    me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool))
    o = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(o)
    me.materials.append(matiere(f['c'], f['op'], f.get('br'), 'petit' if petit < 9 else 'grand', G['im'], fond)); return o

# ------------------------------------------------------------------ studio
def studio():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    if os.environ.get('GPU'):
        p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'ONEAPI'; p.get_devices(); s.cycles.device = 'GPU'
        for q in p.devices: q.use = q.type == 'ONEAPI'
        print('GPU', [q.name for q in p.devices if q.use])
    s.cycles.samples = int(os.environ.get('ECH', 16)); s.cycles.use_denoising = True; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .06; s.cycles.max_bounces = 3; s.cycles.transparent_max_bounces = 12
    s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('FILS', 5)); s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'WEBP'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.quality = 86; s.render.resolution_percentage = 100
    w = s.world = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.80, .88, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
    from mathutils import Vector
    def soleil(v, force, c, angle):
        l = bpy.data.lights.new('s', 'SUN'); l.energy = force; l.color = c; l.angle = angle; o = bpy.data.objects.new('s', l); o.rotation_euler = (-Vector(v)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    soleil((-.62, .78, .80), 2.7, (1, .95, .87), .30)     # lampe principale, en haut à gauche, chaude
    soleil((.9, -.1, .75), .55, (1, .86, .74), .8)        # rebond chaud à droite
    soleil((.35, .9, .12), .8, (.85, .93, 1), .4)         # liseré en haut
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.clip_end = 2000; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o; return s, o, c

def dessin(d):
    s, cam, c = studio(); fond = d['fond']; meta = []; tout = []
    formes = [f for k in d['couches'] if 'formes' in k for f in k['formes'] if f['s']]
    P = np.array([q for f in formes for t in f['s'] for q in t['p']]); m = max([f.get('w', 0) for f in formes] + [0]) / 2 + 6
    L, T = P.min(0) - m; R, B = P.max(0) + m; h = 1.0 if fond else .5
    G = dict(x=L, y=T, h=h, Z=np.zeros((int((R - L) / h) + 3, int((B - T) / h) + 3)))
    G['im'] = grain(); par = []
    for k in d['couches']: par.append([o for f in k['formes'] if f['s'] and (o := piece(f, G, fond))] if 'formes' in k else None)
    for i, (k, obs) in enumerate(zip(d['couches'], par)):
        if obs is None: meta.append(k['svg']); continue
        if not obs: meta.append(''); continue
        for q in par:
            for o in q or []: o.hide_render = q is not obs
        lo, hi = np.array([1e9, 1e9]), np.array([-1e9, -1e9])
        for o in obs:
            q = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', q); q = q.reshape(-1, 3)[:, :2]; lo = np.minimum(lo, q.min(0)); hi = np.maximum(hi, q.max(0))
        lo -= .5; hi += .5; l, H = hi - lo; e = 2.1 if fond else 3.6 if max(l, H) < 170 else 3
        s.render.resolution_x, s.render.resolution_y = max(8, round(l * e)), max(8, round(H * e)); l, H = s.render.resolution_x / e, s.render.resolution_y / e
        cam.location = (lo[0] + l / 2, lo[1] + H / 2, 500); c.ortho_scale = max(l, H)
        s.render.filepath = f"{SORTIE}/{d['id']}-{i}.webp"; bpy.ops.render.render(write_still=True)
        meta.append([round(float(lo[0]), 2), round(float(-(lo[1] + H)), 2), round(l, 2), round(H, 2)] + ([k['classe']] + ([k['style']] if k['style'] else []) if k['classe'] else []))
    json.dump(meta, open(f"{TRAVAIL}/meta/{d['id']}.json", 'w'))

L = json.load(open(TRAVAIL + '/dessins.json')); part = None; choix = []
for x in a[2:]:
    if '/' in x: part = [int(q) for q in x.split('/')]
    else: choix.append(x)
if choix: L = [d for d in L if d['id'] in choix or d['type'] in choix]
if part: L = L[part[0] - 1::part[1]]
if not choix: L = [d for d in L if not os.path.exists(f"{TRAVAIL}/meta/{d['id']}.json")]
t0 = time.time()
for i, d in enumerate(L):
    t = time.time()
    try: dessin(d); print('OK', i + 1, len(L), d['type'], d['id'], round(time.time() - t, 1), flush=True)
    except Exception: print('ECHEC', d['type'], d['id'], flush=True); traceback.print_exc()
print('FINI', round(time.time() - t0), 's', flush=True)
