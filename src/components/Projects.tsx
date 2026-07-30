import { projects } from "../data/portfolio";
import { ExternalLinkIcon, GithubIcon } from "./Icons";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className={`flex flex-col rounded-xl border border-white/10 bg-ink-900/60 p-6 transition-colors hover:border-accent-500/50 ${
              project.featured ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              <div className="flex items-center gap-3 text-slate-400">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.name} source code`}
                    className="transition-colors hover:text-accent-400"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.name} live demo`}
                    className="transition-colors hover:text-accent-400"
                  >
                    <ExternalLinkIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/10 bg-ink-800/60 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
