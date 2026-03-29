import {
  Database,
  Layout,
  Server,
  Terminal,
} from "lucide-react";

export const PERSONAL_INFO = {
  name: "Manas Srivastava",
  title: "Full Stack Engineer (React + Python/Django) | AI Engineer",
  experience_years: "5+",
  bio: "Full Stack Engineer with 5+ years of experience building scalable web applications across frontend and backend using React, TypeScript, Node.js, Python, Django, and PostgreSQL. Recently focused on AI-driven applications, including building RAG systems using LangChain, vector databases, and LLM integrations. Experienced in designing end-to-end systems from UI to APIs, implementing scalable architectures, and optimizing performance for high-traffic platforms in BFSI, cybersecurity, and e-commerce domains. Currently working on AI-powered solutions at Strobes, developing intelligent data retrieval and automation systems leveraging LLMs.",
  contact: {
    email: "manasshrivastava0410@gmail.com",
    phone: "7007022949",
    linkedin: "https://linkedin.com/in/manas0410",
    github: "https://github.com/Manas0410",
  },
};

export const EXPERIENCE = [
  {
    id: "strobes",
    company: "Strobes",
    role: "Senior Software Developer",
    period: "09/2025 – Present",
    location: "Hyderabad, India",
    responsibilities: [
      "Designing and developing AI-powered solutions using RAG architecture for security data analysis and automation.",
      "Built intelligent document/query systems using LangChain, vector databases, and LLM APIs.",
      "Developed backend services using Python (Django) and PostgreSQL for scalable data handling.",
      "Developed many complex frontend solutions.",
      "Owned end-to-end feature development across frontend, backend, and AI layers.",
      "Improved developer productivity using AI-assisted workflows and automation tools."
    ],
  },
  {
    id: "depronto",
    company: "DePronto Infotech",
    role: "Senior Software Developer | Team Lead - Frontend",
    period: "01/2024 – 08/2025",
    location: "UK - Remote",
    responsibilities: [
      "Translating business logic into scalable, maintainable code.",
      "Developing complex components and implementing advanced logic independently, as the team primarily consisted of freshers who required guidance.",
      "Mentoring junior developers by resolving technical doubts, distributing tasks, conducting code reviews, and collaboratively brainstorming solutions when blockers arose.",
      "Collaborating cross-functionally with the backend team to ensure smooth and reliable API integrations.",
      "Partnering with the design and product teams to align UI implementations with overall business goals and user experience expectation."
    ],
  },
  {
    id: "wipro",
    company: "Wipro Ltd.",
    role: "Software Developer | Full Stack",
    period: "04/2022 – 12/2023",
    location: "Bangalore, India",
    responsibilities: [
      "Expanded role from frontend to full-stack by contributing to backend APIs and system design.",
      "Collaborated with backend teams on API design, data contracts, and performance optimization.",
      "Led frontend architecture while ensuring seamless integration with backend services.",
      "Mentored developers across frontend and backend concepts."
    ],
  },
  {
    id: "vss",
    company: "VSS - Coding Bootcamp",
    role: "Software Engineer (Internship - Full Time)",
    period: "01/2021 – 03/2022",
    location: "Indore",
    responsibilities: [
      "Built interactive and responsive UI features using React.js, TypeScript, HTML, and CSS, contributing to a scalable and maintainable frontend architecture.",
      "Developed and integrated backend APIs using Node.js, Express, and Django enabling seamless client-server communication.",
      "Worked with databases to design and manage data flow, including CRUD operations and basic schema design.",
      "Gained end-to-end full stack development experience, from UI implementation to backend logic and data handling."
    ],
  }
];

