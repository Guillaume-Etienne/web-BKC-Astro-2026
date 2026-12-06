// ============================================================================
//  MAIL « BON CADEAU » — NOËL 2026 — FR + EN
//  ---------------------------------------------------------------------------
//  Vers les anciens clients et contacts (listes Brevo « BKC-Before-2026 » et
//  « BKC-2026 », triées FR / EN le 06/12/2026). Même charte que le mailing
//  clubs de septembre (lib.cjs), photos refaites (prepare-images-cadeau.cjs).
//
//  Prix : ceux de la page /fr/offrir-un-sejour-kite-bon-cadeau/ — si la page
//  change, changer ici aussi.
//
//  Génération : node tools/mailing/gen-bon-cadeau.cjs
//    -> bon-cadeau-noel-fr.html et bon-cadeau-noel-en.html (à coller dans
//       Brevo, « Code HTML personnalisé »). Ne pas éditer les HTML à la main.
//
//  Objet / aperçu : à saisir dans Brevo (voir COPY[lang].subject/preview).
// ============================================================================

const fs = require('fs');
const path = require('path');
const {
  BASE, IMG, TAG_MIRROR, TAG_UNSUB,
  SAND_BG, NAVY, OCEAN, SAND, MUTED,
  buildHead, wrapBody,
  button, image, text, p, h, eyebrow, bullets, section, columns, photoCard, socialIcon,
} = require('./lib.cjs');

const PHOTO = {
  hero:    BASE + 'cadeau-hero.jpg',
  bapteme: BASE + 'cadeau-bapteme.jpg',
  bords:   BASE + 'cadeau-bords.jpg',
  semaine: BASE + 'cadeau-semaine.jpg',
  soiree:  BASE + 'cadeau-soiree.jpg',
};

function utm(url, lang) {
  const u = new URL(url);
  u.searchParams.set('utm_source', 'brevo');
  u.searchParams.set('utm_medium', 'email');
  u.searchParams.set('utm_campaign', lang === 'fr' ? 'bon-cadeau-noel' : 'gift-voucher-xmas');
  return u.toString();
}

const COMMON = {
  facebook:  'https://www.facebook.com/288244685233804',
  instagram: 'https://www.instagram.com/bilene_kite_center_bkc/',
  maps:      'https://www.google.com/maps/place/Bilene+Kite+Center/@-25.2824375,33.2601875,17z',
};

