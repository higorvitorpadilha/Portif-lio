/**
 * Real portfolio dataset sourced from https://github.com/higorvitorpadilha
 * Includes all 4 engineering pillars, 18 core technologies, and 6 featured projects.
 */

export const PROFILE = {
  name: 'Higor Padilha',
  handle: 'higorvitorpadilha',
  avatarUrl: 'https://avatars.githubusercontent.com/u/144260152?v=4',
  location: {
    pt: 'Matão, SP — Brasil',
    en: 'Matão, SP — Brazil',
  },
  role: {
    pt: 'Backend, Engenharia de Dados & IA Aplicada',
    en: 'Backend, Data Engineering & Applied AI',
  },
  bio: {
    pt: 'Engenheiro de Software focado em Backend, Dados e IA — construindo APIs REST escaláveis, pipelines ETL resilientes, infraestrutura Cloud/Docker e sistemas GenAI com RAG.',
    en: 'Backend, Data & AI Software Engineer — building scalable REST APIs, resilient ETL pipelines, Cloud/Docker infrastructure, and applied GenAI & RAG systems.',
  },
  stats: {
    publicRepos: 32,
    pillars: 4,
    technologies: 18,
    featuredProjects: 6,
  },
  links: {
    github: 'https://github.com/higorvitorpadilha',
    linkedin: 'https://www.linkedin.com/in/higor-padilha-41aaa4236',
    email: 'higorvitorpadilha@gmail.com',
  },
};

export const PILLARS = [
  {
    id: 'backend-architecture',
    index: '01',
    accent: '#38BDF8',
    tag: { pt: 'SISTEMAS & APIS', en: 'SYSTEMS & APIS' },
    title: {
      pt: 'Arquitetura Backend',
      en: 'Backend Architecture',
    },
    description: {
      pt: 'Projetando APIs REST limpas em camadas com contratos previsíveis, validação rigorosa e testes automatizados de integração.',
      en: 'Designing clean, layered REST APIs with predictable contracts, validation, and automated integration tests.',
    },
    highlights: ['FastAPI', 'Spring Boot', '.NET', 'Node.js'],
  },
  {
    id: 'data-engineering',
    index: '02',
    accent: '#10B981',
    tag: { pt: 'PIPELINES & LAKEHOUSE', en: 'PIPELINES & LAKEHOUSE' },
    title: {
      pt: 'Engenharia de Dados & ETL',
      en: 'Data Engineering & ETL',
    },
    description: {
      pt: 'Construindo pipelines resilientes de ingestão, transformação e analytics apoiados em bancos relacionais e fluxos Lakehouse.',
      en: 'Building resilient ingestion, transformation, and analytics pipelines backed by relational databases and Lakehouse workflows.',
    },
    highlights: ['Python', 'Pandas', 'Databricks', 'PostgreSQL'],
  },
  {
    id: 'cloud-containers-cicd',
    index: '03',
    accent: '#F59E0B',
    tag: { pt: 'INFRA & AUTOMAÇÃO', en: 'INFRA & AUTOMATION' },
    title: {
      pt: 'Cloud, Containers & CI/CD',
      en: 'Cloud, Containers & CI/CD',
    },
    description: {
      pt: 'Containerizando serviços com Docker e automatizando workflows de build e deploy na AWS e Azure via GitHub Actions.',
      en: 'Containerizing services with Docker and automating build/deploy workflows on AWS and Azure via GitHub Actions.',
    },
    highlights: ['Docker', 'AWS', 'Azure', 'GitHub Actions'],
  },
  {
    id: 'applied-genai',
    index: '04',
    accent: '#22D3EE',
    tag: { pt: 'LLMS & RAG', en: 'LLMS & RAG' },
    title: {
      pt: 'GenAI Aplicada',
      en: 'Applied GenAI',
    },
    description: {
      pt: 'Integrando LLMs e padrões de Retrieval-Augmented Generation (RAG) em fluxos de engenharia e processos de negócio.',
      en: 'Integrating LLMs and Retrieval-Augmented Generation (RAG) patterns into developer and business workflows.',
    },
    highlights: ['GenAI', 'LLMs', 'RAG', 'Python'],
  },
];

