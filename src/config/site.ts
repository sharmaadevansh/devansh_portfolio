export interface ContactConfig {
  email: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resumeUrl: string;
  location: string;
  availabilityText: string;
}

export interface ProjectConfig {
  id: string;
  index: string;
  slug: "devtrack-ai" | "windows-ipc-framework";
  title: string;
  category: string;
  aesthetic: "saas" | "systems";
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  caseStudy: {
    problemStatement: string;
    solution: string;
    architectureSummary: string;
    architectureNodes: {
      id: string;
      label: string;
      layer: string;
      detail: string;
    }[];
    implementationDetails: {
      title: string;
      description: string;
      tags: string[];
    }[];
    engineeringDecisions: {
      decision: string;
      rationale: string;
      tradeoff: string;
    }[];
  };
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    projects?: ("devtrack-ai" | "windows-ipc-framework")[];
  }[];
}

export const SITE_CONFIG = {
  brand: {
    name: "Devansh Sharma",
    initials: "DS",
    title: "Full-Stack Developer | Systems Programming Enthusiast | Problem Solver",
    heroHeading: "Engineering Ideas Into Digital Experiences.",
    heroSubtitle: "Full-Stack Developer | Systems Programming Enthusiast",
    heroSupporting:
      "Building modern web applications, exploring system-level engineering and solving challenging problems through code.",
    aboutParagraphs: [
      "I'm a Computer Science undergraduate passionate about building scalable web applications, exploring systems programming and solving complex engineering problems.",
      "From developing full-stack analytics platforms to exploring low-level inter-process communication in Windows, I enjoy understanding technology at different levels of abstraction.",
    ],
  },

  /**
   * Centralized contact & social links.
   * Populate these fields from your resume when ready; any empty field
   * gracefully renders an explicit "Pending Configuration" state instead of
   * exposing dead or fabricated links.
   */
  contact: {
    email: "devanshpaulistya@gmail.com",
    github: "https://github.com/sharmaadevansh",
    linkedin: "",
    leetcode: "",
    resumeUrl: "",
    location: "Lovely Professional University, Punjab, India",
    availabilityText: "Open to Internships & Freelance",
  } satisfies ContactConfig,

  navigation: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Credentials", href: "/#credentials" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/#contact" },
  ],

  interests: [
    {
      id: "web-dev",
      index: "01",
      title: "WEB DEVELOPMENT",
      subtitle: "Modern Full-Stack Architecture",
      description:
        "Building responsive, scalable and interactive applications using modern JavaScript technologies.",
      focusTags: ["React.js", "Next.js", "TypeScript", "Node.js", "REST APIs"],
    },
    {
      id: "systems",
      index: "02",
      title: "SYSTEMS PROGRAMMING",
      subtitle: "OS Internals & Concurrency",
      description:
        "Exploring operating systems, inter-process communication, memory sharing and synchronization.",
      focusTags: ["C++", "Windows API", "Named Pipes", "Shared Memory", "Multithreading"],
    },
    {
      id: "dsa",
      index: "03",
      title: "PROBLEM SOLVING",
      subtitle: "Algorithms & Computational Efficiency",
      description:
        "Practicing data structures and algorithms and developing efficient solutions to computational problems.",
      focusTags: ["450+ LeetCode", "1490 Peak Rating", "Data Structures", "C++ / Java"],
    },
  ],

  skillGroups: [
    {
      id: "languages",
      category: "Programming Languages",
      description: "Core languages across systems programming, competitive coding, and web engineering.",
      items: [
        { name: "C++", projects: ["windows-ipc-framework"] },
        { name: "Python" },
        { name: "Java" },
        { name: "TypeScript" },
        { name: "JavaScript", projects: ["devtrack-ai"] },
      ],
    },
    {
      id: "frontend",
      category: "Frontend",
      description: "Component architecture, state management, responsive UI, and data visualization.",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "React.js", projects: ["devtrack-ai"] },
        { name: "Next.js" },
      ],
    },
    {
      id: "backend",
      category: "Backend",
      description: "API design, asynchronous integration, middleware pipelines, and server architectures.",
      items: [
        { name: "Node.js" },
        { name: "Express.js", projects: ["devtrack-ai"] },
      ],
    },
    {
      id: "databases",
      category: "Databases",
      description: "Document and relational schema design, indexing, and query optimization.",
      items: [
        { name: "MongoDB", projects: ["devtrack-ai"] },
        { name: "PostgreSQL" },
        { name: "MySQL" },
      ],
    },
    {
      id: "tools",
      category: "Tools & Deployment",
      description: "Version control, API verification, build workflows, and cloud hosting.",
      items: [
        { name: "Git" },
        { name: "GitHub", projects: ["devtrack-ai"] },
        { name: "Postman" },
        { name: "Vercel" },
        { name: "Render" },
        { name: "VS Code" },
      ],
    },
    {
      id: "core-cs",
      category: "Core Computer Science",
      description: "Academic and practical foundations powering both application and system-level work.",
      items: [
        { name: "Data Structures and Algorithms" },
        { name: "Operating Systems", projects: ["windows-ipc-framework"] },
        { name: "Database Management Systems" },
        { name: "Object-Oriented Programming" },
        { name: "Computer Networks", projects: ["windows-ipc-framework"] },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "devtrack-ai",
      index: "01",
      slug: "devtrack-ai",
      title: "DevTrack.AI",
      category: "Full-Stack Development",
      aesthetic: "saas",
      tagline: "Unified Multi-Platform Coding Analytics & Project Workspace",
      description:
        "A developer analytics dashboard that integrates multiple coding platforms to help developers track their coding activity, explore repositories and manage projects.",
      highlights: [
        "Integrated five coding platforms: GitHub, LeetCode, Codeforces, CodeChef and GeeksforGeeks.",
        "REST API integration.",
        "Asynchronous data fetching.",
        "Repository explorer with search, filtering and sorting.",
        "Project tracking with priorities, technology labels and deadlines.",
        "React Context API for state management.",
        "Data visualization using Recharts.",
      ],
      techStack: [
        "React.js",
        "JavaScript",
        "Vite",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Axios",
        "Recharts",
      ],
      repoUrl: "",
      liveUrl: "",
      caseStudy: {
        problemStatement:
          "Developers regularly split their practice, competitive programming, and open-source engineering across separate platforms—GitHub, LeetCode, Codeforces, CodeChef, and GeeksforGeeks—while tracking personal project tasks in unrelated note apps. Switching tabs fragments visibility into coding consistency, repository progress, and active deadlines.",
        solution:
          "DevTrack.AI consolidates activity across all five platforms into one unified analytics workspace backed by an Express.js and MongoDB backend. It pairs asynchronous REST data synchronization with an interactive repository explorer and an integrated project manager supporting priority levels, technology labels, and deadlines.",
        architectureSummary:
          "A decoupled React + Vite client manages global application state via React Context API and communicates with an Express.js REST server through Axios. The backend normalizes platform responses from external coding endpoints and persists user projects and aggregated records in MongoDB, feeding structured datasets into Recharts visualizations.",
        architectureNodes: [
          {
            id: "platforms",
            label: "5 Platform Connectors",
            layer: "External Data Sources",
            detail: "GitHub, LeetCode, Codeforces, CodeChef, and GeeksforGeeks APIs fetched asynchronously.",
          },
          {
            id: "express",
            label: "Express.js REST Layer",
            layer: "Backend Aggregation",
            detail: "Normalizes heterogeneous platform schemas and handles project CRUD endpoints.",
          },
          {
            id: "mongodb",
            label: "MongoDB Persistence",
            layer: "Database Storage",
            detail: "Stores project boards, priority metadata, technology labels, deadlines, and user state.",
          },
          {
            id: "react-context",
            label: "React + Context API",
            layer: "Frontend State",
            detail: "Coordinates repository filtering, sorting, Axios data fetching, and Recharts views.",
          },
        ],
        implementationDetails: [
          {
            title: "Asynchronous Multi-Platform Aggregation",
            description:
              "Orchestrated concurrent REST API requests via Axios so profiles across GitHub, LeetCode, Codeforces, CodeChef, and GeeksforGeeks resolve cleanly without blocking UI interaction.",
            tags: ["Axios", "REST APIs", "Async Fetching"],
          },
          {
            title: "Searchable & Filterable Repository Explorer",
            description:
              "Built an interactive repository catalog enabling instant keyword search, filtering, and multi-criteria sorting over fetched GitHub repository metadata.",
            tags: ["React.js", "Search & Sort", "GitHub Integration"],
          },
          {
            title: "Project Tracking with Priorities & Deadlines",
            description:
              "Designed a persistent MongoDB-backed project manager allowing developers to assign priorities, categorize work with technology labels, and monitor deadlines alongside their coding metrics.",
            tags: ["MongoDB", "Express.js", "Context API"],
          },
          {
            title: "Composable Analytics Visualization",
            description:
              "Connected normalized platform records into responsive Recharts graphs so activity distributions and progress trends stay legible across screen sizes.",
            tags: ["Recharts", "Vite", "Responsive UI"],
          },
        ],
        engineeringDecisions: [
          {
            decision: "React Context API for State Management",
            rationale:
              "Kept state sharing across dashboard panels, repository filters, and project trackers lightweight without introducing heavy external state boilerplate.",
            tradeoff:
              "Structured context boundaries carefully to prevent unnecessary re-renders across Recharts views when project filters update.",
          },
          {
            decision: "Express.js Middleware Aggregation over Direct Client Calls",
            rationale:
              "Routing external coding-platform lookups through Express.js centralizes error handling, response normalization, and MongoDB persistence.",
            tradeoff:
              "Requires managing backend endpoint availability and response formatting across five distinct platform schemas.",
          },
          {
            decision: "Recharts for Dashboard Telemetry",
            rationale:
              "Declarative React composition integrates directly with Context state and supports clean SVG responsiveness across desktop and mobile viewports.",
            tradeoff:
              "Requires explicit container sizing safeguards so chart axes stay crisp on narrow viewports.",
          },
        ],
      },
    },
    {
      id: "windows-ipc-framework",
      index: "02",
      slug: "windows-ipc-framework",
      title: "Windows IPC Framework",
      category: "Systems Programming",
      aesthetic: "systems",
      tagline: "Low-Level Inter-Process Communication, Synchronization & Secure Server Architecture",
      description:
        "A Windows-based inter-process communication framework designed to explore low-level communication, synchronization and secure client-server interactions.",
      highlights: [
        "Named Pipes.",
        "Shared Memory.",
        "Winsock2 HTTP server.",
        "Custom REST endpoints.",
        "Token-based authentication.",
        "Audit logging.",
        "XOR encryption.",
        "Spinlock synchronization.",
        "Race-condition mitigation.",
      ],
      techStack: [
        "C++",
        "Windows API",
        "Winsock2",
        "Named Pipes",
        "Shared Memory",
        "CMake",
        "Multithreading",
      ],
      repoUrl: "",
      liveUrl: "",
      caseStudy: {
        problemStatement:
          "Understanding operating system concurrency and inter-process boundaries requires working directly below high-level frameworks. Without controlled synchronization, shared memory regions suffer race conditions, while unauthenticated local channels expose sensitive inter-process messages.",
        solution:
          "Engineered a modular C++ Windows IPC framework using native Windows API primitives and Winsock2. It combines high-throughput Shared Memory and Named Pipes with a custom HTTP server exposing REST endpoints, protected by token-based authentication, XOR payload encryption, spinlock synchronization, and structured audit logging.",
        architectureSummary:
          "Built with CMake in modern C++, the framework separates transport channels (Named Pipes, Shared Memory mappings, and a multithreaded Winsock2 HTTP listener) from security and concurrency primitives. Spinlocks guard critical shared-memory writes against race conditions while every authenticated request passes through token validation and audit logging.",
        architectureNodes: [
          {
            id: "winsock-http",
            label: "Winsock2 HTTP Listener",
            layer: "Network & REST Surface",
            detail: "Multithreaded socket listener routing incoming requests to custom REST endpoints.",
          },
          {
            id: "security",
            label: "Token Auth & XOR Cipher",
            layer: "Security & Audit",
            detail: "Validates caller tokens, encrypts IPC payloads with XOR, and records operations to audit logs.",
          },
          {
            id: "sync",
            label: "Spinlock Synchronization",
            layer: "Concurrency Guard",
            detail: "Serializes critical section access across threads/processes to mitigate race conditions.",
          },
          {
            id: "ipc-channels",
            label: "Named Pipes & Shared Memory",
            layer: "Windows Kernel IPC",
            detail: "Direct Win32 Named Pipe message streams and mapped Shared Memory regions.",
          },
        ],
        implementationDetails: [
          {
            title: "Dual-Channel Win32 IPC (Named Pipes & Shared Memory)",
            description:
              "Implemented direct Windows API Named Pipe channels alongside mapped Shared Memory segments to study message-oriented vs. memory-mapped inter-process exchange.",
            tags: ["Windows API", "Named Pipes", "Shared Memory"],
          },
          {
            title: "Spinlock & Race-Condition Mitigation",
            description:
              "Built spinlock synchronization around shared state transitions across concurrent worker threads so read/write operations maintain consistency under contention.",
            tags: ["Spinlock", "Multithreading", "C++"],
          },
          {
            title: "Custom Winsock2 HTTP Server & REST Endpoints",
            description:
              "Constructed an HTTP server directly atop Winsock2 sockets, parsing requests and dispatching custom REST endpoints without external web frameworks.",
            tags: ["Winsock2", "REST Endpoints", "TCP/IP"],
          },
          {
            title: "Token Authentication, XOR Encryption & Audit Trail",
            description:
              "Added token-based request verification, lightweight XOR payload obfuscation/encryption for IPC messages, and persistent audit logging for traceability.",
            tags: ["Token Auth", "XOR Encryption", "Audit Logging"],
          },
        ],
        engineeringDecisions: [
          {
            decision: "Combining Named Pipes with Shared Memory",
            rationale:
              "Named Pipes simplify structured client-server messaging and access boundaries, while Shared Memory demonstrates zero-copy memory mapping behavior under Windows.",
            tradeoff:
              "Shared Memory demands explicit spinlock coordination to prevent torn reads or race conditions.",
          },
          {
            decision: "Raw Winsock2 HTTP Implementation over Third-Party Servers",
            rationale:
              "Handling raw sockets, HTTP request parsing, and endpoint routing directly deepens practical understanding of network protocols and socket lifecycles.",
            tradeoff:
              "Focused strictly on custom REST endpoint semantics and token validation rather than full HTTP/2 compliance.",
          },
          {
            decision: "Spinlock Synchronization for Short Critical Sections",
            rationale:
              "Avoids heavy OS kernel context-switch overhead during brief shared-state updates across active threads.",
            tradeoff:
              "Best suited to short lock hold durations where busy-waiting stays brief.",
          },
        ],
      },
    },
  ] satisfies ProjectConfig[],

  achievements: [
    {
      id: "leetcode-solved",
      value: 450,
      suffix: "+",
      label: "LeetCode Problems Solved",
      detail: "Consistent algorithmic practice across data structures, dynamic programming, graphs, and optimization.",
      tag: "DSA Practice",
    },
    {
      id: "peak-rating",
      value: 1490,
      suffix: "",
      label: "Peak Contest Rating",
      detail: "Demonstrated timed problem-solving accuracy under competitive programming constraints.",
      tag: "Contest Rating",
    },
    {
      id: "debate-runner-up",
      value: null,
      displayText: "Runner-Up",
      label: "Debate Competition — CPE, LPU",
      detail: "Recognized for structured argumentation, clarity of thought, and technical communication under pressure.",
      tag: "Communication",
    },
  ],

  education: {
    degree: "B.Tech Computer Science and Engineering",
    institution: "Lovely Professional University",
    cgpa: "8.27",
    duration: "2024 – Present",
  },

  training: {
    title: "React.js Summer Training",
    provider: "Lovely Professional University",
    focus: "Component architecture, hooks, state management, and modern frontend application workflows.",
  },

  certificates: [
    {
      id: "cert-react",
      title: "React.js",
      issuer: "Udemy",
      domain: "Frontend Engineering",
    },
    {
      id: "cert-dbms",
      title: "Database Management System Part-1",
      issuer: "Infosys Springboard",
      domain: "Databases & SQL",
    },
    {
      id: "cert-cpp",
      title: "Programming using C++",
      issuer: "Infosys Springboard",
      domain: "Systems & OOP",
    },
    {
      id: "cert-c",
      title: "Programming using C",
      issuer: "CodingTantra",
      domain: "Low-Level Foundations",
    },
  ],

  services: [
    {
      id: "business-web",
      index: "01",
      title: "Business Website Development",
      description:
        "Fast, credible, mobile-first company websites designed to communicate clear value and convert visitors into inquiries.",
      deliverables: ["Responsive Layout", "SEO Foundations", "Lead Capture"],
    },
    {
      id: "landing-page",
      index: "02",
      title: "Landing Page Development",
      description:
        "High-clarity product or campaign landing pages with intentional motion, crisp visual hierarchy, and sub-second perceived load.",
      deliverables: ["Conversion Focus", "Interactive Motion", "Cross-Device QA"],
    },
    {
      id: "portfolio",
      index: "03",
      title: "Personal Portfolio Development",
      description:
        "Bespoke interactive developer, designer, or founder portfolios tailored around real work instead of generic templates.",
      deliverables: ["Custom Identity", "Case Study Views", "Accessible UI"],
    },
    {
      id: "react-app",
      index: "04",
      title: "React Application Development",
      description:
        "Interactive client dashboards, state-driven workflows, and data visualization interfaces built with React.js and TypeScript.",
      deliverables: ["Modular Components", "API Integration", "Clean State Flow"],
    },
    {
      id: "fullstack",
      index: "05",
      title: "Full-Stack Web Development",
      description:
        "End-to-end Next.js, Node.js, and Express.js applications backed by MongoDB or PostgreSQL with clean REST architecture.",
      deliverables: ["Backend APIs", "Database Modeling", "Production Deploy"],
    },
    {
      id: "redesign",
      index: "06",
      title: "Website Redesign",
      description:
        "Modernizing dated sites for sharper typography, responsive glassmorphic polish, accessibility compliance, and Lighthouse speed.",
      deliverables: ["UI Overhaul", "Performance Tune", "Mobile Compatibility"],
    },
  ],
} as const;