const COPY = {
  fr: {
    title: 'Cette année, offrez Bilene',
    subject: 'Cette année, offrez Bilene',
    preview: 'Un baptême, des cours ou une semaine de kite, en bon cadeau à son nom.',
    home: 'https://www.bilenekite.com/',
    page: 'https://www.bilenekite.com/fr/offrir-un-sejour-kite-bon-cadeau/',
    wa: 'Bonjour ! Je viens de votre mail, je voudrais offrir un bon cadeau.',
    mirror: 'Afficher cet e-mail dans le navigateur',
    eyebrow: 'Bon cadeau · Noël',
    h1: 'Cette année,<br />offrez Bilene',
    intro: 'Vous connaissez la lagune : l’eau chaude, le mètre de fond, personne sur l’eau. Cette année, vous pouvez l’offrir, avec un <strong>bon cadeau au nom de la personne, valable 12 mois</strong>.',
    cta1: 'VOIR LES BONS CADEAUX',
    choose: 'Trois bons, ou le montant de votre choix',
    cards: [
      ['Le baptême', '2 h de cours, tout le matériel fourni.<br /><strong>90 €</strong>'],
      ['Les premiers bords', '4 h de cours avec un moniteur.<br /><strong>172 €</strong>'],
      ['La semaine', '10 h de cours, 7 nuits, transferts.<br /><strong>645 €</strong>'],
    ],
    free: '<strong>Ou le montant de votre choix</strong> (50 €, 100 €…), utilisable sur tout : cours, location, coaching, logement, sortie SUP.',
    priceNote: 'Prix en petit groupe ; cours privés et chambre seule sur la page.',
    howEyebrow: 'Comment ça marche',
    howH: 'Trois messages, et c’est emballé',
    how: [
      '<strong>Vous nous écrivez</strong> sur WhatsApp, ou vous répondez simplement à ce mail : le bon, et pour qui.',
      '<strong>Vous payez par virement.</strong> Si vous êtes à Bilene, en espèces au centre.',
      '<strong>On vous envoie le bon en PDF</strong>, à son nom : à imprimer ou à glisser sous le sapin.',
    ],
    deadline: 'Pour l’avoir à temps pour Noël, écrivez-nous avant le 20 décembre.',
    ctaH: 'Un cadeau qui sent le soleil',
    ctaP: 'Pour la personne qui rêve d’essayer le kite, ou pour l’ami à qui vous parlez de Bilene depuis votre retour.',
    cta2: 'COMMANDER SUR WHATSAPP',
    orMail: 'ou répondez à ce mail',
    backEyebrow: 'Et vous ?',
    backH: 'Et si c’est vous qui revenez ?',
    backP: 'La saison continue jusqu’à mi-mars, et la lagune n’a pas changé. Le centre est fermé pendant les fêtes, du 17 décembre au 6 janvier.',
    backLink: 'Voir les tarifs',
    backUrl: 'https://www.bilenekite.com/fr/les-prix-bilene-kite-center/',
    sign: 'À bientôt sur l’eau,<br /><strong>Guillaume et l’équipe du Bilene Kite Center</strong>',
    map: 'Voir sur la carte',
    why: 'Vous recevez cet e-mail parce que vous êtes venu au Bilene Kite Center ou que vous nous avez écrit.',
    unsub: 'Se désabonner en un clic',
  },
  en: {
    title: 'This year, give Bilene',
    subject: 'This year, give Bilene',
    preview: 'A kite taster, lessons or a full week, as a gift voucher in their name.',
    home: 'https://www.bilenekite.com/en/',
    page: 'https://www.bilenekite.com/en/kitesurf-gift-voucher/',
    wa: 'Hello! I’m coming from your email, I’d like to give a gift voucher.',
    mirror: 'View this email in your browser',
    eyebrow: 'Gift voucher · Christmas',
    h1: 'This year,<br />give Bilene',
    intro: 'You know the lagoon: warm water, one metre deep, nobody else on the water. This year, you can give it as a present, with a <strong>gift voucher in their name, valid for 12 months</strong>.',
    cta1: 'SEE THE GIFT VOUCHERS',
    choose: 'Three vouchers, or any amount you like',
    cards: [
      ['First taste', '2 h lesson, all gear included.<br /><strong>€90</strong>'],
      ['First rides', '4 h of lessons with an instructor.<br /><strong>€172</strong>'],
      ['The full week', '10 h of lessons, 7 nights, transfers.<br /><strong>€645</strong>'],
    ],
    free: '<strong>Or any amount you like</strong> (€50, €100…), to spend on anything: lessons, gear rental, coaching, accommodation, a SUP outing.',
    priceNote: 'Small-group prices; private lessons and own room on the page.',
    howEyebrow: 'How it works',
    howH: 'Three messages and it’s wrapped',
    how: [
      '<strong>Message us</strong> on WhatsApp, or just reply to this email: which voucher, and who it’s for.',
      '<strong>Pay by bank transfer.</strong> If you’re in Bilene, cash at the centre.',
      '<strong>We send you the voucher as a PDF</strong>, in their name: print it or put it under the tree.',
    ],
    deadline: 'To get it in time for Christmas, message us before 20 December.',
    ctaH: 'A gift that smells of sunshine',
    ctaP: 'For someone who dreams of trying kitesurfing, or for the friend you keep telling about Bilene.',
    cta2: 'ORDER ON WHATSAPP',
    orMail: 'or reply to this email',
    backEyebrow: 'And you?',
    backH: 'What if you came back yourself?',
    backP: 'The season runs until mid-March, and the lagoon hasn’t changed. The centre is closed over the holidays, from 17 December to 6 January.',
    backLink: 'See our prices',
    backUrl: 'https://www.bilenekite.com/en/services-prices-bilene-kitesurf-mozambique/',
    sign: 'See you on the water,<br /><strong>Guillaume and the Bilene Kite Center team</strong>',
    map: 'View on the map',
    why: 'You’re receiving this email because you have been to Bilene Kite Center or have written to us.',
    unsub: 'Unsubscribe in one click',
  },
};

