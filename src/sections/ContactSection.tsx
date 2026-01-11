export function ContactSection() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Get in Touch</h2>
      
      <div className="max-w-3xl">
        <p className="text-base sm:text-lg text-dark-700 dark:text-dark-300 mb-10 leading-relaxed">
          Open to ML engineering roles, technical collaboration, and conversations about systems that matter. 
          Direct communication preferred.
        </p>

        <div className="space-y-8 mb-12">
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-3 text-sm uppercase tracking-wide">Email</h3>
            <a href="mailto:darwin@example.com" className="link-primary text-base sm:text-lg">
              darwin@example.com
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-3 text-sm uppercase tracking-wide">Professional Profiles</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="link-primary text-base sm:text-lg">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="link-primary text-base sm:text-lg">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-3 text-sm uppercase tracking-wide">Resume</h3>
            <a href="/resume.pdf" download className="inline-flex items-center button-secondary">
              Download CV / Resume
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </div>

        <div className="border-t border-dark-200 dark:border-dark-800 pt-10">
          <p className="text-sm sm:text-base text-dark-600 dark:text-dark-400">
            Looking for engineers and researchers working on hard problems in ML systems, language understanding, and building tools that matter.
          </p>
        </div>
      </div>
    </section>
  )
}
