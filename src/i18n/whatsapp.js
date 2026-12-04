// ============================================================================
//  WHATSAPP — NUMERO ET MESSAGES PRE-REMPLIS
// ----------------------------------------------------------------------------
//  SEUL numero a publier sur le site : le WhatsApp Business du centre (+258).
//  Ne JAMAIS remettre de numero personnel ici ni ailleurs.
//
//  Le message pre-rempli change selon la page ET la langue : quand quelqu'un
//  ecrit, on sait immediatement d'ou il vient, sans aucun outil de mesure.
//
//  POUR AJOUTER UNE PAGE : ajouter une entree dans MESSAGES avec la meme cle
//  que dans pages.js, puis passer page="cle" au composant <WhatsApp>.
//  Si la cle n'existe pas ici, le message DEFAULT est utilise (pas de casse).
// ============================================================================

// Format wa.me : indicatif pays + numero, sans "+", sans espaces.
export const WHATSAPP_NUMBER = '258870062521';

// Format E.164 pour les donnees structurees (JSON-LD).
export const WHATSAPP_E164 = '+258870062521';

// "de" et "pl" n'existent QUE pour les landing pages Google Ads : le site,
// lui, reste en fr/en/es. Les formulations polonaises evitent les formes
// genrees ("poproszę" plutot que "chciałbym/chciałabym").
const DEFAULT = {
  fr: 'Bonjour ! Je vous écris depuis bilenekite.com, j’aimerais des informations.',
  en: 'Hello! I’m writing from bilenekite.com, I’d like some information.',
  es: '¡Hola! Os escribo desde bilenekite.com, me gustaría más información.',
  de: 'Hallo! Ich schreibe Ihnen über bilenekite.com und hätte gerne ein paar Informationen.',
  pl: 'Dzień dobry! Piszę ze strony bilenekite.com — poproszę o więcej informacji.',
};

const MESSAGES = {
  prices: {
    fr: 'Bonjour ! Je regarde vos tarifs sur bilenekite.com et j’aimerais un devis.',
    en: 'Hello! I’m looking at your prices on bilenekite.com and I’d like a quote.',
    es: '¡Hola! Estoy viendo vuestros precios en bilenekite.com y me gustaría un presupuesto.',
  },
  school: {
    fr: 'Bonjour ! Je souhaite apprendre le kitesurf à Bilene, pouvez-vous m’en dire plus ?',
    en: 'Hello! I’d like to learn kitesurfing in Bilene, could you tell me more?',
    es: '¡Hola! Quiero aprender kitesurf en Bilene, ¿me podéis contar más?',
  },
  info: {
    fr: 'Bonjour ! J’ai une question sur l’organisation du voyage (visa, vols, transferts).',
    en: 'Hello! I have a question about organising the trip (visa, flights, transfers).',
    es: '¡Hola! Tengo una pregunta sobre la organización del viaje (visado, vuelos, traslados).',
  },
  trips: {
    fr: 'Bonjour ! Je suis intéressé par un kite trip au Mozambique.',
    en: 'Hello! I’m interested in a kite trip in Mozambique.',
    es: '¡Hola! Me interesa un kite trip en Mozambique.',
  },
  // 03/12/2026 : « j'aimerais réserver une place » engageait trop — 4 clics
  // WhatsApp payés depuis cette page, 0 message envoyé. Une simple question
  // est plus facile à envoyer ; le début (« page kite camp ») reste le repère.
  camp: {
    fr: 'Bonjour ! Je viens de votre page kite camp : il vous reste de la place cet hiver ?',
    en: 'Hello! I’m coming from your kite camp page: do you still have places this winter?',
    es: '¡Hola! Vengo de vuestra página del kite camp: ¿os quedan plazas este invierno?',
    de: 'Hallo! Ich komme von eurer Kitecamp-Seite: Habt ihr diesen Winter noch Plätze frei?',
    pl: 'Dzień dobry! Piszę z Waszej strony o obozie kite – czy są jeszcze wolne miejsca tej zimy?',
  },
  // Page bon cadeau (04/12/2026).
  gift: {
    fr: 'Bonjour ! Je viens de votre page bon cadeau, je voudrais offrir un bon.',
    en: 'Hello! I’m coming from your gift voucher page, I’d like to give a voucher.',
    es: '¡Hola! Vengo de vuestra página de bono regalo, me gustaría regalar un bono.',
  },
  home: DEFAULT,
  ambassador: {
    fr: 'Bonjour ! Je suis intéressé(e) par le Programme Ambassadeurs de Bilene Kite Center.',
    es: '¡Hola! Os escribo por el Programa de Embajadores, me gustaría saber más.',
    // Page /en/bring-your-crew/ : l'offre ne s'appelle pas "ambassador" en anglais.
    en: 'Hi! I’m interested in your Bring Your Crew group offer and would like to know more.',
    // Pages de prospection ecoles/clubs DE et PL. La page allemande tutoie
    // (comme toutes les ecoles de kite allemandes), le message suit : "euer".
    de: 'Hallo! Ich interessiere mich für euer Gruppenprogramm und hätte gern mehr Infos.',
    pl: 'Dzień dobry! Piszę w sprawie Programu Ambasadorskiego – poproszę o więcej informacji.',
  },
  // Landing page Google Ads : le message identifie la provenance publicitaire
  // sans aucun outil de mesure — on sait d'ou vient le contact des le 1er mot.
  lp: {
    fr: 'Bonjour ! Je viens de votre page kitesurf au Mozambique, j’aimerais des informations sur un séjour.',
    en: 'Hello! I’m coming from your Mozambique kitesurf page, I’d like information about a stay.',
    es: '¡Hola! Vengo de vuestra página de kitesurf en Mozambique, me gustaría información sobre una estancia.',
    de: 'Hallo! Ich komme von Ihrer Seite über Kitesurfen in Mosambik und hätte gerne Informationen zu einem Aufenthalt.',
    pl: 'Dzień dobry! Piszę z Waszej strony o kitesurfingu w Mozambiku — poproszę o informacje o wyjeździe.',
  },
};

// Libelle du bouton. Le numero n'est JAMAIS affiche — uniquement dans le lien.
const LABELS = {
  fr: 'Écrire au centre sur WhatsApp',
  en: 'Message the centre on WhatsApp',
  es: 'Escribir al centro por WhatsApp',
  de: 'Dem Center auf WhatsApp schreiben',
  pl: 'Napisz do centrum na WhatsAppie',
};

export function whatsappMessage(page = 'home', lang = 'fr') {
  const byLang = MESSAGES[page] ?? DEFAULT;
  return byLang[lang] ?? byLang.fr ?? DEFAULT.fr;
}

export function whatsappLink(page = 'home', lang = 'fr') {
  const text = encodeURIComponent(whatsappMessage(page, lang));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function whatsappLabel(lang = 'fr') {
  return LABELS[lang] ?? LABELS.fr;
}
