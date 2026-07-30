import { skills } from "../data/portfolio";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="05" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.group} className="rounded-xl border border-white/10 bg-ink-900/60 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-400">
              {group.group}
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
