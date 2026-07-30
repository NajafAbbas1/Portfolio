import { profile } from "../data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="01" title="About me">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-slate-400">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="space-y-4 rounded-xl border border-white/10 bg-ink-900/60 p-6 text-sm">
          <div>
            <dt className="text-slate-500">Location</dt>
            <dd className="font-medium text-slate-200">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd>
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-accent-400 hover:underline"
              >
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Role</dt>
            <dd className="font-medium text-slate-200">{profile.headline}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
