export type Experience = {
  company: string;
  role: string;
  period: string;
  stack: string;
  description: string;
  website?: string;
};

export const experience: Experience[] = [
  {
    company: "Aerocloud Systems",
    role: "Contract Software Engineer",
    period: "March 2026 – June 2026",
    stack: "C# / .NET • UWP • SOAP / ASMX • SQL Server • Azure Service Bus / AKS",
    description:
      "Stabilised mission-critical services spanning a legacy UWP application, SOAP/ASMX integrations and Azure Service Bus for a platform supporting 70+ airports and more than 350 million passengers annually. Diagnosed and resolved failures preventing passenger manifests from being produced, profiled SQL Server stored procedures for performance, and helped migrate parts of the estate from .NET Framework to modern .NET on a controlled route toward AKS.",
    website: "https://www.aerocloudsystems.com",
  },
  {
    company: "MyDentist",
    role: "Contract Technical Lead",
    period: "May 2026 – June 2026",
    stack: "React Native / Expo • TypeScript • C# / .NET REST APIs • Azure API Management • AKS / EKS / ECS / EC2",
    description:
      "Led technical discovery and built a proof of concept for a cross-platform mobile application enabling NHS and private dentists to coordinate appointments, treatments, compliance duties, qualifications and expenses, across the UK's leading dental provider (500+ practices, 4M+ patients). Translated a broad operational brief into a React Native/Expo app and .NET REST API with a mixed Azure/AWS deployment model.",
    website: "https://www.mydentist.co.uk",
  },
  {
    company: "Halspan",
    role: "Senior Contract Software Engineer",
    period: "September 2025 – March 2026",
    stack: "React Native / Expo • C# / modern .NET • PostgreSQL • NFC • AWS ECS / API Gateway / WAF",
    description:
      "Scoped, designed and delivered a production React Native application allowing authorised workers to associate NFC fobs or tags with individual fire doors, backed by a .NET API and PostgreSQL data model. Deployed via AWS ECS and API Gateway with WAF protection, taking the product all the way into live distribution on the Apple App Store and Google Play.",
    website: "https://www.halspan.com",
  },
  {
    company: "Awaze",
    role: "Contract Software Engineer",
    period: "August 2025 – February 2026",
    stack: "Node.js / TypeScript • JavaScript / jQuery • AWS EC2 / EKS • Terraform / Bicep • SEPA / Coinbase APIs",
    description:
      "Joined a critical defect-remediation and payments migration programme within a mixed-generation Node.js estate at Europe's largest managed holiday-rental group. Helped migrate payments toward a platform supporting SEPA and Coinbase while preserving reconciliation and retry safety, and maintained AWS/Azure infrastructure through Terraform and Bicep.",
    website: "https://www.awaze.com",
  },
  {
    company: "Uinsure",
    role: "Contract .NET Engineer",
    period: "September 2024 – August 2025",
    stack: "C# / modern .NET • Entity Framework • CQRS • AKS / API Management • Service Bus / Durable Functions / GoCardless",
    description:
      "Contributed to a major modernisation programme replacing parts of a legacy .NET 4.0 and PHP estate with modern .NET services structured around a CQRS pattern. Resolved payment defects and supported migration from Stripe to GoCardless with close attention to mandate state, idempotency and reconciliation, using AKS, Service Bus and Durable Functions.",
    website: "https://uinsure.co.uk",
  },
  {
    company: "Ocean Technologies Group",
    role: "Contract .NET & DevOps Engineer",
    period: "March 2024 – December 2024",
    stack: "C# / modern .NET • Keycloak / Entra ID • Kubernetes • Terraform / Jenkins • S3 / CloudFront / RabbitMQ",
    description:
      "Stabilised a globally used monolithic workforce and fleet platform (OneOcean) serving approximately 22,000 vessels worldwide, improving identity, delivery and recovery tooling across the estate with end-to-end identity/queue/payroll telemetry.",
    website: "https://www.oneocean.com",
  },
  {
    company: "UK Government — DEFRA Marine Licensing",
    role: "Contract NodeJS Engineer",
    period: "March 2024 – May 2024",
    stack: "React • Node.js / TypeScript • AWS EKS / Lambda • Apache Kafka • Microsoft Dynamics CRM",
    description:
      "Developed a proof of concept to replace a paper-heavy marine permit process with a digital, auditable workflow, combining a React interface with TypeScript microservices on AWS EKS and Lambda. Integrated Microsoft Dynamics CRM and introduced Kafka topics to decouple case events, delivering on schedule and within the agreed cost envelope.",
    website: "https://www.gov.uk/guidance/marine-licensing",
  },
  {
    company: "BCN Group Limited",
    role: ".NET Team Lead",
    period: "March 2023 – May 2024 (14 months)",
    stack: "C# / modern .NET • Azure App Service • Azure Functions • Azure Service Bus / RabbitMQ • SQL Server",
    description:
      "Joined as team lead to accelerate IntelliOffice, an internal corporate-management platform, addressing architectural constraints affecting performance and scalability. Reworked a slow synchronous purchase/sales-order process toward event-driven processing through Azure Service Bus and RabbitMQ, improving delivery discipline along the way.",
    website: "https://bcn.co.uk",
  },
  {
    company: "UK Government — HMRC Borders & Trade",
    role: "Contract DevOps Engineer (Equal Experts)",
    period: "September 2022 – March 2023 (7 months)",
    stack: "Terraform • AWS • Kubernetes • Helm / shell scripting • Traefik / OAuth 2.0",
    description:
      "Joined HMRC's Borders and Trade programme, building reusable Terraform and Kubernetes/Helm tooling to enable zero-downtime, backward-compatible releases across digital services supporting customs, tax and trade activity, with Traefik/OAuth2 policy controls and tamper-resistant audit logging.",
    website: "https://www.gov.uk/government/organisations/hm-revenue-customs",
  },
  {
    company: "Get Full Text Research (GetFTR)",
    role: "Contract Full-Stack Engineer (Equal Experts)",
    period: "July 2021 – August 2022 (12 months)",
    stack: "Node.js / TypeScript • React / Chakra UI • Lambda / API Gateway / S3 • DynamoDB / Kinesis • Cognito / OIDC / CircleCI",
    description:
      "Built and maintained a TypeScript API and React/Chakra UI portal performing real-time entitlement checks for scholarly content, achieving more than 90% test coverage and Cognito/OIDC integration. GetFTR reached 5 billion DOI requests, 3.8 billion entitlement checks and 1.8 billion smart links by the end of 2023.",
    website: "https://www.getfulltextresearch.com",
  },
  {
    company: "Codurance",
    role: "Senior Software Engineer",
    period: "April 2021 – July 2021 (4 months)",
    stack: "Test-driven development • Object-oriented design • Functional programming • C++ / Java / Python / TypeScript • CI/CD",
    description:
      "Worked across client engagements applying disciplined engineering practices — TDD, object-oriented and functional design, and evolutionary architecture — to help teams make pragmatic decisions, improve automated feedback and maintain technical quality under delivery pressure.",
    website: "https://codurance.com",
  },
  {
    company: "On The Beach",
    role: "Senior Software Engineer",
    period: "October 2020 – April 2021 (7 months)",
    stack: "React / Next.js / TypeScript • Redis • Kubernetes • GitHub Actions / Jenkins • Auth0 / OAuth 2.0 / JWT",
    description:
      "Improved performance and authentication across a React/Next.js estate, integrating Auth0/OAuth2/JWT and validating changes with RTL, Jest, Selenium and Lighthouse, with an eye on Core Web Vitals and WCAG 2.2 AA accessibility.",
    website: "https://www.onthebeach.co.uk",
  },
  {
    company: "Appliances Online (AO.com)",
    role: "Contract Full-Stack Engineer (Equal Experts)",
    period: "March 2020 – September 2020 (7 months)",
    stack: "C# / modern .NET • RDS SQL Server / DynamoDB • API Gateway / S3 / SQS / Redis • Terraform • AWS multi-account networking",
    description:
      "Delivered features and production fixes to a C#/.NET commerce platform integrated with AWS services across multiple accounts (RDS SQL Server, DynamoDB, API Gateway, S3, SQS, Redis). Maintained Terraform integrity across the estate, preventing drift and protecting remote state in encrypted S3 storage for a retailer reporting over £1.2bn in annual sales.",
    website: "https://ao.com",
  },
  {
    company: "UK Government — HMRC Corporate Fraud & Digital Forensics",
    role: "Contract Software Engineer (Equal Experts)",
    period: "August 2019 – March 2020 (8 months)",
    stack: "Node.js / GraphQL • React • DynamoDB • Terraform / Helm • AWS / Kubernetes",
    description:
      "Developed a digital-forensics orchestration platform provisioning isolated AWS environments for analysing disks recovered from compromised organisations, in support of HMRC's fraud investigation teams. A Node.js/GraphQL service and DynamoDB tracked requests and state, while Terraform and Helm delivered repeatable, disposable infrastructure with automated decommissioning.",
    website: "https://www.gov.uk/government/organisations/hm-revenue-customs",
  },
  {
    company: "Positive Solutions",
    role: "Technical Architect",
    period: "February 2019 – June 2019",
    stack: "Android native • Honeywell PDA / barcode scanning • National Medicines Verification System • Cloud architecture • New Relic",
    description:
      "Served as Technical Architect for cloud-hosted pharmaceutical products, defining scalable architectures and operational visibility through New Relic. Developed MediCyn, an Android-native app for Honeywell handheld devices integrating with the National Medicines Verification System to identify expired, stolen or otherwise compromised medicine packs.",
    website: "https://positive-solutions.co.uk",
  },
  {
    company: "eVestor (Octopus Money)",
    role: "Senior Software Engineer (secondment from AND Digital)",
    period: "October 2018 – January 2019 (4 months)",
    stack: "C# / .NET • Azure Service Fabric • TDD • Selenium • Gatling",
    description:
      "Joined a stalled delivery programme and helped take it through to completion using C#/.NET and Azure Service Fabric, applying TDD to reduce regression risk. Built Selenium integration coverage around critical customer journeys and used Gatling to verify capacity and latency under realistic demand for a cloud investment platform.",
    website: "https://octopusmoney.com",
  },
  {
    company: "Covéa Insurance",
    role: "Senior Software Engineer (secondment from AND Digital)",
    period: "December 2017 – October 2018 (11 months)",
    stack: "C# / .NET REST APIs • C++ • COM+ interop • NUnit • Google Test / TDD",
    description:
      "Served as interim Technical Lead for an integration project designed to accelerate claims analysis without requiring immediate replacement of the underlying legacy estate, leading delivery of modern C#/.NET REST endpoints and C++ COM+ interop components with strong TDD discipline.",
    website: "https://www.coveainsurance.co.uk",
  },
];

