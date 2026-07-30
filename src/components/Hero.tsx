import { profile, socials } from "../data/portfolio";
import { DownloadIcon, SocialIcon, WhatsappIcon } from "./Icons";

export default function Hero() {
  const whatsapp = socials.find((social) => social.icon === "whatsapp");

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent-500/20 blur-3xl"
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-start gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent-400">
            {profile.location} · Available for work
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">{profile.headline}</p>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {whatsapp && (
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
              >
                <WhatsappIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
            )}
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:text-accent-400"
            >
              View projects
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:text-accent-400"
              >
                <DownloadIcon />
                Resume
              </a>
            )}
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-4">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-ink-800/60 text-slate-300 transition-colors hover:border-accent-400 hover:text-accent-400"
                >
                  <SocialIcon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {profile.avatarUrl && (
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="h-48 w-48 shrink-0 rounded-full border border-white/10 object-cover shadow-2xl sm:h-60 sm:w-60"
          />
        )}
      </div>
    </section>
  );
}
