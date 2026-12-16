export interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  screenshots: { title: string; caption: string; url: string }[];
  highlight?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  stacks: string[];
  architectureAndDesign: {
    title: string;
    description: string;
  }[];
  keyFeatures: string[];
}

export const projectsData: ProjectData[] = [
  {
    id: "coletor-requisitos",
    number: "01",
    title: "COLETOR DE REQUISITOS DE SOFTWARE",
    category: "REACT / TYPESCRIPT / FIREBASE",
    shortDescription: "Plataforma de requisitos com autenticação, dados compartilhados no Firestore, formulários configuráveis, exportação PDF/JSON e calculadora de custos com cotação PTAX. Projeto ADA UTFPR.",
    fullDescription: "O Coletor de Requisitos de Software é uma aplicação web da Empresa Júnior ADA (UTFPR) para organizar o levantamento de requisitos por cliente, aplicação e funcionalidade. A evolução recente substituiu o armazenamento local por Firebase Authentication e Cloud Firestore, habilitando contas e compartilhamento de dados. A plataforma também reúne formulários e templates, tutoriais públicos e uma calculadora de custos integrada à documentação exportada.",
    image: "https://picsum.photos/seed/coletor-requisitos/800/500",
    screenshots: [
      {
        title: "Estrutura Hierárquica & Hub",
        caption: "Navegação por breadcrumbs para gerenciamento de Clientes, Aplicações e Funcionalidades.",
        url: "https://picsum.photos/seed/coletor-screen1/800/500"
      },
      {
        title: "Mapeamento de Entidades & Relacionamentos",
        caption: "Formulários detalhados para entrada de campos, usuários, ações e regras de negócio.",
        url: "https://picsum.photos/seed/coletor-screen2/800/500"
      },
      {
        title: "Exportação Multiformato (PDF/JSON)",
        caption: "Geração instantânea de relatórios legíveis em PDF ou backups estruturados em JSON.",
        url: "https://picsum.photos/seed/coletor-screen3/800/500"
      }
    ],
    highlight: true,
    githubUrl: "https://github.com/adaejbr/coletor-requisitos-software",
    demoUrl: "https://adaejbr.github.io/coletor-requisitos-software/",
    stacks: ["React 19", "TypeScript", "Vite 8", "Firebase Auth", "Cloud Firestore", "Tailwind CSS 4", "React Hook Form", "Zod", "@react-pdf/renderer"],
    architectureAndDesign: [
      {
        title: "Autenticação & Persistência em Nuvem",
        description: "Firebase Authentication gerencia o acesso e Cloud Firestore armazena clientes, aplicações, formulários, respostas e cálculos. Regras de acesso permitem compartilhar dados entre usuários autorizados."
      },
      {
        title: "Formulários & Estimativas Integradas",
        description: "A organização por hooks e serviços conecta formulários validados com React Hook Form e Zod à calculadora de esforço, hospedagem e manutenção. Resultados podem ser selecionados para inclusão no PDF de entrega."
      }
    ],
    keyFeatures: [
      "Cadastro e gerenciamento de Clientes, Aplicações e Funcionalidades",
      "Mapeamento completo de Entidades, Campos, Usuários, Ações e Relacionamentos",
      "Autenticação, persistência no Firestore e compartilhamento de dados entre usuários",
      "Formulários configuráveis, templates e tutoriais públicos",
      "Calculadora de custos com estimativas de desenvolvimento, hospedagem e manutenção",
      "Exportação em JSON e PDF, com seleção dos cálculos incluídos no documento"
    ]
  },
  {
    id: "caca-tesouro-dashboard",
    number: "02",
    title: "CAÇA AO TESOURO — DASHBOARD & QR PÚBLICO",
    category: "REACT 19 / TYPESCRIPT / FIREBASE / TAILWIND v4",
    shortDescription: "Dashboard admin + página pública QR para caça ao tesouro real no campus universitário. Três EJs, tempo real via Firestore, QR codes SVG, ranking equipes, memes com áudio, tema visual 'Mar & Pergaminho'.",
    fullDescription: "Sistema completo desenvolvido para gerenciar uma caça ao tesouro presencial realizada no campus da UTFPR, envolvendo membros de três Empresas Juniores. Combina uma experiência pública interativa onde participantes escaneiam QR codes espalhados pelo campus para obter pistas e memes com áudio, e um Painel de Controle Administrativo em tempo real para monitoramento, criação de QR codes e acompanhamento do ranking por equipe.",
    image: "https://picsum.photos/seed/caca-tesouro/800/500",
    screenshots: [
      {
        title: "Painel Administrativo & Monitoramento",
        caption: "Acompanhamento em tempo real de acessos, estatísticas e gerenciamento das equipes.",
        url: "https://picsum.photos/seed/caca-screen1/800/500"
      },
      {
        title: "Interface Pública QR & Recompensas",
        caption: "Experiência mobile com temática pirata, revelando pistas ou memes interativos com áudio.",
        url: "https://picsum.photos/seed/caca-screen2/800/500"
      },
      {
        title: "Gerador e Impressão de QR Codes SVG",
        caption: "Ferramenta integrada para renderizar e imprimir códigos QR vetoriais para fixação no campus.",
        url: "https://picsum.photos/seed/caca-screen3/800/500"
      }
    ],
    highlight: true,
    githubUrl: "https://github.com/habner-gabryel/caca-ao-tesouro-dashboard",
    stacks: ["React 19", "TypeScript", "Firebase Auth", "Firestore", "Tailwind CSS v4", "qrcode.react", "Vite 8", "oxlint"],
    architectureAndDesign: [
      {
        title: "Backend-as-a-Service (BaaS) com Firebase & Realtime",
        description: "Utiliza Firestore Listeners para propagação instantânea de eventos sem necessidade de refresh manual. Regras de segurança rigorosas no servidor (Firestore Security Rules) garantem que a criação de registros de acesso só ocorra via validação de payload ativo."
      },
      {
        title: "Tema Visual 'Mar & Pergaminho'",
        description: "Design brutalista e imersivo inspirado em navegação náutica com tons de mar profundo, dourado latão e fundo textura pergaminho. Elementos animados como rosa dos ventos e garrafas SVG enriquecem a experiência dos participantes."
      }
    ],
    keyFeatures: [
      "Rotas públicas para escaneamento de QR Code com identificação de equipe",
      "Painel administrativo protegido com Firebase Auth",
      "Atualização em tempo real de ranking e acessos via Firestore Stream",
      "Geração client-side e impressão de QR Codes vetoriais (SVG)",
      "Animações personalizadas e integração de áudio para interação"
    ]
  },
  {
    id: "mapa-disponibilidade",
    number: "03",
    title: "MAPA DE DISPONIBILIDADE SEMANAL — ADA",
    category: "REACT / TYPESCRIPT / FIREBASE / VITE",
    shortDescription: "Ferramenta para coordenação de agendas da equipe ADA. Registro de disponibilidade, cálculo automático de melhores slots, sincronização tempo real via Firestore, deploy GitHub Pages.",
    fullDescription: "O Mapa de Disponibilidade Semanal é uma solução criada para eliminar trocas excessivas de mensagens na coordenação de reuniões da Empresa Júnior ADA. A aplicação permite que os assessores de múltiplos diretórios e projetos brinquem com uma grade de horários intuitiva, cruzando disponibilidades para identificar instantaneamente os melhores 'slots' de reunião da equipe.",
    image: "https://picsum.photos/seed/mapa-disponibilidade/800/500",
    screenshots: [
      {
        title: "Grid Interativo de Horários",
        caption: "Marcação simples de disponibilidades dividida por dias da semana e intervalos de horas.",
        url: "https://picsum.photos/seed/mapa-screen1/800/500"
      },
      {
        title: "Cálculo e Heatmap de Slots Comuns",
        caption: "Visualização consolidada destacando os horários com maior interseção entre membros.",
        url: "https://picsum.photos/seed/mapa-screen2/800/500"
      }
    ],
    githubUrl: "https://github.com/adaejbr/mapa-disponibilidade-semanal-ada",
    demoUrl: "https://adaejbr.github.io/mapa-disponibilidade-semanal-ada/",
    stacks: ["React", "TypeScript", "Firebase Firestore", "Vite", "CSS Modules"],
    architectureAndDesign: [
      {
        title: "Estrutura de Dados Compacta no Firestore",
        description: "Utiliza uma estrutura de chave-valor otimizada onde as disponibilidades são consolidadas em arrays no formato 'dayIndex-hour' para leituras e atualizações ultra-rápidas."
      },
      {
        title: "Foco em Usabilidade e Mobilidade",
        description: "Layout limpo focado na facilidade de toque para celulares e computadores, com mapas de calor sutis para tomada de decisão rápida pelos gestores."
      }
    ],
    keyFeatures: [
      "Seleção interativa de horários livres por dia da semana",
      "Agrupamento de membros por diretoria/setor",
      "Sincronização em tempo real via Firestore",
      "Heatmap dos melhores horários para reuniões de grupo"
    ]
  },
  {
    id: "sistema-gestao-legado",
    number: "04",
    title: "SISTEMA DE GESTÃO WEB & MIGRAÇÃO LEGADA",
    category: "JAVA / SPRING BOOT / MYSQL",
    shortDescription: "Migração de sistema web legado para arquitetura moderna com Java 8, Spring Boot e MySQL. Ganhos expressivos de performance e responsividade mobile.",
    fullDescription: "Projeto de modernização arquitetural e refatoração de um sistema corporativo web legado na SWA Sistemas. A iniciativa envolveu a conversão de estruturas antigas e monolíticas para APIs REST escaláveis com Java e Spring Boot, além do redesenho completo de telas para garantirem total responsividade mobile e alta performance de carregamento.",
    image: "https://picsum.photos/seed/project1/800/500",
    screenshots: [
      {
        title: "Dashboard de Gestão Renovado",
        caption: "Nova interface moderna e otimizada para navegação em dispositivos móveis e desktop.",
        url: "https://picsum.photos/seed/gestao-screen1/800/500"
      }
    ],
    stacks: ["Java 8", "Spring Boot", "MySQL", "HTML5", "CSS3", "JavaScript"],
    architectureAndDesign: [
      {
        title: "Arquitetura RESTful & Separação de Camadas",
        description: "Refatoração do código antigo acoplado em uma arquitetura limpa em camadas (Controller, Service, Repository), isolando a lógica de negócios e expondo endpoints seguros em REST."
      }
    ],
    keyFeatures: [
      "Migração de código antigo para arquitetura Java Spring moderna",
      "Melhoria significativa de tempo de resposta em requisições de banco",
      "Interface responsiva adaptada para uso corporativo móvel",
      "Documentação e facilitação para manutenção por novos desenvolvedores"
    ]
  },
  {
    id: "sistema-rastreabilidade",
    number: "05",
    title: "SISTEMA DE RASTREABILIDADE DE DOENÇAS",
    category: "PHP / LARAVEL / MYSQL",
    shortDescription: "Sistema de rastreamento de doenças para indústria frigorífica, construído do zero. Reduziu perdas operacionais e eliminou conflitos de reserva.",
    fullDescription: "Desenvolvido do zero para a Friella Alimentos, este sistema garante o rastreamento sanitário e de saúde no processamento industrial frigorífico. O software acompanha lotes e históricos clínicos, reduzindo drasticamente perdas operacionais e assegurando conformidade com normas sanitárias rígidas.",
    image: "https://picsum.photos/seed/project2/800/500",
    screenshots: [
      {
        title: "Módulo de Controle e Histórico Sanitário",
        caption: "Visualização e registro de dados de amostragem por lote sanitário.",
        url: "https://picsum.photos/seed/rastreio-screen1/800/500"
      }
    ],
    stacks: ["PHP 7", "Laravel", "MySQL", "JavaScript", "jQuery", "Bootstrap"],
    architectureAndDesign: [
      {
        title: "Modelo MVC com Laravel Framework",
        description: "Construção sob padrão MVC garantindo validações rigorosas de dados na camada de modelo e facilidade no rastreamento de auditorias industriais."
      }
    ],
    keyFeatures: [
      "Registro e rastreamento de ocorrências sanitárias por lote",
      "Geração de relatórios gerenciais para inspeção",
      "Controle de acesso por níveis de usuário industrial",
      "Histórico completo de auditorias"
    ]
  },
  {
    id: "controle-frota",
    number: "06",
    title: "SISTEMA DE CONTROLE DE FROTA CORPORATIVA",
    category: "PHP / LARAVEL / JAVASCRIPT",
    shortDescription: "Sistema de controle de veículos e reservas de frota. Gerencia quilometragem, reservas e manutenção da frota corporativa.",
    fullDescription: "Aplicação full stack concebida para gerenciar integralmente os veículos da frota corporativa da Friella Alimentos. O sistema gerencia agendamentos, saídas, devoluções, controle de quilometragem e alertas de manutenção preventiva, eliminando totalmente sobreposições e conflitos de reserva.",
    image: "https://picsum.photos/seed/project3/800/500",
    screenshots: [
      {
        title: "Calendário e Agenda de Reservas",
        caption: "Visão intuitiva das saídas agendadas e disponibilidade dos veículos.",
        url: "https://picsum.photos/seed/frota-screen1/800/500"
      }
    ],
    stacks: ["PHP", "Laravel", "MySQL", "JavaScript", "jQuery", "CSS3"],
    architectureAndDesign: [
      {
        title: "Gerenciamento de Regras de Concorrência",
        description: "Algoritmos no servidor para validação de conflito de horários de saída de veículos e acompanhamento contínuo de odômetros."
      }
    ],
    keyFeatures: [
      "Agendamento e reserva de veículos em tempo real",
      "Registro de quilometragem inicial e final por viagem",
      "Módulo de alertas de manutenção periódica",
      "Histórico completo de utilização por condutor"
    ]
  },
  {
    id: "ferramenta-llm-migracao",
    number: "07",
    title: "FERRAMENTA LLM PARA TRADUÇÃO DE CÓDIGO LEGADO",
    category: "JAVA / ANGULAR / LLM APIs",
    shortDescription: "Ferramenta baseada em LLMs que traduz código legado, aplicando LLM APIs para apoiar a modernização de sistemas. Java 21, Angular 17.",
    fullDescription: "Iniciativa desenvolvida na CI&T com foco na modernização acelerada de ecossistemas corporativos. O projeto aplica APIs de Modelos de Linguagem (LLMs) para analisar, sintetizar e traduzir trechos de código em linguagens legadas para frameworks modernos como Java 21 com Spring Boot e Angular 17.",
    image: "https://picsum.photos/seed/project4/800/500",
    screenshots: [
      {
        title: "Interface de Análise e Refatoração Assistida por IA",
        caption: "Comparação lado a lado entre código legado e sugestões traduzidas por LLMs.",
        url: "https://picsum.photos/seed/llm-screen1/800/500"
      }
    ],
    stacks: ["Java 21", "Spring Boot", "Angular 17", "LLM APIs (OpenAI/Anthropic)", "Feign Client", "JUnit", "Vitest"],
    architectureAndDesign: [
      {
        title: "Integração Resiliente de APIs LLM via Feign",
        description: "Arquitetura desacoplada na qual o backend em Java 21 orquestra chamadas resilientes a modelos de IA com fallbacks e validações de sintaxe antes de retornar o código ao front-end."
      }
    ],
    keyFeatures: [
      "Análise de padrões de código antigo e geração de equivalentes modernos",
      "Interface rica em Angular 17 com suporte a diff visual de código",
      "Aceleração comprovada no ciclo de refatoração de sistemas legados",
      "Testes automatizados cobrindo fluxos de integração com IA"
    ]
  },
  {
    id: "jogos-2d-plataforma",
    number: "08",
    title: "JOGO 2D DE PLATAFORMA — ASTRALNIX",
    category: "GODOT / GDSCRIPT",
    shortDescription: "Desenvolvimento de jogo 2D de plataforma na engine Godot. Implementação de lógica de gameplay, mecânicas e experiência do jogador.",
    fullDescription: "Desenvolvimento técnico de um jogo de plataforma 2D em colaboração com a equipe do estúdio AstralNix Games. Projeto focado na implementação de físicas customizadas, movimentação fluida do personagem, gerenciamento de estados, mecânicas de combate e fases interativas.",
    image: "https://picsum.photos/seed/project5/800/500",
    screenshots: [
      {
        title: "Cena de Gameplay e Física de Plataforma",
        caption: "Fases com mecânicas de pulo, movimentação fluida e interação com cenários.",
        url: "https://picsum.photos/seed/game-screen1/800/500"
      }
    ],
    stacks: ["Godot Engine", "GDScript", "Kanban / Git"],
    architectureAndDesign: [
      {
        title: "Arquitetura baseada em Nós e Máquina de Estados (FSM)",
        description: "Uso da estrutura hierárquica do Godot somada a máquinas de estado finito para gerenciar as animações, colisões e ações do jogador sem acoplamento."
      }
    ],
    keyFeatures: [
      "Máquina de estados finitos para física do jogador",
      "Design de mecânicas de plataforma e obstáculos",
      "Otimização de rotinas de colisão e performance 2D",
      "Trabalho em equipe técnica remota organizado via Kanban"
    ]
  },
  {
    id: "projetos-utfpr-ada",
    number: "09",
    title: "LIDERANÇA TÉCNICA E PROJETOS UTFPR — ADA",
    category: "JAVA 25 / ANGULAR / MYSQL",
    shortDescription: "Liderança técnica de projetos full stack para comunidade acadêmica UTFPR. Padronização de repositórios GitHub, processos e qualidade de código.",
    fullDescription: "Atuação como Tech Lead e Diretor de Projetos da Empresa Júnior ADA (UTFPR Campus Medianeira). Liderança no desenvolvimento de aplicações full stack com Java 25, Angular e MySQL, refinamento de requisitos comerciais, arquitetura de software e mentoria contínua para membros do time.",
    image: "https://picsum.photos/seed/project6/800/500",
    screenshots: [
      {
        title: "Padronização e Arquitetura do Repositório",
        caption: "Estruturação de boas práticas de commits, reviews de código e CI/CD.",
        url: "https://picsum.photos/seed/ada-screen1/800/500"
      }
    ],
    stacks: ["Java 25", "Spring Boot", "Angular", "MySQL", "Git / GitHub Actions", "Scrum / Kanban"],
    architectureAndDesign: [
      {
        title: "Padronização de Repositórios & Boas Práticas",
        description: "Criação de templates de projetos, convenções de código rigorosas e fluxos de Pull Request automatizados para garantir alta qualidade das entregas do time acadêmico."
      }
    ],
    keyFeatures: [
      "Definição da stack tecnológica e arquitetura dos projetos",
      "Condução de refinamentos técnicos e engenharia de requisitos",
      "Capacitação técnica de membros e suporte em Java/Angular",
      "Gestão ágil de times de desenvolvimento"
    ]
  }
];



