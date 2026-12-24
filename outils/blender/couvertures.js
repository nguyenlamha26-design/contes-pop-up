// Contes pop-up — photographie la couverture de chaque conte en argile (une seule image légère pour la bibliothèque).
//   node outils/blender/couvertures.js <dossier-de-travail> [id…]   puis   blender -b -P outils/blender/png-webp.py -- <dossier-de-travail>/png argile
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const racine = path.join(__dirname, '../..'), sortie = path.resolve(process.argv[2]), voulus = process.argv.slice(3);
global.window = { CONTES: [] };
const charger = (f) => (0, eval)(fs.readFileSync(path.join(racine, f), 'utf8'));
charger('argile.js'); charger('art.js'); global.ART = window.ART; charger('art-papier.js');
for (const f of fs.readdirSync(path.join(racine, 'contes'))) charger('contes/' + f);
fs.mkdirSync(path.join(sortie, 'png'), { recursive: true });
const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const base = 'file:///' + racine.replace(/\\/g, '/') + '/';
for (const c of window.CONTES) {
  if (c.style === 'papier' || (voulus.length && !voulus.includes(c.id))) continue;
  const sc = c.couverture || c.scenes[0], z = ART.scene(sc, 'fr', c.persos || {}, c.style), k = ART.CIELS[sc.decor?.ciel || 'jour'];
  const page = path.join(sortie, 'couverture.html');
  fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><base href="${base}"><style>body{margin:0;background:linear-gradient(${k.haut},${k.bas})}svg{width:1110px;height:528px;display:block}.fx-apparait,.fx-emerge,.fx-arrive-g,.fx-arrive-d{opacity:0}</style>${ART.svg(z.ciel + z.fond + z.sol + z.milieu + z.avant)}`);
  execFileSync(edge, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${sortie}/edge`, `--screenshot=${sortie}/png/couverture-${c.id}.png`, '--window-size=1110,528', 'file:///' + page.replace(/\\/g, '/')], { stdio: 'ignore' });
}
