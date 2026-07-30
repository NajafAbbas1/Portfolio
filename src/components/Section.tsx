import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export default function Section({ id, title, eyebrow, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-white/5 py-20">
      <div className="mx-auto w-full max-w-5xl px-6">
        <header className="mb-10">
          {eyebrow && (
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent-400">
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}
