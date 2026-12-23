import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'landmark-hc-pim',
    name: 'Landmark HC-PIM',
    role: 'Full Stack Developer',
    category: 'Cloud PIM & AI',
    visibility: 'Enterprise Client Project',
    diagramType: 'pim-ai',
    diagramLabel: 'Conceptual Cloud PIM & AI Architecture',
    overview:
      'Cloud-based Product Information Management (PIM) solution for a leading retailer, enabling efficient product onboarding, attribute management, photoshoot scheduling, AI-powered assistance, and version-controlled digital asset management.',
    problemSolved:
      'Retail teams needed a centralized, secure cloud platform to manage complex product catalogs, coordinate photoshoots, track digital asset versions, and assist users with product workflows.',
    solutionImplementation:
      'Built a decoupled React + Fluent UI frontend backed by high-speed .NET + Dapper REST APIs, secured with Azure AD B2C and Azure Key Vault, with Azure SQL persistence and an AI-enabled chatbot.',
    contribution:
      'Built REST APIs using .NET and Dapper, integrated Azure SQL, Key Vault, and AD B2C, developed the React + Fluent UI frontend with Axios, enforced SMTP/FluentEmail notifications, and implemented the AI-enabled chatbot and version-controlled digital asset management system.',
    architectureHighlights: [
      'Dapper micro-ORM for fast, predictable catalog data exchange',
      'Azure AD B2C authentication & Azure Key Vault secret isolation',
      'Version-controlled digital asset management & AI chatbot integration',
    ],
    keyFeatures: [
      'Product onboarding, attribute management, and photoshoot scheduling workflows',
      'AI-enabled chatbot for user assistance',
      'Version-controlled digital asset management system',
      'Secure authentication & secrets via Azure AD B2C and Azure Key Vault',
      'Automated email notifications using SMTP and FluentEmail',
    ],
    impactMetrics: [
      'Improved asset tracking, team collaboration, and content accessibility',
      'Maintained high code quality via SonarQube and JIRA workflow tracking',
    ],
    technologies: [
      '.NET',
      'Dapper',
      'React.js',
      'Fluent UI',
      'Axios',
      'Azure SQL',
      'Azure Key Vault',
      'Azure AD B2C',
      'SMTP',
      'FluentEmail',
      'SonarQube',
    ],
  },
  {
    id: 'reverse-bidding-platform',
    name: 'Reverse Bidding Platform',
    role: 'Full Stack Developer',
    category: 'Real-Time Systems',
    visibility: 'Enterprise Client Project',
    diagramType: 'realtime-bidding',
    diagramLabel: 'Conceptual SignalR Real-Time Bidding Flow',
    overview:
      'A real-time reverse bidding solution developed for a client to manage end-to-end reverse bidding events and supplier participation, featuring live bid values, supplier rankings, and automated event finalization.',
    problemSolved:
      'Procurement teams required a transparent, low-latency platform to schedule reverse auctions, onboard suppliers, stream live competitive bids without page refreshes, and automatically finalize winners.',
    solutionImplementation:
      'Engineered an Angular + Material UI bidding console connected to .NET + Entity Framework APIs and SignalR WebSockets for instant bid broadcasting, paired with Hangfire scheduled jobs.',
    contribution:
      'Designed the approval workflow and .NET + Entity Framework APIs, built dynamic Angular + Material UI + Bootstrap interfaces, enabled real-time updates using SignalR, configured Hangfire + FluentEmail notifications, wrote NUnit tests, and built JSON-to-Excel export.',
    architectureHighlights: [
      'SignalR / WebSocket hub for sub-second live bid & ranking updates',
      'Automated slot & timing management with deterministic winner finalization',
      'Hangfire background job scheduling for event notifications',
    ],
    keyFeatures: [
      'Live bidding console displaying real-time bid values and supplier rankings',
      'SignalR / WebSocket-based instant bid updates',
      'Automated event timing, slot management, and winner finalization',
      'Scheduled email notifications via Hangfire and FluentEmail',
      'JSON-to-Excel export and NUnit unit test coverage',
    ],
    impactMetrics: [
      'Enabled instant real-time supplier competition and automated bid finalization',
      'Verified reliability with NUnit tests and SonarQube quality gates',
    ],
    technologies: [
      '.NET',
      'Entity Framework',
      'Angular',
      'Material UI',
      'Bootstrap',
      'SignalR',
      'Hangfire',
      'FluentEmail',
      'NUnit',
      'SonarQube',
    ],
  },
  {
    id: 'exdion',
    name: 'Exdion',
    role: 'Full Stack Developer',
    category: 'Insurance & Enterprise',
    visibility: 'Enterprise Client Project',
    diagramType: 'policy-diff',
    diagramLabel: 'Conceptual Policy Comparison & Tracking Architecture',
    overview:
      'An insurance-domain platform designed to analyze and compare different policy variants across current and previous policy versions through a spreadsheet-style interface backed by ASP.NET Core Web APIs and SQL Server.',
    problemSolved:
      'Insurance analysts needed an intuitive, spreadsheet-like workspace to inspect, compare, and identify differences across complex multi-version policy variants while tracking orders end-to-end.',
    solutionImplementation:
      'Integrated LuckySheet with reusable React functional components and Material UI, powered by ASP.NET Core Web APIs, SQL Server, and Hangfire scheduled notifications.',
    contribution:
      'Developed ASP.NET Core Web APIs and SQL Server workflows, built the LuckySheet + React.js comparison UI, created reusable React functional components, integrated Hangfire/FluentEmail notifications, and conducted performance testing and optimization.',
    architectureHighlights: [
      'Spreadsheet-style policy diff engine using LuckySheet + React.js',
      'Reusable React functional component library reducing duplication by 25%',
      'End-to-end order tracking REST APIs with SQL Server optimization',
    ],
    keyFeatures: [
      'Spreadsheet-style policy comparison interface powered by LuckySheet and React.js',
      'ASP.NET Core Web APIs for policy retrieval and comparison workflows',
      'End-to-end order tracking REST APIs',
      'Scheduled email jobs with Hangfire and FluentEmail',
      'Reusable React functional component architecture',
    ],
    impactMetrics: [
      '30% improvement in overall system performance',
      '25% reduction in code duplication via reusable React components',
      '40% increase in operational visibility and workflow efficiency',
      '20% reduction in time-to-market & 15% faster application response time',
    ],
    technologies: [
      'C#',
      'ASP.NET Core Web API',
      'React.js',
      'LuckySheet',
      'Material UI',
      'Bootstrap',
      'SQL Server',
      'Hangfire',
      'FluentEmail',
    ],
  },
  {
    id: 'timesheet-automation',
    name: 'Timesheet Automation System',
    role: 'Junior Software Developer (Internship)',
    category: 'Workflow Automation',
    visibility: 'Internal Automation Project',
    diagramType: 'timesheet-azure',
    diagramLabel: 'Conceptual Azure Timesheet Automation Pipeline',
    overview:
      'Automated timesheet tracking and management system built to improve time-logging accuracy and team productivity, deployed on Microsoft Azure.',
    problemSolved:
      'Manual timesheet tracking caused reporting delays and data inconsistencies; the system automated logging, validation, and management.',
    solutionImplementation:
      'Built .NET REST APIs backed by Azure SQL, generated typed client services with NSwag Studio for a React + Ant Design UI, and deployed to Microsoft Azure.',
    contribution:
      'Developed REST APIs using .NET and Azure SQL, built the React + Ant Design UI, integrated APIs via Axios and NSwag Studio-generated client services, executed NUnit tests, and deployed the app on Microsoft Azure.',
    architectureHighlights: [
      'Contract-first API integration with NSwag Studio client generation',
      'Cloud deployment on Microsoft Azure with Azure SQL persistence',
      'Automated backend verification via NUnit test suite',
    ],
    keyFeatures: [
      'Automated timesheet entry and management workflows',
      'NSwag Studio-generated client services with Axios integration',
      'Cloud deployment on Microsoft Azure with Azure SQL',
      'Unit-tested backend endpoints using NUnit',
    ],
    impactMetrics: [
      'Improved timesheet accuracy and streamlined team workflow efficiency',
    ],
    technologies: [
      '.NET',
      'React.js',
      'Ant Design',
      'Axios',
      'NSwag Studio',
      'Azure SQL',
      'Microsoft Azure',
      'NUnit',
    ],
  },
];
