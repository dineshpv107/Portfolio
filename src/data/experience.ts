import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'joy-it-se',
    role: 'Software Engineer',
    company: 'JOY IT Solutions',
    location: 'Coimbatore, India',
    duration: 'Full-Time',
    type: 'Full-Time',
    summary:
      'Designed, architected, and delivered full-stack enterprise web applications across retail PIM, real-time reverse bidding, and insurance policy comparison domains.',
    responsibilities: [
      'Architected and implemented RESTful APIs using C#, ASP.NET Core / .NET Web API, Entity Framework Core, and Dapper.',
      'Built responsive, dynamic user interfaces with React.js, Angular, Fluent UI, Material UI, Angular Material, and Bootstrap.',
      'Engineered real-time WebSocket communication with SignalR and scheduled background email jobs with Hangfire and FluentEmail.',
      'Integrated Microsoft Azure services including Azure SQL, Azure Key Vault, and Azure AD B2C for secure cloud operations.',
      'Maintained code quality through NUnit unit testing, SonarQube static analysis, and structured sprint tracking in JIRA.',
    ],
    contributions: [
      'Developed an AI-enabled chatbot and version-controlled digital asset management system for Landmark HC-PIM.',
      'Engineered a real-time reverse bidding console with SignalR/WebSockets and automated bid slot finalization.',
      'Created reusable React functional components in Exdion, reducing code duplication by 25% and improving overall system performance by 30%.',
      'Optimized application response times by 15% and increased operational visibility by 40% via end-to-end order tracking REST APIs.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core',
      '.NET Web API',
      'React.js',
      'Angular',
      'TypeScript',
      'SQL Server',
      'Azure SQL',
      'SignalR',
      'Hangfire',
      'Entity Framework Core',
      'Dapper',
      'NUnit',
      'SonarQube',
    ],
  },
  {
    id: 'joy-it-intern',
    role: 'Junior Software Developer (Internship)',
    company: 'JOY IT Solutions',
    location: 'Coimbatore, India',
    duration: 'Internship',
    type: 'Internship',
    summary:
      'Contributed to building and deploying an automated Timesheet Automation System on Microsoft Azure using .NET and React.',
    responsibilities: [
      'Developed REST APIs using .NET integrated with Azure SQL.',
      'Built frontend interfaces using React and Ant Design, integrating APIs via Axios and NSwag Studio-generated client services.',
      'Deployed the application on Microsoft Azure for secure access and scalability.',
      'Executed unit tests with NUnit and collaborated with the engineering team to optimize workflow efficiency.',
    ],
    contributions: [
      'Automated timesheet tracking and management workflows to improve accuracy and team productivity.',
      'Streamlined frontend-backend API integration using NSwag Studio client service generation.',
    ],
    technologies: [
      '.NET',
      'React.js',
      'Ant Design',
      'Azure SQL',
      'Microsoft Azure',
      'Axios',
      'NSwag Studio',
      'NUnit',
    ],
  },
];
