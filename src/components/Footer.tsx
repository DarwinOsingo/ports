export function Footer() {
  return (
    <footer className="border-t border-dark-200 dark:border-dark-800 bg-dark-50 dark:bg-dark-900 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-dark-950 dark:text-dark-50 mb-4 text-sm uppercase tracking-wide">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:darwin@example.com" className="link-primary text-sm">
                  darwin@example.com
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="link-primary text-sm">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="link-primary text-sm">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-dark-950 dark:text-dark-50 mb-4 text-sm uppercase tracking-wide">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="link-primary text-sm">
                  Resume / CV
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-dark-950 dark:text-dark-50 mb-4 text-sm uppercase tracking-wide">Stack</h3>
            <p className="text-xs sm:text-sm text-dark-600 dark:text-dark-400">
              Built with React, Tailwind CSS, and deployed to modern infrastructure.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs sm:text-sm text-dark-500 dark:text-dark-500">
            © {new Date().getFullYear()} Darwin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
