/**
 * Static portfolio content — transcribed verbatim from the CV.
 * No network, no CMS: this file is the single source of truth.
 */

/** A source repository split by side of the stack (frontend / backend). */
export type RepoLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  tags: string[];
  highlights: string[];
  /** Card banner. Optimized screenshots live in `public/projects/`. */
  image: {
    src: string;
    alt: string;
  };
  /** Empty when the source is private. */
  repos: RepoLink[];
  /** Live deployment, when the project has one. */
  demo?: string;
};

export const profile = {
  name: "Nguyen Phuoc Nguyen",
  shortName: "Nguyen Phuoc Nguyen",
  role: "Fullstack Developer",
  location: "Ho Chi Minh, Vietnam",
  email: "nguyennpcoder@gmail.com",
  phone: "(+84) 393 204 904",
  phoneHref: "+84393204904",
  githubHandle: "nguyennpcoder",
  githubUrl: "https://github.com/nguyennpcoder",
  linkedinHandle: "nguyennp-coder",
  linkedinUrl: "https://www.linkedin.com/in/nguyennp-coder/",
  handle: "nguyennpcoder",
  about:
    "Software engineer building end-to-end web systems on Java 17 / Spring Boot 3 and React / Next.js 14. Strongest in booking engines with conflict detection, multi-gateway payment integrations (VNPay, MoMo, ZaloPay, SePay), and JWT/OAuth2 access control — owning each feature from database schema and API design through to production UI. Works with PostgreSQL, MySQL, Redis, and Docker, and cares about clean API contracts, caching strategy, and correctness under concurrent use.",
} as const;

