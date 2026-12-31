export interface ContactConfig {
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagram: string;
  instagramDmUrl: string;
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
  slug: "devtrack-ai" | "windows-ipc-framework" | "linkforge";
  title: string;
  category: string;
  filterGroup: "fullstack" | "systems";
  aesthetic: "saas" | "systems" | "architecture";
  previewImage: string;
  previewSpec: string;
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

export interface AdditionalRepoProject {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: "fullstack" | "systems" | "extension";
  previewImage: string;
  previewSpec: string;
  isDemoTile?: boolean;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    projects?: ("devtrack-ai" | "windows-ipc-framework" | "linkforge")[];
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

  contact: {
    email: "devanshpaulistya@gmail.com",
    phone: "+91 70278 20848",
    whatsappNumber: "917027820848",
    whatsappUrl: "https://wa.me/917027820848",
    instagramHandle: "sharmaadevansh",
    instagram: "https://www.instagram.com/sharmaadevansh/",
    instagramDmUrl: "https://ig.me/m/sharmaadevansh",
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
      focusTags: ["C++17", "Windows API", "Named Pipes", "Shared Memory", "Multithreading"],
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
        { name: "JavaScript", projects: ["devtrack-ai", "linkforge"] },
      ],
    },
    {
      id: "frontend",
      category: "Frontend",
      description: "Component architecture, state management, responsive UI, and data visualization.",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "React.js", projects: ["devtrack-ai", "linkforge"] },
        { name: "Next.js", projects: ["linkforge"] },
      ],
    },
    {
      id: "backend",
      category: "Backend",
      description: "API design, asynchronous integration, middleware pipelines, and server architectures.",
      items: [
        { name: "Node.js", projects: ["devtrack-ai", "linkforge"] },
        { name: "Express.js", projects: ["devtrack-ai", "linkforge"] },
      ],
    },
    {
      id: "databases",
      category: "Databases",
      description: "Document and relational schema design, indexing, caching, and query optimization.",
      items: [
        { name: "MongoDB", projects: ["devtrack-ai", "linkforge"] },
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
        { name: "Vercel", projects: ["linkforge"] },
        { name: "Render", projects: ["devtrack-ai", "linkforge"] },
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
        { name: "Database Management Systems", projects: ["linkforge"] },
        { name: "Object-Oriented Programming" },
        { name: "Computer Networks", projects: ["windows-ipc-framework", "linkforge"] },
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
      filterGroup: "fullstack",
      aesthetic: "saas",
      previewImage: "/projects/devtrack-ai.svg",
      previewSpec: "5 APIs  |  Recharts",
      tagline: "Unified Multi-Platform Coding Analytics & Developer Intelligence Platform",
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
      repoUrl: "https://github.com/sharmaadevansh/dev-tracker",
      liveUrl: "https://dev-tracker-v2i0.onrender.com",
      caseStudy: {
        problemStatement:
          "Developers regularly split their practice, competitive programming, and open-source engineering across separate platforms—GitHub, LeetCode, Codeforces, CodeChef, and GeeksforGeeks—while tracking personal project tasks in unrelated note apps. Switching tabs fragments visibility into coding consistency, repository progress, and active deadlines.",
        solution:
          "DevTrack.AI consolidates activity across all five platforms into one unified analytics workspace backed by an Express.js and MongoDB backend. It pairs asynchronous REST data synchronization with an interactive repository explorer, DevScore leaderboard, ATS resume tools, and an integrated project manager supporting priority levels, technology labels, and deadlines.",
        architectureSummary:
          "A decoupled React + Vite client manages global application state via React Context API (AuthContext, UserContext, ThemeContext) and communicates with an Express.js REST server through Axios. The backend normalizes platform responses from external coding endpoints and persists user projects and aggregated records in MongoDB Atlas, feeding structured datasets into Recharts visualizations.",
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
            detail: "Normalizes heterogeneous platform schemas, computes DevScore rankings, and serves project CRUD endpoints.",
          },
          {
            id: "mongodb",
            label: "MongoDB Persistence",
            layer: "Database Storage",
            detail: "Stores project boards, priority metadata, technology labels, deadlines, rankings, and user state.",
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
              "Built an interactive repository catalog enabling instant keyword search, language filtering, and multi-criteria sorting over fetched GitHub repository metadata.",
            tags: ["React.js", "Search & Sort", "GitHub Integration"],
          },
          {
            title: "Project Tracking with Priorities & Deadlines",
            description:
              "Designed a persistent MongoDB-backed project manager allowing developers to assign priorities, categorize work with technology labels, and monitor deadlines alongside their coding metrics.",
            tags: ["MongoDB", "Express.js", "Context API"],
          },
          {
            title: "Composable Analytics Visualization & DevScore",
            description:
              "Connected normalized platform records into responsive Recharts graphs, activity heatmaps, and composite DevScore leaderboard rankings.",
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
              "Routing external coding-platform lookups through Express.js centralizes error handling, response normalization, JWT security, and MongoDB persistence.",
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
      filterGroup: "systems",
      aesthetic: "systems",
      previewImage: "/projects/windows-ipc.svg",
      previewSpec: "C++17  |  Win32",
      tagline: "C++17 Windows Inter-Process Communication, Synchronization & Secure Server",
      description:
        "A Windows-based inter-process communication framework designed to explore low-level communication, synchronization and secure client-server interactions.",
      highlights: [
        "Named Pipes (CreateNamedPipe / WriteFile / ReadFile).",
        "Shared Memory (CreateFileMapping + MapViewOfFile).",
        "Windows Mailslot Message Queues (CreateMailslot).",
        "Raw Winsock2 HTTP server (no external libs).",
        "Custom REST endpoints & web monitoring dashboard.",
        "Token-based authentication & revocation.",
        "Timestamped audit logging.",
        "XOR payload encryption.",
        "InterlockedCompareExchange spinlock & race-condition mitigation.",
      ],
      techStack: [
        "C++17",
        "Windows API",
        "Winsock2",
        "Named Pipes",
        "Shared Memory",
        "CMake",
        "Multithreading",
      ],
      repoUrl: "https://github.com/sharmaadevansh/Operating-System",
      liveUrl: "",
      caseStudy: {
        problemStatement:
          "Understanding operating system concurrency and inter-process boundaries requires working directly below high-level frameworks. Without controlled synchronization, shared memory regions suffer race conditions, while unauthenticated local channels expose sensitive inter-process messages.",
        solution:
          "Engineered a modular C++17 Windows IPC framework (`ipc_server.exe`) using native Windows SDK APIs and raw Winsock2 with zero third-party dependencies. It combines Named Pipes, Mailslot Message Queues, and Shared Memory mappings with a custom HTTP server exposing REST endpoints and an interactive dashboard UI—protected by 32-char token authentication, XOR encryption, spinlock synchronization, and audit logging.",
        architectureSummary:
          "Built with CMake or MSVC `cl.exe` in C++17, `main.cpp` initializes `ipc_core.h` channels and boots the Winsock2 HTTP router (`http_server.h`) serving `dashboard.html`. `InterlockedCompareExchange` spinlocks guard shared-memory critical sections against race conditions while every authenticated request passes through token ACL checks and audit logging.",
        architectureNodes: [
          {
            id: "winsock-http",
            label: "Winsock2 HTTP Listener",
            layer: "http_server.h · Network Surface",
            detail: "Raw Winsock2 socket server routing browser and client calls to custom REST endpoints without external HTTP libs.",
          },
          {
            id: "security",
            label: "Token Auth & XOR Cipher",
            layer: "ipc_core.h · Security & Audit",
            detail: "Issues and revokes 32-char session tokens, applies XOR encryption, and writes timestamped audit log entries.",
          },
          {
            id: "sync",
            label: "Spinlock Synchronization",
            layer: "InterlockedCompareExchange",
            detail: "Serializes critical section writes across concurrent threads/processes on Shared Memory to prevent race conditions.",
          },
          {
            id: "ipc-channels",
            label: "Pipes, Mailslots & Shared Memory",
            layer: "Windows Kernel IPC",
            detail: "Native CreateNamedPipe streams, CreateMailslot queues, and CreateFileMapping / MapViewOfFile shared regions.",
          },
        ],
        implementationDetails: [
          {
            title: "Multi-Mechanism Win32 IPC Core",
            description:
              "Implemented Win32 Named Pipes (`CreateNamedPipe`), Mailslot message queues (`CreateMailslot`), and Shared Memory (`CreateFileMapping` / `MapViewOfFile`) inside `ipc_core.h`.",
            tags: ["Windows API", "Named Pipes", "Shared Memory"],
          },
          {
            title: "Spinlock & Race-Condition Mitigation",
            description:
              "Used atomic `InterlockedCompareExchange` spinlock synchronization around shared memory writes so concurrent accesses maintain integrity without data races.",
            tags: ["Spinlock", "Multithreading", "C++17"],
          },
          {
            title: "Zero-Dependency Winsock2 HTTP Server & Dashboard",
            description:
              "Constructed an HTTP server directly atop `ws2_32.lib` sockets in `http_server.h`, serving REST routes and `dashboard.html` for live channel monitoring.",
            tags: ["Winsock2", "REST Endpoints", "TCP/IP"],
          },
          {
            title: "Token Authentication, XOR Encryption & Audit Trail",
            description:
              "Enforced master-issued session tokens with live revocation, swappable XOR payload encryption, and timestamped audit logging across all IPC actions.",
            tags: ["Token Auth", "XOR Encryption", "Audit Logging"],
          },
        ],
        engineeringDecisions: [
          {
            decision: "Zero Third-Party Dependencies (Native Windows SDK + Winsock2)",
            rationale:
              "Building directly against `ws2_32.lib` and Win32 kernel primitives exposes real socket lifecycles, HTTP framing, and OS handle management.",
            tradeoff:
              "Focused on clean custom REST endpoints and educational clarity rather than full HTTP/2 compliance.",
          },
          {
            decision: "Combining Named Pipes, Mailslots & Shared Memory",
            rationale:
              "Allows side-by-side comparison of byte-stream pipes, prioritized message queues, and zero-copy mapped memory within one harness.",
            tradeoff:
              "Shared Memory demands explicit atomic spinlock coordination to prevent torn reads or race conditions.",
          },
          {
            decision: "InterlockedCompareExchange Spinlock for Short Critical Sections",
            rationale:
              "Avoids kernel mutex context-switch overhead during brief shared-memory buffer updates.",
            tradeoff:
              "Intended for short critical sections where busy-wait contention stays minimal.",
          },
        ],
      },
    },
    {
      id: "linkforge",
      index: "03",
      slug: "linkforge",
      title: "LinkForge",
      category: "Full-Stack & Caching",
      filterGroup: "fullstack",
      aesthetic: "architecture",
      previewImage: "/projects/linkforge.svg",
      previewSpec: "Redis  |  302 Cache",
      tagline: "URL Shortener & Click Analytics Platform with Redis Cache & Async Worker",
      description:
        "A full-stack JavaScript URL shortening and click analytics platform built as a modular monorepo with Next.js 14, Express, MongoDB Atlas, and Redis.",
      highlights: [
        "Collision-resistant 7-character Base62 short codes with unique MongoDB index retry handling.",
        "Custom aliases (3–50 chars) with reserved-slug protection and link expiration (410 Gone).",
        "Cache-first 302 redirects via Redis (ioredis) with automatic in-memory TTL fallback.",
        "Asynchronous click analytics (timestamps, referrer, device, browser) with 7d/30d/90d charts.",
        "Standalone @linkforge/worker Redis queue consumer + in-process EventEmitter fallback.",
        "Shared Zod validation blocking dangerous schemes, JWT + HttpOnly refresh cookies, Pino & Prometheus /metrics.",
      ],
      techStack: [
        "Next.js 14",
        "Express.js",
        "MongoDB Atlas",
        "Redis",
        "Zustand",
        "React Query",
        "Zod",
        "Recharts",
      ],
      repoUrl: "https://github.com/sharmaadevansh/URL-SHORTNER",
      liveUrl: "https://url-shortner-theta-ruby.vercel.app",
      caseStudy: {
        problemStatement:
          "Naive URL shorteners block user redirects on database writes and analytics parsing, while lacking strict URL scheme validation, expiration semantics, and graceful fallbacks when external cache infrastructure is unavailable.",
        solution:
          "Architected LinkForge as an npm-workspaces monorepo (`apps/web`, `apps/api`, `apps/worker`, `packages/shared`) combining cache-first 302 redirects with asynchronous click event queuing, shared Zod security validation, and full observability via Pino and Prometheus.",
        architectureSummary:
          "The Next.js 14 frontend (deployed on Vercel) communicates with the Express API (deployed on Render). Redirect lookups (`GET /:code`) check Redis/in-memory cache first before querying MongoDB Atlas, while click metadata emits asynchronously to `@linkforge/worker` (or an in-process EventEmitter fallback) so redirects stay non-blocking.",
        architectureNodes: [
          {
            id: "nextjs-web",
            label: "Next.js 14 Web App",
            layer: "apps/web · Vercel",
            detail: "App Router dashboard using TanStack Query, Zustand auth state, React Hook Form, Zod, and Recharts analytics.",
          },
          {
            id: "express-api",
            label: "Express API & Redirect Engine",
            layer: "apps/api · Render",
            detail: "Generates Base62 codes, validates URLs with @linkforge/shared, handles JWT refresh rotation, and issues 302/410 responses.",
          },
          {
            id: "redis-cache",
            label: "Redis / In-Memory Cache",
            layer: "Cache-First Lookup",
            detail: "Stores active slug-to-URL mappings with TTL clamped to link expiration and falls back seamlessly in-memory.",
          },
          {
            id: "worker-db",
            label: "Async Worker & MongoDB",
            layer: "apps/worker + MongoDB Atlas",
            detail: "Consumes click events asynchronously via Redis queue or in-process EventEmitter and persists analytics records.",
          },
        ],
        implementationDetails: [
          {
            title: "Cache-First 302 Redirects & Expiration Lifecycle",
            description:
              "Resolves short codes against Redis (`ioredis`) with TTL clamped to expiry timestamps, returning HTTP 410 Gone for expired links and 404 for unknown/disabled aliases.",
            tags: ["Redis", "Express", "302 Redirects"],
          },
          {
            title: "Non-Blocking Asynchronous Click Analytics",
            description:
              "Captures referrer host, device type, and browser family via `ua-parser-js` off the critical redirect path using a Redis queue worker or local EventEmitter fallback.",
            tags: ["Queue Worker", "Recharts", "Analytics"],
          },
          {
            title: "Shared Zod Validation & Token Security",
            description:
              "Enforces shared `@linkforge/shared` Zod schemas rejecting `javascript:` and `data:` URIs alongside bcryptjs hashing, HttpOnly refresh cookies, Helmet, and rate limiters.",
            tags: ["Zod", "JWT", "Security"],
          },
          {
            title: "Observability & Automated CI Verification",
            description:
              "Exposes `/health/live`, `/health/ready`, and Prometheus `/metrics` with structured Pino JSON logs and Vitest + Supertest CI checks via GitHub Actions.",
            tags: ["Pino", "Prometheus", "Vitest"],
          },
        ],
        engineeringDecisions: [
          {
            decision: "Dual-Mode Cache & Queue Fallback",
            rationale:
              "Automatically degrading from Redis to an in-memory TTL cache and in-process EventEmitter keeps the platform resilient across single-node deployments.",
            tradeoff:
              "In-memory fallback stores transient cache per instance rather than sharing state across multiple horizontal workers.",
          },
          {
            decision: "Shared Schema Package Across Frontend and Backend",
            rationale:
              "Sharing Zod validation schemas via `@linkforge/shared` guarantees identical URL safety rules and error messages in the form UI and API middleware.",
            tradeoff:
              "Requires coordinating workspace builds across the npm monorepo.",
          },
          {
            decision: "Decoupled Redirect Path from Click Persistence",
            rationale:
              "Publishing click events asynchronously avoids blocking user redirects on database writes and user-agent parsing.",
            tradeoff:
              "Analytics dashboards reflect eventual consistency briefly after high click bursts.",
          },
        ],
      },
    },
  ] satisfies ProjectConfig[],

  additionalProjects: [
    {
      id: "sakshatkar-ai",
      index: "04",
      title: "Sākṣātkār AI Interviewer",
      category: "Full-Stack Monorepo",
      filterGroup: "fullstack",
      previewImage: "/projects/sakshatkar-ai.svg",
      previewSpec: "Turborepo  |  TS",
      repoName: "sharmaadevansh/sakshatkar-ai--interviewer-",
      repoUrl: "https://github.com/sharmaadevansh/sakshatkar-ai--interviewer-",
      description:
        "Full-stack interview preparation platform built as a TypeScript Turborepo monorepo. Processes submitted LinkedIn and GitHub profile URLs via a backend API to power interactive interview sessions and tailored feedback.",
      highlights: [
        "Turborepo workspace architecture with apps/* and packages/*.",
        "Processes LinkedIn and GitHub URLs through backend API workflows.",
        "Interactive interview preparation flow and structured results UI.",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Turborepo"],
    },
    {
      id: "youtube-study-mode",
      index: "05",
      title: "YouTube Study Mode Extension",
      category: "Chrome Extension (MV3)",
      filterGroup: "extension",
      previewImage: "/projects/youtube-study-mode.svg",
      previewSpec: "MV3  |  Focus UI",
      repoName: "sharmaadevansh/study-mode-exten..",
      repoUrl: "https://github.com/sharmaadevansh/study-mode-exten..",
      description:
        "Chrome Manifest V3 browser extension that transforms YouTube into a distraction-free learning environment by hiding algorithmic recommendations, comments, and Shorts alongside a built-in popup study timer.",
      highlights: [
        "Manifest V3 architecture using storage, activeTab, and scripting permissions.",
        "DOM content script (content.js + styles.css) scoped to youtube.com.",
        "Popup controller (popup.html + popup.js) with integrated study timer.",
      ],
      techStack: ["JavaScript", "Chrome MV3", "Content Scripts", "HTML", "CSS"],
    },
  ] satisfies AdditionalRepoProject[],

  // Placeholder / template tiles — replace title, liveUrl, repoUrl, and previewImage anytime
  demoProjects: [
    {
      id: "demo-project-06",
      index: "06",
      title: "PulseBoard Workspace",
      category: "Full-Stack SaaS Slot",
      filterGroup: "fullstack",
      previewImage: "/projects/demo-slot-06.svg",
      previewSpec: "Demo 06  |  Next.js",
      isDemoTile: true,
      repoName: "sharmaadevansh · Demo Slot 06",
      repoUrl: "https://github.com/sharmaadevansh?tab=repositories",
      liveUrl: "",
      description:
        "Editable placeholder project tile reserved for an upcoming full-stack web build — update liveUrl and previewImage in src/config/site.ts.",
      highlights: [
        "Configurable preview thumbnail and live deployment URL in site.ts.",
        "Supports full-bleed screenshot swap under /public/projects/.",
        "Ready for React, Next.js, or SaaS product walkthrough links.",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    },
    {
      id: "demo-project-07",
      index: "07",
      title: "API Forge Telemetry",
      category: "Systems & API Slot",
      filterGroup: "systems",
      previewImage: "/projects/demo-slot-07.svg",
      previewSpec: "Demo 07  |  Node API",
      isDemoTile: true,
      repoName: "sharmaadevansh · Demo Slot 07",
      repoUrl: "https://github.com/sharmaadevansh?tab=repositories",
      liveUrl: "",
      description:
        "Editable placeholder project tile reserved for a backend service, CLI tool, or distributed systems benchmark — configure in src/config/site.ts.",
      highlights: [
        "Supports liveUrl and source repository routing out of the box.",
        "Designed for backend API benchmarks or systems tooling demos.",
        "Drop a custom screenshot into public/projects/ anytime.",
      ],
      techStack: ["Node.js", "Express.js", "PostgreSQL", "Docker"],
    },
    {
      id: "demo-project-08",
      index: "08",
      title: "MotionCraft Studio",
      category: "Creative UI Slot",
      filterGroup: "extension",
      previewImage: "/projects/demo-slot-08.svg",
      previewSpec: "Demo 08  |  Motion UI",
      isDemoTile: true,
      repoName: "sharmaadevansh · Demo Slot 08",
      repoUrl: "https://github.com/sharmaadevansh?tab=repositories",
      liveUrl: "",
      description:
        "Editable placeholder project tile reserved for a browser extension, animation study, or interactive frontend experiment in src/config/site.ts.",
      highlights: [
        "Built for interactive UI experiments, Chrome tools, or micro-apps.",
        "Direct card-level click navigation once liveUrl is configured.",
        "Includes clickable preview artwork and source repository link.",
      ],
      techStack: ["React.js", "Motion", "GSAP", "TypeScript"],
    },
  ] satisfies AdditionalRepoProject[],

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
