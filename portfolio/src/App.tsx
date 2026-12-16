import { FloatingPill } from './components/FloatingPill';
import { ProjectCard } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';
import { StarIcon } from './components/StarIcon';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const projects = [
  {
    id: "coletor-requisitos",
    number: "01",
    title: "COLETOR DE REQUISITOS",
    category: "REACT / TYPESCRIPT / VITE",
    description: "Aplicação para registrar e organizar requisitos de software em estrutura hierárquica Cliente → Aplicação → Funcionalidade. Exporta JSON/PDF, breadcrumbs, tutoriais, persistência local. Projeto ADA UTFPR.",
    image: "https://picsum.photos/seed/coletor-requisitos/600/400",
    highlight: true,
    link: "https://github.com/adaejbr/coletor-requisitos-software",
  },
  {
    id: "caca-tesouro",
    number: "02",
    title: "CAÇA AO TESOURO DASHBOARD",
    category: "REACT 19 / TYPESCRIPT / FIREBASE / TAILWIND v4",
    description: "Dashboard admin + página pública QR para caça ao tesouro real no campus universitário. Três EJs, tempo real via Firestore, QR codes SVG, ranking equipes, memes com áudio, tema visual 'Mar & Pergaminho'.",
    image: "https://picsum.photos/seed/caca-tesouro/600/400",
    highlight: true,
    link: "https://github.com/habner-gabryel/caca-ao-tesouro-dashboard",
  },
  {
    id: "mapa-disponibilidade",
    number: "03",
    title: "MAPA DISPONIBILIDADE SEMANAL",
    category: "REACT / TYPESCRIPT / FIREBASE / VITE",
    description: "Ferramenta para coordenação de agendas da equipe ADA. Registro de disponibilidade, cálculo automático de melhores slots, sincronização tempo real via Firestore, deploy GitHub Pages.",
    image: "https://picsum.photos/seed/mapa-disponibilidade/600/400",
    link: "https://github.com/adaejbr/mapa-disponibilidade-semanal-ada",
  },
  {
    id: "sistema-gestao-legado",
    number: "04",
    title: "SISTEMA DE GESTÃO LEGADO",
    category: "JAVA / SPRING BOOT / MYSQL",
    description: "Migração de sistema web legado para arquitetura moderna com Java 8, Spring Boot e MySQL. Ganhos expressivos de performance e responsividade mobile.",
    image: "https://picsum.photos/seed/project1/600/400",
  },
  {
    id: "sistema-rastreabilidade",
    number: "05",
    title: "SISTEMA DE RASTREABILIDADE",
    category: "PHP / LARAVEL / MYSQL",
    description: "Sistema de rastreamento de doenças para indústria frigorífica, construído do zero. Reduziu perdas operacionais e eliminou conflitos de reserva.",
    image: "https://picsum.photos/seed/project2/600/400",
  },
  {
    id: "controle-frota",
    number: "06",
    title: "CONTROLE DE FROTA",
    category: "PHP / LARAVEL / JAVASCRIPT",
    description: "Sistema de controle de veículos e reservas de frota. Gerencia quilometragem, reservas e manutenção da frota corporativa.",
    image: "https://picsum.photos/seed/project3/600/400",
  },
  {
    id: "ferramenta-llm-migracao",
    number: "07",
    title: "FERRAMENTA LLM PARA MIGRAÇÃO",
    category: "JAVA / ANGULAR / LLM APIs",
    description: "Ferramenta baseada em LLMs que traduz código legado, aplicando LLM APIs para apoiar a modernização de sistemas. Java 21, Angular 17.",
    image: "https://picsum.photos/seed/project4/600/400",
  },
  {
    id: "jogos-2d-plataforma",
    number: "08",
    title: "JOGOS 2D PLATAFORMA",
    category: "GODOT / GDSCRIPT",
    description: "Desenvolvimento de jogo 2D de plataforma na engine Godot. Implementação de lógica de gameplay, mecânicas e experiência do jogador.",
    image: "https://picsum.photos/seed/project5/600/400",
  },
  {
    id: "projetos-utfpr-ada",
    number: "09",
    title: "PROJETOS UTFPR - EJ ADA",
    category: "JAVA 25 / ANGULAR / MYSQL",
    description: "Liderança técnica de projetos full stack para comunidade acadêmica UTFPR. Padronização de repositórios GitHub, processos e qualidade de código.",
    image: "https://picsum.photos/seed/project6/600/400",
  },
];

