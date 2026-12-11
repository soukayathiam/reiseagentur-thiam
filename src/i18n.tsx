// Mehrsprachigkeit: alle Texte der Startseite in DE, FR, EN, IT.
// Impressum und Datenschutz bleiben bewusst auf Deutsch (siehe legalNotice).
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { whatsapp } from "./content";

export const languages = [
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "it", label: "IT", name: "Italiano" },
] as const;

export type Lang = (typeof languages)[number]["code"];

const de = {
  htmlTitle: "Reiseagentur Thiam – Persönliche Reiseberatung in München",
  nav: { services: "Leistungen", about: "Über uns", contact: "Kontakt", voucher: "Gutschein" },
  mainNav: "Hauptnavigation",
  mobileNav: "Mobile Navigation",
  menuOpen: "Menü öffnen",
  menuClose: "Menü schließen",
  language: "Sprache",
  whatsappCta: "WhatsApp schreiben",
  call: "Anrufen",
  whatsappMessage: "Hallo Frau Thiam, ich interessiere mich für eine Reise.",
  hero: {
    eyebrow: "Persönliche Reiseberatung in München",
    title: "Die Welt gehört denen, die sie genießen.",
    lead: "Sie wissen wohin, wir machen den Rest. Von der ersten Idee bis zur Rückkehr: individuell beraten, sorgfältig geplant und persönlich betreut.",
    ctaRequest: "Reise anfragen",
    ctaWhatsapp: "Per WhatsApp schreiben",
    imgAlt: "Sabine Thiam bei Sonnenuntergang auf einer griechischen Insel",
    badge: "gegründet in München",
  },
  services: {
    title: "Was wir für Sie planen",
    lead: "Ob Wochenende oder Weltreise: Wir vergleichen für Sie, buchen und bleiben Ihr Ansprechpartner.",
    items: [
      { title: "Flüge", text: "Linien- und Ferienflüge weltweit, mit Blick auf Verbindungen und Tarife." },
      { title: "Pauschalreisen", text: "Ausgewählte Hotels und Veranstalter, passend zu Ihren Wünschen." },
      { title: "Individualreisen", text: "Rundreisen und Bausteinreisen, Schritt für Schritt geplant." },
      { title: "Kreuzfahrten", text: "Vom Flusskreuzer bis zur Hochsee, mit ehrlicher Beratung." },
      { title: "Geschäftsreisen", text: "Zuverlässig organisiert, auch kurzfristig." },
      { title: "Rundum-Service", text: "Versicherungen, Mietwagen, Transfers und Einreisefragen." },
    ],
  },
  steps: {
    title: "So einfach geht’s",
    items: [
      { title: "Gespräch", text: "Sie erzählen uns, wovon Sie träumen: am Telefon, per WhatsApp, per Mail oder vor Ort." },
      { title: "Angebot", text: "Wir stellen passende Optionen zusammen und buchen, sobald alles stimmt." },
      { title: "Betreuung", text: "Vor, während und nach der Reise sind wir für Sie erreichbar." },
    ],
  },
  about: {
    titleA: "Persönlichkeit trifft ",
    titleB: "Professionalität.",
    p1: "Sabine Thiam hat die Reiseagentur 1998 gegründet. Seitdem vermittelt sie mit ihrem kleinen Team ein breites Spektrum an Reisen, mit langjähriger Erfahrung und liebevoller Gewissenhaftigkeit.",
    p2: "Qualität, Exklusivität, Leidenschaft und Spaß spielen dabei immer eine zentrale Rolle.",
  },
  contact: {
    title: "Wohin soll’s gehen?",
    lead: "Schreiben Sie uns Ihre Wünsche, wir melden uns persönlich zurück.",
    phone: "Telefon",
    hours: "Mo–Fr 9–18 Uhr",
  },
  form: {
    name: "Name *",
    email: "E-Mail *",
    phone: "Telefon (optional)",
    destination: "Reiseziel",
    destinationPh: "z. B. Kykladen, Japan",
    period: "Zeitraum",
    periodPh: "z. B. Mai 2027, 2 Wochen",
    people: "Personen",
    peoplePh: "z. B. 2 Erwachsene",
    message: "Ihre Nachricht",
    privacy: "Wir nutzen Ihre Angaben nur, um Ihre Anfrage zu beantworten. Mehr dazu in der",
    privacyLink: "Datenschutzerklärung",
    submit: "Anfrage senden",
    sending: "Wird gesendet …",
    error: "Das hat leider nicht geklappt. Bitte schreiben Sie uns per WhatsApp oder per E-Mail.",
    thanksTitle: "Vielen Dank!",
    thanksText: "Ihre Anfrage ist angekommen. Wir melden uns persönlich bei Ihnen.",
    honeypot: "Nicht ausfüllen:",
  },
  waHint: {
    title: "Lieber per WhatsApp?",
    text: "Schreiben Sie uns, wir antworten persönlich.",
    close: "Hinweis schließen",
    aria: "Per WhatsApp schreiben",
  },
  footer: { imprint: "Impressum", privacy: "Datenschutz" },
  voucher: {
    eyebrow: "Reisegutschein",
    titleA: "Schenken Sie ",
    titleB: "Erinnerungen.",
    intro: "Ein Reisegutschein ist Vorfreude zum Verschenken: auf gemeinsame Momente, neue Orte und Erinnerungen, die bleiben. Wir stellen ihn ganz persönlich für Sie zusammen, mit Liebe zum Detail.",
    cardLabel: "Gutschein",
    cardFor: "Für",
    cardName: "Ihre Liebsten",
    cardTrip: "eine Reise ganz nach Wunsch",
    recipient: "Für wen ist der Gutschein? *",
    recipientPh: "z. B. Anna & Jonas",
    destination: "Reiseziel (optional)",
    destinationPh: "z. B. Toskana",
    amount: "Betrag oder Budget *",
    custom: "Eigener Betrag",
    customPh: "Betrag in €",
    delivery: "Wie soll der Gutschein ankommen? *",
    print_t: "Zum Ausdrucken",
    print_s: "Als PDF per E-Mail, schnell und unkompliziert.",
    post_t: "Per Post",
    post_s: "Gedruckt und von uns direkt verschickt.",
    gift_t: "Edles Geschenkset",
    gift_s: "Hochwertig gedruckt im Kuvert, liebevoll verpackt.",
    badge: "Beliebt",
    dedication: "Ihre persönliche Widmung (optional)",
    dedicationPh: "Ein paar Worte für den Gutschein …",
    yourName: "Ihr Name *",
    contact: "E-Mail oder Telefon *",
    submit: "Gutschein anfragen",
    sending: "Wird gesendet …",
    note: "Unverbindlich. Wir melden uns persönlich mit allen Details und gestalten den Gutschein mit Ihnen.",
    thanksTitle: "Wie schön!",
    thanksText: "Ihre Gutscheinanfrage ist bei uns angekommen. Wir melden uns in Kürze persönlich bei Ihnen.",
    error: "Das hat leider nicht geklappt. Bitte schreiben Sie uns per WhatsApp oder per E-Mail.",
    close: "Schließen",
  },
  legalNotice: "",
};

