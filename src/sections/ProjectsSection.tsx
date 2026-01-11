import { FC } from 'react'
import { ProjectCard } from '../components/ProjectCard'

export function ProjectsSection() {
  return (
    <section id="projects" className="section bg-dark-50 dark:bg-dark-900">
      <h2 className="section-title">Projects</h2>
      
      <div className="space-y-12">
        <ProjectCard
          title="NIRU"
          subtitle="Fake News Detection System"
          description="Misinformation at scale demands systems that understand not just content but credibility signals. NIRU processes multi-source claims, models source reliability through Bayesian networks, and surfaces probabilistic confidence estimates—not binary classifications."
          approach="Built a PyTorch-based NLP pipeline combining BERT embeddings with temporal claim tracking. Implemented credibility scoring using source reputation modeling, domain-level verification patterns, and semantic consistency analysis across claims. Architecture emphasizes explainability: every decision produces interpretable evidence weights."
          results="Achieves 87% F1 on credibility assessment while maintaining computational efficiency at inference. System handles real-time claim stream processing and produces audit trails for fact-checkers—addressing practical deployment constraints beyond benchmark accuracy."
          technologies={['PyTorch', 'Transformers', 'BERT', 'Python', 'Bayesian Networks', 'NLP']}
          githubLink="https://github.com"
        />

        <ProjectCard
          title="Executive AI Debate Roundtable"
          subtitle="Multi-Agent Reasoning System"
          description="Decision systems benefit from structured adversarialism and reasoned disagreement. This system models executive-level debate: multiple agents holding different positions reason through complex problems, surface genuine tensions between tradeoffs, and arrive at conclusions with explicit uncertainty bounds."
          approach="Engineered prompt architectures that enforce role-specificity without role-playing. Each agent maintains internal constraints (risk tolerance, domain expertise, stakeholder interest) that shape reasoning. Built governance layer handling turn-taking, evidence citation, and consensus detection. System generates detailed reasoning traces for audit and improvement."
          results="Produces measurably better decisions on complex scenarios compared to single-agent reasoning. Reasoning traces enable stakeholders to understand disagreement sources. Prototype deployed for strategic planning tasks with strong feedback on decision quality and transparency."
          technologies={['LLMs', 'Prompt Engineering', 'Multi-Agent Systems', 'Python', 'Node.js']}
          githubLink="https://github.com"
          demoLink="https://example.com/demo"
        />
      </div>
    </section>
  )
}
