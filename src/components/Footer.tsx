import { Link } from "react-router-dom";
import { contact } from "../content";
import { useLang } from "../i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-[#6B6255] md:px-8">
      <span>
        © {new Date().getFullYear()} {contact.name} · {contact.street}, {contact.city}
      </span>
      <span className="flex gap-5">
        <Link to="/impressum" className="text-ochre hover:text-ink">{t.footer.imprint}</Link>
        <Link to="/datenschutz" className="text-ochre hover:text-ink">{t.footer.privacy}</Link>
      </span>
    </footer>
  );
}
