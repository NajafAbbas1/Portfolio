import { profile, socials } from "../data/portfolio";
import { MailIcon, SocialIcon, WhatsappIcon } from "./Icons";
import Section from "./Section";

export default function Contact() {
  const whatsapp = socials.find((social) => social.icon === "whatsapp");

  return (
    <Section id="contact" eyebrow="06" title="Get in touch">
      <p className="max-w-2xl text-base leading-relaxed text-slate-400">
        I am open to internships, full-time roles and freelance work. The quickest way to reach me is
        WhatsApp, but email works just as well.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {whatsapp && (
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
          >
            <WhatsappIcon className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        )}
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:text-accent-400"
        >
          <MailIcon className="h-4 w-4" />
          {profile.email}
        </a>
      </div>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-accent-400 hover:text-accent-400"
            >
              <SocialIcon name={social.icon} />
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
