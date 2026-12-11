import heroImg from "../assets/sabine-mykonos.webp";
import ContactForm from "../components/ContactForm";
import { contact, services, steps, whatsapp } from "../content";

function ServiceIcon() {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2B2620" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-2 md:gap-14 md:px-8 md:pt-14">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ochre">
            Persönliche Reiseberatung in München · seit 1998
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[1.05] md:text-6xl">
            Die Welt gehört denen, die sie genießen.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted md:text-[19px]">
            Sie wissen wohin, wir machen den Rest. Von der ersten Idee bis zur Rückkehr: individuell beraten,
            sorgfältig geplant und persönlich betreut.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#kontakt" className="rounded-full bg-sun px-7 py-4 font-semibold text-ink no-underline hover:brightness-95">
              Reise anfragen
            </a>
            <a href={contact.phoneHref} className="rounded-full border-[1.5px] border-ink px-7 py-[15px] font-medium text-ink no-underline hover:bg-ink hover:text-cream">
              Jetzt anrufen
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImg}
            alt="Sabine Thiam bei Sonnenuntergang auf einer griechischen Insel"
            className="aspect-[4/5] w-full rounded-b-3xl rounded-t-[240px] object-cover object-[50%_40%]"
            width={1040}
            height={1300}
          />
          <div className="absolute bottom-6 right-3 rounded-2xl md:bottom-8 md:right-auto md:-left-6 bg-cream px-5 py-4 shadow-[0_12px_32px_rgba(43,38,32,0.12)]">
            <div className="font-serif text-3xl font-semibold">1998</div>
            <div className="text-sm text-muted">gegründet in München</div>
          </div>
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="scroll-mt-20 bg-butter py-20 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:px-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="font-serif text-4xl font-normal md:text-[42px]">Was wir für Sie planen</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              Ob Wochenende oder Weltreise: Wir vergleichen für Sie, buchen und bleiben Ihr Ansprechpartner.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="flex flex-col gap-2.5 rounded-[20px] bg-cream p-7">
                <ServiceIcon />
                <h3 className="mt-1 text-[19px] font-semibold">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-24">
        <h2 className="font-serif text-4xl font-normal md:text-[42px]">So einfach geht's</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2.5 border-t-2 border-ink pt-5">
              <span className="font-serif text-3xl">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[19px] font-semibold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Über uns */}
      <section id="ueber" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:px-8 md:pb-24">
        <div className="grid gap-10 border-t border-line pt-16 md:grid-cols-2 md:gap-14">
          <h2 className="font-serif text-4xl font-normal leading-[1.1] md:text-5xl">
            Persönlichkeit trifft <span className="bg-sun px-2 [box-decoration-break:clone]">Professionalität.</span>
          </h2>
          <div className="flex flex-col gap-5 text-[17px] leading-[1.65] text-muted">
            <p>
              Sabine Thiam hat die Reiseagentur 1998 gegründet. Seitdem vermittelt sie mit ihrem kleinen Team ein
              breites Spektrum an Reisen, mit langjähriger Erfahrung und liebevoller Gewissenhaftigkeit.
            </p>
            <p>Qualität, Exklusivität, Leidenschaft und Spaß spielen dabei immer eine zentrale Rolle.</p>
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="scroll-mt-20 bg-ink py-20 text-cream md:py-24">
        <div className="mx-auto grid max-w-6xl px-5 md:px-8 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <div className="flex flex-col gap-5">
            <h2 className="font-serif text-4xl font-normal md:text-[42px]">Wohin soll's gehen?</h2>
            <p className="text-[17px] leading-relaxed text-[#D9D1C4]">
              Schreiben Sie uns Ihre Wünsche, wir melden uns persönlich zurück.
            </p>
            <address className="flex flex-col gap-1.5 not-italic leading-relaxed">
              <span>{contact.street}, {contact.city}</span>
              <a href={contact.phoneHref} className="text-sun">Telefon {contact.phone}</a>
              <a href={contact.mobileHref} className="text-sun">Mobil {contact.mobile}</a>
              <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="text-sun">WhatsApp {whatsapp.display}</a>
              <a href={`mailto:${contact.email}`} className="text-sun">{contact.email}</a>
              <span className="text-[#D9D1C4]">{contact.hours}</span>
            </address>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
