export function StackSection() {
  return (
    <section id="stack" className="section">
      <h2 className="section-title">Technical Foundation</h2>
      
      <div className="max-w-3xl space-y-6 text-base sm:text-lg leading-relaxed">
        <p className="text-dark-700 dark:text-dark-300">
          I started with full-stack fundamentals—Python and JavaScript, databases and APIs—and built from there. That foundation still matters: clean architecture, pragmatic infrastructure choices, and understanding tradeoffs across the stack inform better ML systems.
        </p>

        <p className="text-dark-700 dark:text-dark-300">
          Current focus is on language models, NLP systems, and applied ML at scale. Primary toolkit: <span className="font-semibold text-dark-900 dark:text-dark-100">Python, PyTorch, Transformers, and the standard NLP stack</span>. For systems and infrastructure: <span className="font-semibold text-dark-900 dark:text-dark-100">Node.js, React, PostgreSQL, and modern deployment patterns</span>. Comfortable moving between domains—I think in systems, not tools.
        </p>

        <p className="text-dark-700 dark:text-dark-300">
          Learning direction: reducing gap between research and production. Interested in model interpretability, scaling efficient inference, and building systems where humans and models reason together effectively. Deep focus on problems where getting it wrong has real costs.
        </p>

        <div className="mt-10 pt-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs sm:text-sm text-dark-600 dark:text-dark-400 mb-4 font-semibold uppercase tracking-wide">
            Core Technologies
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {['Python', 'PyTorch', 'Transformers', 'BERT', 'LLMs', 'React', 'Node.js', 'PostgreSQL', 'NLP', 'ML Systems', 'Prompt Engineering', 'Bayesian Methods'].map((tech) => (
              <span key={tech} className="tech-tag text-xs sm:text-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
