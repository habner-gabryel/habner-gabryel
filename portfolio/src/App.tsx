import { FloatingPill } from './components/FloatingPill';
import { ProjectCard } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';
import { StarIcon } from './components/StarIcon';

const projects = [
  {
    number: "01",
    title: "SISTEMA DE GESTÃO",
    category: "FULL STACK",
    description: "Plataforma completa para gestão de processos internos com dashboard em tempo real e relatórios automatizados.",
    image: "https://picsum.photos/seed/project1/600/400",
    highlight: true,
  },
  {
    number: "02",
    title: "E-COMMERCE MODERNO",
    category: "REACT / NODE",
    description: "Loja virtual com carrinho inteligente, pagamentos integrados e painel administrativo responsivo.",
    image: "https://picsum.photos/seed/project2/600/400",
  },
  {
    number: "03",
    title: "APP DE TAREFAS",
    category: "REACT NATIVE",
    description: "Aplicativo móvel multiplataforma para produtividade com sincronização offline e notificações.",
    image: "https://picsum.photos/seed/project3/600/400",
  },
];

const experience = [
  { period: "2023-ATUAL", title: "SENIOR DEVELOPER", subtitle: "TechCorp Solutions — Liderança técnica e arquitetura" },
  { period: "2021-2023", title: "FULL STACK DEVELOPER", subtitle: "StartupXYZ — Produtos SaaS e APIs escaláveis" },
  { period: "2019-2021", title: "FRONTEND DEVELOPER", subtitle: "Agência Digital — Interfaces e sistemas web" },
];

const education = [
  { period: "2017-2019", title: "MESTRADO EM COMPUTAÇÃO", subtitle: "Universidade Federal — IA e Machine Learning" },
  { period: "2013-2017", title: "BACHARELADO EM SISTEMAS", subtitle: "Instituto Tecnológico — Engenharia de Software" },
];

const skills = [
  "React", "TypeScript", "Node.js", "PostgreSQL",
  "Docker", "AWS", "GraphQL", "Testing",
  "Git", "CI/CD", "REST APIs", "Performance",
];

const softSkills = [
  "Liderança Técnica", "Comunicação", "Mentoria",
  "Resolução de Problemas", "Trabalho em Equipe",
];