export const projects = [
  {
    id: "coletor-requisitos",
    number: "01",
    title: "COLETOR DE REQUISITOS",
    category: "REACT / TYPESCRIPT / FIREBASE",
    description: "Gestão de requisitos com autenticação e dados no Firestore, formulários configuráveis, exportação PDF/JSON e calculadora integrada de custos com cotação PTAX. Projeto ADA UTFPR.",
    image: "https://picsum.photos/seed/coletor-requisitos/600/400",
    highlight: true,
    link: "https://github.com/adaejbr/coletor-requisitos-software",
  },
  {
    id: "caca-tesouro",
    number: "02",
    title: "CAÇA AO TESOURO DASHBOARD",
    category: "REACT / TYPESCRIPT / FIREBASE",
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

export const experience = [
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

export const education = [
  { period: "2022 - 2027", title: "BACHARELADO EM CIÊNCIA DA COMPUTAÇÃO", subtitle: "Universidade Tecnológica Federal do Paraná (UTFPR) — Previsão dez/2027" },
  { period: "2018 - 2021", title: "TÉCNICO EM INFORMÁTICA", subtitle: "Colégio Estadual João Manoel Mondrone — Ensino médio técnico" },
];

export const certifications = [
  "Desenvolvimento Seguro - Attack Techniques",
  "FLOW User Junior Programmer",
  "Desenvolvimento Seguro - Foundations",
  "Certificate of completion: Claude 101",
];

export const techSkills = [
  { category: "BACKEND", skills: ["Java 8-25", "Spring Boot", ".NET", "C#", "TypeScript", "PHP", "Laravel", "Deno", "Node.js"] },
  { category: "FRONTEND", skills: ["React 19", "Angular 17", "TypeScript", "JavaScript", "HTML5", "CSS3", "jQuery", "GDScript"] },
  { category: "DATABASES", skills: ["MySQL", "PostgreSQL", "SQL", "NoSQL"] },
  { category: "CLOUD & DEVOPS", skills: ["Docker", "Git", "GitHub", "GitLab", "Bitbucket", "Jira", "CI/CD"] },
  { category: "TESTING", skills: ["JUnit", "Jest", "Vitest"] },
  { category: "METODOLOGIAS", skills: ["Scrum", "Kanban", "Scrumban", "Engenharia de Requisitos"] },
];

export const softSkills = [
  "Liderança Técnica", "Gestão de Equipes", "Engenharia de Requisitos",
  "Mentoria", "Comunicação", "Resolução de Problemas",
  "Trabalho em Equipe", "Metodologias Ágeis", "Arquitetura de Software",
];