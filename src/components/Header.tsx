import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { brand, contact, whatsapp } from "../content";

const nav = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ueber", label: "Über uns" },
  { href: "/#kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-ink no-underline" onClick={() => setOpen(false)}>
          <Logo size={44} />
          <span className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em] md:text-[22px]">{brand}</span>
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] md:flex" aria-label="Hauptnavigation">
          {nav.map((n) => (
            <Link key={n.href} to={n.href} className="text-ink no-underline hover:underline">
              {n.label}
            </Link>
          ))}
          <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-3 font-medium text-cream no-underline hover:bg-black">
            WhatsApp schreiben
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink md:hidden"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line/60 px-5 pb-6 pt-2 md:hidden" aria-label="Mobile Navigation">
          {nav.map((n) => (
            <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-ink no-underline">
              {n.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-ink px-5 py-3 font-medium text-cream no-underline">
              WhatsApp schreiben
            </a>
            <a href={contact.phoneHref} className="inline-block rounded-full border border-ink px-5 py-3 font-medium text-ink no-underline">
              Anrufen
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
