import type { AboutData, NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE: ProfileData = {
  name: 'Dinesh P',
  monogram: 'DP',
  role: 'Full Stack Software Engineer',
  tagline:
    'Architecting scalable enterprise web applications with C#, ASP.NET Core, React, Angular, SQL Server & Microsoft Azure.',
  summary:
    'Full Stack Developer with 4+ years of experience designing and developing scalable web applications using C#, ASP.NET Core/.NET Web API, React.js, Angular, and SQL Server. Experienced in building RESTful APIs, real-time features with SignalR, background processing with Hangfire, and cloud-ready deployments on Azure.',
  experienceYears: '4+ Years',
  location: 'Coimbatore, India',
  email: 'dineshpv107@gmail.com',
  phone: '8248213680',
  // Set your exact LinkedIn and GitHub URLs below
  linkedinUrl: 'https://www.linkedin.com/in/dinesh-p-6aa8171aa/',
  githubUrl: 'https://github.com/dineshpv107',
  availability: 'Open to Full-Stack & .NET / React Opportunities',
};

export const ABOUT: AboutData = {
  headline: 'Engineering reliable systems from database schema to reactive UI.',
  paragraphs: [
    'I am a Full Stack Software Engineer based in Coimbatore, India, with 4+ years of hands-on experience building enterprise web applications across retail Product Information Management (PIM), real-time reverse bidding, insurance policy analytics, and workflow automation.',
    'My core engineering stack pairs C#, ASP.NET Core / .NET Web API, Entity Framework Core, and Dapper on the backend with React.js, Angular, and TypeScript on the frontend, backed by SQL Server and Azure SQL.',
    'I work across the full software development lifecycle—from requirement analysis and API design to NUnit unit testing, SonarQube code quality gates, Docker, CI/CD pipelines, and production support. I also integrate practical AI capabilities, such as AI-enabled chatbots and AI-powered assistance workflows, into business applications.',
  ],
  highlights: [
    {
      label: 'Experience',
      value: '4+ Years',
      detail: 'Full SDLC enterprise delivery',
    },
    {
      label: 'Core Stack',
      value: '.NET + React',
      detail: 'C#, ASP.NET Core, TypeScript, Angular',
    },
    {
      label: 'Real-Time & Async',
      value: 'SignalR & Hangfire',
      detail: 'WebSockets & scheduled jobs',
    },
    {
      label: 'Cloud & Quality',
      value: 'Azure & SonarQube',
      detail: 'Docker, CI/CD, NUnit testing',
    },
  ],
  engineeringPrinciples: [
    {
      title: 'Composable & Maintainable Code',
      description:
        'Structuring reusable React functional components and clean .NET REST APIs to reduce duplication and keep large codebases easy to evolve.',
    },
    {
      title: 'Performance & Data Efficiency',
      description:
        'Choosing the right data-access layer—Entity Framework Core for rich domain workflows or Dapper for lean queries—paired with SQL Server tuning.',
    },
    {
      title: 'Security & Cloud Readiness',
      description:
        'Integrating Azure Key Vault, Azure AD B2C, and secure API practices for scalable, production-grade cloud deployments.',
    },
    {
      title: 'Quality Gates & Ownership',
      description:
        'Enforcing automated unit tests with NUnit, static analysis with SonarQube, and structured delivery tracking with JIRA.',
    },
  ],
};
