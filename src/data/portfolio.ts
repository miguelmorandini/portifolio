import fatecLogo from '../assets/logos/fatec.png';
import programmersLogo from '../assets/logos/programmers.png';
import spsLogo from '../assets/logos/sps.png';
import cidadeIntegraLogo from '../assets/logos/cidade-integra.png';
import bytewordLogo from '../assets/logos/byteword.png';
import airpongLogo from '../assets/logos/airpong.png';
import ifspLogo from '../assets/logos/ifsp.png';
import awsCloudBadge from '../assets/badges/aws-cloud-developing.png';
import awsMlBadge from '../assets/badges/aws-ml-foundations.png';

export type Lang = 'pt' | 'en';
export type YearMonth = `${number}-${number}`; // e.g. '2026-12'

const MONTHS_PT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseYearMonth(ym: YearMonth): { year: number; month: number } {
  const [year, month] = ym.split('-').map(Number);
  return { year, month };
}

function getCurrentYearMonth(now: Date = new Date()): { year: number; month: number } {
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function formatPeriod(startYm: YearMonth, endYm: YearMonth | undefined, lang: Lang): string {
  const months = lang === 'pt' ? MONTHS_PT : MONTHS_EN;
  const start = parseYearMonth(startYm);
  const startLabel = `${months[start.month - 1]} ${start.year}`;
  if (!endYm) {
    return `${startLabel} – ${lang === 'pt' ? 'Atual' : 'Present'}`;
  }
  const end = parseYearMonth(endYm);
  return `${startLabel} – ${months[end.month - 1]} ${end.year}`;
}

export function formatDuration(startYm: YearMonth, endYm: YearMonth | undefined, lang: Lang): string {
  const start = parseYearMonth(startYm);
  const end = endYm ? parseYearMonth(endYm) : getCurrentYearMonth();
  const totalMonths = Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (lang === 'pt') {
    const yPart = years > 0 ? `${years} ${years === 1 ? 'ano' : 'anos'}` : '';
    const mPart = months > 0 ? `${months} ${months === 1 ? 'mês' : 'meses'}` : '';
    return [yPart, mPart].filter(Boolean).join(' e ');
  }
  const yPart = years > 0 ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : '';
  const mPart = months > 0 ? `${months} ${months === 1 ? 'mo' : 'mos'}` : '';
  return [yPart, mPart].filter(Boolean).join(' ');
}

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ExperienceRole {
  id: string;
  role: LocalizedText;
  type: LocalizedText;
  startYm: YearMonth;
  endYm?: YearMonth;
  modality: LocalizedText;
  current?: boolean;
  description: LocalizedText;
  highlights?: {
    pt: string[];
    en: string[];
  };
  skills?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  logo?: string;
  logoStyle?: 'light' | 'dark' | 'raw';
  context?: LocalizedText;
  location: string;
  startYm: YearMonth;
  endYm?: YearMonth;
  current?: boolean;
  // Used for companies with multiple sequential roles (career progression)
  roles?: ExperienceRole[];
  // Used for single-role experience entries
  role?: LocalizedText;
  type?: LocalizedText;
  modality?: LocalizedText;
  description?: LocalizedText;
  highlights?: {
    pt: string[];
    en: string[];
  };
  skills?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  logo?: string;
  logoStyle?: 'light' | 'dark';
  degree: LocalizedText;
  period: LocalizedText;
  status: LocalizedText;
  skills?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'data' | 'cloud' | 'ai';
  tier: 'certification' | 'accreditation' | 'knowledge' | 'partner';
  badgeLabel: string;
  badgeImageUrl?: string;
  certificateImageUrl?: string;
  issuedAt?: LocalizedText;
  expiresAt?: LocalizedText;
  credentialUrl?: string;
  featured?: boolean;
}

export type ProjectCategory = 'all' | 'data' | 'ai' | 'fullstack';

export interface ProjectItem {
  id: string;
  title: string;
  logo?: string;
  logoStyle?: 'light' | 'dark' | 'raw';
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  role?: LocalizedText;
  description: LocalizedText;
  quote?: LocalizedText;
  architectureNote?: LocalizedText;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface TechGroup {
  id: string;
  title: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
  }[];
}

export const profile = {
  name: 'Miguel Morandini',
  handle: 'miguelmorandini',
  avatarUrl: 'https://github.com/miguelmorandini.png',
  location: 'Matão, SP — Brasil',
  company: 'Programmers — AI, Data & Software',
  companyLogo: programmersLogo,
  institutionLogo: fatecLogo,
  companyUrl: 'https://www.programmers.com.br',
  githubUrl: 'https://github.com/miguelmorandini',
  linkedinUrl: 'https://www.linkedin.com/in/miguelmorandini',
  databricksWalletUrl: 'https://credentials.databricks.com/profile/miguelmorandini805661/wallet',
  email: 'miguel_mmorandini@outlook.com',
  bannerTags: ['DATABRICKS', 'PYSPARK', 'DELTA LAKE', 'AWS', 'GEN AI'],
  headline: {
    pt: 'Assistant Data Engineer & Desenvolvedor de Software',
    en: 'Assistant Data Engineer & Software Developer',
  },
  tagline: {
    pt: 'Transformando dados brutos em arquiteturas escaláveis.',
    en: 'Transforming raw data into scalable architectures.',
  },
  intro: {
    pt: 'Formado nas disciplinas de Desenvolvimento de Software Multiplataforma pela Fatec Matão (aguardando colação de grau), atuando como Assistant Data Engineer na Programmers com foco em arquiteturas Lakehouse e soluções aplicadas de Inteligência Artificial.',
    en: 'Completed coursework in Multiplatform Software Development at Fatec Matão (awaiting graduation), working as an Assistant Data Engineer at Programmers with a focus on Lakehouse architectures and applied Artificial Intelligence solutions.',
  },
  aboutParagraphs: {
    pt: [
      'Atuo na modelagem e construção de pipelines de dados robustos (ETL/ELT), aplicando boas práticas da Arquitetura Medalhão (Bronze, Silver e Gold) com Databricks, Delta Lake e governança de dados via Unity Catalog.',
      'Também conecto a engenharia de dados ao ecossistema de IA Generativa e desenvolvimento Full-Stack — criando desde aplicações analíticas distribuídas com PySpark e dbt até assistentes inteligentes com RAG e LLMs, além de sistemas web com impacto real na comunidade como o Cidade Integra.',
    ],
    en: [
      'I work on modeling and building robust data pipelines (ETL/ELT), applying best practices of the Medallion Architecture (Bronze, Silver, and Gold) with Databricks, Delta Lake, and governance via Unity Catalog.',
      'I also bridge data engineering with the GenAI ecosystem and Full-Stack software development — building everything from distributed analytical applications with PySpark and dbt to intelligent assistants powered by RAG and LLMs, as well as civic web platforms like Cidade Integra.',
    ],
  },
};

export const pillars = [
  {
    id: 'data',
    tag: '01 / LAKEHOUSE',
    title: {
      pt: 'Engenharia de Dados & Governança',
      en: 'Data Engineering & Governance',
    },
    description: {
      pt: 'Pipelines ETL/ELT escaláveis seguindo a Arquitetura Medalhão (Bronze → Silver → Gold) com Databricks, PySpark, Delta Lake, dbt Core e Unity Catalog.',
      en: 'Scalable ETL/ELT pipelines following the Medallion Architecture (Bronze → Silver → Gold) with Databricks, PySpark, Delta Lake, dbt Core, and Unity Catalog.',
    },
  },
  {
    id: 'ai',
    tag: '02 / GEN AI & VISION',
    title: {
      pt: 'IA Aplicada & Visão Computacional',
      en: 'Applied AI & Computer Vision',
    },
    description: {
      pt: 'Assistentes baseados em documentos com RAG, LangChain, VectorDB e Google Gemini API, além de aplicações interativas em tempo real com OpenCV e MediaPipe.',
      en: 'Document Q&A assistants built with RAG, LangChain, VectorDB, and Google Gemini API, alongside real-time interactive applications using OpenCV and MediaPipe.',
    },
  },
  {
    id: 'software',
    tag: '03 / SOFTWARE & SQL',
    title: {
      pt: 'Desenvolvimento & Bancos Relacionais',
      en: 'Software Engineering & Databases',
    },
    description: {
      pt: 'Experiência corporativa com C# / .NET, desenvolvimento web Full-Stack (React, JavaScript) e sólida base em modelagem relacional e SQL (SQL Server e Oracle).',
      en: 'Industry experience with C# / .NET, Full-Stack web development (React, JavaScript), and a solid foundation in relational modeling and SQL (SQL Server and Oracle).',
    },
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'programmers',
    company: 'Programmers',
    logo: programmersLogo,
    logoStyle: 'light',
    companyUrl: 'https://www.programmers.com.br',
    context: {
      pt: 'AI, Data & Software',
      en: 'AI, Data & Software',
    },
    location: 'Matão, SP — Brasil',
    startYm: '2026-06',
    current: true,
    roles: [
      {
        id: 'programmers-assistant',
        role: {
          pt: 'Assistant Data Engineer',
          en: 'Assistant Data Engineer',
        },
        type: {
          pt: 'Tempo integral',
          en: 'Full-time',
        },
        startYm: '2026-12',
        modality: {
          pt: 'Híbrido',
          en: 'Hybrid',
        },
        current: true,
        description: {
          pt: 'Efetivado após o período de estágio para atuar como Assistant Data Engineer em tempo integral no time de Dados & IA, dando continuidade à construção de pipelines de dados e soluções analíticas.',
          en: 'Transitioned from internship to a full-time Assistant Data Engineer role within the Data & AI team, continuing to build data pipelines and scalable analytical solutions.',
        },
        skills: ['Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog', 'Python', 'SQL'],
      },
      {
        id: 'programmers-intern',
        role: {
          pt: 'Data Engineer Intern',
          en: 'Data Engineer Intern',
        },
        type: {
          pt: 'Estágio',
          en: 'Internship',
        },
        startYm: '2026-06',
        endYm: '2026-12',
        modality: {
          pt: 'Presencial',
          en: 'On-site',
        },
        description: {
          pt: 'Atuei como Data Engineer Intern na Programmers, com foco em Engenharia de Dados, processamento e transformação de dados, além da exploração de tecnologias relacionadas à Inteligência Artificial.',
          en: 'Worked as a Data Engineer Intern at Programmers, focusing on Data Engineering, data processing and transformation, and exploring Artificial Intelligence technologies.',
        },
        highlights: {
          pt: [
            'Construção de pipelines ETL/ELT com Databricks, PySpark e Delta Lake.',
            'Organização de camadas de dados (Bronze, Silver, Gold) e governança com Unity Catalog.',
          ],
          en: [
            'Building ETL/ELT pipelines with Databricks, PySpark, and Delta Lake.',
            'Structuring Medallion data layers (Bronze, Silver, Gold) with Unity Catalog governance.',
          ],
        },
        skills: ['Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog', 'Python', 'SQL'],
      },
    ],
  },
  {
    id: 'sps-agrivitta',
    role: {
      pt: 'Estagiário de Desenvolvimento de Software',
      en: 'Software Development Intern',
    },
    company: 'SPS Soluções em Tecnologia da Informação',
    logo: spsLogo,
    logoStyle: 'raw',
    context: {
      pt: 'Alocado na AgriVitta',
      en: 'Allocated at AgriVitta',
    },
    type: {
      pt: 'Estágio',
      en: 'Internship',
    },
    startYm: '2025-03',
    endYm: '2026-05',
    location: 'Matão, SP — Brasil',
    modality: {
      pt: 'Presencial',
      en: 'On-site',
    },
    description: {
      pt: 'Contratado pela SPS Soluções em Tecnologia da Informação e alocado na AgriVitta, atuando no desenvolvimento em C#, criação de aplicação para relatório DRE (Demonstração do Resultado do Exercício) e melhorias em sistemas internos legados.',
      en: 'Hired by SPS Soluções em Tecnologia da Informação and allocated at AgriVitta, working on C# development, building an income statement (DRE) reporting application, and enhancing legacy internal systems.',
    },
    highlights: {
      pt: [
        'Desenvolvimento em C# utilizando Visual Studio e implementação de telas e layouts em HTML.',
        'Criação da aplicação de relatório DRE e evolução de sistema legado da área de orçamento.',
        'Criação e manutenção de consultas SQL em Oracle Developer para relatórios internos e suporte a áreas usuárias.',
        'Integração de funcionalidades ao ambiente SharePoint e correção de bugs em aplicações internas.',
      ],
      en: [
        'Developed C# applications in Visual Studio and implemented web interfaces and layouts in HTML.',
        'Built an internal DRE (Income Statement) reporting tool and enhanced a legacy budgeting system.',
        'Wrote and maintained SQL queries in Oracle Developer for internal reporting and business support.',
        'Integrated features with SharePoint and resolved bugs across internal applications.',
      ],
    },
    skills: ['C#', 'Visual Studio', 'Oracle Developer', 'SQL', 'HTML', 'SharePoint'],
  },
  {
    id: 'fatec-monitor',
    role: {
      pt: 'Monitor de Banco de Dados Relacional',
      en: 'Relational Database Teaching Assistant',
    },
    company: 'Fatec Matão',
    logo: fatecLogo,
    logoStyle: 'light',
    type: {
      pt: 'Monitoria / Estágio',
      en: 'Internship',
    },
    startYm: '2025-02',
    endYm: '2025-07',
    location: 'Matão, SP — Brasil',
    modality: {
      pt: 'Presencial',
      en: 'On-site',
    },
    description: {
      pt: 'Suporte presencial e remoto a alunos na compreensão e aplicação de bancos de dados relacionais, promovendo aprendizado ativo, raciocínio lógico e melhoria no desempenho acadêmico.',
      en: 'Provided in-person and remote support to students in relational databases, fostering active learning, logical reasoning, and stronger academic performance.',
    },
    highlights: {
      pt: [
        'Apoio em modelagem de dados, normalização e consultas SQL no Microsoft SQL Server.',
        'Orientação na execução de exercícios práticos, trabalhos acadêmicos e mediação de dúvidas com base nos materiais da disciplina.',
        'Atendimento individual e coletivo adaptado às necessidades dos estudantes.',
      ],
      en: [
        'Guided students through data modeling, normalization, and SQL queries in Microsoft SQL Server.',
        'Supported practical exercises, academic projects, and active Q&A using course materials.',
        'Delivered tailored individual and group tutoring sessions.',
      ],
    },
    skills: ['Microsoft SQL Server', 'Modelagem de Dados', 'Normalização', 'SQL'],
  },
];

export const education: EducationItem[] = [
  {
    id: 'fatec',
    institution: 'Fatec Matão — Faculdade de Tecnologia de São Paulo',
    logo: fatecLogo,
    logoStyle: 'light',
    degree: {
      pt: 'Tecnólogo em Desenvolvimento de Software Multiplataforma',
      en: 'Associate Degree in Multiplatform Software Development',
    },
    period: {
      pt: 'Jan 2024 – Dez 2026',
      en: 'Jan 2024 – Dec 2026',
    },
    status: {
      pt: 'Disciplinas concluídas (Aguardando colação de grau)',
      en: 'Coursework completed (Awaiting graduation)',
    },
    skills: ['Microsoft SQL Server', 'HTML5', 'Engenharia de Software', 'Desenvolvimento Web'],
  },
  {
    id: 'ifsp',
    institution: 'Instituto Federal de Educação, Ciência e Tecnologia de São Paulo — IFSP',
    logo: ifspLogo,
    logoStyle: 'light',
    degree: {
      pt: 'Curso Técnico em Alimentos Integrado ao Ensino Médio',
      en: 'Technical Course in Food Science Integrated with High School',
    },
    period: {
      pt: 'Jan 2021 – Dez 2023',
      en: 'Jan 2021 – Dec 2023',
    },
    status: {
      pt: 'Concluído',
      en: 'Completed',
    },
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'databricks-data-engineer-associate',
    title: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'certification',
    badgeLabel: 'Databricks Certified',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/200258154',
    certificateImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/200258154',
    issuedAt: { pt: 'Nov 2026', en: 'Nov 2026' },
    expiresAt: { pt: 'Nov 2028', en: 'Nov 2028' },
    credentialUrl: 'https://credentials.databricks.com/dabe765e-8f07-4eda-8ac4-54021616e652',
    featured: true,
  },
  {
    id: 'databricks-fundamentals',
    title: 'Academy Accreditation - Databricks Fundamentals',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'accreditation',
    badgeLabel: 'Databricks Accreditation',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/184373961',
    certificateImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/184373961',
    issuedAt: { pt: 'Jun 2026', en: 'Jun 2026' },
    credentialUrl: 'https://credentials.databricks.com/0319ebe6-8233-4d7b-b4a7-b8124d2fdbb1',
  },
  {
    id: 'aws-cloud-developing',
    title: 'AWS Academy Graduate - Cloud Developing',
    issuer: 'AWS Academy • Training Badge',
    category: 'cloud',
    tier: 'accreditation',
    badgeLabel: 'AWS Cloud',
    badgeImageUrl: awsCloudBadge,
    credentialUrl: 'https://www.credly.com/badges/b2dc6e15-6520-46e5-aa07-6a7d58a581e0',
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate - Machine Learning Foundations',
    issuer: 'AWS Academy • Training Badge',
    category: 'ai',
    tier: 'accreditation',
    badgeLabel: 'AWS ML',
    badgeImageUrl: awsMlBadge,
    credentialUrl: 'https://www.credly.com/badges/dd90d770-ebb5-46e2-84d2-d2cd9dd95cb4',
  },
  {
    id: 'kb-lakeflow-connect',
    title: 'Knowledge Badge - Data Ingestion with Lakeflow Connect',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'knowledge',
    badgeLabel: 'Knowledge Badge',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/197054297',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    credentialUrl: 'https://credentials.databricks.com/97026f8d-acc4-4ce5-a2b9-62af9a1da994',
  },
  {
    id: 'kb-lakeflow-sdp',
    title: 'Knowledge Badge - Build Data Pipelines with Lakeflow Spark Declarative Pipelines',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'knowledge',
    badgeLabel: 'Knowledge Badge',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/197057029',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    credentialUrl: 'https://credentials.databricks.com/865eed37-1d8b-466d-a4d3-9df7069c0870',
  },
  {
    id: 'kb-lakeflow-jobs',
    title: 'Knowledge Badge - Deploy Workloads with Lakeflow Jobs',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'knowledge',
    badgeLabel: 'Knowledge Badge',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/197057512',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    credentialUrl: 'https://credentials.databricks.com/eec547e7-343d-4cbf-969b-ac964499e440',
  },
  {
    id: 'kb-devops-essentials',
    title: 'Knowledge Badge - DevOps Essentials for Data Engineering',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'knowledge',
    badgeLabel: 'Knowledge Badge',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/197059615',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    credentialUrl: 'https://credentials.databricks.com/3d3df6d6-5538-47bd-bbe7-a865fbee9288',
  },
  {
    id: 'pt-mssql-assessment',
    title: 'Partner Training - Microsoft SQL Migration - Assessment',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/199388766',
    issuedAt: { pt: 'Nov 2026', en: 'Nov 2026' },
    expiresAt: { pt: 'Nov 2028', en: 'Nov 2028' },
    credentialUrl: 'https://credentials.databricks.com/99d2b695-4c5f-4e3d-b1f4-515154e7f029',
  },
  {
    id: 'pt-mssql-preparation',
    title: 'Partner Training - Microsoft SQL Migration - Preparation',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/199389326',
    issuedAt: { pt: 'Nov 2026', en: 'Nov 2026' },
    expiresAt: { pt: 'Nov 2028', en: 'Nov 2028' },
    credentialUrl: 'https://credentials.databricks.com/90da60ac-a43f-46f7-bc85-206e3146b3f0',
  },
  {
    id: 'pt-agent-eval-assessment',
    title: 'Partner Training - Agent Evaluation - Assessment',
    issuer: 'Databricks Academy',
    category: 'ai',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198721148',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/1bcd3b72-6334-42e0-ba59-59ebd32816f4',
  },
  {
    id: 'pt-agent-eval-preparation',
    title: 'Partner Training - Agent Evaluation - Preparation',
    issuer: 'Databricks Academy',
    category: 'ai',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198721489',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/ddb9959c-0b16-4db6-b999-687e9fd9b54e',
  },
  {
    id: 'pt-agent-eval-execution',
    title: 'Partner Training - Agent Evaluation - Execution',
    issuer: 'Databricks Academy',
    category: 'ai',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198721664',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/49cca318-55eb-4cfe-b835-6f5de69c7581',
  },
  {
    id: 'pt-lakehouse-execution',
    title: 'Partner Training - Lakehouse Build - Execution',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198296203',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/7b505fd0-17f0-485d-80de-4ac371342196',
  },
  {
    id: 'pt-lakehouse-assessment',
    title: 'Partner Training - Lakehouse Build - Assessment',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198220773',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/8af7b84e-dfcd-4ac5-8383-e30b05660d51',
  },
  {
    id: 'pt-lakehouse-preparation',
    title: 'Partner Training - Lakehouse Build - Preparation',
    issuer: 'Databricks Academy',
    category: 'data',
    tier: 'partner',
    badgeLabel: 'Delivery Expert',
    badgeImageUrl: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/198228651',
    issuedAt: { pt: 'Out 2026', en: 'Oct 2026' },
    expiresAt: { pt: 'Out 2028', en: 'Oct 2028' },
    credentialUrl: 'https://credentials.databricks.com/e9e219e1-e1cd-4212-91cb-439ec8c6b0b4',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'cidade-integra',
    title: 'Cidade Integra',
    logo: cidadeIntegraLogo,
    logoStyle: 'raw',
    subtitle: {
      pt: 'Plataforma Cívica de Zeladoria Urbana • Fatec Matão',
      en: 'Civic Urban Reporting Platform • Fatec Matão',
    },
    category: 'fullstack',
    featured: true,
    role: {
      pt: 'Desenvolvedor FullStack',
      en: 'Full-Stack Developer',
    },
    description: {
      pt: 'Projeto desenvolvido por estudantes de Desenvolvimento de Software Multiplataforma na Fatec Matão com o objetivo de conectar cidadãos e autoridades para a solução de problemas urbanos — facilitando o registro, acompanhamento e resolução de denúncias ligadas a infraestrutura, meio ambiente e serviços públicos.',
      en: 'Civic platform developed by Multiplatform Software Development students at Fatec Matão to connect citizens and local authorities — streamlining the reporting, tracking, and resolution of urban issues across infrastructure, environment, and public services.',
    },
    quote: {
      pt: '“Ver as ideias ganhando forma com propósito e foco em impacto real é muito motivador.”',
      en: '“Seeing ideas take shape with purpose and a focus on real-world impact is deeply motivating.”',
    },
    architectureNote: {
      pt: 'Impacto Social • Desenvolvimento Full-Stack em Equipe',
      en: 'Social Impact • Collaborative Full-Stack Engineering',
    },
    technologies: ['React', 'JavaScript', 'HTML5', 'SQL', 'Figma', 'Git'],
    githubUrl: 'https://github.com/miguelmorandini',
  },
  {
    id: 'sales-lakehouse',
    title: 'Sales Lakehouse with Databricks',
    subtitle: {
      pt: 'Arquitetura Medalhão Ponta a Ponta',
      en: 'End-to-End Medallion Architecture',
    },
    category: 'data',
    featured: true,
    description: {
      pt: 'Implementação completa de um Data Lakehouse seguindo a Arquitetura Medalhão (Bronze → Silver → Gold), com processamento distribuído em PySpark, armazenamento transacional em Delta Lake e governança de dados centralizada no Unity Catalog.',
      en: 'Complete Medallion Architecture (Bronze → Silver → Gold) implementation featuring distributed processing with Spark, transactional storage with Delta Lake, and centralized governance via Unity Catalog.',
    },
    architectureNote: {
      pt: 'Pipeline: Ingestão Bronze → Limpeza Silver → Agregação Gold',
      en: 'Pipeline: Bronze Ingestion → Silver Cleansing → Gold Marts',
    },
    technologies: ['Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog', 'SQL'],
    githubUrl: 'https://github.com/miguelmorandini/lakehouse-build',
  },
  {
    id: 'byteword-dbt',
    title: 'ByteWord — Tech Game & dbt Analytics Pipeline',
    logo: bytewordLogo,
    logoStyle: 'raw',
    subtitle: {
      pt: 'Jogo Interativo + Pipeline Analítico Modern Data Stack',
      en: 'Interactive Game + Modern Data Stack Pipeline',
    },
    category: 'data',
    description: {
      pt: 'Jogo de adivinhação de termos de tecnologia construído com Streamlit e DuckDB, integrado a um pipeline analítico completo em dbt Core com ELT, macros Jinja, ranking marts e testes automatizados de qualidade de dados.',
      en: 'Tech word-guessing game powered by Streamlit and DuckDB, featuring an end-to-end dbt Core analytical pipeline with ELT transformations, Jinja macros, ranking marts, and automated data quality tests.',
    },
    architectureNote: {
      pt: 'ELT com DuckDB + dbt Core + Testes de Qualidade',
      en: 'DuckDB + dbt Core ELT + Data Quality Tests',
    },
    technologies: ['Python', 'dbt Core', 'DuckDB', 'Streamlit'],
    githubUrl: 'https://github.com/miguelmorandini/byteword',
    liveUrl: 'https://byte-word.streamlit.app/',
  },
  {
    id: 'chat-with-pdf-rag',
    title: 'Chat with PDF via RAG & Gemini',
    subtitle: {
      pt: 'Assistente Inteligente de Documentos com IA Generativa',
      en: 'GenAI Document Q&A Assistant',
    },
    category: 'ai',
    description: {
      pt: 'Aplicação interativa de perguntas e respostas sobre documentos PDF utilizando Retrieval-Augmented Generation (RAG), indexação vetorial e Google Gemini API para respostas contextualizadas.',
      en: 'Interactive document Q&A application using Retrieval-Augmented Generation (RAG), vector embeddings, and the Google Gemini API for grounded contextual answers.',
    },
    architectureNote: {
      pt: 'Embeddings → VectorDB → Retrieval → Gemini LLM',
      en: 'Embeddings → VectorDB → Retrieval → Gemini LLM',
    },
    technologies: ['Python', 'Gemini API', 'LangChain', 'VectorDB'],
    githubUrl: 'https://github.com/miguelmorandini/chat-pdf-rag',
    liveUrl: 'https://chat-com-pdf.streamlit.app/',
  },
  {
    id: 'airpong-cv',
    title: 'AirPong — Computer Vision Game',
    logo: airpongLogo,
    logoStyle: 'dark',
    subtitle: {
      pt: 'Controle por Gestos em Tempo Real via Webcam',
      en: 'Real-Time Hand-Tracking Pong Game',
    },
    category: 'ai',
    description: {
      pt: 'Recriação do clássico jogo Pong controlado sem periféricos físicos, utilizando rastreamento de gestos das mãos em tempo real através da webcam com OpenCV e MediaPipe.',
      en: 'Classic Pong game reimagined with touchless controls, powered by real-time hand gesture tracking through the webcam using OpenCV and MediaPipe.',
    },
    architectureNote: {
      pt: 'Visão Computacional em Tempo Real (60 FPS target)',
      en: 'Real-Time Computer Vision Tracking',
    },
    technologies: ['Python', 'OpenCV', 'MediaPipe'],
    githubUrl: 'https://github.com/miguelmorandini/airpong',
    liveUrl: 'https://miguelmorandini.github.io/airpong/',
  },
];

export const techGroups: TechGroup[] = [
  {
    id: 'data-eng',
    title: {
      pt: 'Engenharia de Dados & Analytics',
      en: 'Data Engineering & Analytics',
    },
    items: [
      { name: 'Databricks', detail: { pt: 'Lakehouse & Workflows', en: 'Lakehouse & Workflows' } },
      { name: 'PySpark', detail: { pt: 'Processamento Distribuído', en: 'Distributed Processing' } },
      { name: 'Delta Lake', detail: { pt: 'Armazenamento ACID', en: 'ACID Storage Layer' } },
      { name: 'Unity Catalog', detail: { pt: 'Governança de Dados', en: 'Data Governance' } },
      { name: 'dbt Core', detail: { pt: 'Transformação & Testes', en: 'Transformations & Tests' } },
      { name: 'DuckDB', detail: { pt: 'OLAP Embutido', en: 'In-Process OLAP' } },
      { name: 'SQL Server', detail: { pt: 'Modelagem & T-SQL', en: 'Modeling & T-SQL' } },
      { name: 'Oracle', detail: { pt: 'Banco Relacional', en: 'Relational Database' } },
      { name: 'Power BI', detail: { pt: 'Visualização & BI', en: 'BI & Dashboards' } },
    ],
  },
  {
    id: 'ai-ml',
    title: {
      pt: 'IA Generativa & Visão Computacional',
      en: 'Generative AI & Computer Vision',
    },
    items: [
      { name: 'Gemini API', detail: { pt: 'LLMs & Multimodal', en: 'LLMs & Multimodal' } },
      { name: 'LangChain', detail: { pt: 'Orquestração RAG', en: 'RAG Orchestration' } },
      { name: 'VectorDB', detail: { pt: 'Busca Semântica', en: 'Semantic Retrieval' } },
      { name: 'OpenCV', detail: { pt: 'Visão Computacional', en: 'Computer Vision' } },
      { name: 'MediaPipe', detail: { pt: 'Rastreamento de Gestos', en: 'Hand Tracking' } },
      { name: 'Streamlit', detail: { pt: 'Data & AI Apps', en: 'Data & AI Apps' } },
    ],
  },
  {
    id: 'software-cloud',
    title: {
      pt: 'Software, Cloud & Ferramentas',
      en: 'Software, Cloud & Tooling',
    },
    items: [
      { name: 'Python', detail: { pt: 'Dados, IA & Scripts', en: 'Data, AI & Scripting' } },
      { name: 'C# / .NET', detail: { pt: 'Sistemas Corporativos', en: 'Enterprise Systems' } },
      { name: 'JavaScript', detail: { pt: 'Web Frontend', en: 'Web Frontend' } },
      { name: 'React', detail: { pt: 'Interfaces Modernas', en: 'Modern UIs' } },
      { name: 'HTML5', detail: { pt: 'Estrutura Semântica', en: 'Semantic Markup' } },
      { name: 'AWS', detail: { pt: 'Cloud & ML Academy', en: 'Cloud & ML Academy' } },
      { name: 'Figma', detail: { pt: 'Prototipação UI', en: 'UI Prototyping' } },
      { name: 'Git', detail: { pt: 'Versionamento', en: 'Version Control' } },
    ],
  },
];

export const uiLabels = {
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    experience: { pt: 'Experiência', en: 'Experience' },
    projects: { pt: 'Projetos', en: 'Projects' },
    education: { pt: 'Formação', en: 'Education' },
    stack: { pt: 'Stack', en: 'Stack' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  hero: {
    status: { pt: 'Assistant Data Engineer @ Programmers • Matão, SP', en: 'Assistant Data Engineer @ Programmers • Matão, SP' },
    viewProjects: { pt: 'Ver Projetos', en: 'Explore Projects' },
    viewExperience: { pt: 'Minha Trajetória', en: 'My Journey' },
    gradLabel: { pt: 'Graduação', en: 'Degree' },
    gradValue: { pt: 'Fatec Matão • 2024–2026', en: 'Fatec Matão • 2024–2026' },
    focusLabel: { pt: 'Arquitetura Principal', en: 'Core Architecture' },
    focusValue: { pt: 'Lakehouse (Bronze → Silver → Gold)', en: 'Lakehouse (Bronze → Silver → Gold)' },
  },
  sections: {
    aboutEyebrow: { pt: '01. Sobre Mim', en: '01. About Me' },
    aboutTitle: {
      pt: 'Da engenharia de software à arquitetura de dados e IA.',
      en: 'From software engineering to data architecture and AI.',
    },
    expEyebrow: { pt: '02. Experiência Profissional', en: '02. Work Experience' },
    expTitle: {
      pt: 'Onde já atuei e o que venho construindo.',
      en: 'Where I have worked and what I have been building.',
    },
    projEyebrow: { pt: '03. Projetos & Impacto', en: '03. Featured Projects' },
    projTitle: {
      pt: 'Pipelines de dados, assistentes de IA e projetos com propósito.',
      en: 'Data pipelines, AI assistants, and purpose-driven software.',
    },
    eduEyebrow: { pt: '04. Formação & Certificações', en: '04. Education & Certifications' },
    eduTitle: {
      pt: 'Base acadêmica sólida e certificações em Cloud & Dados.',
      en: 'Academic foundation and Cloud & Data credentials.',
    },
    stackEyebrow: { pt: '05. Tecnologias & Ferramentas', en: '05. Technologies & Tools' },
    stackTitle: {
      pt: 'Ferramentas que uso no dia a dia.',
      en: 'Tools I use to build and ship.',
    },
    contactEyebrow: { pt: '06. Contato', en: '06. Get in Touch' },
    contactTitle: {
      pt: 'Vamos conversar sobre Dados, IA ou Desenvolvimento?',
      en: "Let's connect on Data, AI, or Software Engineering.",
    },
    contactSubtitle: {
      pt: 'Aberto a conexões técnicas, troca de ideias sobre arquitetura Lakehouse, projetos open-source e oportunidades na área de Engenharia de Dados e Software.',
      en: 'Open to technical conversations, Lakehouse architecture discussions, open-source collaboration, and opportunities in Data & Software Engineering.',
    },
  },
  filters: {
    all: { pt: 'Todos', en: 'All' },
    data: { pt: 'Dados & Lakehouse', en: 'Data & Lakehouse' },
    ai: { pt: 'IA & Visão', en: 'AI & Vision' },
    fullstack: { pt: 'Full-Stack & Cívico', en: 'Full-Stack & Civic' },
  },
  misc: {
    currentBadge: { pt: 'Atual', en: 'Present' },
    featuredBadge: { pt: 'Destaque', en: 'Featured' },
    viewOnGithub: { pt: 'Código no GitHub', en: 'GitHub Repo' },
    viewLiveDemo: { pt: 'Acessar App', en: 'Live Demo' },
    academicHeading: { pt: 'Formação Acadêmica', en: 'Academic Background' },
    certsHeading: { pt: 'Cursos & Certificações', en: 'Courses & Certifications' },
    verifyCredential: { pt: 'Verificar', en: 'Verify' },
    viewCertificate: { pt: 'Certificado', en: 'Certificate' },
    databricksWallet: { pt: 'Carteira Databricks', en: 'Databricks Wallet' },
    showBadges: { pt: 'Ver badges Databricks', en: 'View Databricks badges' },
    hideBadges: { pt: 'Ocultar badges Databricks', en: 'Hide Databricks badges' },
    knowledgeBadgesLabel: { pt: 'Knowledge Badges', en: 'Knowledge Badges' },
    partnerBadgesLabel: { pt: 'Partner Delivery Expert', en: 'Partner Delivery Expert' },
    issuedLabel: { pt: 'Emitida', en: 'Issued' },
    validUntilLabel: { pt: 'Válida até', en: 'Valid until' },
    copyHandle: { pt: 'Copiar @miguelmorandini', en: 'Copy @miguelmorandini' },
    copied: { pt: 'Copiado!', en: 'Copied!' },
    sendEmail: { pt: 'Enviar E-mail', en: 'Send Email' },
    footerNote: {
      pt: 'Desenvolvido por Miguel Morandini • Matão, SP',
      en: 'Built by Miguel Morandini • Matão, SP',
    },
  },
};