function App() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen bg-neutral-cream flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-5" />
        <div className="absolute inset-0 bg-noise" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="font-display text-[12vw] md:text-[15vw] uppercase tracking-tighter text-outline-yellow leading-none">
            PORTFOLIO
          </h1>
        </div>

        <nav className="absolute top-6 left-6 right-6 z-10 flex justify-between items-center px-6 py-4">
          <span className="font-display text-xl text-neutral-ink">PORTFOLIO</span>
          <div className="flex gap-4 font-mono text-sm">
            <a href="#sobre" className="text-neutral-ink/60 hover:text-brand-neon transition-colors">SOBRE</a>
            <a href="#projetos" className="text-neutral-ink/60 hover:text-brand-neon transition-colors">PROJETOS</a>
            <a href="#curriculo" className="text-neutral-ink/60 hover:text-brand-neon transition-colors">CURRÍCULO</a>
            <a href="#contato" className="text-neutral-ink/60 hover:text-brand-neon transition-colors">CONTATO</a>
          </div>
        </nav>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl italic text-neutral-ink/80 mb-6 leading-relaxed">
              Olá, sou <span className="font-display text-brand-yellow">Desenvolvedor Full Stack</span> apaixonado por criar
              soluções elegantes para problemas complexos.
            </p>
            <p className="font-sans text-lg text-neutral-ink/60 mb-8 max-w-xl leading-relaxed">
              Especializado em React, TypeScript e Node.js. Transformo ideias em produtos digitais escaláveis
              com foco em performance, acessibilidade e experiência do usuário.
            </p>
            <div className="flex flex-wrap gap-4">
              <FloatingPill color="yellow">VER PROJETOS</FloatingPill>
              <FloatingPill color="lemon">CONTATO</FloatingPill>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-end gap-6">
            <div className="relative w-full max-w-md aspect-square bg-brand-forest shadow-brutal">
              <div className="absolute inset-0 bg-neutral-ink/10" />
              <div className="relative z-10 p-8 flex flex-col justify-between h-full">
                <div className="flex justify-between">
                  <FloatingPill color="neon" className="text-xs">BRASIL</FloatingPill>
                  <FloatingPill color="crimson" className="text-xs">DISPONÍVEL</FloatingPill>
                </div>
                <div className="text-right">
                  <p className="font-display text-4xl text-neutral-cream">2024</p>
                  <p className="font-mono text-xs text-brand-neon">ANO DE INÍCIO</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-16 rounded-full bg-brand-yellow flex items-center justify-center shadow-brutal animate-bounce">
              <svg className="w-6 h-6 text-neutral-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="relative bg-brand-forest text-neutral-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] opacity-5" />
        <div className="absolute inset-0 bg-noise" />
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">01 — QUEM SOU</span>
            <h2 className="font-display uppercase tracking-tighter text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8">
              DESENVOLVEDOR
              <br />
              <span className="text-brand-neon">FULL STACK</span>
            </h2>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="bg-neutral-cream text-neutral-ink p-8 md:p-12 shadow-brutal">
              <p className="font-sans text-lg leading-relaxed mb-6">
                Com mais de 5 anos de experiência, atuo no desenvolvimento de aplicações web e móveis
                escaláveis. Minha stack principal inclui React, TypeScript, Node.js e PostgreSQL,
                com forte background em arquitetura de software, testes automatizados e DevOps.
              </p>
              <p className="font-sans text-lg leading-relaxed mb-6">
                Acredito em código limpo, documentação viva e processos ágeis. Já liderei times
                multidisciplinares, mentorei desenvolvedores júnior e entreguei produtos que
                impactam milhares de usuários diariamente.
              </p>
              <div className="flex flex-wrap gap-3">
                <FloatingPill color="yellow">REACT</FloatingPill>
                <FloatingPill color="lemon">TYPESCRIPT</FloatingPill>
                <FloatingPill color="neon">NODE.JS</FloatingPill>
                <FloatingPill color="crimson">POSTGRESQL</FloatingPill>
                <FloatingPill color="yellow">DOCKER</FloatingPill>
                <FloatingPill color="lemon">AWS</FloatingPill>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="relative bg-neutral-ink text-neutral-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-10" />
        <div className="absolute inset-0 bg-noise" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">02 — TRABALHOS SELECIONADOS</span>
            <h2 className="font-display uppercase tracking-tighter text-5xl md:text-7xl lg:text-8xl leading-[0.9]">
              PROJETOS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CURRÍCULO / SKILLS */}
      <section id="curriculo" className="relative bg-brand-forest text-neutral-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] opacity-5" />
        <div className="absolute inset-0 bg-noise" />
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          {/* LEFT: EXPERIENCE & EDUCATION */}
          <div className="lg:col-span-7">
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">03 — EXPERIÊNCIA</span>
            <h2 className="font-display uppercase tracking-tighter text-4xl md:text-6xl leading-[0.9] mb-12">
              TRAJETÓRIA
            </h2>

            <div className="mb-16">
              {experience.map((item, index) => (
                <TimelineItem
                  key={index}
                  period={item.period}
                  title={item.title}
                  subtitle={item.subtitle}
                  accentColor="yellow"
                />
              ))}
            </div>

            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">04 — EDUCAÇÃO</span>
            <div className="space-y-8">
              {education.map((item, index) => (
                <TimelineItem
                  key={index}
                  period={item.period}
                  title={item.title}
                  subtitle={item.subtitle}
                  accentColor="crimson"
                />
              ))}
            </div>

            {/* HIGHLIGHT CARD */}
            <div className="mt-16 bg-brand-yellow text-neutral-ink p-8 md:p-12 shadow-brutal-yellow">
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-6">
                STACK PRINCIPAL
              </h3>
              <div className="flex flex-wrap gap-3">
                {["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS", "GraphQL", "Kubernetes"].map((skill, i) => (
                  <span key={i} className="inline-flex items-center px-4 py-2 bg-neutral-ink text-brand-lemon rounded-full text-xs font-mono font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: SKILLS */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h1 className="font-display text-[8vw] md:text-[10vw] uppercase tracking-tighter text-outline-yellow leading-none">
                RESUME
              </h1>
            </div>

            <div className="relative z-10 space-y-8">
              <div>
                <h3 className="font-display text-xl uppercase tracking-wide mb-6 text-brand-yellow">TECH SKILLS</h3>
                <div className="grid grid-cols-3 gap-3">
                  {skills.map((skill, i) => (
                    <div key={i} className="bg-neutral-cream text-neutral-ink font-bold rounded p-4 text-center font-mono text-sm">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl uppercase tracking-wide mb-6 text-brand-yellow">SOFT SKILLS</h3>
                <div className="flex flex-wrap gap-3">
                  {softSkills.map((skill, i) => (
                    <span key={i} className="inline-flex items-center px-4 py-2 bg-neutral-ink text-brand-neon border border-brand-neon/30 rounded-full text-xs font-mono font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="relative bg-brand-crimson text-neutral-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-10" />
        <div className="absolute inset-0 bg-noise" />
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">05 — VAMOS CRIAR</span>
            <h2 className="font-display uppercase tracking-tighter text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8">
              CONTATO
            </h2>
            <p className="font-sans text-lg text-neutral-cream/80 leading-relaxed mb-12 max-w-xl">
              Está procurando um desenvolvedor para seu próximo projeto? Tem uma ideia que quer tirar do papel?
              Vamos conversar e criar algo incrível juntos.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:dev@exemplo.com" className="inline-flex items-center px-8 py-4 bg-brand-yellow text-neutral-ink font-mono font-medium rounded-full shadow-brutal hover:bg-brand-lemon transition-colors">
                EMAIL
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 border-2 border-neutral-cream text-neutral-cream font-mono font-medium rounded-full hover:bg-neutral-cream/10 transition-colors">
                GITHUB
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 border-2 border-neutral-cream text-neutral-cream font-mono font-medium rounded-full hover:bg-neutral-cream/10 transition-colors">
                LINKEDIN
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand-yellow text-neutral-ink p-8 md:p-12 shadow-brutal-yellow relative overflow-hidden">
              <StarIcon className="absolute top-6 right-6 w-24 h-24 text-brand-crimson/30 rotate-45" />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-4 relative z-10">
                VAMOS CRIAR
                <br />
                ALGO INCÍVEL
              </h3>
              <p className="font-sans text-lg text-neutral-ink/80 relative z-10">
                Disponível para freelance, tempo integral e consultoria.
                <br />
                <span className="font-mono text-sm text-brand-crimson">dev@exemplo.com</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-ink text-neutral-cream/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs">2024 PORTFOLIO — BUILT WITH REACT + TAILWIND</p>
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="text-brand-neon">✦</span>
            <span>DADOS PROVISÓRIOS</span>
            <span className="text-brand-crimson">✦</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
