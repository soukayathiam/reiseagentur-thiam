import { useEffect, useState } from "react";
import { whatsapp } from "../content";
import { useLang } from "../i18n";

const KEY = "wa-hinweis-geschlossen";

function WhatsAppIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.52 1.74 6.49L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.96-.54-5.67-1.56l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.77 10.77 0 0 1 5.24 16c0-5.95 4.85-10.8 10.8-10.8 5.94 0 10.77 4.85 10.77 10.8 0 5.96-4.83 10.8-10.77 10.8Zm5.92-8.08c-.32-.16-1.91-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.33-.83 1.05-1.02 1.27-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.23-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.33-1.13 1.1-1.13 2.69 0 1.58 1.16 3.12 1.32 3.33.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.91-.78 2.18-1.53.27-.76.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [hint, setHint] = useState(false);
  const { t, waLink } = useLang();

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* Speicher nicht verfügbar: Hinweis trotzdem zeigen */
    }
    if (closed) return;
    const t = setTimeout(() => setHint(true), 4000);
    return () => clearTimeout(t);
  }, []);

  function closeHint() {
    setHint(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* egal */
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-end gap-3 md:bottom-7 md:right-7">
      {hint && (
        <div className="relative mb-2 max-w-[230px] rounded-2xl bg-cream px-4 py-3 text-sm leading-snug text-ink shadow-[0_10px_30px_rgba(43,38,32,0.18)]" role="status">
          <button
            type="button"
            onClick={closeHint}
            aria-label={t.waHint.close}
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs text-cream"
          >
            ×
          </button>
          <span className="font-semibold">{t.waHint.title}</span>
          <br />
          {t.waHint.text}
        </div>
      )}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeHint}
        aria-label={`${t.waHint.aria} (${whatsapp.display})`}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] no-underline shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition hover:scale-105"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
