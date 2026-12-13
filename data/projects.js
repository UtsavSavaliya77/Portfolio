export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "professional", label: "Professional" },
  { id: "academic", label: "Academic" },
  { id: "personal", label: "Personal" },
];

export const projects = [
  {
    slug: "farmxpert-smart-agriculture",
    index: "01",
    name: "FarmXpert",
    subtitle: "Smart Agriculture Monitoring System",
    categoryType: "personal",
    category: "Personal",
    contextLabel: "Personal Project",
    role: "Full-Stack Development",
    shortDescription:
      "A smart agriculture platform that monitors soil health, NPK levels, moisture, temperature and humidity, with AI-powered farming recommendations.",
    overview:
      "FarmXpert is a smart agriculture platform for monitoring soil health, NPK levels, moisture, temperature, and humidity. The interface is built with Next.js and the data processing runs on a Python FastAPI backend, with AI-powered farming recommendations driven by custom prompt chaining and memory retention.",
    problem:
      "Farmers have to combine soil readings, weather conditions and crop signals by hand, which makes it hard to know what to do next in the field.",
    solution:
      "Built a Next.js interface that presents soil and weather readings clearly, backed by a Python FastAPI service that processes the agricultural data and generates context-aware recommendations using custom prompt chaining and memory retention.",
    features: [
      "Monitoring views for soil health, NPK levels, soil moisture, temperature, and humidity",
      "AI-powered, context-aware farming recommendations",
      "Custom prompt chaining with memory retention across interactions",
      "Multi-agent platform covering soil health, irrigation, pest detection, crop advice, yield prediction, and market insight",
    ],
    contributions: [
      "Developed responsive Next.js interfaces to display agricultural monitoring data and soil health insights.",
      "Built backend functionality in Python with FastAPI to process agricultural data and provide monitoring insights.",
      "Integrated AI-powered farming recommendations using custom prompt chaining and memory retention.",
    ],
    techStack: [
      { name: "Next.js", role: "Monitoring dashboard and responsive interfaces" },
      { name: "Python", role: "Agricultural data processing" },
      { name: "FastAPI", role: "Backend API for monitoring insights" },
      { name: "AI Integration", role: "Prompt chaining and memory retention for recommendations" },
    ],
    technologies: ["Next.js", "Python", "FastAPI", "AI Integration"],
    liveUrl: "https://www.farmxpert.in/",
    githubUrl: null,
    image: "/images/projects/farmxpert (1).png",
    lightImage: "/images/projects/farmxpert (1).png",
    secondaryImage: "/images/projects/farmxpert (2).png",
    lightSecondaryImage: "/images/projects/farmxpert (2).png",
    imageAlt: "FarmXpert landing page with live soil pH, moisture, nitrogen, phosphorus and potassium readings",
    secondaryImageAlt: "FarmXpert AI agent network: soil health, irrigation, pest detection, crop advisor, yield prediction",
    gallery: [
      {
        src: "/images/projects/farmxpert (1).png",
        alt: "FarmXpert hero with live soil pH, moisture, nitrogen, phosphorus, potassium, temperature, humidity and light readings",
        caption: "Landing Page & Live Field Readings",
      },
      {
        src: "/images/projects/farmxpert (2).png",
        alt: "FarmXpert network of eight AI agents including soil health, smart irrigation and pest detection",
        caption: "Eight-Agent AI Network",
      },
      {
        src: "/images/projects/farmxpert (3).png",
        alt: "FarmXpert feature cards for field readings, satellite view and seasonal learning",
        caption: "Platform Features & Field Intelligence",
      },
    ],
  },
  {
    slug: "flovr-ecommerce",
    index: "02",
    name: "Flovr",
    subtitle: "Multi-Category E-Commerce Website",
    categoryType: "professional",
    category: "Professional",
    contextLabel: "Company Work · Digi Trend",
    role: "Frontend Development",
    shortDescription:
      "A multi-category e-commerce platform with a responsive React.js and Vite shopping interface.",
    overview:
      "Flovr is a multi-category e-commerce platform developed during my Software Engineer Internship at Digi Trend One Stop Branding Solution. My focus was on building a responsive, user-friendly React.js and Vite storefront integrated within a Node.js and Express.js application stack.",
    problem:
      "Multi-category online stores require clear visual hierarchy and fast navigation so shoppers can explore varied product collections smoothly across desktop and mobile devices.",
    solution:
      "Built modular, reusable UI components in React.js and Vite featuring structured product listings, intuitive category navigation, and promotional sections tailored for mobile responsiveness.",
    features: [
      "Product listings and multi-category catalog presentation",
      "Structured category navigation and promotional sections",
      "Reusable storefront UI components for consistent shopping flows",
      "Mobile-responsive layout across desktop, tablet, and phone screens",
    ],
    contributions: [
      "Developed a responsive e-commerce frontend using React.js, Vite, and JavaScript.",
      "Implemented product listings, category navigation, and promotional sections.",
      "Built reusable UI components with a focus on user experience and mobile responsiveness.",
    ],
    techStack: [
      { name: "React.js", role: "Frontend UI components & state (My contribution)" },
      { name: "Vite", role: "Frontend build tooling & bundling (My contribution)" },
      { name: "JavaScript", role: "Frontend application logic (My contribution)" },
      { name: "Node.js", role: "Platform backend runtime" },
      { name: "Express.js", role: "Platform backend API framework" },
    ],
    technologies: ["React.js", "Vite", "JavaScript", "Node.js", "Express.js"],
    liveUrl: "https://flovr.in/",
    githubUrl: null,
    image: "/images/projects/Flover (2).png",
    lightImage: "/images/projects/Flover (2).png",
    secondaryImage: "/images/projects/Flover (1).png",
    lightSecondaryImage: "/images/projects/Flover (1).png",
    imageAlt: "Flovr multi-category e-commerce storefront new arrivals hero preview",
    secondaryImageAlt: "Flovr shop collection and category filter catalog preview",
    gallery: [
      {
        src: "/images/projects/Flover (2).png",
        alt: "Flovr new arrivals editorial hero and product showcase",
        caption: "New Arrivals Hero & Featured Collection",
      },
      {
        src: "/images/projects/Flover (1).png",
        alt: "Flovr shop page with search bar and category filter pills",
        caption: "Shop Collection & Category Filtering",
      },
      {
        src: "/images/projects/Flover (3).png",
        alt: "Flovr about page showcasing brand story and home organization products",
        caption: "About Flovr & Brand Story Section",
      },
      {
        src: "/images/projects/Flover (4).png",
        alt: "Flovr contact page with support card and message form",
        caption: "Customer Support & Contact Experience",
      },
    ],
  },
  {
    slug: "3-vision-studio",
    index: "03",
    name: "3 Vision Studio",
    subtitle: "Creative Agency Website",
    categoryType: "professional",
    category: "Professional",
    contextLabel: "Company Work · Digi Trend",
    role: "Frontend Development",
    shortDescription:
      "A responsive creative agency website built with Next.js, React.js, TypeScript, Tailwind CSS, and Framer Motion showcasing video editing, reels, events, and branding services.",
    overview:
      "3 Vision Studio is a creative agency website developed during my Software Engineer Internship at Digi Trend One Stop Branding Solution. Built with Next.js, React.js, TypeScript, Tailwind CSS, and Framer Motion, the platform showcases video editing, cafe reels, event coverage, product videos, and brand films with an interactive, conversion-focused user experience.",
    problem:
      "Creative production agencies need to immediately communicate visual quality, organize diverse video and branding services clearly, present transparent package pricing, and make booking or direct inquiries effortless across mobile and desktop devices.",
    solution:
      "Built a responsive, high-impact creative agency frontend featuring animated UI sections, filterable portfolio galleries, structured service showcases, multi-tier pricing packages, interactive inquiry forms, quick-message presets, and chatbot integration.",
    features: [
      "Responsive service showcases for video editing, reels, events, and branding",
      "Filterable portfolio work galleries across cafe reels, events, product videos, and brand films",
      "Tiered pricing package cards with clear deliverables and booking CTAs",
      "Direct contact experience with multi-channel links, quick-message presets, and inquiry form",
      "Integrated chatbot widget, WhatsApp quick action, and smooth Framer Motion animations",
    ],
    contributions: [
      "Developed a responsive creative website showcasing video editing, reels, events, and branding services.",
      "Built animated UI sections, portfolio galleries, pricing modules, contact forms, and chatbot integration.",
      "Improved user experience through reusable components, animations, and optimized performance.",
    ],
    techStack: [
      { name: "Next.js", role: "App routing, SSR/static rendering & optimization (My contribution)" },
      { name: "React.js", role: "Reusable UI components & interactive state (My contribution)" },
      { name: "TypeScript", role: "Type-safe component props & data structures (My contribution)" },
      { name: "Tailwind CSS", role: "Responsive dark-editorial styling & layout (My contribution)" },
      { name: "Framer Motion", role: "Smooth section transitions & UI animations (My contribution)" },
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    liveUrl: "https://3visionstudio.com/",
    githubUrl: null,
    image: "/images/projects/3-vision-studio (1).png",
    lightImage: "/images/projects/3-vision-studio (1).png",
    secondaryImage: "/images/projects/3-vision-studio (2).png",
    lightSecondaryImage: "/images/projects/3-vision-studio (2).png",
    imageAlt: "3 Vision Studio creative agency hero interface preview",
    secondaryImageAlt: "3 Vision Studio filterable portfolio work gallery preview",
    gallery: [
      {
        src: "/images/projects/3-vision-studio (1).png",
        alt: "3 Vision Studio hero section with showreel preview and booking CTA",
        caption: "Hero Section & Showreel Preview",
      },
      {
        src: "/images/projects/3-vision-studio (2).png",
        alt: "3 Vision Studio work portfolio page with category filters",
        caption: "Filterable Portfolio & Work Gallery",
      },
      {
        src: "/images/projects/3-vision-studio (3).png",
        alt: "3 Vision Studio services showcase page",
        caption: "Video Editing & Branding Services Showcase",
      },
      {
        src: "/images/projects/3-vision-studio (4).png",
        alt: "3 Vision Studio pricing packages comparison cards",
        caption: "Tiered Pricing Packages & Booking Modules",
      },
      {
        src: "/images/projects/3-vision-studio (5).png",
        alt: "3 Vision Studio direct contact page with inquiry form and quick message chips",
        caption: "Contact Form, Quick Messages & Chatbot Integration",
      },
    ],
  },
  {
    slug: "ai-text-summarizer",
    index: "04",
    name: "AI Text Summarizer",
    subtitle: "AI Document Summarization Platform",
    categoryType: "personal",
    category: "Personal",
    contextLabel: "Personal Project",
    role: "Backend Development",
    shortDescription:
      "An AI summarization app whose Node.js and Express backend, with Prisma ORM and PostgreSQL, processes text and delivers AI-generated summaries.",
    overview:
      "AI Text Summarizer turns long documents into short summaries. I built the backend services with Node.js and Express.js to handle summarization requests, using Prisma ORM with PostgreSQL for structured database operations and API-based communication to process text and return AI-generated summaries.",
    problem:
      "Reading long documents to find the key points is slow, and users want quick summaries in a style that suits them.",
    solution:
      "Created a Node.js and Express.js backend that receives text, sends it to an AI API for processing, stores data through Prisma ORM and PostgreSQL, and returns the generated summary to the interface.",
    features: [
      "Summarization of pasted text or uploaded documents",
      "Multiple summary styles from a single action",
      "Document-aware chat for asking questions about your content",
      "Structured data storage with Prisma ORM and PostgreSQL",
    ],
    contributions: [
      "Developed backend services using Node.js and Express.js to handle text summarization requests.",
      "Integrated Prisma ORM with PostgreSQL for structured database operations and data management.",
      "Implemented API-based communication to process text and deliver AI-generated summaries.",
    ],
    techStack: [
      { name: "Node.js", role: "Backend runtime" },
      { name: "Express.js", role: "REST API for summarization requests" },
      { name: "Prisma ORM", role: "Database access layer" },
      { name: "PostgreSQL", role: "Relational data storage" },
      { name: "AI API Integration", role: "Generating the summaries" },
    ],
    technologies: ["Node.js", "Express.js", "Prisma ORM", "PostgreSQL", "AI API"],
    liveUrl: "https://ai-text-summerizer-two.vercel.app/",
    githubUrl: null,
    image: "/images/projects/ai-text-summarizer (1).png",
    lightImage: "/images/projects/ai-text-summarizer (1).png",
    secondaryImage: "/images/projects/ai-text-summarizer (2).png",
    lightSecondaryImage: "/images/projects/ai-text-summarizer (2).png",
    imageAlt: "AI Text Summarizer landing page: turn long documents into instant insights",
    secondaryImageAlt: "AI Text Summarizer capabilities: multi-format support, instant summaries and RAG-powered chat",
    gallery: [
      {
        src: "/images/projects/ai-text-summarizer (1).png",
        alt: "AI Text Summarizer landing page with headline, calls to action and summary statistics",
        caption: "Landing Page & Product Overview",
      },
      {
        src: "/images/projects/ai-text-summarizer (2).png",
        alt: "AI Text Summarizer capabilities cards for multi-format support, instant summaries and RAG-powered chat",
        caption: "Capabilities: Summaries & Document Chat",
      },
    ],
  },
  {
    slug: "fraud-detection-alert-system",
    index: "05",
    name: "Fraud Detection and Alert System",
    subtitle: "Risk Monitoring & Alert Presentation App",
    categoryType: "academic",
    category: "Academic",
    contextLabel: "Academic Coursework",
    role: "Full-Stack Development",
    shortDescription:
      "A full-stack fraud detection system built with Python, Django and React.js, using machine-learning fraud scoring and real-time alerts over WebSockets.",
    overview:
      "The Fraud Detection and Alert System is a full-stack web application built with Python, Django, and React.js. It scores transactions for fraud risk with a Scikit-learn model, keeps audit logs with role-based access control (RBAC), and uses REST APIs and WebSockets for real-time alerts and transaction monitoring.",
    problem:
      "Fraud indicators and alert records are difficult to act on quickly when presented as raw logs without clear visual hierarchy and status organization.",
    solution:
      "Built a full-stack React.js and Django application that scores transactions with machine learning, records audit logs, and pushes real-time alerts so flagged activity is easy to scan and review.",
    features: [
      "Machine-learning-based fraud scoring using Scikit-learn",
      "Audit logs and role-based access control (RBAC)",
      "REST APIs and WebSockets for real-time alerts and transaction monitoring",
      "Responsive React.js interface for reviewing flagged activity",
    ],
    contributions: [
      "Developed the full-stack fraud detection system using Python, Django, and React.js.",
      "Implemented machine-learning-based fraud scoring using Scikit-learn, audit logs, and RBAC.",
      "Built REST APIs and WebSockets for real-time alerts and transaction monitoring.",
    ],
    techStack: [
      { name: "React.js", role: "Alert dashboard and visualization UI" },
      { name: "Django", role: "Backend services and data orchestration" },
      { name: "Python", role: "Backend processing and logic" },
      { name: "Scikit-learn", role: "Machine-learning fraud scoring" },
      { name: "WebSockets", role: "Real-time alerts and transaction monitoring" },
    ],
    technologies: ["React.js", "Django", "Python", "Scikit-learn", "WebSockets"],
    liveUrl: "https://fraud-detection-and-alert-system-eta.vercel.app/",
    githubUrl: null,
    image: "/images/projects/fraud-detaction (2).png",
    lightImage: "/images/projects/fraud-detaction (2).png",
    secondaryImage: "/images/projects/fraud-detaction (3).png",
    lightSecondaryImage: "/images/projects/fraud-detaction (3).png",
    imageAlt: "Fraud Detection and Alert System hero landing interface preview",
    secondaryImageAlt: "Fraud Detection and Alert System analytics dashboard preview",
    gallery: [
      {
        src: "/images/projects/fraud-detaction (2).png",
        alt: "Fraud Detection landing page hero with quick links to dashboard",
        caption: "Landing Interface & System Overview",
      },
      {
        src: "/images/projects/fraud-detaction (3).png",
        alt: "Fraud Detection Dashboard displaying transaction metrics and category charts",
        caption: "Fraud Analytics Dashboard & Charts",
      },
      {
        src: "/images/projects/fraud-detaction (4).png",
        alt: "Fraud Detection Tool transaction details submission form",
        caption: "Transaction Inspection & Detection Form",
      },
      {
        src: "/images/projects/fraud-detaction (5).png",
        alt: "Transaction History view with safe, medium risk, and high risk counters",
        caption: "Transaction History & Risk Breakdown",
      },
      {
        src: "/images/projects/fraud-detaction (1).png",
        alt: "Activity Logs table with severity badges, IP tracking, and export controls",
        caption: "Activity Logs & Severity Audit Trail",
      },
    ],
  },
  {
    slug: "alovay-ecommerce",
    index: "06",
    name: "Alovay",
    subtitle: "E-Commerce Website",
    categoryType: "professional",
    category: "Professional",
    contextLabel: "Company Work · Digi Trend",
    role: "Frontend Development",
    shortDescription:
      "A modern kitchenware and home essentials e-commerce website featuring responsive Next.js and Tailwind CSS frontend interfaces.",
    overview:
      "Alovay is an e-commerce platform for kitchenware and home essentials built during my Software Engineer Internship at Digi Trend One Stop Branding Solution. My contribution focused on developing responsive, interactive frontend interfaces with Next.js and Tailwind CSS inside a Node.js, Express.js, and PostgreSQL architecture.",
    problem:
      "Home essentials and kitchenware storefronts need clean product presentation, effortless category browsing, and responsive interactive components across viewports.",
    solution:
      "Developed responsive frontend pages and reusable UI components using Next.js and Tailwind CSS, organizing product showcases and category navigation for a smooth shopping experience.",
    features: [
      "Responsive storefront interfaces built with Next.js and Tailwind CSS",
      "Product showcases and structured category navigation",
      "Interactive UI components designed for user-friendly browsing",
      "Reusable component architecture across desktop and mobile screens",
    ],
    contributions: [
      "Developed responsive frontend interfaces using Next.js and Tailwind CSS.",
      "Implemented product showcases, category navigation, and interactive UI components.",
      "Created reusable components with a focus on responsive design and user-friendly shopping experiences.",
    ],
    techStack: [
      { name: "Next.js", role: "Frontend storefront & routing (My contribution)" },
      { name: "Tailwind CSS", role: "Responsive UI styling (My contribution)" },
      { name: "Node.js", role: "Platform backend runtime" },
      { name: "Express.js", role: "Platform backend API layer" },
      { name: "PostgreSQL", role: "Platform relational database" },
    ],
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
    ],
    liveUrl: "https://alovay.co.in/",
    githubUrl: null,
    image: "/images/projects/Alovay (2).png",
    lightImage: "/images/projects/Alovay (2).png",
    secondaryImage: "/images/projects/Alovay (3).png",
    lightSecondaryImage: "/images/projects/Alovay (3).png",
    imageAlt: "Alovay modern kitchenware e-commerce storefront hero preview",
    secondaryImageAlt: "Alovay shop collection and filterable product catalog preview",
    gallery: [
      {
        src: "/images/projects/Alovay (2).png",
        alt: "Alovay homepage hero featuring modern kitchenware collection",
        caption: "Storefront Hero & Featured Kitchenware",
      },
      {
        src: "/images/projects/Alovay (3).png",
        alt: "Alovay shop collection page with search, categories, and price filter",
        caption: "Shop Collection & Filterable Catalog",
      },
      {
        src: "/images/projects/Alovay (4).png",
        alt: "Alovay about page highlighting kitchenware craftsmanship",
        caption: "About Alovay & Brand Overview",
      },
      {
        src: "/images/projects/Alovay (5).png",
        alt: "Alovay blog and articles grid",
        caption: "Editorial Blog & Product Guides",
      },
      {
        src: "/images/projects/Alovay (1).png",
        alt: "Alovay contact page with inquiry form",
        caption: "Customer Contact & Support Form",
      },
    ],
  },
  {
    slug: "university-management-system",
    index: "07",
    name: "University Management System",
    subtitle: "Academic Operations & Administration Platform",
    categoryType: "academic",
    category: "Academic",
    contextLabel: "Academic Coursework",
    role: "Full-Stack Development",
    shortDescription:
      "An academic management system covering student registration, staff and student attendance, staff management, results, timetable, and course assignment.",
    overview:
      "The University Management System is a full-stack academic project built with React.js on the frontend and Django (Python) on the backend, with REST API integration, to centralize core institutional workflows in one structured interface.",
    problem:
      "Academic administration often relies on disconnected records for student registration, attendance tracking, staff coordination, timetables, and exam results.",
    solution:
      "Unified key academic workflows into a dedicated React.js and Django web application where registration, staff and student attendance, staff records, course assignments, timetables, and results live in one cohesive system.",
    features: [
      "Student registration and record management",
      "Staff and student attendance management across sessions",
      "Staff management workflows and faculty records",
      "Results and timetable management",
      "Course assignment mapping between subjects, staff, and students",
    ],
    contributions: [
      "Built interactive management views and forms in React.js for core academic modules.",
      "Implemented backend models, business logic, and REST APIs using Python and Django.",
      "Implemented role-based access and REST APIs for efficient frontend-backend communication.",
      "Structured workflows across student registration, attendance, staff management, results, timetable, and course assignment.",
    ],
    techStack: [
      { name: "React.js", role: "Modular administrative and academic UI" },
      { name: "Django", role: "Backend framework, ORM, and API layer" },
      { name: "Python", role: "Core server-side application logic" },
      { name: "REST APIs", role: "Role-based frontend-backend communication" },
    ],
    technologies: ["React.js", "Django", "Python", "REST APIs"],
    liveUrl: "https://university-management-system-teal.vercel.app/",
    githubUrl: null,
    image: "/images/projects/collage-management-system (2).png",
    lightImage: "/images/projects/collage-management-system (2).png",
    secondaryImage: "/images/projects/collage-management-system (4).png",
    lightSecondaryImage: "/images/projects/collage-management-system (4).png",
    imageAlt: "University Management System UniPortal landing page with role-based portals",
    secondaryImageAlt: "University Management System admin dashboard for courses, HODs, and staff",
    gallery: [
      {
        src: "/images/projects/collage-management-system (2).png",
        alt: "UniPortal landing page with Student, Staff, HOD, and Admin portals",
        caption: "UniPortal Role-Based Landing Interface",
      },
      {
        src: "/images/projects/collage-management-system (4).png",
        alt: "Admin dashboard with registrations, courses, HODs, and staff assignment",
        caption: "Admin Dashboard & Course Assignment",
      },
      {
        src: "/images/projects/collage-management-system (3).png",
        alt: "HOD dashboard managing students, subjects, staff, results, and attendance",
        caption: "HOD Management & Academic Oversight",
      },
      {
        src: "/images/projects/collage-management-system (5).png",
        alt: "Staff dashboard for taking attendance and viewing assigned subjects",
        caption: "Staff Dashboard & Attendance Marking",
      },
      {
        src: "/images/projects/collage-management-system (1).png",
        alt: "Student attendance summary table and subject statistics",
        caption: "Student Attendance Summary View",
      },
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getProjectsByCategory(categoryType) {
  if (!categoryType || categoryType === "all") return projects;
  return projects.filter((project) => project.categoryType === categoryType);
}
