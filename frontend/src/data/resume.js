// Resume data — extracted verbatim from Sowrirajan M's resume.
// Do not modify without updating the source PDF.

export const PROFILE_PHOTO =
  "https://customer-assets.emergentagent.com/job_c91d5b51-099e-45f7-9490-d26ba5d82ee8/artifacts/5sewdfcz_sowri.jpeg";

export const RESUME_PDF =
  "https://customer-assets.emergentagent.com/job_c91d5b51-099e-45f7-9490-d26ba5d82ee8/artifacts/0mwuug5m_Sowrirajan__M.pdf";

export const RESUME = {
  name: "Sowrirajan M",
  title: "Associate Software Engineer",
  summary:
    "Recent Information Technology graduate with practical experience in Python, FastAPI, SQL, PostgreSQL, JavaScript, and API development through internships and projects. Experienced in developing AI-powered applications, optimizing backend systems, and implementing scalable software solutions. Eager to apply strong programming, problem-solving, and software development skills in a challenging entry-level software engineering role.",
  contact: {
    email: "rajansouri124@gmail.com",
    phone: "+91-9944051574",
    location: "Chennai, India",
    linkedin: "https://linkedin.com/in/sowrirajan-m",
    linkedinLabel: "linkedin.com/in/sowrirajan-m",
    github: "https://github.com/sowri347",
    githubLabel: "github.com/sowri347",
  },
  skills: [
    {
      category: "Programming & Query Languages",
      icon: "Code2",
      items: ["Python", "Java", "JavaScript", "SQL"],
    },
    {
      category: "Backend & Frameworks",
      icon: "Server",
      items: ["FastAPI", "Node.js", "REST APIs"],
    },
    {
      category: "Data Engineering",
      icon: "Database",
      items: [
        "ETL Pipelines",
        "Data Transformation",
        "Data Validation",
        "Pandas",
        "NumPy",
      ],
    },
    {
      category: "Databases",
      icon: "HardDrive",
      items: ["PostgreSQL", "SQL (query optimization)", "Schema Design"],
    },
    {
      category: "AI / ML",
      icon: "Brain",
      items: [
        "LLM Integration",
        "RAG Pipelines",
        "LangChain",
        "ChromaDB",
        "OpenAI API",
      ],
    },
    {
      category: "DevOps, Cloud & Tools",
      icon: "Cloud",
      items: [
        "Docker",
        "Git",
        "GitHub",
        "CI/CD Pipelines",
        "Oracle Cloud Infrastructure (OCI)",
        "AWS Concepts",
      ],
    },
  ],
  experience: [
    {
      company: "HackGeniX Tech Private Limited",
      role: "Application Developer",
      dates: "Feb 2024 – Mar 2024",
      location: "Chennai",
      bullets: [
        "Converted Figma designs into responsive, production-ready web applications with high design accuracy.",
        "Developed a CRUD-based appointment scheduling system using real-time updates and validation logic.",
        "Improved scheduling reliability by implementing conflict detection and data validation.",
      ],
    },
    {
      company: "HackGeniX Tech Private Limited",
      role: "Software Development Engineer Intern",
      dates: "Feb 2023 – Mar 2023",
      location: "Chennai",
      bullets: [
        "Developed an AI-powered application that generated test cases from UI screenshots, reducing manual QA effort by 60%.",
        "Built scalable backend APIs with Python, FastAPI, logging, and error handling.",
        "Improved test coverage by automating UI element detection and edge-case identification.",
      ],
    },
    {
      company: "Skill Vertex",
      role: "Web Developer Intern",
      dates: "Jan 2023 – Mar 2023",
      location: "Chennai",
      bullets: [
        "Built an AI-powered resume screening platform to automate candidate evaluation.",
        "Developed backend APIs for resume processing and real-time candidate analysis.",
        "Enhanced candidate–job matching using contextual keyword analysis.",
      ],
    },
  ],
  projects: [
    {
      name: "Apex Sales Enterprise — AI Predictive CRM Platform",
      description:
        "AI-powered CRM platform for managing leads, customers, support tickets, and sales pipelines.",
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "React.js",
        "TypeScript",
        "Docker",
      ],
      features: [
        "Built scalable REST APIs with JWT authentication and role-based access control (RBAC).",
        "Integrated AI features: lead scoring, customer sentiment analysis, and LLM-generated sales insights.",
      ],
      image: "https://images.pexels.com/photos/14314638/pexels-photo-14314638.jpeg",
    },
    {
      name: "RAG AI Knowledge Assistant",
      description:
        "Retrieval-Augmented Generation app enabling users to chat with PDFs and enterprise documents. Implemented document ingestion, text chunking, embedding generation and semantic search.",
      tech: [
        "Python",
        "FastAPI",
        "ChromaDB",
        "OpenAI API",
        "PostgreSQL",
        "React.js",
      ],
      features: [
        "Semantic search with ChromaDB and LangChain.",
        "FastAPI services generating context-aware responses with source citations.",
      ],
      image: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6",
    },
    {
      name: "AI Code Review Assistant",
      description:
        "AI-powered code review platform that analyzes GitHub pull requests and provides improvement suggestions, bug detection, security scanning and code-quality scoring.",
      tech: [
        "Python",
        "FastAPI",
        "OpenAI API",
        "GitHub API",
        "PostgreSQL",
        "Docker",
      ],
      features: [
        "Automated repository analysis via GitHub APIs.",
        "Docker-based deployment with CI/CD-ready architecture.",
      ],
      image: "https://images.pexels.com/photos/8640331/pexels-photo-8640331.jpeg",
    },
  ],
  education: [
    {
      institution: "Sathyabama Institute of Science and Technology",
      degree: "Bachelor of Technology — Information Technology",
      dates: "Jun 2021 – Jun 2025",
      score: "CGPA: 6.7 / 10",
      location: "Chennai",
    },
    {
      institution: "The Merit Higher Secondary School",
      degree: "10th & 12th Grade",
      dates: "",
      score: "",
      location: "Chennai",
    },
  ],
  certifications: [
    { name: "Deep Learning Fundamentals", issuer: "" },
    { name: "Docker Essentials", issuer: "" },
    { name: "Generative AI Essentials", issuer: "" },
    { name: "OCI 2023 Foundations Associate", issuer: "Oracle" },
  ],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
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
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
