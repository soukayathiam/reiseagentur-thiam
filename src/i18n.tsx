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
  nav: { services: "Leistungen", about: "Über uns", contact: "Kontakt" },
  mainNav: "Hauptnavigation",
  mobileNav: "Mobile Navigation",
  menuOpen: "Menü öffnen",
  menuClose: "Menü schließen",
  language: "Sprache",
  whatsappCta: "WhatsApp schreiben",
  call: "Anrufen",
  whatsappMessage: "Hallo Frau Thiam, ich interessiere mich für eine Reise.",
  hero: {
    eyebrow: "Persönliche Reiseberatung in München · seit 1998",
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
    title: "So einfach geht's",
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
    title: "Wohin soll's gehen?",
    lead: "Schreiben Sie uns Ihre Wünsche, wir melden uns persönlich zurück.",
    phone: "Telefon",
    hours: "Mo–Fr 9–18 Uhr",
  },
  form: {
    name: "Name *",
    email: "E-Mail *",
    phone: "Telefon (optional)",
    destination: "Reiseziel",
    destinationPh: "z. B. Kykladen, Japan, Ostsee",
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
  legalNotice: "",
};

export type Dict = typeof de;

const fr: Dict = {
  htmlTitle: "Reiseagentur Thiam – Conseil en voyages personnalisé à Munich",
  nav: { services: "Prestations", about: "À propos", contact: "Contact" },
  mainNav: "Navigation principale",
  mobileNav: "Navigation mobile",
  menuOpen: "Ouvrir le menu",
  menuClose: "Fermer le menu",
  language: "Langue",
  whatsappCta: "Écrire sur WhatsApp",
  call: "Appeler",
  whatsappMessage: "Bonjour Madame Thiam, je suis intéressé(e) par un voyage.",
  hero: {
    eyebrow: "Conseil en voyages personnalisé à Munich · depuis 1998",
    title: "Le monde appartient à ceux qui savent en profiter.",
    lead: "Vous savez où aller, nous nous occupons du reste. De la première idée jusqu'au retour : des conseils sur mesure, une organisation soignée et un suivi personnel.",
    ctaRequest: "Envoyer une demande",
    ctaWhatsapp: "Écrire sur WhatsApp",
    imgAlt: "Sabine Thiam au coucher du soleil sur une île grecque",
    badge: "fondée à Munich",
  },
  services: {
    title: "Ce que nous organisons pour vous",
    lead: "Week-end ou tour du monde : nous comparons, réservons et restons votre interlocuteur.",
    items: [
      { title: "Vols", text: "Vols réguliers et vacances dans le monde entier, avec un œil sur les correspondances et les tarifs." },
      { title: "Voyages à forfait", text: "Hôtels et voyagistes sélectionnés, selon vos envies." },
      { title: "Voyages sur mesure", text: "Circuits et voyages à la carte, planifiés étape par étape." },
      { title: "Croisières", text: "De la croisière fluviale à la haute mer, avec des conseils honnêtes." },
      { title: "Voyages d'affaires", text: "Organisés de manière fiable, même à court terme." },
      { title: "Service complet", text: "Assurances, location de voiture, transferts et formalités d'entrée." },
    ],
  },
  steps: {
    title: "Comment ça se passe",
    items: [
      { title: "Échange", text: "Vous nous parlez de vos rêves : par téléphone, sur WhatsApp, par e-mail ou à l'agence." },
      { title: "Proposition", text: "Nous rassemblons les options adaptées et réservons dès que tout vous convient." },
      { title: "Accompagnement", text: "Avant, pendant et après le voyage, nous restons joignables." },
    ],
  },
  about: {
    titleA: "Une touche personnelle, ",
    titleB: "un vrai savoir-faire.",
    p1: "Sabine Thiam a fondé l'agence en 1998. Depuis, avec sa petite équipe, elle organise un large éventail de voyages, avec une longue expérience et un soin attentionné.",
    p2: "Qualité, exclusivité, passion et plaisir sont toujours au cœur de notre travail.",
  },
  contact: {
    title: "Où souhaitez-vous partir ?",
    lead: "Décrivez-nous vos envies, nous vous répondrons personnellement.",
    phone: "Téléphone",
    hours: "Lun–ven 9h–18h",
  },
  form: {
    name: "Nom *",
    email: "E-mail *",
    phone: "Téléphone (facultatif)",
    destination: "Destination",
    destinationPh: "p. ex. Cyclades, Japon, mer Baltique",
    period: "Période",
    periodPh: "p. ex. mai 2027, 2 semaines",
    people: "Personnes",
    peoplePh: "p. ex. 2 adultes",
    message: "Votre message",
    privacy: "Nous utilisons vos données uniquement pour répondre à votre demande. Plus d'informations dans la",
    privacyLink: "politique de confidentialité (en allemand)",
    submit: "Envoyer la demande",
    sending: "Envoi en cours …",
    error: "Malheureusement, cela n'a pas fonctionné. Écrivez-nous sur WhatsApp ou par e-mail.",
    thanksTitle: "Merci beaucoup !",
    thanksText: "Votre demande nous est bien parvenue. Nous vous répondrons personnellement.",
    honeypot: "Ne pas remplir :",
  },
  waHint: {
    title: "Plutôt WhatsApp ?",
    text: "Écrivez-nous, nous vous répondons personnellement.",
    close: "Fermer",
    aria: "Écrire sur WhatsApp",
  },
  footer: { imprint: "Mentions légales (DE)", privacy: "Confidentialité (DE)" },
  legalNotice:
    "Les mentions légales (Impressum) et la politique de confidentialité sont uniquement disponibles en allemand. Seule la version allemande fait foi.",
};

