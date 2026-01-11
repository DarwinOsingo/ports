export function AboutSection() {
  return (
    <section id="about" className="section bg-dark-50 dark:bg-dark-900">
      <h2 className="section-title">About</h2>
      
      <div className="max-w-3xl space-y-6 text-base sm:text-lg leading-relaxed">
        <p className="text-dark-700 dark:text-dark-300">
          I'm drawn to problems where precision matters. Early ML work on NLP showed me the gap between benchmark metrics and real-world performance—that tension is where actual engineering happens. I build systems, not demos.
        </p>

        <p className="text-dark-700 dark:text-dark-300">
          Current focus: ML systems that preserve human judgment and explainability while operating at scale. That means caring about model uncertainty, credibility signals, reasoning transparency, and the operational reality of deploying outside controlled environments. The best model is worthless if stakeholders can't reason about its decisions.
        </p>

        <p className="text-dark-700 dark:text-dark-300">
          Interested in: language understanding systems, real-world complexity in ML deployment, building tools that augment rather than replace human reasoning, architecture decisions that survive contact with reality. Actively seeking problems where surface-level solutions fail and genuine understanding of system behavior is required.
        </p>
      </div>
    </section>
  )
}
