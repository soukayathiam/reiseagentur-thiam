// Alle Inhalte an einer Stelle, damit sie leicht (auch in Lovable) angepasst werden können.
// Platzhalter in [eckigen Klammern] müssen vor dem Livegang ersetzt werden.

// Markenname (Logo, Header). Der rechtliche Name steht in contact.name.
export const brand = "Reiseagentur Thiam";

export const contact = {
  name: "Reiseagentur Sabine Thiam",
  owner: "Sabine Thiam",
  street: "Josephsburgstraße 163a",
  city: "81825 München",
  phone: "089 470 99 233",
  phoneHref: "tel:+498947099233",
  mobile: "0151 180 057 46",
  mobileHref: "tel:+4915118005746",
  fax: "089 470 99 181",
  email: "info@reiseagentur-thiam.de",
  hours: "[Erreichbarkeit, z. B. Mo–Fr 9–18 Uhr]",
  vatId: "[USt-IdNr. eintragen oder Zeile entfernen]",
};

// TODO: Mit Sabine abstimmen, welche Leistungen sie wirklich anbietet.
export const services = [
  { title: "Flüge", text: "Linien- und Ferienflüge weltweit, mit Blick auf Verbindungen und Tarife." },
  { title: "Pauschalreisen", text: "Ausgewählte Hotels und Veranstalter, passend zu Ihren Wünschen." },
  { title: "Individualreisen", text: "Rundreisen und Bausteinreisen, Schritt für Schritt geplant." },
  { title: "Kreuzfahrten", text: "Vom Flusskreuzer bis zur Hochsee, mit ehrlicher Beratung." },
  { title: "Geschäftsreisen", text: "Zuverlässig organisiert, auch kurzfristig." },
  { title: "Rundum-Service", text: "Versicherungen, Mietwagen, Transfers und Einreisefragen." },
];

export const steps = [
  { title: "Gespräch", text: "Sie erzählen uns, wovon Sie träumen, am Telefon, per Mail oder vor Ort." },
  { title: "Angebot", text: "Wir stellen passende Optionen zusammen und buchen, sobald alles stimmt." },
  { title: "Betreuung", text: "Vor, während und nach der Reise sind wir für Sie erreichbar." },
];