export type Dict = typeof de;

const fr: Dict = {
  htmlTitle: "Reiseagentur Thiam – Conseil en voyages personnalisé à Munich",
  nav: { services: "Prestations", about: "À propos", contact: "Contact", voucher: "Bon cadeau" },
  mainNav: "Navigation principale",
  mobileNav: "Navigation mobile",
  menuOpen: "Ouvrir le menu",
  menuClose: "Fermer le menu",
  language: "Langue",
  whatsappCta: "Écrire sur WhatsApp",
  call: "Appeler",
  whatsappMessage: "Bonjour Madame Thiam, je suis intéressé(e) par un voyage.",
  hero: {
    eyebrow: "Conseil en voyages à Munich",
    title: "Le monde appartient à ceux qui savent en profiter.",
    lead: "Vous savez où aller, nous nous occupons du reste. De la première idée jusqu’au retour : des conseils sur mesure, une organisation soignée et un suivi personnel.",
    ctaRequest: "Envoyer une demande",
    ctaWhatsapp: "Écrire sur WhatsApp",
    imgAlt: "Sabine Thiam au coucher du soleil sur une île grecque",
    badge: "fondée à Munich",
  },
  services: {
    title: "Ce que nous organisons pour vous",
    lead: "Week-end ou tour du monde : nous comparons, réservons et restons votre interlocuteur.",
    items: [
      { title: "Vols", text: "Vols réguliers et vacances dans le monde entier, avec un œil sur les correspondances et les tarifs." },
      { title: "Voyages à forfait", text: "Hôtels et voyagistes sélectionnés, selon vos envies." },
      { title: "Voyages sur mesure", text: "Circuits et voyages à la carte, planifiés étape par étape." },
      { title: "Croisières", text: "De la croisière fluviale à la haute mer, avec des conseils honnêtes." },
      { title: "Voyages d’affaires", text: "Organisés de manière fiable, même à court terme." },
      { title: "Service complet", text: "Assurances, location de voiture, transferts et formalités d’entrée." },
    ],
  },
  steps: {
    title: "Comment ça se passe",
    items: [
      { title: "Échange", text: "Vous nous parlez de vos rêves : par téléphone, sur WhatsApp, par e-mail ou à l’agence." },
      { title: "Proposition", text: "Nous rassemblons les options adaptées et réservons dès que tout vous convient." },
      { title: "Accompagnement", text: "Avant, pendant et après le voyage, nous restons joignables." },
    ],
  },
  about: {
    titleA: "Une touche personnelle, ",
    titleB: "un vrai savoir-faire.",
    p1: "Sabine Thiam a fondé l’agence en 1998. Depuis, avec sa petite équipe, elle organise un large éventail de voyages, avec une longue expérience et un soin attentionné.",
    p2: "Qualité, exclusivité, passion et plaisir sont toujours au cœur de notre travail.",
  },
  contact: {
    title: "Où souhaitez-vous partir ?",
    lead: "Décrivez-nous vos envies, nous vous répondrons personnellement.",
    phone: "Téléphone",
    hours: "Lun–ven 9h–18h",
  },
  form: {
    name: "Nom *",
    email: "E-mail *",
    phone: "Téléphone (facultatif)",
    destination: "Destination",
    destinationPh: "p. ex. Cyclades, Japon",
    period: "Période",
    periodPh: "p. ex. mai 2027, 2 semaines",
    people: "Personnes",
    peoplePh: "p. ex. 2 adultes",
    message: "Votre message",
    privacy: "Nous utilisons vos données uniquement pour répondre à votre demande. Plus d’informations dans la",
    privacyLink: "politique de confidentialité (en allemand)",
    submit: "Envoyer la demande",
    sending: "Envoi en cours …",
    error: "Malheureusement, cela n’a pas fonctionné. Écrivez-nous sur WhatsApp ou par e-mail.",
    thanksTitle: "Merci beaucoup !",
    thanksText: "Votre demande nous est bien parvenue. Nous vous répondrons personnellement.",
    honeypot: "Ne pas remplir :",
  },
  waHint: {
    title: "Plutôt WhatsApp ?",
    text: "Écrivez-nous, nous vous répondons personnellement.",
    close: "Fermer",
    aria: "Écrire sur WhatsApp",
  },
  footer: { imprint: "Mentions légales (DE)", privacy: "Confidentialité (DE)" },
  voucher: {
    eyebrow: "Bon cadeau voyage",
    titleA: "Offrez des ",
    titleB: "souvenirs.",
    intro: "Un bon cadeau voyage, c’est offrir l’impatience du départ : des moments partagés, de nouveaux horizons et des souvenirs qui restent. Nous le composons pour vous, de façon personnelle et avec beaucoup de soin.",
    cardLabel: "Bon cadeau",
    cardFor: "Pour",
    cardName: "vos proches",
    cardTrip: "un voyage selon vos envies",
    recipient: "À qui est destiné le bon ? *",
    recipientPh: "p. ex. Anna et Jonas",
    destination: "Destination (facultatif)",
    destinationPh: "p. ex. Toscane",
    amount: "Montant ou budget *",
    custom: "Autre montant",
    customPh: "Montant en €",
    delivery: "Comment le bon doit-il arriver ? *",
    print_t: "À imprimer",
    print_s: "En PDF par e-mail, simple et rapide.",
    post_t: "Par la poste",
    post_s: "Imprimé et envoyé directement par nos soins.",
    gift_t: "Coffret élégant",
    gift_s: "Impression de qualité, sous enveloppe, joliment emballé.",
    badge: "Populaire",
    dedication: "Votre dédicace (facultatif)",
    dedicationPh: "Quelques mots pour le bon …",
    yourName: "Votre nom *",
    contact: "E-mail ou téléphone *",
    submit: "Demander un bon cadeau",
    sending: "Envoi en cours …",
    note: "Sans engagement. Nous vous recontactons personnellement pour tous les détails.",
    thanksTitle: "Quelle belle idée !",
    thanksText: "Votre demande de bon cadeau nous est bien parvenue. Nous vous recontactons très vite, personnellement.",
    error: "Malheureusement, cela n’a pas fonctionné. Écrivez-nous sur WhatsApp ou par e-mail.",
    close: "Fermer",
  },
  legalNotice:
    "Les mentions légales (Impressum) et la politique de confidentialité sont uniquement disponibles en allemand. Seule la version allemande fait foi.",
};

