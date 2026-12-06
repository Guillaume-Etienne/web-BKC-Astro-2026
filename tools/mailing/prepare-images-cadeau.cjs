// ============================================================================
//  Images du mail « bon cadeau » (Noël 2026) -> public/images/mailing/
//  ---------------------------------------------------------------------------
//  Même règle que prepare-images-mailing.cjs : JPEG (le WebP n'est pas lu par
//  tous les clients mail, Outlook en tête), 2x la largeur d'affichage,
//  qualité 80. Sources : photos du site, déjà à nous.
//  Usage : node tools/mailing/prepare-images-cadeau.cjs
//  Puis pousser : public/images/mailing/ part avec le déploiement automatique.
// ============================================================================
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '../..');
const SRC = path.join(ROOT, 'public/images');
const OUT = path.join(ROOT, 'public/images/mailing');

const JOBS = {
  // affichée à 660px (hero)
  'cadeau-hero-lagune.jpg': { file: 'accueil/1.webp', w: 1200, h: 675 },
  // affichées à 190px dans les 3 colonnes : même format 4:3 pour aligner
  'cadeau-bapteme.jpg': { file: '3-school/2.webp', w: 400, h: 300 },
  'cadeau-bords.jpg':   { file: '3-school/8.webp', w: 400, h: 300 },
  'cadeau-semaine.jpg': { file: '1-spot/2.webp', w: 400, h: 300 },
  // affichée à 596px (vue aérienne, personne : pas de visages)
  'cadeau-lagune.jpg':  { file: '1-spot/10.webp', w: 1192, h: 700 },
};

(async () => {
  for (const [name, j] of Object.entries(JOBS)) {
    const out = await sharp(path.join(SRC, j.file))
      .resize({ width: j.w, height: j.h, fit: 'cover', position: 'attention' })
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(path.join(OUT, name), out);
    console.log(name.padEnd(20), (out.length / 1024).toFixed(0) + ' Ko');
  }
})();
