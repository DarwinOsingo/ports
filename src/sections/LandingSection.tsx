export function LandingSection() {
  return (
    <section id="landing" className="min-h-screen flex items-center justify-center px-4 md:px-8 py-16">
      <div className="max-w-4xl mx-auto text-center fade-in">
        <h1 className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-bold text-dark-950 dark:text-dark-50 mb-4 sm:mb-6 tracking-tight">
          Darwin
        </h1>
        
        <p className="text-xl sm:text-2xl md:text-3xl text-dark-700 dark:text-dark-300 font-semibold mb-6 sm:mb-8">
          Machine Learning Engineer | NLP & Applied ML Systems
        </p>
        
        <p className="text-base sm:text-lg md:text-xl text-dark-600 dark:text-dark-400 max-w-2xl mx-auto leading-relaxed mb-10 sm:mb-12">
          Building systems that reason about language and information at scale. 
          Focused on real-world complexity, architecture decisions, and problems that matter.
        </p>

        <div className="flex justify-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center text-sm font-medium px-6 py-3 bg-dark-900 dark:bg-dark-50 text-dark-50 dark:text-dark-950 rounded hover:bg-dark-800 dark:hover:bg-dark-100 transition-colors"
          >
            View Projects
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>

        <div className="mt-12 sm:mt-16 flex justify-center">
          <svg className="w-6 h-6 text-dark-400 dark:text-dark-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