const experience = [
  {
    period: "NOV 2025 - ATUAL",
    title: "TECH LEAD / DIRETOR DE PROJETOS",
    subtitle: "ADA - Empresa Júnior UTFPR — Liderança técnica full stack, Java 25, Angular, MySQL. Padronização GitHub, engenharia de requisitos, gestão de equipe."
  },
  {
    period: "MAI 2025 - JUL 2026",
    title: "DESENVOLVEDOR FULL-STACK",
    subtitle: "CI&T — Java 21/25, Spring Boot, Angular 17, React 19, Deno, Jest, Vitest, JUnit. Microsserviços, LLM APIs para migração legada, Scrum/Kanban."
  },
  {
    period: "NOV 2024 - ABR 2025",
    title: "DESENVOLVEDOR DE JOGOS",
    subtitle: "AstralNix Game Studio — Godot, GDScript. Jogo 2D plataforma, gameplay mechanics, Kanban remoto."
  },
  {
    period: "OUT 2021 - FEV 2025",
    title: "DESENVOLVEDOR FULL-STACK",
    subtitle: "SWA Sistemas — Java 8, Spring Boot, MySQL, HTML/CSS/JS. Migração legado para arquitetura moderna, performance, responsividade mobile, mentoria."
  },
  {
    period: "MAR 2020 - SET 2021",
    title: "DESENVOLVEDOR FULL-STACK",
    subtitle: "Friella Alimentos — PHP (Laravel), MySQL, HTML, CSS, JS, jQuery. Dois sistemas do zero: rastreamento doenças e controle frota. Redução perdas."
  },
  {
    period: "JUN 2018 - JUN 2019",
    title: "ASSISTENTE DE TI",
    subtitle: "Unit Computadores — Suporte usuário, manutenção hardware, redes, backup/recuperação dados, atendimento, vendas."
  },
];

const education = [
  { period: "2022 - 2027", title: "BACHARELADO EM CIÊNCIA DA COMPUTAÇÃO", subtitle: "Universidade Tecnológica Federal do Paraná (UTFPR) — Previsão dez/2027" },
  { period: "2018 - 2021", title: "TÉCNICO EM INFORMÁTICA", subtitle: "Colégio Estadual João Manoel Mondrone — Ensino médio técnico" },
];

const certifications = [
  "Desenvolvimento Seguro - Attack Techniques",
  "FLOW User Junior Programmer",
  "Desenvolvimento Seguro - Foundations",
  "Certificate of completion: Claude 101",
];

const techSkills = [
  { category: "BACKEND", skills: ["Java 8-25", "Spring Boot", ".NET", "C#", "TypeScript", "PHP", "Laravel", "Deno", "Node.js"] },
  { category: "FRONTEND", skills: ["React 19", "Angular 17", "TypeScript", "JavaScript", "HTML5", "CSS3", "jQuery", "GDScript"] },
  { category: "DATABASES", skills: ["MySQL", "PostgreSQL", "SQL", "NoSQL"] },
  { category: "CLOUD & DEVOPS", skills: ["Docker", "Git", "GitHub", "GitLab", "Bitbucket", "Jira", "CI/CD"] },
  { category: "TESTING", skills: ["JUnit", "Jest", "Vitest"] },
  { category: "METODOLOGIAS", skills: ["Scrum", "Kanban", "Scrumban", "Engenharia de Requisitos"] },
];

