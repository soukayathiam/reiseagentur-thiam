// Alle Inhalte an einer Stelle, damit sie leicht (auch in Lovable) angepasst werden können.
// Platzhalter in [eckigen Klammern] müssen vor dem Livegang ersetzt werden.

// Markenname (Logo, Header). Der rechtliche Name steht in contact.name.
export const brand = "Reiseagentur Thiam";

export const contact = {
  name: "Reiseagentur Sabine Thiam",
  owner: "Sabine Thiam",
  street: "Josephsburgstraße 163a",
  city: "81825 München",
  // Hauptnummer = Mobil (auch WhatsApp). Festnetz wird nicht mehr genutzt.
  phone: "0151 180 057 46",
  phoneHref: "tel:+4915118005746",
  fax: "089 470 99 181",
  email: "info@reiseagentur-thiam.de",
  hours: "Mo–Fr 9–18 Uhr",
  vatId: "[USt-IdNr. eintragen oder Zeile entfernen]",
};

// WhatsApp: öffnet nur einen Link zu WhatsApp, es wird kein Skript von WhatsApp geladen.
export const whatsapp = {
  number: "4915118005746",
  display: "0151 180 057 46",
  message: "Hallo Frau Thiam, ich interessiere mich für eine Reise.",
  get href() {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`;
  },
};

export const services = [
  { title: "Flüge", text: "Linien- und Ferienflüge weltweit, mit Blick auf Verbindungen und Tarife." },
  { title: "Pauschalreisen", text: "Ausgewählte Hotels und Veranstalter, passend zu Ihren Wünschen." },
  { title: "Individualreisen", text: "Rundreisen und Bausteinreisen, Schritt für Schritt geplant." },
  { title: "Kreuzfahrten", text: "Vom Flusskreuzer bis zur Hochsee, mit ehrlicher Beratung." },
  { title: "Geschäftsreisen", text: "Zuverlässig organisiert, auch kurzfristig." },
  { title: "Rundum-Service", text: "Versicherungen, Mietwagen, Transfers und Einreisefragen." },
];

export const steps = [
  { title: "Gespräch", text: "Sie erzählen uns, wovon Sie träumen: am Telefon, per WhatsApp, per Mail oder vor Ort." },
  { title: "Angebot", text: "Wir stellen passende Optionen zusammen und buchen, sobald alles stimmt." },
  { title: "Betreuung", text: "Vor, während und nach der Reise sind wir für Sie erreichbar." },
];
