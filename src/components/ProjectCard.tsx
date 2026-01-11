interface ProjectProps {
  title: string
  subtitle: string
  description: string
  approach: string
  results: string
  technologies: string[]
  githubLink: string
  demoLink?: string
}

export function ProjectCard({
  title,
  subtitle,
  description,
  approach,
  results,
  technologies,
  githubLink,
  demoLink,
}: ProjectProps) {
  return (
    <article className="fade-in border border-dark-200 dark:border-dark-800 rounded-lg p-6 sm:p-8 md:p-10 bg-white dark:bg-dark-900">
      <div className="mb-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-dark-950 dark:text-dark-50 mb-2">
          {title}
        </h3>
        <p className="text-lg text-dark-600 dark:text-dark-400 font-semibold">
          {subtitle}
        </p>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <h4 className="font-semibold text-dark-900 dark:text-dark-100 mb-2 text-sm uppercase tracking-wide">Problem</h4>
          <p className="text-dark-700 dark:text-dark-300 leading-relaxed text-base">
            {description}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-dark-900 dark:text-dark-100 mb-2 text-sm uppercase tracking-wide">Approach</h4>
          <p className="text-dark-700 dark:text-dark-300 leading-relaxed text-base">
            {approach}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-dark-900 dark:text-dark-100 mb-2 text-sm uppercase tracking-wide">Results</h4>
          <p className="text-dark-700 dark:text-dark-300 leading-relaxed text-base">
            {results}
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h4 className="font-semibold text-dark-900 dark:text-dark-100 mb-3 text-sm uppercase tracking-wide">Technologies</h4>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 sm:gap-4">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary"
        >
          View on GitHub
        </a>
        {demoLink && (
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary"
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  )
}