export type SkillGroup = {
  id: string;
  label: string;
  icon: "code" | "server" | "stack" | "browser" | "database" | "lock" | "credit" | "cloud";
  items: string[];
  /** Optional footnote for cards whose detail does not fit in a chip. */
  note?: string;
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    icon: "code",
    items: ["Java", "TypeScript", "JavaScript", "SQL"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "server",
    items: [
      "Spring Boot 3",
      "Spring MVC",
      "Spring Data JPA / Hibernate",
      "Spring Security",
      "Spring AOP",
      "REST APIs",
      "WebSocket (STOMP/SockJS)",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "browser",
    items: [
      "React.js",
      "Next.js 14",
      "Angular 17",
      "Redux Toolkit",
      "RxJS",
      "Tailwind CSS",
      "Ant Design",
      "Bootstrap",
      "SSR & SEO",
      "Responsive / mobile-first UI",
    ],
  },
  {
    id: "database",
    label: "Data & Caching",
    icon: "database",
    items: ["MySQL", "PostgreSQL", "Redis", "Flyway (schema migrations)"],
  },
  {
    id: "auth",
    label: "Authentication & Security",
    icon: "lock",
    items: [
      "JWT",
      "OAuth2 / OIDC",
      "RBAC",
      "SMS & email verification",
      "Checksum validation",
    ],
  },
  {
    id: "payments",
    label: "Payments",
    icon: "credit",
    items: ["VNPay", "MoMo", "ZaloPay", "SePay"],
    note: "Multi-gateway integration, async transaction handling",
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    icon: "cloud",
    items: [
      "Docker",
      "Docker Compose",
      "Git / GitHub",
      "Swagger / OpenAPI",
      "Vite",
      "Bruno",
      "Figma",
    ],
  },
  {
    id: "core",
    label: "Core CS",
    icon: "stack",
    items: ["Data Structures", "Algorithms", "System Design"],
  },
];

export const projects: Project[] = [
  {
    slug: "airbnb-booking-platform",
    name: "Airbnb Booking Platform",
    role: "Fullstack Developer",
    period: "Sep 2025 – Jan 2026",
    tags: ["Spring Boot 3.5", "Next.js 14", "TypeScript", "WebSocket", "JWT", "Payments"],
    highlights: [
      "Built the booking experience with Next.js 14 App Router and TypeScript: server-rendered listing and detail pages with per-page metadata for better SEO and first load.",
      "Delivered real-time chat and booking-status updates over WebSocket (STOMP/SockJS), so guests and hosts stay in sync without refreshing.",
      "Designed the booking and availability engine in Spring Boot, with conflict detection and automated status transitions.",
      "Integrated 4 payment gateways (VNPay, MoMo, ZaloPay, SePay), QR check-in (ZXing), SMS verification (Twilio), and a revenue dashboard (Recharts).",
      "Deployed live (Vercel, Render, Supabase) and used by 4–5 active users, covering the full flow from search and booking to payment and QR check-in.",
    ],
    image: {
      src: "/projects/airbnb.jpg",
      alt: "Homestay booking homepage listing stays in Hanoi, Da Lat and Vung Tau with nightly prices and guest ratings",
    },
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/nguyennpcoder/airbnb-homestay-frontend",
      },
      {
        label: "Backend",
        url: "https://github.com/nguyennpcoder/airbnb-homestay-backend",
      },
    ],
    demo: "https://airbnb-homestay-frontend.vercel.app/",
  },
  {
    slug: "audi-service-booking",
    name: "Audi Service Booking",
    role: "Fullstack Developer",
    period: "Apr 2025 – Oct 2025",
    tags: ["Spring Boot 3", "Java 17", "React 18 + Vite", "TypeScript", "MySQL", "Redis"],
    highlights: [
      "Built the React 18 + TypeScript scheduling interface (slot selection, conflict warnings, booking status) — the main customer touchpoint.",
      "Caught slot conflicts in the UI before submission, preventing double bookings at the point of selection.",
      "Built a Spring Boot 3 API with 40+ REST controllers on MySQL, using Redis caching (@Cacheable) for frequently read data, secured with JWT and RBAC.",
      "Automated PDF invoice generation (iText) and a revenue statistics dashboard for the service team.",
      "Integrated VNPay, MoMo, and ZaloPay checkout and a customer-support chat; deployed live on Firebase Hosting with 2 active users booking services through the platform.",
    ],
    image: {
      src: "/projects/audi.jpg",
      alt: "Audi Vietnam landing page hero showing a 2023 Audi RS e-tron GT with power, battery and acceleration figures",
    },
    repos: [
      { label: "Frontend", url: "https://github.com/nguyennpcoder/AudiFE" },
      { label: "Backend", url: "https://github.com/nguyennpcoder/AudiBE" },
    ],
    demo: "https://audivn.web.app/",
  },
  {
    slug: "apple-clone-ecommerce",
    name: "Apple-Style E-commerce Storefront",
    role: "Fullstack Developer",
    period: "Aug 2024 – Dec 2024",
    tags: ["Spring Boot 3", "Java 17", "React 18 + Vite", "JavaScript (JSX)", "JWT + BCrypt", "Docker"],
    highlights: [
      "Built the React 18 storefront with reusable components shared across product, cart, and checkout pages, keeping the UI consistent and reducing duplicated code.",
      "Developed a Spring Boot 3 REST API (9 controllers) for products, cart, orders, and users with Spring Data JPA.",
      "Secured login and user accounts with Spring Security, JWT, and BCrypt password hashing.",
      "Containerised frontend and backend with Docker Compose for one-command setup; deployed the storefront live on Firebase Hosting.",
    ],
    image: {
      src: "/projects/apple.jpg",
      alt: "Apple Store clone with product category icons and a grid of the latest iPhone, iPad and Apple Watch cards",
    },
    // Source lives in private repositories — only the live deployment is public.
    repos: [],
    demo: "https://host-apple.web.app/",
  },
  {
    slug: "book-views-online",
    name: "Book Views Online (E-commerce)",
    role: "Backend Developer",
    period: "Apr 2024 – Aug 2024",
    tags: ["Spring Boot 3", "Java 17", "Angular 17 SSR", "OAuth2", "Flyway", "VNPay"],
    highlights: [
      "Built the Spring Boot 3 REST API for the bookstore: catalogue, cart, orders, and VNPay payment.",
      "Documented the API with Swagger / OpenAPI for the Angular 17 SSR storefront.",
      "Managed MySQL schema changes with Flyway migrations.",
      "Implemented JWT / OAuth2 login and role-based access (RBAC) with Spring Security; containerised with Docker and deployed on Railway.",
    ],
    image: {
      src: "/projects/bookview.jpg",
      alt: "Book Views Online sign-in screen with phone and password fields on a green background",
    },
    repos: [
      { label: "Frontend", url: "https://github.com/nguyennpcoder/BookOnlineFE" },
      { label: "Backend", url: "https://github.com/nguyennpcoder/BookOnlineBE" },
    ],
    demo: "https://book-online-fe.vercel.app/",
  },
  {
    slug: "vti-store-b2c",
    name: "VTI Store (B2C E-commerce)",
    role: "Fullstack Developer",
    period: "Jun 2023 – Feb 2024",
    tags: ["Spring Boot 3", "Java 17", "React 18 + Vite", "Redux", "Redis", "Flyway", "Docker"],
    highlights: [
      "Built a React 18 + Redux storefront covering product browsing, cart, and checkout on a Spring Boot 3 API.",
      "Implemented a Redis caching layer for product data, switchable through configuration.",
      "Set up Flyway migrations, Swagger API docs, and Spring Actuator health checks.",
      "Packaged the backend with a multi-stage Docker build (Maven → Java 17); implemented JWT / OAuth2 authentication with RBAC.",
    ],
    image: {
      src: "/projects/vti.jpg",
      alt: "VTI Shop storefront with a gaming laptop hero banner, search bar and category navigation",
    },
    repos: [
      { label: "Frontend", url: "https://github.com/nguyennpcoder/VTI_Store-Frontend" },
      { label: "Backend", url: "https://github.com/nguyennpcoder/VTI_Store-Backend" },
    ],
  },
];

export const education = [
  {
    org: "Saigon Technology University",
    detail: "Information Technology",
    period: "Oct 2020 – Nov 2024",
  },
];

export const certificates = [
  {
    org: "VTI Academy",
    detail: "Enterprise Passport for Developer (Certificate of Completion, Fullstack Web Track)",
    period: "Jun 2023 – Jan 2024",
  },
];

export const interests = [
  { label: "Reading", icon: "book" as const },
  { label: "Traveling", icon: "plane" as const },
  { label: "Topical blogs & research", icon: "article" as const },
];

/** Small, CV-derived facts — no invented metrics. */
export const stats = [
  { value: 5, suffix: "", label: "Full-stack projects" },
  { value: 4, suffix: "", label: "Payment gateways integrated" },
  { value: 8, suffix: "", label: "Skill areas" },
  { value: 4, suffix: "", label: "Years of IT study" },
];

/** Primary CTA links to the in-app viewer at `href`.
 *  `file` is the raw PDF; `preview` is a page-1 raster for reliable mobile viewing.
 *  `pages` lists every rendered page, in order — keep in sync with the PDF. */
export const cv = {
  href: "/cv",
  file: "/CV_NguyenPhuocNguyen_FullstackDeveloper.pdf",
  fileName: "CV_NguyenPhuocNguyen_FullstackDeveloper.pdf",
  preview: "/cv/preview.png",
  pages: [
    { src: "/cv/preview.png", width: 1272, height: 1800 },
    { src: "/cv/preview-2.png", width: 1272, height: 1800 },
  ],
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
