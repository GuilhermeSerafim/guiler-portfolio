import type { Locale } from "./i18n/locale";
import { englishExperience, englishProjectContent } from "./data.en";

export type Project = {
  id: "georisk" | "orbcommu" | "seven-tools" | "playsenac" | "mesa";
  name: string;
  category: "IA aplicada" | "Produto web" | "Landing page";
  eyebrow: string;
  title: string;
  description: string;
  decisionSummary: string;
  stage: string;
  tags: string[];
  technologies?: string[];
  problem: string;
  approach: string;
  decisions: string[];
  outcome: string;
  resultHighlight?: {
    value: string;
    label: string;
    context: string;
  };
  demo: string;
  demoNotice?: string;
  github?: string;
  frontendGithub?: string;
  preview?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const projects: Project[] = [
  {
    id: "georisk",
    name: "OrbTalus",
    category: "IA aplicada",
    eyebrow: "INTELIGÊNCIA TERRITORIAL / SANEAMENTO",
    title: "O que investigar antes de uma vistoria?",
    description: "Desenvolvi a triagem de exposição a inundações para equipes de saneamento.",
    decisionSummary: "Regras em Python calculam o indicador. A IA explica o resultado.",
    stage: "Protótipo de triagem territorial",
    tags: ["Next.js", "Mapbox", "FastAPI", "PostGIS"],
    technologies: ["Next.js", "TypeScript", "Mapbox GL JS", "Python", "FastAPI", "PostGIS", "LangChain"],
    problem: "Ao preparar uma vistoria, a equipe de saneamento precisa entender como a instalação se relaciona com o terreno e os cursos d’água próximos. A localização sozinha diz pouco sobre o que vale conferir em campo.",
    approach: "Desenvolvi um fluxo que parte de um ponto representativo da instalação no mapa. A equipe delimita o entorno e examina relevo, hidrografia, cobertura do solo e presença histórica de água para orientar a investigação.",
    decisions: [
      "Mostrar a origem e a data da consulta hidrográfica, para a equipe saber de onde veio a informação sobre o curso d’água mais próximo.",
      "Interromper o cálculo quando falta cobertura hidrográfica válida ou quando a busca não encontra um corpo d’água elegível em até 5 km.",
      "Calcular o indicador por regras em Python e usar IA para explicar os fatores que contribuíram para a classificação.",
    ],
    outcome: "O protótipo reúne o indicador preliminar, seus componentes e a explicação em uma leitura do entorno. Com essas evidências, a equipe pode decidir o que verificar em campo ou aprofundar em estudo técnico. O projeto ficou em 2º lugar no Hackathon OpenAI.",
    demo: "https://orbtalus.vercel.app/",
    frontendGithub: "https://github.com/GuilhermeSerafim/orbtalus",
    github: "https://github.com/GuilhermeSerafim/orbtalus-api/",
  },
  {
    id: "orbcommu",
    name: "OrbCommu",
    category: "Produto web",
    eyebrow: "PRODUTO WEB / COMUNIDADES",
    title: "Quem chegou primeiro quando o grupo lotou?",
    description: "Fila de espera para comunidades no WhatsApp.",
    decisionSummary: "Se duas pessoas da equipe convidam o mesmo candidato ao mesmo tempo, o sistema reserva uma única vaga.",
    stage: "Aplicação web publicada",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    problem: "Uma divulgação pode trazer mais interessados do que o grupo comporta. Quando abre uma vaga, a equipe precisa saber quem chegou primeiro, quem já passou pela vistoria e quem já recebeu um convite.",
    approach: "A pessoa pede entrada pelo celular. No painel, a equipe consulta os pedidos em ordem de chegada, registra a vistoria e abre uma conversa no WhatsApp com o convite preparado.",
    decisions: [
      "Preservar a posição original quando a equipe aprova o pedido na vistoria.",
      "Reutilizar a mesma reserva quando dois operadores tentam convidar a mesma pessoa ao mesmo tempo.",
      "Registrar quem confirmou o envio e quando. A partir desse momento, a pessoa tem 24 horas para solicitar entrada no grupo.",
    ],
    outcome: "A equipe consegue retomar um pedido e distinguir quem aguarda vistoria, quem já pode receber um convite e quem está no prazo de entrada.",
    demo: "https://orbcommu.vercel.app/",
    github: "https://github.com/GuilhermeSerafim/orbcommu",
  },
  {
    id: "seven-tools",
    name: "SEVEN Tools",
    category: "IA aplicada",
    eyebrow: "FULL STACK / FERRAMENTAS EMPRESARIAIS",
    title: "IA aplicada à rotina comercial.",
    description: "Desenvolvi interfaces e APIs para qualificar leads.",
    decisionSummary: "A IA interpreta a conversa. A pontuação segue as regras de cada empresa.",
    stage: "Projeto profissional · implementação parcial",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Bun",
      "FastAPI",
      "Python",
      "Docker",
      "PostgreSQL",
      "Alembic",
    ],
    problem:
      "A operação comercial reúne tarefas que exigem contexto: elaborar propostas, identificar gargalos e priorizar oportunidades. O desafio era organizar essas ferramentas em um único ambiente para os membros do ecossistema SEVEN.",
    approach:
      "Implementei interfaces, APIs e integrações para as frentes de propostas, diagnóstico comercial e qualificação de leads, com React/TypeScript, Python/FastAPI e PostgreSQL. O hub compartilha uma interface de chat com histórico persistido e acesso de membros aprovados.",
    decisions: [
      "Reunir usuário e empresa em uma única resposta de sessão, eliminando a chamada HTTP redundante na inicialização autenticada.",
      "Carregar módulos por rota e manter os providers de autenticação e favoritos fora da página pública.",
      "Persistir o histórico das conversas e separar a interpretação da IA do cálculo de qualificação dos leads, executado no backend com critérios por empresa.",
      "Arquitetar e implementar a elegibilidade do Seven Plus via ClickUp: aprovar cadastros cujo e-mail corresponde ao contato da empresa na base de membros e encaminhar os demais para revisão.",
    ],
    outcome:
      "Reduzi de duas para uma as chamadas à API para carregar usuário e empresa na inicialização da sessão autenticada, consolidando ambos em uma resposta. Também implementei a integração de elegibilidade com o ClickUp, com aprovação por correspondência de e-mail e revisão dos demais cadastros.",
    resultHighlight: {
      value: "2 → 1",
      label: "chamadas de sessão",
      context: "Usuário e empresa no início da sessão autenticada.",
    },
    demo: "https://seven-tools.vercel.app/",
    frontendGithub: "https://github.com/GuilhermeSerafim/seven-tools-frontend",
    github: "https://github.com/GuilhermeSerafim/seven-tools-api",
  },
  {
    id: "playsenac",
    name: "Play Senac",
    category: "Produto web",
    eyebrow: "PRODUTO WEB / AGENDAMENTO",
    title: "Reservas e horários, no mesmo fluxo.",
    description: "Em equipe, desenvolvi a interface de reserva de quadras.",
    decisionSummary: "A lista de reservas se atualiza a cada alteração, sem recarregar a página.",
    stage: "Projeto em equipe",
    tags: ["Java", "Spring Boot", "Angular", "SQL"],
    problem:
      "A gestão de quadras precisa reunir disponibilidade, reservas e bloqueios administrativos, com informações claras para quem agenda e para quem organiza os horários.",
    approach:
      "Trabalhei no frontend Angular de um sistema desenvolvido em equipe, integrado à API Spring Boot. Minha contribuição inclui interfaces de reserva e administração, formulários, diálogos, responsividade e comunicação HTTP. O backend da equipe concentra as regras de conflito, bloqueios e persistência.",
    decisions: [
      "Integrar criação, consulta, alteração e exclusão de reservas à API, mantendo contratos tipados no frontend.",
      "Usar formulários validados, diálogos e feedback de carregamento e erro para orientar o fluxo de reserva.",
      "Atualizar as listas de forma reativa com RxJS e paginar a visualização administrativa das reservas.",
    ],
    outcome:
      "Integrei as operações de gestão de reservas ao frontend Angular, conectando a API a formulários validados e à atualização reativa das listas. O sistema da equipe reúne reservas, administração de quadras e bloqueios de horários.",
    demo: "https://play-senac.vercel.app/home",
    github: "https://github.com/GuilhermeSerafim/play-senac-api",
    frontendGithub: "https://github.com/GuilhermeSerafim/play-senac",
  },
  {
    id: "mesa",
    name: "Mesa de Negócios",
    category: "Landing page",
    eyebrow: "FRONT-END / EXPERIÊNCIA COMERCIAL",
    title: "Da proposta de valor à solicitação de vaga.",
    description: "Criei a página de inscrição da Mesa de Negócios.",
    decisionSummary: "No celular, o formulário abre direto. No computador, ele abre sobre a página.",
    stage: "Landing page publicada",
    tags: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    problem:
      "A oferta precisava comunicar sua proposta, critérios de participação e autoridade, com um caminho claro para solicitar uma vaga em diferentes dispositivos.",
    approach:
      "Desenvolvi e evoluí a landing do Grupo SEVEN / Grupo Nakamura em React e TypeScript, com Tailwind CSS e shadcn/ui. Organizei a narrativa comercial, as páginas de materiais e o caminho até a solicitação de vaga, com formulário Respondi adaptado a cada dispositivo.",
    decisions: [
      "Centralizar os CTAs em uma única ação: formulário Respondi em modal no desktop e navegação direta no mobile.",
      "Dividir o código, carregar o formulário sob demanda e adiar a montagem de seções secundárias para reduzir o arquivo JavaScript de entrada.",
      "Automatizar lint, testes e build com GitHub Actions e integrar o repositório à Vercel.",
    ],
    outcome:
      "Reduzi em 52,4% o tamanho do arquivo JavaScript de entrada, de 540,93 para 257,50 kB, aplicando divisão de código, carregamento sob demanda e montagem adiada de componentes em React. A medição considera o arquivo de entrada dos dois builds registrados em 15/05/2026.",
    resultHighlight: {
      value: "−52,4%",
      label: "JavaScript de entrada",
      context: "540,93 → 257,50 kB entre dois builds de 15/05/2026.",
    },
    demo: "https://dennisnakamura.com/mesa-de-negocios",
    github: "https://github.com/GuilhermeSerafim/mesa-de-negocios",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  field: string;
  number: string;
  description: string;
  contributions: string[];
  stack: string;
};

export const experience: Experience[] = [
  {
    company: "Naka&Co",
    role: "Desenvolvedor Full Stack",
    period: "FEV — AGO 2026",
    field: "FERRAMENTAS COMERCIAIS / IA",
    number: "01",
    description:
      "Interfaces, APIs e integrações para ferramentas comerciais com IA e evolução de páginas de aquisição.",
    contributions: [
      "Redução de 52,4% no JavaScript de entrada da Mesa de Negócios entre builds.",
      "Inicialização da sessão no SEVEN Tools com uma chamada à API em vez de duas.",
      "Funcionalidades para propostas, diagnóstico comercial e qualificação de leads.",
    ],
    stack: "React / TypeScript / Python / FastAPI / PostgreSQL / SQLAlchemy / Alembic / OpenAI API",
  },
  {
    company: "Quipux",
    role: "Desenvolvedor Full Stack Pleno",
    period: "ABR — SET 2025",
    field: "E-GOVERNMENT",
    number: "02",
    description:
      "Modernização de sistemas que fazem parte da rotina de atendimento público.",
    contributions: [
      "Migração de AngularJS para Angular 17+.",
      "Otimização de 12+ endpoints REST com Spring Boot e SQL.",
      "Revisão de consultas, índices e dependências do legado.",
    ],
    stack: "Java / Spring Boot / Angular / SQL",
  },
  {
    company: "Tokio Marine",
    role: "Desenvolvedor Full Stack",
    period: "AGO 2023 — NOV 2024",
    field: "SEGUROS",
    number: "03",
    description:
      "Arquitetura e performance em uma plataforma de cobrança de seguros.",
    contributions: [
      "Reestruturação com .NET 7, Onion Architecture e SOLID.",
      "Otimização de 15+ stored procedures e consultas.",
      "Modernização da interface com React e Material UI.",
    ],
    stack: "C# / .NET / React / SQL Server",
  },
];

const projectsInEnglish: Project[] = projects.map((project) => ({
  ...project,
  ...englishProjectContent[project.id],
}));

export function getProjects(locale: Locale): Project[] {
  return locale === "en" ? projectsInEnglish : projects;
}

export function getExperience(locale: Locale): Experience[] {
  return locale === "en" ? englishExperience : experience;
}
