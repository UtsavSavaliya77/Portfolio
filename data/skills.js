export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Component-driven interfaces, responsive layouts & interactive UX",
    skills: [
      {
        name: "HTML",
        role: "Semantic Markup",
        description: "Accessible document structure, landmarks, and SEO-ready markup.",
      },
      {
        name: "CSS",
        role: "Layout & Styling",
        description: "Modern Grid, Flexbox, custom properties, and fluid responsiveness.",
      },
      {
        name: "JavaScript",
        role: "Core Language",
        description: "ES6+ asynchronous logic, DOM interactions, and modular architecture.",
      },
      {
        name: "React.js",
        role: "UI Library",
        description: "Reusable component systems, hooks, and predictable state flows.",
      },
      {
        name: "Next.js",
        role: "Full-Stack Framework",
        description: "App Router, server/client rendering, dynamic routes, and image optimization.",
      },
      {
        name: "Tailwind CSS",
        role: "Utility Styling",
        description: "Consistent design tokens, rapid UI composition, and clean responsive scales.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server-side application logic, APIs & structured request handling",
    skills: [
      {
        name: "Python",
        role: "Backend Language",
        description: "Clean server-side scripting, business logic, and data processing.",
      },
      {
        name: "Django",
        role: "Web Framework",
        description: "Structured MVC/MVT architecture, ORM models, and admin workflows.",
      },
      {
        name: "Node.js",
        role: "JavaScript Runtime",
        description: "Scalable event-driven backend services and server integrations.",
      },
      {
        name: "Express.js",
        role: "API Framework",
        description: "Lightweight routing, middleware pipelines, and backend endpoints.",
      },
      {
        name: "REST APIs",
        role: "Service Architecture",
        description: "Resource-oriented endpoints, validation, and frontend-backend contracts.",
      },
    ],
  },
  {
    id: "database",
    title: "Database Technologies",
    subtitle: "Structured relational schemas & flexible document storage",
    skills: [
      {
        name: "PostgreSQL",
        role: "Relational Database",
        description: "Normalized schemas, relational integrity, and structured SQL querying.",
      },
      {
        name: "MongoDB",
        role: "NoSQL Database",
        description: "Document-based modeling for flexible and iterative application data.",
      },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    subtitle: "Version control, collaboration & daily engineering workflow",
    skills: [
      {
        name: "Git",
        role: "Version Control",
        description: "Branching, clean commit history, and reliable code tracking.",
      },
      {
        name: "GitHub",
        role: "Code Hosting",
        description: "Repository management, collaborative workflows, and project versioning.",
      },
      {
        name: "VS Code",
        role: "Code Editor",
        description: "Configured workspace tooling, debugging, and productive editing.",
      },
      {
        name: "Cursor",
        role: "Code Editor",
        description: "Accelerated coding, multi-file refactoring, and contextual navigation.",
      },
      {
        name: "Antigravity",
        role: "Agentic IDE",
        description: "Autonomous workflow orchestration, multi-step debugging, and delivery.",
      },
      {
        name: "Claude",
        role: "Coding Assistant",
        description: "Architecture reasoning, code review, and structured problem solving.",
      },
    ],
  },
];

export const allSkillsFlat = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    category: category.title,
    categoryId: category.id,
  }))
);
