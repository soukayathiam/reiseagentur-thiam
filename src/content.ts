// Feste Daten an einer Stelle, damit sie leicht (auch in Lovable) angepasst werden können.
// Alle Texte in den vier Sprachen stehen in src/i18n.tsx.
// Platzhalter in [eckigen Klammern] müssen vor dem Livegang ersetzt werden.

// Markenname (Logo, Header). Der rechtliche Name steht in contact.name.
export const brand = "Reiseagentur Thiam";

export const contact = {
  name: "Reiseagentur Sabine Thiam",
  owner: "Sabine Thiam",
  street: "Josephsburgstraße 163a",
  city: "81825 München",
  // Einzige Telefonnummer = Mobil (auch WhatsApp). Festnetz und Fax gibt es nicht mehr.
  phone: "0151 180 057 46",
  phoneHref: "tel:+4915118005746",
  email: "info@reiseagentur-thiam.de",
  vatId: "[USt-IdNr. eintragen oder Zeile entfernen]",
};

// WhatsApp: nur ein Link zu WhatsApp, es wird kein Skript von WhatsApp geladen.
// Der Begrüßungstext je Sprache steht in src/i18n.tsx (whatsappMessage).
export const whatsapp = {
  number: "4915118005746",
  display: "0151 180 057 46",
};
