import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border-0 bg-cream px-4 py-3.5 text-base text-ink placeholder:text-[#8C8273] focus:outline focus:outline-2 focus:outline-sun";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const { lang, t } = useLang();
  const f = t.form;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-cream/10 p-8" role="status">
        <p className="font-serif text-3xl">{f.thanksTitle}</p>
        <p className="mt-3 text-[#D9D1C4]">{f.thanksText}</p>
      </div>
    );
  }

  return (
    <form name="anfrage" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <input type="hidden" name="form-name" value="anfrage" />
      <input type="hidden" name="sprache" value={lang} />
      <p className="hidden">
        <label>
          {f.honeypot} <input name="bot-field" />
        </label>
      </p>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.name}
        <input className={field} type="text" name="name" required autoComplete="name" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.email}
        <input className={field} type="email" name="email" required autoComplete="email" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.phone}
        <input className={field} type="tel" name="telefon" autoComplete="tel" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.destination}
        <input className={field} type="text" name="reiseziel" placeholder={f.destinationPh} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.period}
        <input className={field} type="text" name="zeitraum" placeholder={f.periodPh} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        {f.people}
        <input className={field} type="text" name="personen" placeholder={f.peoplePh} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        {f.message}
        <textarea className={field} name="nachricht" rows={4} />
      </label>
      <p className="text-sm text-[#D9D1C4] sm:col-span-2">
        {f.privacy}{lang === "it" ? "" : " "}
        <Link to="/datenschutz" className="text-sun underline">{f.privacyLink}</Link>.
      </p>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-sun px-8 py-4 font-semibold text-ink transition hover:brightness-95 disabled:opacity-60"
        >
          {status === "sending" ? f.sending : f.submit}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-[#FFD7C2]">
            {f.error}
          </p>
        )}
      </div>
    </form>
  );
}
