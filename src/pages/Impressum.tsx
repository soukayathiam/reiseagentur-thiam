import LegalPage from "../components/LegalPage";
import { contact } from "../content";

// Bitte vor dem Livegang prüfen (z. B. mit dem Impressum-Generator von e-recht24 oder der IHK München).
export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {contact.name}
          <br />
          Inhaberin: {contact.owner}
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
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>
    </LegalPage>
  );
}