const softSkills = [
  "Liderança Técnica", "Gestão de Equipes", "Engenharia de Requisitos",
  "Mentoria", "Comunicação", "Resolução de Problemas",
  "Trabalho em Equipe", "Metodologias Ágeis", "Arquitetura de Software",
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
          <span className="font-display text-xl text-neutral-ink">HABNER GABRYEL</span>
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
              Olá, sou <span className="font-display text-brand-yellow">Habner Gabryel</span>,
              <span className="font-display text-brand-yellow">Engenheiro de Software</span> com 6+ anos de experiência.
            </p>
            <p className="font-sans text-lg text-neutral-ink/60 mb-8 max-w-xl leading-relaxed">
              Desenvolvedor Full Stack especializado em Java, Spring Boot, Angular e React.
              Atuo da arquitetura à produção: microsserviços, APIs REST, migração de legados,
              testes automatizados e LLM APIs. Tech Lead em projetos UTFPR.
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
                  <p className="font-display text-4xl text-neutral-cream">2020</p>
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
                Desenvolvedor Full Stack com 6+ anos de experiência construindo aplicações escaláveis
                com Java (Spring Boot), Angular e React. Atuo desde a arquitetura de soluções até a
                entrega de código em produção, com foco em microsserviços, APIs REST e migração de
                sistemas legados para versões modernas (Java 21/25).
              </p>
              <p className="font-sans text-lg leading-relaxed mb-6">
                Minha trajetória inclui liderança técnica em projetos de transformação digital,
                migração de sistemas Java legados, implementação de testes unitários com JUnit,
                Jest e Vitest. Trabalho com metodologias ágeis (Scrum e Kanban) e tenho experiência
                em empresas como CI&T e SWA Sistemas. Atualmente Tech Lead na ADA (Empresa Júnior UTFPR).
              </p>
              <div className="flex flex-wrap gap-3">
                <FloatingPill color="yellow">JAVA</FloatingPill>
                <FloatingPill color="lemon">SPRING BOOT</FloatingPill>
                <FloatingPill color="neon">ANGULAR</FloatingPill>
                <FloatingPill color="crimson">REACT</FloatingPill>
                <FloatingPill color="yellow">TYPESCRIPT</FloatingPill>
                <FloatingPill color="lemon">MYSQL</FloatingPill>
                <FloatingPill color="neon">DOCKER</FloatingPill>
                <FloatingPill color="crimson">GIT</FloatingPill>
                <FloatingPill color="yellow">JIRA</FloatingPill>
                <FloatingPill color="lemon">LLM APIs</FloatingPill>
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

            {/* CERTIFICATIONS */}
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block mt-12">05 — CERTIFICAÇÕES</span>
            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-neutral-cream text-neutral-ink p-4 rounded shadow-brutal flex items-center gap-3">
                  <span className="font-mono text-xs text-brand-neon">✓</span>
                  <span className="font-sans text-sm">{cert}</span>
                </div>
              ))}
            </div>

            {/* HIGHLIGHT CARD */}
            <div className="mt-16 bg-brand-yellow text-neutral-ink p-8 md:p-12 shadow-brutal-yellow">
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-6">
                STACK PRINCIPAL
              </h3>
              <div className="flex flex-wrap gap-3">
                {["Java 8-25", "Spring Boot", "Angular", "React", "TypeScript", "MySQL", "Docker", "Git", "Jira", "LLM APIs"].map((skill, i) => (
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
                <div className="space-y-6">
                  {techSkills.map((group, groupIndex) => (
                    <div key={groupIndex}>
                      <h4 className="font-mono text-xs text-brand-neon uppercase tracking-wider mb-3">{group.category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill, skillIndex) => (
                          <span key={skillIndex} className="bg-neutral-cream text-neutral-ink font-bold rounded p-3 text-center font-mono text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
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

              <div>
                <h3 className="font-display text-xl uppercase tracking-wide mb-6 text-brand-yellow">IDIOMAS</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center px-4 py-2 bg-neutral-ink text-brand-neon border border-brand-neon/30 rounded-full text-xs font-mono font-medium">
                    Português (Nativo)
                  </span>
                  <span className="inline-flex items-center px-4 py-2 bg-neutral-ink text-brand-neon border border-brand-neon/30 rounded-full text-xs font-mono font-medium">
                    Inglês (A2)
                  </span>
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
            <span className="font-mono text-brand-neon uppercase tracking-wider text-sm mb-4 block">06 — VAMOS CRIAR</span>
            <h2 className="font-display uppercase tracking-tighter text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8">
              CONTATO
            </h2>
            <p className="font-sans text-lg text-neutral-cream/80 leading-relaxed mb-12 max-w-xl">
              Está procurando um desenvolvedor para seu próximo projeto? Tem uma ideia que quer tirar do papel?
              Vamos conversar e criar algo incrível juntos. Disponível para oportunidades remotas.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="mailto:habner.gabryel.cc@gmail.com" className="inline-flex items-center px-8 py-4 bg-brand-yellow text-neutral-ink font-mono font-medium rounded-full shadow-brutal hover:bg-brand-lemon transition-colors">
                EMAIL
              </a>
              <a href="https://github.com/habner-gabryel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 border-2 border-neutral-cream text-neutral-cream font-mono font-medium rounded-full hover:bg-neutral-cream/10 transition-colors">
                GITHUB
              </a>
              <a href="https://www.linkedin.com/in/habner-gabryel-correa/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 border-2 border-neutral-cream text-neutral-cream font-mono font-medium rounded-full hover:bg-neutral-cream/10 transition-colors">
                LINKEDIN
              </a>
            </div>
            <div className="font-mono text-sm text-neutral-cream/70 space-y-1">
              <p>habner.gabryel.cc@gmail.com</p>
              <p>+55 (45) 92000-8449</p>
              <p>Medianeira, Paraná, Brasil</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand-yellow text-neutral-ink p-8 md:p-12 shadow-brutal-yellow relative overflow-hidden">
              <StarIcon className="absolute top-6 right-6 w-24 h-24 text-brand-crimson/30 rotate-45" />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-4 relative z-10">
                VAMOS CRIAR
                <br />
                ALGO INCRÍVEL
              </h3>
              <p className="font-sans text-lg text-neutral-ink/80 relative z-10">
                Desenvolvedor Full Stack Pleno / Tech Lead Java
                <br />
                <span className="font-mono text-sm text-brand-crimson">habner.gabryel.cc@gmail.com</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-ink text-neutral-cream/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs">2025 HABNER GABRYEL — BUILT WITH REACT + TAILWIND</p>
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="text-brand-neon">✦</span>
            <span>DESENVOLVEDOR FULL STACK</span>
            <span className="text-brand-crimson">✦</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
