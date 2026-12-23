import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Typed backend services, reactive web interfaces, and relational database querying.',
    items: [
      { name: 'C#', usage: 'Primary Stack', context: 'ASP.NET Core & .NET Web API services' },
      { name: 'TypeScript', usage: 'Primary Stack', context: 'Type-safe React & Angular frontends' },
      { name: 'JavaScript', usage: 'Primary Stack', context: 'Interactive browser & UI logic' },
      { name: 'SQL', usage: 'Primary Stack', context: 'Queries, schemas & performance tuning' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Component-driven enterprise UIs, design systems, and data-intensive interfaces.',
    items: [
      { name: 'React.js', usage: 'Primary Stack', context: 'Landmark HC-PIM, Exdion, Timesheet' },
      { name: 'Angular', usage: 'Primary Stack', context: 'Reverse Bidding Platform UI' },
      { name: 'Fluent UI', usage: 'Project-Applied', context: 'Landmark HC-PIM design system' },
      { name: 'Material UI', usage: 'Project-Applied', context: 'Reverse Bidding & Exdion' },
      { name: 'Angular Material', usage: 'Project-Applied', context: 'Enterprise Angular components' },
      { name: 'Bootstrap', usage: 'Project-Applied', context: 'Responsive grid & UI layouts' },
      { name: 'Ant Design', usage: 'Project-Applied', context: 'Timesheet Automation UI' },
      { name: 'LuckySheet', usage: 'Project-Applied', context: 'Spreadsheet policy diff in Exdion' },
      { name: 'Axios', usage: 'Primary Stack', context: 'Typed HTTP client integration' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'RESTful APIs, real-time WebSocket communication, and scheduled background processing.',
    items: [
      { name: 'ASP.NET Core', usage: 'Primary Stack', context: 'Enterprise Web APIs & workflows' },
      { name: '.NET Web API', usage: 'Primary Stack', context: 'RESTful service architecture' },
      { name: 'REST APIs', usage: 'Primary Stack', context: 'End-to-end data & order tracking' },
      { name: 'SignalR', usage: 'Primary Stack', context: 'Real-time live bidding updates' },
      { name: 'Hangfire', usage: 'Primary Stack', context: 'Scheduled background email jobs' },
      { name: 'LINQ', usage: 'Primary Stack', context: 'Expressive C# data querying' },
      { name: 'SMTP / FluentEmail', usage: 'Project-Applied', context: 'Automated notification pipelines' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational data modeling, cloud-hosted SQL, and query optimization.',
    items: [
      { name: 'SQL Server', usage: 'Primary Stack', context: 'Core enterprise data storage' },
      { name: 'Azure SQL', usage: 'Primary Stack', context: 'Cloud-hosted PIM & Timesheet DBs' },
      { name: 'PostgreSQL', usage: 'Project-Applied', context: 'Relational database experience' },
      { name: 'MySQL', usage: 'Project-Applied', context: 'Relational database experience' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'ORM data access layers, testing frameworks, and full-stack tooling.',
    items: [
      { name: 'Entity Framework Core', usage: 'Primary Stack', context: 'ORM for .NET domain models' },
      { name: 'Dapper', usage: 'Primary Stack', context: 'Lightweight high-speed SQL mapping' },
      { name: 'NUnit', usage: 'Primary Stack', context: 'Automated backend unit testing' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Cloud hosting, identity & secret management, containerization, and CI/CD.',
    items: [
      { name: 'Microsoft Azure', usage: 'Primary Stack', context: 'Cloud app hosting & services' },
      { name: 'Azure Key Vault', usage: 'Project-Applied', context: 'Secure secrets management' },
      { name: 'Azure AD B2C', usage: 'Project-Applied', context: 'Identity & access management' },
      { name: 'Docker', usage: 'Primary Stack', context: 'Containerized application delivery' },
      { name: 'CI/CD', usage: 'Primary Stack', context: 'Automated build & release pipelines' },
      { name: 'Git & GitHub', usage: 'Primary Stack', context: 'Version control & collaboration' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'IDEs, static code quality analysis, API client generation, and agile tracking.',
    items: [
      { name: 'Visual Studio', usage: 'Primary Stack', context: '.NET backend development & debugging' },
      { name: 'VS Code', usage: 'Primary Stack', context: 'React, Angular & TypeScript workflow' },
      { name: 'SonarQube', usage: 'Primary Stack', context: 'Static analysis & code quality gates' },
      { name: 'JIRA', usage: 'Primary Stack', context: 'Sprint planning & issue tracking' },
      { name: 'NSwag Studio', usage: 'Project-Applied', context: 'Generated typed API client services' },
    ],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    subtitle: 'Integrating practical AI features directly into enterprise web products.',
    items: [
      { name: 'AI-Enabled Chatbot Integration', usage: 'Project-Applied', context: 'Built for Landmark HC-PIM' },
      { name: 'AI-Powered Assistance Workflows', usage: 'Project-Applied', context: 'Product onboarding & user guidance' },
    ],
  },
];
