import { ReactNode } from "react";
import { useLang } from "../i18n";

// Rechtstexte bleiben auf Deutsch. In anderen Sprachen erscheint oben ein Hinweis,
// dass nur die deutsche Fassung verbindlich ist.
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { lang, t } = useLang();
  return (
    <article lang="de" className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      {lang !== "de" && (
        <p lang={lang} role="note" className="mb-10 rounded-2xl border-l-4 border-sun bg-butter px-5 py-4 text-[15px] leading-relaxed text-ink">
          {t.legalNotice}
        </p>
      )}
      <h1 className="mb-10 font-serif text-4xl font-normal md:text-5xl">{title}</h1>
      <div className="flex flex-col gap-8 text-[16px] leading-relaxed text-muted [&_a]:text-ochre [&_a]:underline [&_h2]:mb-2 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink [&_p+p]:mt-3">
        {children}
      </div>
    </article>
  );
}
