import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLang } from "../i18n";
import { useVoucher } from "../voucher";

type Status = "idle" | "sending" | "sent" | "error";

// Werte, die in der E-Mail an die Agentur landen, bleiben immer auf Deutsch.
const AMOUNTS = ["250 €", "500 €", "1.000 €"];
const DELIVERY = [
  { key: "print", value: "Zum Ausdrucken (PDF per E-Mail)" },
  { key: "post", value: "Per Post" },
  { key: "gift", value: "Edles Geschenkset" },
] as const;

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-[#8C8273] focus:border-ink focus:outline-none";
const label = "flex flex-col gap-1.5 text-[13px] font-medium text-ink";

export default function VoucherModal() {
  const { open, setOpen } = useVoucher();
  const { lang, t } = useLang();
  const v = t.voucher;
  const [status, setStatus] = useState<Status>("idle");
  const [recipient, setRecipient] = useState("");
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("500 €");
  const [custom, setCustom] = useState("");
  const [delivery, setDelivery] = useState<string>(DELIVERY[2].value);
  const firstField = useRef<HTMLInputElement>(null);

  function close() {
    setOpen(false);
    if (window.location.hash === "#gutschein") history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    setTimeout(() => firstField.current?.focus({ preventScroll: true }), 50);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open) setStatus((s) => (s === "sent" ? "idle" : s));
  }, [open]);

  if (!open) return null;

  const shownAmount = amount === "custom" ? (custom ? `${custom} €` : "…") : amount;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.set("betrag", amount === "custom" ? `${custom} € (eigener Betrag)` : amount);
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

  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-[14px] font-medium transition ${
      on ? "border-ink bg-ink text-cream" : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby="gutschein-titel">
      <button type="button" aria-label={v.close} onClick={close} className="absolute inset-0 cursor-default bg-ink/55" />
      <div className="relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-[26px] bg-cream shadow-[0_30px_80px_rgba(0,0,0,0.3)] md:max-h-[92vh] md:max-w-[980px] md:flex-row md:rounded-[28px]">
        <button
          type="button"
          onClick={close}
          aria-label={v.close}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-lg text-ink hover:border-ink"
        >
          ×
        </button>

        {/* Linke Seite: Text und Gutscheinkarte */}
        <div className="flex shrink-0 flex-col gap-3 bg-butter px-6 pb-6 pt-7 md:w-[360px] md:gap-5 md:overflow-y-auto md:px-9 md:py-10">
          <span className="mx-auto -mt-3 mb-1 h-1 w-10 rounded-full bg-[#D8CDB6] md:hidden" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ochre">{v.eyebrow}</span>
          <h2 id="gutschein-titel" className="pr-10 font-serif text-[30px] font-normal leading-[1.1] md:pr-0 md:text-[38px]">
            {v.titleA}
            <span className="marker">{v.titleB}</span>
          </h2>
          <p className="text-[14px] leading-relaxed text-muted md:text-[15px]">{v.intro}</p>
          <div className="mt-3 hidden rotate-[-3deg] flex-col gap-3.5 rounded-[18px] bg-sun p-5 shadow-[0_14px_30px_rgba(122,90,0,0.25)] md:flex" aria-hidden="true">
            <div className="flex items-center justify-between">
              <Logo size={36} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">{v.cardLabel}</span>
            </div>
            <span className="font-serif text-[21px] italic leading-snug">
              {v.cardFor} {recipient.trim() || v.cardName}
              <br />
              {destination.trim() || v.cardTrip}
            </span>
            <div className="flex items-end justify-between border-t-[1.5px] border-dashed border-ink/40 pt-3">
              <span className="text-[12px]">Reiseagentur Thiam</span>
              <span className="font-serif text-[26px] font-semibold">{shownAmount}</span>
            </div>
          </div>
        </div>

        {/* Rechte Seite: Formular */}
        <div className="overflow-y-auto px-6 pb-8 pt-6 md:flex-1 md:px-10 md:py-9">
          {status === "sent" ? (
            <div className="flex min-h-[320px] flex-col justify-center gap-3" role="status">
              <p className="font-serif text-4xl">{v.thanksTitle}</p>
              <p className="text-[16px] leading-relaxed text-muted">{v.thanksText}</p>
              <button type="button" onClick={close} className="mt-4 w-fit rounded-full border-[1.5px] border-ink px-6 py-3 font-medium">
                {v.close}
              </button>
            </div>
          ) : (
            <form name="gutschein" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="flex flex-col gap-5">
              <input type="hidden" name="form-name" value="gutschein" />
              <input type="hidden" name="sprache" value={lang} />
              <p className="hidden">
                <label>
                  {t.form.honeypot} <input name="bot-field" />
                </label>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  {v.recipient}
                  <input ref={firstField} className={field} name="empfaenger" required value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder={v.recipientPh} />
                </label>
                <label className={label}>
                  {v.destination}
                  <input className={field} name="reiseziel" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder={v.destinationPh} />
                </label>
              </div>

              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-[13px] font-medium">{v.amount}</legend>
                <div className="flex flex-wrap gap-2">
                  {AMOUNTS.map((a) => (
                    <label key={a} className={chip(amount === a)}>
                      <input type="radio" name="betrag_auswahl" value={a} checked={amount === a} onChange={() => setAmount(a)} className="sr-only" />
                      {a}
                    </label>
                  ))}
                  <label className={chip(amount === "custom")}>
                    <input type="radio" name="betrag_auswahl" value="custom" checked={amount === "custom"} onChange={() => setAmount("custom")} className="sr-only" />
                    {v.custom}
                  </label>
                </div>
                {amount === "custom" && (
                  <input className={`${field} mt-1 sm:max-w-[220px]`} type="text" required inputMode="numeric" pattern="[0-9.]*" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder={v.customPh} aria-label={v.customPh} />
                )}
                <input type="hidden" name="betrag" value={shownAmount} />
              </fieldset>

              <fieldset>
                <legend className="mb-2 text-[13px] font-medium">{v.delivery}</legend>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {DELIVERY.map((d) => {
                    const on = delivery === d.value;
                    const title = v[`${d.key}_t` as const];
                    const sub = v[`${d.key}_s` as const];
                    return (
                      <label key={d.key} className={`relative flex cursor-pointer gap-3 rounded-[14px] border-[1.5px] p-3.5 transition sm:flex-col sm:gap-1 ${on ? "border-ink bg-butter" : "border-line bg-white hover:border-ink"}`}>
                        {d.key === "gift" && (
                          <span className="absolute -top-2.5 right-3 rounded-full bg-sun px-2.5 py-0.5 text-[11px] font-semibold">{v.badge}</span>
                        )}
                        <input type="radio" name="versand" value={d.value} checked={on} onChange={() => setDelivery(d.value)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#2B2620]" />
                        <span className="flex flex-col gap-0.5">
                          <span className="text-[14px] font-semibold sm:mt-1.5">{title}</span>
                          <span className="text-[12px] leading-snug text-[#6B6255]">{sub}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <label className={label}>
                {v.dedication}
                <textarea className={field} name="widmung" rows={2} placeholder={v.dedicationPh} />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  {v.yourName}
                  <input className={field} name="name" required autoComplete="name" />
                </label>
                <label className={label}>
                  {v.contact}
                  <input className={field} name="kontakt" required autoComplete="email" />
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button type="submit" disabled={status === "sending"} className="whitespace-nowrap rounded-full bg-sun px-7 py-4 font-semibold text-ink transition hover:brightness-95 disabled:opacity-60">
                  {status === "sending" ? v.sending : v.submit}
                </button>
                <p className="text-[12px] leading-snug text-[#6B6255]">
                  {v.note}{" "}
                  <Link to="/datenschutz" onClick={close} className="underline">
                    {t.form.privacyLink}
                  </Link>
                </p>
              </div>
              {status === "error" && (
                <p role="alert" className="text-sm text-[#A33A1F]">
                  {v.error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