export const TECHNOLOGIES = [
  // Languages & Frameworks (10)
  {
    id: 'python',
    name: 'Python',
    group: 'languages',
    accent: '#3776AB',
    role: { pt: 'Backend, ETL & IA', en: 'Backend, ETL & AI' },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    group: 'languages',
    accent: '#009688',
    role: { pt: 'APIs Async & OpenAPI', en: 'Async APIs & OpenAPI' },
  },
  {
    id: 'flask',
    name: 'Flask',
    group: 'languages',
    accent: '#94A3B8',
    role: { pt: 'Microsserviços Web', en: 'Web Microservices' },
  },
  {
    id: 'pandas',
    name: 'Pandas',
    group: 'languages',
    accent: '#38BDF8',
    role: { pt: 'Transformação de Dados', en: 'Data Transformation' },
  },
  {
    id: 'java',
    name: 'Java',
    group: 'languages',
    accent: '#ED8B00',
    role: { pt: 'Sistemas Corporativos', en: 'Enterprise Systems' },
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    group: 'languages',
    accent: '#6DB33F',
    role: { pt: 'Serviços REST Robustos', en: 'Robust REST Services' },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    group: 'languages',
    accent: '#339933',
    role: { pt: 'Runtime & APIs Event-Driven', en: 'Event-Driven Runtime' },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    group: 'languages',
    accent: '#3178C6',
    role: { pt: 'Tipagem Estática End-to-End', en: 'End-to-End Type Safety' },
  },
  {
    id: 'csharp',
    name: 'C#',
    group: 'languages',
    accent: '#38BDF8',
    role: { pt: 'Engenharia Orientada a Objetos', en: 'Object-Oriented Engineering' },
  },
  {
    id: 'dotnet',
    name: '.NET',
    group: 'languages',
    accent: '#0EA5E9',
    role: { pt: 'Serviços & Testes de Integração', en: 'Services & Integration Tests' },
  },
  // Data, Cloud & DevOps (8)
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    group: 'cloud',
    accent: '#4169E1',
    role: { pt: 'Banco Relacional ACID', en: 'ACID Relational DB' },
  },
  {
    id: 'mysql',
    name: 'MySQL',
    group: 'cloud',
    accent: '#4479A1',
    role: { pt: 'Persistência Transacional', en: 'Transactional Storage' },
  },
  {
    id: 'databricks',
    name: 'Databricks (Spark/Lakehouse)',
    group: 'cloud',
    accent: '#FF3621',
    role: { pt: 'Processamento Distribuído', en: 'Distributed Lakehouse' },
  },
  {
    id: 'docker',
    name: 'Docker',
    group: 'cloud',
    accent: '#2496ED',
    role: { pt: 'Containers & Portabilidade', en: 'Containers & Portability' },
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions (CI/CD)',
    group: 'cloud',
    accent: '#2088FF',
    role: { pt: 'Pipelines Automatizados', en: 'Automated Pipelines' },
  },
  {
    id: 'aws',
    name: 'AWS',
    group: 'cloud',
    accent: '#F59E0B',
    role: { pt: 'ECS, ECR & Cloud Infra', en: 'ECS, ECR & Cloud Infra' },
  },
  {
    id: 'azure',
    name: 'Azure',
    group: 'cloud',
    accent: '#0078D4',
    role: { pt: 'Cloud Services & Data', en: 'Cloud Services & Data' },
  },
  {
    id: 'genai-rag',
    name: 'GenAI / LLMs / RAG',
    group: 'cloud',
    accent: '#10B981',
    role: { pt: 'Recuperação & Agentes IA', en: 'Retrieval & AI Workflows' },
  },
];

