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
          Inhalte von Drittanbietern ein. Der WhatsApp-Kontakt ist ein einfacher Link (siehe Abschnitt 5). Schriftarten werden direkt von unserem Server geladen, nicht von externen
          Diensten.
        </p>
        <p>
          Damit die Website Ihre gewählte Sprache wiedererkennt, wird diese Auswahl lokal in Ihrem Browser gespeichert
          (localStorage). Außerdem merkt sich der Browser für die Dauer des Besuchs, ob Sie den WhatsApp-Hinweis
          geschlossen haben (sessionStorage). Diese Angaben verlassen Ihr Gerät nicht und sind für die von Ihnen
          gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können sie jederzeit über die
          Einstellungen Ihres Browsers löschen.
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
          Eine Übermittlung in die USA ist möglich. Mit Netlify besteht ein Vertrag zur Auftragsverarbeitung, der
          Bestandteil der Nutzungsbedingungen von Netlify ist. Die Übermittlung erfolgt auf Grundlage der darin
          vereinbarten Garantien, insbesondere der Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO).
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
        <h2>5. Kontakt über WhatsApp</h2>
        <p>
          Auf dieser Website gibt es einen Link zu WhatsApp. Beim bloßen Besuch der Seite werden keine Daten an
          WhatsApp übertragen. Erst wenn Sie den Link anklicken, öffnet sich WhatsApp, ein Dienst der WhatsApp
          Ireland Limited, Merrion Road, Dublin 4, Irland. Dabei gelten die Datenschutzbestimmungen von WhatsApp.
          Wenn Sie uns über WhatsApp schreiben, verarbeiten wir Ihre Telefonnummer, Ihren Namen und Ihre Nachricht, um
          Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Wenn Sie das nicht möchten, erreichen Sie uns auch
          per Telefon, E-Mail oder über das Kontaktformular.
        </p>
      </section>

      <section>
        <h2>6. Ihre Rechte</h2>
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

      <p className="text-sm">Stand: 11. Dezember 2026</p>
    </LegalPage>
  );
}