function build(lang) {
  const c = COPY[lang];
  const page = utm(c.page, lang);
  const home = utm(c.home, lang);
  const wa = 'https://wa.me/258870062521?text=' + encodeURIComponent(c.wa);

  const header = section(
    image(IMG.logo, 'Bilene Kite Center', { width: 200, paddingTop: 28, paddingBottom: 20, href: home }) +
    text(p('<a href="' + TAG_MIRROR + '" target="_blank" style="color:#7d8ea3;text-decoration:underline;">' + c.mirror + '</a>',
      { align: 'center', size: 11, color: '#7d8ea3' }), { paddingTop: 0, paddingBottom: 18 })
  , NAVY);

  const hero = section(
    image(PHOTO.hero, lang === 'fr' ? 'Kite sur la lagune de Bilene, vu du ciel' : 'Kitesurfing on the Bilene lagoon, from the air', { href: page }) +
    text(eyebrow(c.eyebrow), { paddingTop: 36, paddingBottom: 12 }) +
    text(h(c.h1, { size: 36 }), { paddingTop: 0, paddingBottom: 16 }) +
    text(p(c.intro, { align: 'center', size: 18, color: MUTED, lh: 1.6 }), { paddingTop: 0, paddingBottom: 8 }) +
    button(c.cta1, page, { paddingTop: 12, paddingBottom: 40 })
  , SAND_BG);

  const vouchers = section(
    text(h(c.choose, { level: 2, size: 26 }), { paddingTop: 40, paddingBottom: 24 })
  , '#ffffff') +
    '<tr><td style="background-color:#ffffff" valign="top" align="center" class="mceLayoutContainer">' +
    '<table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" role="presentation" style="max-width:660px" class="mceWidthContainer"><tbody>' +
    columns([
      photoCard(PHOTO.bapteme, c.cards[0][0], c.cards[0][1]),
      photoCard(PHOTO.bords, c.cards[1][0], c.cards[1][1]),
      photoCard(PHOTO.semaine, c.cards[2][0], c.cards[2][1]),
    ], { gap: 10 }) +
    '</tbody></table></td></tr>' +
    section(
      text(p(c.free, { align: 'center', size: 17 }), { paddingTop: 18, paddingBottom: 6 }) +
      text(p(c.priceNote, { align: 'center', size: 13, color: MUTED }), { paddingTop: 0, paddingBottom: 40 })
    , '#ffffff');

  const how = section(
    text(eyebrow(c.howEyebrow, OCEAN, 'left'), { paddingTop: 40, paddingBottom: 10 }) +
    text(h(c.howH, { level: 2, align: 'left', size: 26 }), { paddingTop: 0, paddingBottom: 6 }) +
    text(bullets(c.how), { paddingTop: 0, paddingBottom: 16 }) +
    text(p(c.deadline, { align: 'left', size: 16, color: MUTED, lh: 1.5 }), { paddingTop: 0, paddingBottom: 40 })
  , SAND_BG);

  const cta = section(
    text(h(c.ctaH, { level: 2, color: '#ffffff', size: 28 }), { paddingTop: 44, paddingBottom: 12 }) +
    text(p(c.ctaP, { align: 'center', size: 17, color: '#d6e6f7', lh: 1.6 }), { paddingTop: 0, paddingBottom: 10 }) +
    button(c.cta2, wa, { bg: '#ffffff', fg: OCEAN, paddingTop: 14, paddingBottom: 10 }) +
    text(p(c.orMail + '&nbsp;·&nbsp;<a href="mailto:contact@bilenekite.com" style="color:#ffffff;text-decoration:underline;">contact@bilenekite.com</a>',
      { align: 'center', size: 15, color: '#d6e6f7' }), { paddingTop: 0, paddingBottom: 46 })
  , OCEAN);

  const back = section(
    image(PHOTO.soiree, lang === 'fr' ? 'Soirée entre kiteurs à Bilene' : 'An evening with fellow kiters in Bilene', { width: 596, paddingX: 32, paddingTop: 40, radius: 8, paddingBottom: 28 }) +
    text(eyebrow(c.backEyebrow, OCEAN, 'left'), { paddingTop: 0, paddingBottom: 10 }) +
    text(h(c.backH, { level: 2, align: 'left', size: 26 }), { paddingTop: 0, paddingBottom: 12 }) +
    text(p(c.backP, { align: 'left', color: MUTED }), { paddingTop: 0, paddingBottom: 10 }) +
    text(p('<a href="' + utm(c.backUrl, lang) + '" target="_blank" style="color:' + OCEAN + ';text-decoration:underline;font-weight:bold;">' + c.backLink + '</a>',
      { align: 'left', size: 16 }), { paddingTop: 0, paddingBottom: 26 }) +
    text(p(c.sign, { align: 'left', size: 16, color: NAVY, lh: 1.5 }), { paddingTop: 0, paddingBottom: 40 })
  , '#ffffff');

  const footer = section(
    image(IMG.logo, 'Bilene Kite Center', { width: 150, paddingTop: 34, paddingBottom: 18, href: home }) +
    '<tr><td align="center" style="padding-bottom:20px;"><table border="0" cellpadding="0" cellspacing="0" role="presentation"><tbody><tr>' +
    socialIcon('facebook', COMMON.facebook) + socialIcon('instagram', COMMON.instagram) + socialIcon('website', home) +
    '</tr></tbody></table></td></tr>' +
    text(p('Bilene Kite Center<br />P796+23 Praia Do Bilene<br />Inhambane, 1303 – Mozambique<br />' +
      '<a href="' + COMMON.maps + '" target="_blank" style="color:#8fa3b8;text-decoration:underline;">' + c.map + '</a>',
      { align: 'center', size: 13, color: '#8fa3b8', lh: 1.7 }), { paddingTop: 0, paddingBottom: 18 }) +
    text(p(c.why + '<br /><a href="' + TAG_UNSUB + '" style="color:#7d8ea3;text-decoration:underline;">' + c.unsub + '</a>.',
      { align: 'center', size: 11, color: '#6b7c8f', lh: 1.6 }), { paddingTop: 0, paddingBottom: 34 })
  , NAVY);

  let html = buildHead(c.title) + wrapBody([header, hero, vouchers, how, cta, back, footer]);
  if (lang === 'en') html = html.replace('<html lang="fr"', '<html lang="en"');
  const out = path.join(__dirname, 'bon-cadeau-noel-' + lang + '.html');
  fs.writeFileSync(out, html, 'utf8');
  console.log('ecrit : ' + path.basename(out) + ' (' + (html.length / 1024).toFixed(1) + ' Ko) — objet : « ' + c.subject + ' » / aperçu : « ' + c.preview + ' »');
}

build('fr');
build('en');
