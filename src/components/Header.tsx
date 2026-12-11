import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { brand, contact } from "../content";
import { LanguageSwitch, useLang } from "../i18n";
import { useVoucher } from "../voucher";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { t, waLink } = useLang();
  const voucher = useVoucher();
  const nav = [
    { href: "/#leistungen", label: t.nav.services },
    { href: "/#ueber", label: t.nav.about },
    { href: "/#kontakt", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-ink no-underline" onClick={() => setOpen(false)}>
          <Logo size={44} />
          <span className="whitespace-nowrap font-serif text-xl font-semibold leading-tight tracking-[-0.01em] md:text-[22px]">{brand}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] xl:flex" aria-label={t.mainNav}>
          {nav.map((n) => (
            <Link key={n.href} to={n.href} className="whitespace-nowrap text-ink no-underline hover:underline">
              {n.label}
            </Link>
          ))}
          <button type="button" onClick={() => voucher.setOpen(true)} className="whitespace-nowrap text-ink hover:underline">
            {t.nav.voucher}
          </button>
          <LanguageSwitch />
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap rounded-full bg-ink px-5 py-3 font-medium text-cream no-underline hover:bg-black">
            {t.whatsappCta}
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink xl:hidden"
          aria-label={open ? t.menuClose : t.menuOpen}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line/60 px-5 pb-6 pt-4 xl:hidden" aria-label={t.mobileNav}>
          <LanguageSwitch className="mb-2 w-fit" />
          {nav.map((n) => (
            <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-ink no-underline">
              {n.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              voucher.setOpen(true);
            }}
            className="block w-full py-3 text-left text-lg text-ink"
          >
            {t.nav.voucher}
          </button>
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-ink px-5 py-3 font-medium text-cream no-underline">
              {t.whatsappCta}
            </a>
            <a href={contact.phoneHref} className="inline-block rounded-full border border-ink px-5 py-3 font-medium text-ink no-underline">
              {t.call}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