export const PROJECTS = [
  {
    id: 'Projeto-CI-CD',
    name: 'Projeto-CI-CD',
    url: 'https://github.com/higorvitorpadilha/Projeto-CI-CD',
    language: 'JavaScript',
    modes: ['cloud-ai', 'fullstack'],
    accent: '#F59E0B',
    badge: { pt: 'CLOUD & CI/CD', en: 'CLOUD & CI/CD' },
    summary: {
      pt: 'Pipeline automatizado de build em container e deploy zero-downtime para AWS ECS/ECR com serviços backend Node.js e frontend React.',
      en: 'Automated container build and zero-downtime deployment pipeline to AWS ECS/ECR with backend services and React frontend.',
    },
    stack: ['GitHub Actions', 'Docker', 'AWS ECS/ECR', 'Node.js', 'React'],
  },
  {
    id: 'Dashoboard-Docker',
    name: 'Dashoboard-Docker',
    url: 'https://github.com/higorvitorpadilha/Dashoboard-Docker',
    language: 'Python',
    modes: ['cloud-ai', 'backend'],
    accent: '#38BDF8',
    badge: { pt: 'OBSERVABILIDADE', en: 'OBSERVABILITY' },
    summary: {
      pt: 'Stack containerizado de observabilidade e monitoramento integrando endpoints de métricas em Python, Prometheus e manifests Kubernetes.',
      en: 'Containerized observability and service monitoring stack integrating Python metrics endpoints, Prometheus, and Kubernetes manifests.',
    },
    stack: ['Python', 'Docker Compose', 'Prometheus', 'Kubernetes'],
  },
  {
    id: 'Webscrapping',
    name: 'Webscrapping',
    url: 'https://github.com/higorvitorpadilha/Webscrapping',
    language: 'Python',
    modes: ['backend', 'cloud-ai'],
    accent: '#10B981',
    badge: { pt: 'DATA PIPELINE', en: 'DATA PIPELINE' },
    summary: {
      pt: 'Pipeline automatizado ponta a ponta de extração web ingerindo 1.000+ registros estruturados em SQLite e CSV com analytics resumido.',
      en: 'End-to-end automated web extraction pipeline ingesting 1,000+ structured records into SQLite and CSV with summary analytics.',
    },
    stack: ['Python', 'SQLite', 'CSV', 'Data Analytics'],
  },
  {
    id: 'e-Teste-de-Integra-o-com-Login',
    name: 'e-Teste-de-Integra-o-com-Login',
    url: 'https://github.com/higorvitorpadilha/e-Teste-de-Integra-o-com-Login',
    language: 'C#',
    modes: ['backend'],
    accent: '#0EA5E9',
    badge: { pt: 'BACKEND & QA', en: 'BACKEND & QA' },
    summary: {
      pt: 'Arquitetura de serviço de autenticação pareada com suíte dedicada de testes automatizados de integração validando fluxos de login ponta a ponta.',
      en: 'Authentication service architecture paired with a dedicated automated integration test suite validating login flows end-to-end.',
    },
    stack: ['C#', '.NET', 'Integration Testing'],
  },
  {
    id: 'BioSyncflutter',
    name: 'BioSyncflutter',
    url: 'https://github.com/higorvitorpadilha/BioSyncflutter',
    language: 'Dart',
    modes: ['fullstack'],
    accent: '#22D3EE',
    badge: { pt: 'MOBILE & FIREBASE', en: 'MOBILE & FIREBASE' },
    summary: {
      pt: 'Aplicativo multiplataforma de sustentabilidade com integração Firebase para mapeamento de pontos de coleta seletiva e fluxos de reciclagem.',
      en: 'Cross-platform sustainability application with Firebase integration for mapping recycling drop-off points and collection workflows.',
    },
    stack: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    id: 'bio-sync-3-ciclo',
    name: 'bio-sync-3-ciclo',
    url: 'https://github.com/higorvitorpadilha/bio-sync-3-ciclo',
    language: 'JavaScript',
    modes: ['fullstack'],
    accent: '#34D399',
    badge: { pt: 'PLATAFORMA WEB', en: 'WEB PLATFORM' },
    summary: {
      pt: 'Plataforma interdisciplinar FATEC Matão conectando doadores de resíduos recicláveis a coletores locais para otimizar a logística urbana.',
      en: 'Interdisciplinary FATEC Matão platform connecting recyclable waste donors with local collectors to streamline urban logistics.',
    },
    stack: ['JavaScript', 'Web Architecture'],
  },
];
