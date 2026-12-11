import { ReactNode } from "react";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="mb-10 font-serif text-4xl font-normal md:text-5xl">{title}</h1>
      <div className="flex flex-col gap-8 text-[16px] leading-relaxed text-muted [&_a]:text-ochre [&_a]:underline [&_h2]:mb-2 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink [&_p+p]:mt-3">
        {children}
      </div>
    </article>
  );
}
