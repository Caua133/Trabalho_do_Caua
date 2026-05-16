export type Experiencia = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Formacao = {
  course: string;
  institution: string;
  period: string;
};

export type Curriculo = {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  cpf: string;
  summary: string;
  experiences: Experiencia[];
  education: Formacao[];
  skills: string[];
  photo: string;
  location: string;
  about: string;
};

const STORAGE_KEY = "cauaEdu-curriculos-v1";

export const initialCurriculos: Curriculo[] = [
  {
    id: "1",
    name: "Isabela Santos",
    title: "Analista de RH",
    email: "isabela.santos@email.com",
    phone: "(11) 98765-4321",
    cpf: "123.456.789-10",
    summary: "Profissional com 5 anos de experiência em gestão de pessoas, recrutamento e treinamento interno.",
    location: "São Paulo, SP",
    about: "Sou apaixonada por processos de desenvolvimento humano, com foco em cultura organizacional e retenção de talentos.",
    experiences: [
      {
        role: "Gerente de Recrutamento",
        company: "Inova Talentos",
        period: "2021 - 2024",
        description: "Liderança de equipe de recrutamento e implantação de programa de diversidade e inclusão.",
      },
      {
        role: "Assistente de RH",
        company: "Grupo Atlas",
        period: "2019 - 2021",
        description: "Suporte em processos seletivos, integração de novos colaboradores e avaliação de desempenho.",
      },
    ],
    education: [
      {
        course: "Psicologia",
        institution: "Universidade Paulista",
        period: "2015 - 2018",
      },
    ],
    skills: ["Recrutamento", "Treinamento", "People Analytics", "Comunicação"],
    photo: "/profile-1.svg",
  },
  {
    id: "2",
    name: "Lucas Ferreira",
    title: "Desenvolvedor Front-end",
    email: "lucas.ferreira@email.com",
    phone: "(21) 99876-5432",
    cpf: "987.654.321-00",
    summary: "Desenvolvedor especializado em interfaces responsivas e experiências digitais acessíveis.",
    location: "Rio de Janeiro, RJ",
    about: "Tenho experiência com React, Next.js e boas práticas de arquitetura de front-end para entregas escaláveis.",
    experiences: [
      {
        role: "Front-end Developer",
        company: "Digital Flow",
        period: "2022 - 2024",
        description: "Construção de dashboards, revisão de acessibilidade e otimização de performance.",
      },
      {
        role: "Estagiário de Desenvolvimento",
        company: "Agência Pixel",
        period: "2020 - 2022",
        description: "Participação em projetos de e-commerce e implementação de componentes reutilizáveis.",
      },
    ],
    education: [
      {
        course: "Análise e Desenvolvimento de Sistemas",
        institution: "Universidade Federal",
        period: "2018 - 2021",
      },
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    photo: "/profile-2.svg",
  },
  {
    id: "3",
    name: "Marina Costa",
    title: "Coordenadora de Marketing",
    email: "marina.costa@email.com",
    phone: "(31) 97654-3210",
    cpf: "321.654.987-20",
    summary: "Especialista em estratégias digitais, branding e campanhas de alto impacto.",
    location: "Belo Horizonte, MG",
    about: "Atuo com marketing integrado, análise de métricas e produção de conteúdo para geração de leads.",
    experiences: [
      {
        role: "Coordenadora de Marketing",
        company: "Mídia Viva",
        period: "2021 - 2024",
        description: "Desenvolvimento de campanhas 360º e coordenação da equipe de conteúdo.",
      },
    ],
    education: [
      {
        course: "Publicidade e Propaganda",
        institution: "Faculdade Estácio",
        period: "2016 - 2019",
      },
    ],
    skills: ["Marketing Digital", "Branding", "SEO", "Análise de Dados"],
    photo: "/profile-3.svg",
  },
];

export function loadCurriculos() {
  if (typeof window === "undefined") {
    return initialCurriculos;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
    return initialCurriculos;
  }

  try {
    const parsed = JSON.parse(stored) as Curriculo[];
    return Array.isArray(parsed) ? parsed : initialCurriculos;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
    return initialCurriculos;
  }
}

export function saveCurriculos(curriculos: Curriculo[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
}

export function findCurriculoById(id: string) {
  return loadCurriculos().find((item) => item.id === id) ?? null;
}

export function createCurriculo(curriculo: Curriculo) {
  const curriculos = loadCurriculos();
  const next = [curriculo, ...curriculos];
  saveCurriculos(next);
  return next;
}
