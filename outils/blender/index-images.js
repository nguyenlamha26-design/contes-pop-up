// Contes pop-up — rassemble les fiches des images d'argile dans argile.js.
//   node outils/blender/index-images.js <dossier-de-travail>
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '../..'), meta = path.join(process.argv[2], 'meta');
const M = {}; let n = 0, manque = 0;
for (const d of JSON.parse(fs.readFileSync(path.join(process.argv[2], 'dessins.json'), 'utf8'))) {
  const f = path.join(meta, d.id + '.json'); if (!fs.existsSync(f)) { manque++; continue; }
  const m = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (m.every((c, i) => typeof c === 'string' || fs.existsSync(path.join(racine, 'argile', `${d.id}-${i}.webp`)))) { M[d.id] = m; n++; } else manque++;
}
fs.writeFileSync(path.join(racine, 'argile.js'), '// Images d’argile rendues dans Blender (fichier produit par outils/blender/index-images.js, ne pas modifier à la main).\nwindow.ARGILE = ' + JSON.stringify(M) + ';\n'
  + 'window.COUVERTURES = ' + JSON.stringify(fs.readdirSync(path.join(racine, 'argile')).map((f) => f.match(/^couverture-(.+)\.webp$/)?.[1]).filter(Boolean)) + ';\n');
console.log(n, 'dessins en argile,', manque, 'sans image');
