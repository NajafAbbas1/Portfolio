import { experience } from "../data/portfolio";
import Section from "./Section";

export default function ExperienceList() {
  return (
    <Section id="experience" eyebrow="02" title="Professional experience">
      <ol className="relative space-y-10 border-l border-white/10 pl-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full border-2 border-accent-500 bg-ink-950"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">
                {job.role}
                <span className="text-accent-400"> @ </span>
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p className="text-sm text-slate-500">
                {job.period}
                {job.location ? ` · ${job.location}` : ""}
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {job.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                  <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                  {highlight}
                </li>
              ))}
            </ul>
            {job.stack && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-ink-800/60 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
