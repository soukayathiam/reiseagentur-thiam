import LegalPage from "../components/LegalPage";
import { contact } from "../content";

// Bitte vor dem Livegang prüfen (z. B. mit dem Impressum-Generator von e-recht24 oder der IHK München).
export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {contact.owner}
          <br />
          {contact.name}
          <br />
          {contact.street}
          <br />
          {contact.city}
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={contact.phoneHref}>{contact.phone}</a>
          <br />
          Mobil: <a href={contact.mobileHref}>{contact.mobile}</a>
          <br />
          Fax: {contact.fax}
          <br />
          E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </section>

      <section>
        <h2>Umsatzsteuer-ID</h2>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {contact.vatId}</p>
      </section>

      <section>
        <h2>Vermittlung von Reiseversicherungen</h2>
        <p>
          Wir vermitteln Reiseversicherungen als Ergänzung zu Reiseleistungen. Dafür sind wir als Annexvermittler nach
          § 34d Abs. 8 Nr. 1 Gewerbeordnung von der Erlaubnis- und Registrierungspflicht ausgenommen.
        </p>
        <p>
          Beschwerdestelle bei Streitigkeiten mit Versicherungsvermittlern: Versicherungsombudsmann e.V., Postfach 08 06 32,
          10006 Berlin, <a href="https://www.versicherungsombudsmann.de">www.versicherungsombudsmann.de</a>
        </p>
      </section>

      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>

      <p className="text-sm">Stand: 11. Dezember 2026</p>
    </LegalPage>
  );
}
