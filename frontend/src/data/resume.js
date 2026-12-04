// Resume data — synced with Sowrirajan M's updated resume PDF.

export const PROFILE_PHOTO =
  "https://customer-assets.emergentagent.com/job_c91d5b51-099e-45f7-9490-d26ba5d82ee8/artifacts/5sewdfcz_sowri.jpeg";

export const RESUME_PDF = "/Sowrirajan_M_Resume.pdf";

export const RESUME = {
  name: "Sowrirajan M",
  title: "Software Developer · Backend, AI & QA",
  roles: [
    "Software Developer",
    "Python & FastAPI Developer",
    "Java & Spring Boot Developer",
    "AI & RAG Engineer",
    "QA & Test Automation Engineer",
  ],
  summary:
    "Information Technology graduate with hands-on experience in Python, Java, SQL, backend development, REST APIs, databases, and software testing through internships and projects. Experienced in developing web applications, backend services, database-driven applications, test automation workflows, and AI-based solutions. Familiar with object-oriented programming, data structures, API development, debugging, and version control. Seeking an entry-level Software Developer, Python Developer, Java Developer, Data Engineer, or QA/Testing role.",
  targetRoles: [
    "Software Developer",
    "Python Developer",
    "Java Developer",
    "Data Engineer",
    "QA / Testing Engineer",
  ],
  contact: {
    email: "rajansouri124@gmail.com",
    phone: "+91-9944051574",
    location: "Chennai, Tamil Nadu",
    linkedin: "https://linkedin.com/in/sowrirajan-m",
    linkedinLabel: "linkedin.com/in/sowrirajan-m",
    github: "https://github.com/sowri347",
    githubLabel: "github.com/sowri347",
    portfolioUrl: "https://sowrirajan.vercel.app",
  },
  skills: [
    {
      category: "Programming",
      domain: "backend",
      icon: "Code2",
      accent: "blue",
      items: ["Python", "Java", "JavaScript", "SQL", "Bash"],
    },
    {
      category: "Core CS",
      domain: "backend",
      icon: "Cpu",
      accent: "indigo",
      items: [
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
        "DBMS",
        "Problem Solving",
      ],
    },
    {
      category: "Backend",
      domain: "backend",
      icon: "Server",
      accent: "cyan",
      items: [
        "Spring Boot",
        "FastAPI",
        "Node.js",
        "REST APIs",
        "Spring Data JPA",
        "JWT Authentication",
      ],
    },
    {
      category: "Databases",
      domain: "data",
      icon: "Database",
      accent: "emerald",
      items: ["PostgreSQL", "MySQL", "MongoDB", "ChromaDB (vector DB)"],
    },
    {
      category: "Data Engineering",
      domain: "data",
      icon: "BarChart3",
      accent: "blue",
      items: [
        "Pandas",
        "NumPy",
        "Data Processing",
        "Data Cleaning",
        "Feature Engineering",
      ],
    },
    {
      category: "Testing & QA",
      domain: "testing",
      icon: "FlaskConical",
      accent: "amber",
      items: [
        "Test Automation",
        "API Testing",
        "Test Case Development",
        "Functional Testing",
        "Debugging",
      ],
    },
    {
      category: "AI & NLP",
      domain: "ai",
      icon: "Brain",
      accent: "violet",
      items: [
        "RAG",
        "LLMs",
        "LangChain",
        "OpenAI API",
        "NLP",
        "Embeddings",
        "Semantic Search",
      ],
    },
    {
      category: "Tools & Cloud",
      domain: "tools",
      icon: "Wrench",
      accent: "cyan",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Maven",
        "Jupyter Notebook",
        "Oracle Cloud Infrastructure",
      ],
    },
  ],
  experience: [
    {
      company: "HackGeniX Tech Private Limited",
      role: "Software Development Engineer Intern",
      dates: "Feb 2023 – Mar 2023",
      location: "Chennai, India",
      tags: ["Python", "FastAPI", "Computer Vision", "QA Automation"],
      bullets: [
        "Developed a Python-based testing workflow that analysed UI screenshots and generated structured test cases to support software testing and QA processes.",
        "Built REST APIs using FastAPI with input validation, error handling, logging, and audit tracking for reliable, production-ready service delivery.",
        "Applied computer vision techniques to identify UI elements and improve consistency and coverage in automated testing workflows.",
        "Documented development and testing workflows for cross-team knowledge sharing and onboarding.",
      ],
    },
    {
      company: "Skill Vertex",
      role: "Web Developer Intern",
      dates: "Jan 2023 – Mar 2023",
      location: "Chennai, India",
      tags: ["Python", "NLP", "PostgreSQL", "REST APIs"],
      bullets: [
        "Developed a resume screening application using Python and NLP techniques for keyword extraction and automated candidate scoring.",
        "Built backend APIs for resume ingestion, processing, and real-time candidate ranking with optimised request handling.",
        "Worked with PostgreSQL to store and retrieve application data; optimised database queries for improved performance at scale.",
        "Participated in developing and testing application features based on project requirements in a collaborative team environment.",
      ],
    },
  ],
  projects: [
    {
      name: "E-Commerce Platform",
      year: "2026",
      category: "Java & Spring Boot",
      tagline: "Enterprise REST Backend with JWT, RBAC & Docker",
      description:
        "Backend e-commerce application for managing products, customers, shopping carts, and orders via REST APIs using Spring Boot and Spring Data JPA.",
      tech: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "PostgreSQL",
        "REST APIs",
        "JWT",
        "Docker",
      ],
      features: [
        "Developed REST APIs for products, customers, shopping carts, and order lifecycle management using Spring Boot and Spring Data JPA.",
        "Implemented JWT authentication, role-based access control, request validation, and global exception handling with relational PostgreSQL entities.",
        "Added API testing coverage and containerised the application with Docker for consistent, scalable deployment.",
      ],
      architecture: [
        "Controller → Service → JPA Repository layered architecture",
        "Stateless JWT filter chain with RBAC route guards",
        "PostgreSQL relational schema + Docker multi-stage build",
      ],
      image:
        "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      name: "AI CRM Platform",
      year: "2026",
      category: "Full-Stack & AI",
      tagline: "Full-Stack Sales Workflow & Sentiment Intelligence",
      description:
        "Full-stack CRM for managing customers, leads, and sales workflows with REST APIs, JWT auth, RBAC, input validation, and AI-powered sales insights.",
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Docker",
      ],
      features: [
        "Built REST APIs for customers, leads, and sales pipelines with JWT authentication, RBAC, input validation, and structured error handling.",
        "Integrated AI-based features for lead analysis, customer sentiment scoring, and automated sales insight generation.",
      ],
      architecture: [
        "React + TypeScript SPA backed by async FastAPI services",
        "Role-based access control & Pydantic schema validation",
        "LLM-assisted sentiment scoring & pipeline analytics",
      ],
      image:
        "https://images.pexels.com/photos/14314638/pexels-photo-14314638.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      name: "RAG Knowledge Assistant",
      year: "2026",
      category: "AI & RAG",
      tagline: "Citation-Backed Enterprise Document Q&A",
      description:
        "Document-based Q&A application using Retrieval-Augmented Generation with text chunking, embedding generation, and vector similarity search via ChromaDB.",
      tech: [
        "Python",
        "FastAPI",
        "LangChain",
        "ChromaDB",
        "OpenAI API",
        "PostgreSQL",
      ],
      features: [
        "Implemented document ingestion, semantic chunking, embedding generation, and vector similarity search via ChromaDB.",
        "Developed FastAPI services integrated with an LLM to process queries and generate context-aware, citation-backed answers from enterprise documents.",
      ],
      architecture: [
        "Document parser → Semantic chunker → Embedding pipeline",
        "ChromaDB vector index + PostgreSQL metadata store",
        "Grounded prompt orchestration with source citations",
      ],
      image:
        "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "AI Resume Editor",
      year: "2026",
      category: "AI & RAG",
      tagline: "Semantic JD Matching & ATS Skill-Gap Analyzer",
      description:
        "Application that compares resumes with job descriptions using semantic search and LLMs to identify skill gaps and generate ATS-friendly improvement recommendations.",
      tech: ["Python", "FastAPI", "RAG", "LLM", "Vector Database"],
      features: [
        "Compares candidate resumes against target job descriptions using vector semantic search and LLM reasoning.",
        "Pinpoints missing competencies, keyword alignment gaps, and generates actionable ATS-friendly bullet improvements.",
      ],
      architecture: [
        "Resume & JD embedding comparison via vector similarity",
        "Skill-gap extraction & structured JSON scoring",
        "LLM-powered ATS rewrite suggestions via FastAPI",
      ],
      image:
        "https://images.pexels.com/photos/8640331/pexels-photo-8640331.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
  ],
  education: [
    {
      institution: "Sathyabama Institute of Science and Technology",
      degree: "Bachelor of Technology, Information Technology",
      dates: "Jun 2021 – Jun 2025",
      location: "Chennai, India",
    },
  ],
  certifications: [
    {
      name: "Generative AI Essentials",
      issuer: "IBM",
      focus: "LLMs, Prompt Engineering & GenAI Workflows",
    },
    {
      name: "Docker Essentials",
      issuer: "Containerization",
      focus: "Images, Containers & Reproducible Deployments",
    },
    {
      name: "Deep Learning Fundamentals",
      issuer: "Neural Networks",
      focus: "Model Architectures, Training & Evaluation",
    },
    {
      name: "OCI 2023 Foundations Associate",
      issuer: "Oracle",
      focus: "Cloud Infrastructure, Networking & Security",
    },
  ],
  languages: [
    { name: "English", level: "Professional Proficiency" },
    { name: "Tamil", level: "Native / Fluent" },
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