const en: Dict = {
  htmlTitle: "Reiseagentur Thiam – Personal travel advice in Munich",
  nav: { services: "Services", about: "About us", contact: "Contact", voucher: "Gift voucher" },
  mainNav: "Main navigation",
  mobileNav: "Mobile navigation",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  language: "Language",
  whatsappCta: "Message on WhatsApp",
  call: "Call",
  whatsappMessage: "Hello Ms Thiam, I’m interested in a trip.",
  hero: {
    eyebrow: "Personal travel advice in Munich",
    title: "The world belongs to those who enjoy it.",
    lead: "You know where, we take care of the rest. From the first idea to your return: individual advice, careful planning and personal support.",
    ctaRequest: "Send an enquiry",
    ctaWhatsapp: "Message on WhatsApp",
    imgAlt: "Sabine Thiam at sunset on a Greek island",
    badge: "founded in Munich",
  },
  services: {
    title: "What we plan for you",
    lead: "A weekend away or a trip around the world: we compare, book and remain your personal contact.",
    items: [
      { title: "Flights", text: "Scheduled and holiday flights worldwide, with an eye on connections and fares." },
      { title: "Package holidays", text: "Selected hotels and tour operators to suit your wishes." },
      { title: "Tailor-made trips", text: "Round trips and modular travel, planned step by step." },
      { title: "Cruises", text: "From river cruises to ocean voyages, with honest advice." },
      { title: "Business travel", text: "Reliably organised, even at short notice." },
      { title: "All-round service", text: "Insurance, car hire, transfers and entry requirements." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { title: "Conversation", text: "Tell us what you dream of: by phone, on WhatsApp, by email or in person." },
      { title: "Proposal", text: "We put together suitable options and book as soon as everything is right." },
      { title: "Support", text: "Before, during and after your trip, we are there for you." },
    ],
  },
  about: {
    titleA: "Personality meets ",
    titleB: "professionalism.",
    p1: "Sabine Thiam founded the agency in 1998. Since then, she and her small team have arranged a wide range of trips, with many years of experience and loving attention to detail.",
    p2: "Quality, exclusivity, passion and fun always play a central role.",
  },
  contact: {
    title: "Where would you like to go?",
    lead: "Tell us your wishes and we will get back to you personally.",
    phone: "Phone",
    hours: "Mon–Fri 9 am–6 pm",
  },
  form: {
    name: "Name *",
    email: "Email *",
    phone: "Phone (optional)",
    destination: "Destination",
    destinationPh: "e.g. Cyclades, Japan",
    period: "Travel dates",
    periodPh: "e.g. May 2027, 2 weeks",
    people: "Travellers",
    peoplePh: "e.g. 2 adults",
    message: "Your message",
    privacy: "We only use your details to answer your enquiry. More in our",
    privacyLink: "privacy policy (in German)",
    submit: "Send enquiry",
    sending: "Sending …",
    error: "Unfortunately that didn’t work. Please message us on WhatsApp or send an email.",
    thanksTitle: "Thank you!",
    thanksText: "Your enquiry has arrived. We will get back to you personally.",
    honeypot: "Do not fill in:",
  },
  waHint: {
    title: "Prefer WhatsApp?",
    text: "Message us, we reply personally.",
    close: "Close",
    aria: "Message on WhatsApp",
  },
  footer: { imprint: "Legal notice (DE)", privacy: "Privacy (DE)" },
  voucher: {
    eyebrow: "Travel gift voucher",
    titleA: "Give the gift of ",
    titleB: "memories.",
    intro: "A travel voucher is anticipation you can give: shared moments, new places and memories that last. We put it together personally for you, with loving attention to detail.",
    cardLabel: "Gift voucher",
    cardFor: "For",
    cardName: "your loved ones",
    cardTrip: "a trip of their choice",
    recipient: "Who is the voucher for? *",
    recipientPh: "e.g. Anna & Jonas",
    destination: "Destination (optional)",
    destinationPh: "e.g. Tuscany",
    amount: "Amount or budget *",
    custom: "Other amount",
    customPh: "Amount in €",
    delivery: "How should the voucher arrive? *",
    print_t: "Print at home",
    print_s: "As a PDF by email, quick and easy.",
    post_t: "By post",
    post_s: "Printed and sent directly by us.",
    gift_t: "Premium gift set",
    gift_s: "High-quality print in an envelope, lovingly wrapped.",
    badge: "Popular",
    dedication: "Your personal message (optional)",
    dedicationPh: "A few words for the voucher …",
    yourName: "Your name *",
    contact: "Email or phone *",
    submit: "Request voucher",
    sending: "Sending …",
    note: "No obligation. We will get back to you personally with all the details.",
    thanksTitle: "How lovely!",
    thanksText: "Your voucher request has arrived. We will be in touch with you personally very soon.",
    error: "Unfortunately that didn’t work. Please message us on WhatsApp or send an email.",
    close: "Close",
  },
  legalNotice:
    "The legal notice (Impressum) and the privacy policy are only available in German. The German version is legally binding.",
};

const it: Dict = {
  htmlTitle: "Reiseagentur Thiam – Consulenza di viaggio personalizzata a Monaco di Baviera",
  nav: { services: "Servizi", about: "Chi siamo", contact: "Contatti", voucher: "Buono regalo" },
  mainNav: "Navigazione principale",
  mobileNav: "Navigazione mobile",
  menuOpen: "Apri il menu",
  menuClose: "Chiudi il menu",
  language: "Lingua",
  whatsappCta: "Scrivici su WhatsApp",
  call: "Chiama",
  whatsappMessage: "Buongiorno signora Thiam, sono interessato/a a un viaggio.",
  hero: {
    eyebrow: "Consulenza di viaggio a Monaco",
    title: "Il mondo appartiene a chi sa goderselo.",
    lead: "Lei sa dove andare, al resto pensiamo noi. Dalla prima idea fino al ritorno: consulenza su misura, pianificazione accurata e assistenza personale.",
    ctaRequest: "Invia una richiesta",
    ctaWhatsapp: "Scrivici su WhatsApp",
    imgAlt: "Sabine Thiam al tramonto su un’isola greca",
    badge: "fondata a Monaco",
  },
  services: {
    title: "Cosa organizziamo per Lei",
    lead: "Un weekend o il giro del mondo: confrontiamo, prenotiamo e restiamo il Suo punto di riferimento.",
    items: [
      { title: "Voli", text: "Voli di linea e per le vacanze in tutto il mondo, con attenzione a coincidenze e tariffe." },
      { title: "Pacchetti vacanza", text: "Hotel e tour operator selezionati, in base ai Suoi desideri." },
      { title: "Viaggi su misura", text: "Tour e viaggi componibili, pianificati passo dopo passo." },
      { title: "Crociere", text: "Dalle crociere fluviali all’alto mare, con una consulenza onesta." },
      { title: "Viaggi d’affari", text: "Organizzati in modo affidabile, anche con poco preavviso." },
      { title: "Servizio completo", text: "Assicurazioni, noleggio auto, transfer e requisiti d’ingresso." },
    ],
  },
  steps: {
    title: "Come funziona",
    items: [
      { title: "Colloquio", text: "Ci racconti i Suoi sogni: al telefono, su WhatsApp, via e-mail o di persona." },
      { title: "Proposta", text: "Prepariamo le opzioni più adatte e prenotiamo appena tutto è perfetto." },
      { title: "Assistenza", text: "Prima, durante e dopo il viaggio siamo sempre raggiungibili." },
    ],
  },
  about: {
    titleA: "Personalità e ",
    titleB: "professionalità.",
    p1: "Sabine Thiam ha fondato l’agenzia nel 1998. Da allora, con il suo piccolo team, organizza un’ampia gamma di viaggi, con lunga esperienza e grande cura.",
    p2: "Qualità, esclusività, passione e divertimento hanno sempre un ruolo centrale.",
  },
  contact: {
    title: "Dove vorrebbe andare?",
    lead: "Ci scriva i Suoi desideri, Le risponderemo personalmente.",
    phone: "Telefono",
    hours: "Lun–Ven 9–18",
  },
  form: {
    name: "Nome *",
    email: "E-mail *",
    phone: "Telefono (facoltativo)",
    destination: "Destinazione",
    destinationPh: "es. Cicladi, Giappone",
    period: "Periodo",
    periodPh: "es. maggio 2027, 2 settimane",
    people: "Persone",
    peoplePh: "es. 2 adulti",
    message: "Il Suo messaggio",
    privacy: "Utilizziamo i Suoi dati solo per rispondere alla Sua richiesta. Maggiori informazioni nell'",
    privacyLink: "informativa sulla privacy (in tedesco)",
    submit: "Invia richiesta",
    sending: "Invio in corso …",
    error: "Purtroppo non ha funzionato. Ci scriva su WhatsApp o via e-mail.",
    thanksTitle: "Grazie mille!",
    thanksText: "La Sua richiesta è arrivata. Le risponderemo personalmente.",
    honeypot: "Non compilare:",
  },
  waHint: {
    title: "Preferisce WhatsApp?",
    text: "Ci scriva, rispondiamo personalmente.",
    close: "Chiudi",
    aria: "Scrivici su WhatsApp",
  },
  footer: { imprint: "Note legali (DE)", privacy: "Privacy (DE)" },
  voucher: {
    eyebrow: "Buono regalo viaggio",
    titleA: "Regali ",
    titleB: "ricordi.",
    intro: "Un buono viaggio è l’attesa più bella da regalare: momenti condivisi, nuovi luoghi e ricordi che restano. Lo prepariamo per Lei in modo personale e con grande cura.",
    cardLabel: "Buono regalo",
    cardFor: "Per",
    cardName: "le persone che ama",
    cardTrip: "un viaggio su misura",
    recipient: "Per chi è il buono? *",
    recipientPh: "es. Anna e Marco",
    destination: "Destinazione (facoltativo)",
    destinationPh: "es. Toscana",
    amount: "Importo o budget *",
    custom: "Altro importo",
    customPh: "Importo in €",
    delivery: "Come deve arrivare il buono? *",
    print_t: "Da stampare",
    print_s: "In PDF via e-mail, semplice e veloce.",
    post_t: "Per posta",
    post_s: "Stampato e spedito direttamente da noi.",
    gift_t: "Confezione elegante",
    gift_s: "Stampa di qualità in busta, confezionata con cura.",
    badge: "Il più scelto",
    dedication: "La Sua dedica (facoltativo)",
    dedicationPh: "Qualche parola per il buono …",
    yourName: "Il Suo nome *",
    contact: "E-mail o telefono *",
    submit: "Richiedi il buono",
    sending: "Invio in corso …",
    note: "Senza impegno. La ricontatteremo personalmente con tutti i dettagli.",
    thanksTitle: "Che bello!",
    thanksText: "La Sua richiesta di buono regalo è arrivata. La ricontatteremo personalmente al più presto.",
    error: "Purtroppo non ha funzionato. Ci scriva su WhatsApp o via e-mail.",
    close: "Chiudi",
  },
  legalNotice:
    "Le note legali (Impressum) e l’informativa sulla privacy sono disponibili solo in tedesco. Fa fede esclusivamente la versione tedesca.",
};

const dicts: Record<Lang, Dict> = { de, fr, en, it };
const KEY = "sprache";

function isLang(v: unknown): v is Lang {
  return typeof v === "string" && languages.some((l) => l.code === v);
}

// Reihenfolge: ?lang=fr im Link, dann gespeicherte Wahl, dann Browsersprache, sonst Deutsch.
function initialLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (isLang(param)) return param;
    const stored = localStorage.getItem(KEY);
    if (isLang(stored)) return stored;
  } catch {
    /* Speicher nicht verfügbar */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = l?.slice(0, 2).toLowerCase();
    if (code === "de") return "de";
    if (isLang(code)) return code;
  }
  return "de";
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; waLink: string };
const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = dicts[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.htmlTitle;
  }, [lang, t]);

  function setLang(l: Lang) {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* egal */
    }
  }

  const waLink = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(t.whatsappMessage)}`;
  return <LangContext.Provider value={{ lang, setLang, t, waLink }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang außerhalb von LangProvider");
  return ctx;
}

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.language} className={`flex items-center rounded-full border border-line bg-cream p-0.5 text-[13px] ${className}`}>
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          title={l.name}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-2.5 py-1.5 font-semibold tracking-wide transition ${
            lang === l.code ? "bg-ink text-cream" : "text-muted hover:text-ink"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