export const PROJECTS = [
  {
    id: "strobes-ctem",
    title: "Strobes - CTEM",
    short_desc: "Continuous Threat Exposure Management platform",
    description:
      "Strobes is a Continuous Threat Exposure Management (CTEM) platform that aggregates and prioritizes vulnerabilities from multiple security tools (SAST, DAST, SCA, CSPM). Designed and implemented AI-powered RAG pipelines using LangChain to enable intelligent querying and contextual insights over vulnerability data. Integrated LLM-based workflows for risk prioritization, automated summaries, and security recommendations. Built backend services using Django and PostgreSQL for ingestion, normalization, and de-duplication of security findings. Developed scalable frontend modules using React and TypeScript with IBM Carbon Design System.",
    tech_stack: ["React.js", "TypeScript", "Django", "PostgreSQL", "LangChain", "RAG", "LLM APIs"],
    role: "Senior Developer",
    domain: "Cyber Security & AI",
  },
  {
    id: "woolworths",
    title: "Woolworths E-commerce",
    short_desc: "Cart Module for AU-NZ region",
    description:
      "Developed full-stack features for the cart module in a high-scale microservices-based e-commerce platform. Built and maintained backend services using Node.js and Express for cart operations and business logic. Managed complex state handling on frontend using Redux and Redux-Saga. Implemented secure API communication using Axios interceptors and middleware. Deployed and monitored backend services on AWS, ensuring scalability and reliability.",
    tech_stack: ["React.js", "Redux", "Redux-Saga", "Node.js", "Express.js", "AWS", "Docker"],
    role: "Full Stack Developer",
    domain: "E-Commerce",
  },
  {
    id: "evonext",
    title: "EvoNext",
    short_desc: "Enterprise GRC & BCM Platform",
    description:
      "Led development of a modular GRC platform used by banking institutions for risk, compliance, and audit management. Designed and developed scalable backend APIs using Django for modules like disaster recovery, audit workflows, and compliance tracking. Built secure role-based access control (RBAC) systems supporting 10–15 user roles with fine-grained permissions. Developed reusable and scalable frontend architecture using React, MUI, and MobX.",
    tech_stack: ["React.js", "Django", "MUI", "MobX"],
    role: "Team Lead",
    domain: "Governance, Risk & Compliance (GRC), BFSI",
  },
  {
    id: "bcm",
    title: "BCM (BIA & FRP)",
    short_desc: "Business Continuity Management",
    description:
      "Rebuilt legacy BIA and FRP modules with a full-stack approach using React and Django. Developed backend APIs using Django for handling complex business workflows and data validation. Designed relational database schemas in PostgreSQL for continuity planning and recovery processes. Implemented dynamic multi-level forms with nested data structures and real-time validations.",
    tech_stack: ["React.js", "Django", "PostgreSQL", "MUI"],
    role: "Full Stack Developer",
    domain: "Business Continuity, Disaster Recovery",
  },
  {
    id: "company-websites",
    title: "Company Websites & Landing Pages",
    short_desc: "Dynamic Marketing & Product Sites",
    description:
      "Built responsive, dynamic, and high-performance company websites and landing pages for products including Strobes (strobes.co) and EvoNext (evonext.ai). Focused on smooth UI animations, SEO best practices, and pixel-perfect adherence to Figma designs.",
    tech_stack: ["React.js", "Tailwind CSS", "UI Animations", "Figma"],
    role: "Frontend Engineer",
    domain: "Web Development",
  }
];

export const SKILLS = {
  frontend: {
    category: "Frontend Edge",
    icon: Layout,
    items: ["React.js", "Next.js", "TypeScript", "Redux/MobX", "Tailwind CSS", "MUI", "React Query", "React Hook Form"]
  },
  backend: {
    category: "Backend Services",
    icon: Server,
    items: ["Node.js", "Python", "Django", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs", "WebSockets"]
  },
  ai_ml: {
    category: "AI & Data",
    icon: Database,
    items: ["LangChain", "RAG Systems", "LLM Integrations", "Vector Databases", "Prompt Engineering"]
  },
  tools: {
    category: "DevOps & Tools",
    icon: Terminal,
    items: ["Docker", "AWS (EC2)", "CI/CD (GitHub Actions)", "Cursor / Claude Code", "Jest / Vitest", "System Design", "Figma"]
  }
};
