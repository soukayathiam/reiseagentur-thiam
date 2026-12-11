import LegalPage from "../components/LegalPage";
import { contact } from "../content";

// Entwurf als Grundlage. Vor dem Livegang mit einem Datenschutz-Generator (z. B. e-recht24)
// oder fachkundig prüfen lassen. Stellen in [eckigen Klammern] sind offen.
export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <section>
        <h2>1. Verantwortliche</h2>
        <p>
          {contact.owner}, {contact.name}
          <br />
          {contact.street}, {contact.city}
          <br />
          E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a> · Telefon: {contact.phone}
        </p>
      </section>

      <section>
        <h2>2. Überblick</h2>
        <p>
          Diese Website setzt keine Cookies, verwendet keine Analyse- oder Tracking-Werkzeuge und bindet keine
          Inhalte von Drittanbietern ein. Schriftarten werden direkt von unserem Server geladen, nicht von externen
          Diensten.
        </p>
      </section>

      <section>
        <h2>3. Hosting</h2>
        <p>
          Die Website wird bei Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA gehostet. Beim Aufruf der
          Seiten verarbeitet Netlify technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit des Zugriffs,
          aufgerufene Seite und Browsertyp in Server-Logfiles. Rechtsgrundlage ist unser berechtigtes Interesse an
          einer sicheren und stabilen Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Eine Übermittlung in die USA ist möglich. Sie stützt sich auf [EU-US Data Privacy Framework bzw.
          Standardvertragsklauseln, bitte prüfen]. Mit Netlify besteht ein Vertrag zur Auftragsverarbeitung [bitte
          abschließen und prüfen].
        </p>
      </section>

      <section>
        <h2>4. Kontaktformular, E-Mail und Telefon</h2>
        <p>
          Wenn Sie uns über das Formular, per E-Mail oder telefonisch kontaktieren, verarbeiten wir Ihre Angaben
          (z. B. Name, E-Mail-Adresse, Telefonnummer, Reisewünsche), um Ihre Anfrage zu beantworten und ein Angebot
          zu erstellen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. unser
          berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Formularanfragen werden über den Dienst Netlify Forms entgegengenommen und an uns per E-Mail weitergeleitet.
          Wir löschen die Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen
          Aufbewahrungspflichten bestehen.
        </p>
      </section>

      <section>
        <h2>5. Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten,
          auf Datenübertragbarkeit sowie auf Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f
          DSGVO. Wenden Sie sich dazu einfach an die oben genannte Adresse.
        </p>
        <p>
          Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen
          Landesamt für Datenschutzaufsicht (BayLDA).
        </p>
      </section>

      <p className="text-sm">Stand: [Datum eintragen]</p>
    </LegalPage>
  );
}