const en: Dict = {
  htmlTitle: "Reiseagentur Thiam – Personal travel advice in Munich",
  nav: { services: "Services", about: "About us", contact: "Contact" },
  mainNav: "Main navigation",
  mobileNav: "Mobile navigation",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  language: "Language",
  whatsappCta: "Message on WhatsApp",
  call: "Call",
  whatsappMessage: "Hello Ms Thiam, I'm interested in a trip.",
  hero: {
    eyebrow: "Personal travel advice in Munich · since 1998",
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
    destinationPh: "e.g. Cyclades, Japan, Baltic Sea",
    period: "Travel dates",
    periodPh: "e.g. May 2027, 2 weeks",
    people: "Travellers",
    peoplePh: "e.g. 2 adults",
    message: "Your message",
    privacy: "We only use your details to answer your enquiry. More in our",
    privacyLink: "privacy policy (in German)",
    submit: "Send enquiry",
    sending: "Sending …",
    error: "Unfortunately that didn't work. Please message us on WhatsApp or send an email.",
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
  legalNotice:
    "The legal notice (Impressum) and the privacy policy are only available in German. The German version is legally binding.",
};

const it: Dict = {
  htmlTitle: "Reiseagentur Thiam – Consulenza di viaggio personalizzata a Monaco di Baviera",
  nav: { services: "Servizi", about: "Chi siamo", contact: "Contatti" },
  mainNav: "Navigazione principale",
  mobileNav: "Navigazione mobile",
  menuOpen: "Apri il menu",
  menuClose: "Chiudi il menu",
  language: "Lingua",
  whatsappCta: "Scrivici su WhatsApp",
  call: "Chiama",
  whatsappMessage: "Buongiorno signora Thiam, sono interessato/a a un viaggio.",
  hero: {
    eyebrow: "Consulenza di viaggio personalizzata a Monaco di Baviera · dal 1998",
    title: "Il mondo appartiene a chi sa goderselo.",
    lead: "Lei sa dove andare, al resto pensiamo noi. Dalla prima idea fino al ritorno: consulenza su misura, pianificazione accurata e assistenza personale.",
    ctaRequest: "Invia una richiesta",
    ctaWhatsapp: "Scrivici su WhatsApp",
    imgAlt: "Sabine Thiam al tramonto su un'isola greca",
    badge: "fondata a Monaco",
  },
  services: {
    title: "Cosa organizziamo per Lei",
    lead: "Un weekend o il giro del mondo: confrontiamo, prenotiamo e restiamo il Suo punto di riferimento.",
    items: [
      { title: "Voli", text: "Voli di linea e per le vacanze in tutto il mondo, con attenzione a coincidenze e tariffe." },
      { title: "Pacchetti vacanza", text: "Hotel e tour operator selezionati, in base ai Suoi desideri." },
      { title: "Viaggi su misura", text: "Tour e viaggi componibili, pianificati passo dopo passo." },
      { title: "Crociere", text: "Dalle crociere fluviali all'alto mare, con una consulenza onesta." },
      { title: "Viaggi d'affari", text: "Organizzati in modo affidabile, anche con poco preavviso." },
      { title: "Servizio completo", text: "Assicurazioni, noleggio auto, transfer e requisiti d'ingresso." },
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
    p1: "Sabine Thiam ha fondato l'agenzia nel 1998. Da allora, con il suo piccolo team, organizza un'ampia gamma di viaggi, con lunga esperienza e grande cura.",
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
    destinationPh: "es. Cicladi, Giappone, Mar Baltico",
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
  legalNotice:
    "Le note legali (Impressum) e l'informativa sulla privacy sono disponibili solo in tedesco. Fa fede esclusivamente la versione tedesca.",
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
