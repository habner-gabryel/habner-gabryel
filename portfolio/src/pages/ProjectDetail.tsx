import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { FloatingPill } from '../components/FloatingPill';

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <section className="relative bg-neutral-cream text-neutral-ink py-20 lg:py-32 min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tight mb-6 text-brand-crimson">
            404
          </h1>
          <p className="font-sans text-lg text-neutral-ink/60 mb-8">Projeto não encontrado</p>
          <Link to="/projetos" className="inline-flex items-center px-8 py-4 bg-brand-yellow text-neutral-ink font-mono font-medium rounded-full shadow-brutal hover:bg-brand-lemon transition-colors">
            VOLTAR AOS PROJETOS
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="relative bg-neutral-cream text-neutral-ink">
      {/* Hero Banner */}
      <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-5 z-10" />
        <div className="absolute inset-0 bg-noise z-10" />
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15" style={{ backgroundImage: `url(${project.image})` }} />
        
        <div className="relative z-20 max-w-6xl mx-auto px-6 pb-16 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <FloatingPill color="yellow">{project.number}</FloatingPill>
            <FloatingPill color="lemon">{project.category}</FloatingPill>
            {project.highlight && <FloatingPill color="crimson">DESTAQUE</FloatingPill>}
          </div>
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[0.9] mb-6">
            {project.title}
          </h1>
          
          <p className="font-sans text-lg md:text-xl text-neutral-ink/70 max-w-3xl leading-relaxed mb-8">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-yellow text-neutral-ink font-mono font-medium rounded-full shadow-brutal hover:bg-brand-lemon transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                GITHUB
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-neutral-ink text-neutral-ink font-mono font-medium rounded-full hover:bg-neutral-ink/5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                DEMO
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Full Description */}
      <section className="relative bg-neutral-cream text-neutral-ink py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-6 text-brand-crimson">
              SOBRE O PROJETO
            </h2>
            <div className="font-sans text-lg leading-relaxed space-y-6 text-neutral-ink/80">
              <p>{project.fullDescription}</p>
            </div>

            {/* Key Features */}
            <div className="mt-16">
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight mb-6 text-brand-crimson">
                PRINCIPAIS FUNCIONALIDADES
              </h3>
              <ul className="space-y-3">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4 p-4 bg-brand-yellow/10 border border-brand-yellow/20 rounded-lg">
                    <span className="font-mono text-brand-crimson text-lg mt-1 flex-shrink-0">→</span>
                    <span className="font-sans text-neutral-ink">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stacks */}
            <div className="mt-16">
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight mb-6 text-brand-crimson">
                TECNOLOGIAS & STACK
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.stacks.map((stack, idx) => (
                  <FloatingPill key={idx} color={idx % 4 === 0 ? "yellow" : idx % 4 === 1 ? "lemon" : idx % 4 === 2 ? "neon" : "crimson"} className="text-xs">
                    {stack}
                  </FloatingPill>
                ))}
              </div>
            </div>
          </div>

          {/* Screenshots */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-brand-crimson">
              INTERFACE & TEMPLATES
            </h3>
            <div className="space-y-6">
              {project.screenshots.map((screenshot, idx) => (
                <div key={idx} className="group">
                  <div className="relative aspect-video bg-neutral-muted overflow-hidden shadow-brutal border border-neutral-cream/15">
                    <img
                      src={screenshot.url}
                      alt={screenshot.title}
                      className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500"
                    />
                  </div>
                  <div className="mt-3">
                    <h4 className="font-display text-sm md:text-base uppercase tracking-wide text-neutral-ink">{screenshot.title}</h4>
                    <p className="font-sans text-xs text-neutral-ink/60">{screenshot.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Design */}
      {project.architectureAndDesign.length > 0 && (
        <section className="relative bg-brand-forest text-neutral-cream py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] opacity-5" />
          <div className="absolute inset-0 bg-noise" />
          <div className="relative max-w-6xl mx-auto px-6">
            <h2 className="font-display text-3xl md:text-5xl uppercase tracking-tight mb-12 text-brand-neon">
              ARQUITETURA & ESCOLHAS DE DESIGN
            </h2>
            <div className="space-y-8">
              {project.architectureAndDesign.map((item, idx) => (
                <div key={idx} className="bg-neutral-cream text-neutral-ink p-8 md:p-10 shadow-brutal rounded-none border border-neutral-ink">
                  <h3 className="font-display text-xl md:text-2xl uppercase tracking-tight mb-4 text-brand-crimson">
                    {item.title}
                  </h3>
                  <p className="font-sans text-lg leading-relaxed text-neutral-ink/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation Footer */}
      <footer className="bg-neutral-ink text-neutral-cream/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <Link
            to="/projetos"
            className="inline-flex items-center gap-2 font-mono text-sm text-brand-neon hover:text-brand-lemon transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
            VOLTAR AOS PROJETOS
          </Link>
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="text-brand-neon">✦</span>
            <span>{project.number} — {project.title}</span>
            <span className="text-brand-crimson">✦</span>
          </div>
        </div>
      </footer>
    </article>
  );
}