export const earlierRoles = [
  {
    company: "Valueworks",
    role: "Principal Software Engineer",
    period: "March 2015 – October 2017",
  },
  {
    company: "Speed Medical Examination Services",
    role: "Senior Software Engineer",
    period: "September 2011 – March 2015",
    website: "https://www.speedmedical.com",
  },
  {
    company: "XFX",
    role: "Software Engineer",
    period: "September 2009 – September 2011",
  },
  {
    company: "University of Central Lancashire",
    role: "Software Engineer",
    period: "June 2007 – September 2009",
    website: "https://www.uclan.ac.uk",
  },
];

export const achievements = [
  "Led a technical proposal that succeeded in securing a significant digital transformation project for Odeon Cinema with AND Digital.",
  'Invited to speak as a guest speaker at a Google Digital Garage conference about "how computer software is actually built".',
  "Mentored dozens of engineers throughout their professional journey from junior to senior – some of which have come from non-technical backgrounds.",
  "Contributed to the support and enhancement of a system created by a Manchester-based charity called Street Support, which helps homeless people find shelter.",
  "Successfully completed the Amazon Total Cost of Ownership certification, giving great insight into optimising cloud-based spend for businesses.",
  "Co-hosted several practical training sessions with Sandro Mancuso, well-known for his connection to the legendary Uncle Bob.",
  "Participated in several podcasts covering both the positive and negative aspects of life in the technology industry.",
  "Directly collaborated with the UK government to create a ground-breaking digital forensics platform allowing financial fraud teams to access customer data before it can become corrupted.",
  "Quickly converted an entire platform from Node.js to Rust to adhere to strict latency requirements set forth by Google Scholar.",
  "Affiliated with various exclusive consultancy groups like Equal Experts, eSynergy, Toptal and A.Team.",
];

