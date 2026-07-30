import { education } from "../data/portfolio";
import Section from "./Section";

export default function EducationList() {
  return (
    <Section id="education" eyebrow="03" title="Education">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item) => (
          <article
            key={`${item.institution}-${item.degree}`}
            className="rounded-xl border border-white/10 bg-ink-900/60 p-6 transition-colors hover:border-accent-500/50"
          >
            <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
            <p className="mt-1 text-sm text-slate-300">{item.institution}</p>
            <p className="mt-1 text-sm text-slate-500">{item.period}</p>
            {item.details && (
              <ul className="mt-4 space-y-2">
                {item.details.map((detail) => (
                  <li key={detail} className="text-sm leading-relaxed text-slate-400">
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