export const contact = {
  name: "Paul Aldred-Bann",
  tagline:
    'Computer programmer, old skool "all-stack" engineer and agentic puppet master. It\u2019s extremely likely that you\u2019ve used things I\u2019ve built.',
  location: "Hoole House Barn, Kilcrash Lane, Preston, PR3 0JE",
  phone: "07505494975",
  email: "pab@pabmin.com",
  linkedin: "https://linkedin.com/in/pcaldredbann",
  linkedinLabel: "linkedin.com/pcaldredbann",
  github: "https://github.com/pcaldredbann",
  githubLabel: "github.com/pcaldredbann",
};

export const bio = [
  "I'm a developer who started with the fundamentals - understanding how computers work at the lowest levels, how data is stored, moved, and optimised across different forms of memory and storage. That grounding has shaped how I approach problems throughout my career. I've built and shipped software across a wide range of languages, stacks, and platforms: from systems for UK government and academia to software running on vessels at sea. I've improved on-premise platforms for clients not yet ready for the cloud, and I've led digital transformations both into the cloud and back again when the situation called for it.",
  "These days I use modern tools, including AI, as accelerators to move faster and smarter - but never as a substitute for fundamentals. I care about picking the right tool for the job, and about leaving behind systems that others can maintain and build upon with confidence. Alongside the technical work, I've spent a lot of time mentoring and coaching teams, because the people I work with matter as much as the code.",
  "At the end of the day, my reputation is the most valuable thing I carry. I aim to deliver work that's best-in-class... sometimes I get there, sometimes I don't, but that's always the bar I set. I can move fast when it's needed, but I prefer to work methodically. In the triangle of fast, cheap, and good, I lean toward good (with a bit of fast). I don't consider myself \u201ccheap,\u201d and I don't believe in undercutting just to win work. What I do believe in is the inherent value of good work, built on mutual respect and solid partnerships. When I commit to something, I'm all in.",
];
