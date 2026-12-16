/**
 * Static portfolio content — transcribed verbatim from the CV.
 * No network, no CMS: this file is the single source of truth.
 */

/** A source repository split by side of the stack (frontend / backend). */
export type RepoLink = {
  label: string;
  url: string;
};

/** A captioned screenshot inside a labelled group of the case-study gallery. */
export type GalleryShot = {
  src: string;
  alt: string;
  /** What the shot proves — one line, written for a recruiter skimming. */
  caption: string;
  /** Optional wider tile for wide dashboards. */
  wide?: boolean;
};

export type GalleryGroup = {
  id: string;
  title: string;
  description: string;
  shots: GalleryShot[];
};

export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  /** One-line pitch shown on the card and under the detail-page title. */
  summary: string;
  tags: string[];
  highlights: string[];
  /** Optional screenshot walkthrough rendered under the hero image. */
  gallery?: GalleryGroup[];
  /** Card banner. Optimized screenshots live in `public/projects/`. */
  image: {
    src: string;
    alt: string;
  };
  /** Empty when the source is private. */
  repos: RepoLink[];
  /** Live deployment, when the project has one. */
  demo?: string;
  /** Detail page: the parts of the stack the CV calls out by name. */
  stack: { label: string; items: string[] }[];
  /** Detail page: how the pieces connect, in the order a request flows. */
  flow: string[];
  /** Detail page: the outcome line from the CV. */
  outcome: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubHandle: string;
  githubUrl: string;
  linkedinHandle: string;
  linkedinUrl: string;
  handle: string;
  about: string;
};

export const profile: Profile = {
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
};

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
    summary:
      "Homestay booking with a conflict-safe availability engine, real-time chat and four payment gateways.",
    tags: ["Spring Boot 3.5", "Next.js 14", "TypeScript", "WebSocket", "JWT", "Payments"],
    highlights: [
      "Built the booking experience with Next.js 14 App Router and TypeScript: server-rendered listing and detail pages with per-page metadata for better SEO and first load.",
      "Delivered real-time chat and booking-status updates over WebSocket (STOMP/SockJS), so guests and hosts stay in sync without refreshing.",
      "Designed the booking and availability engine in Spring Boot, with conflict detection and automated status transitions.",
      "Integrated 4 payment gateways (VNPay, MoMo, ZaloPay, SePay), QR check-in (ZXing), SMS verification (Twilio), and a revenue dashboard (Recharts).",
      "Deployed live (Vercel, Render, Supabase) and used by 4–5 active users, covering the full flow from search and booking to payment and QR check-in.",
    ],
    image: {
      src: "/projects/airbnb-hero.webp",
      alt: "Homestay booking homepage with destination, date and guest search bar above curated stays in Hanoi, Da Lat and Vung Tau with real nightly prices and ratings",
    },
    gallery: [
      {
        id: "guest",
        title: "Guest booking flow",
        description:
          "Search to confirmed reservation: availability is enforced in the date picker, pricing is itemised before payment, and the confirmation mail carries the check-in QR.",
        shots: [
          {
            src: "/projects/airbnb-search.webp",
            alt: "Search results page with a grid of stays and a live price map of Hanoi",
            caption:
              "Search reads from one availability source — 34 stays, each with its own price bubble on the map.",
          },
          {
            src: "/projects/airbnb-blocked-dates.webp",
            alt: "Date picker with 16–18/12/2026 selected and previously booked nights greyed out",
            caption:
              "Booked nights are returned by the availability API and render disabled, so an overlapping range can never be picked.",
          },
          {
            src: "/projects/airbnb-available-dates.webp",
            alt: "Date picker showing an available range from 20 to 25 December 2026",
            caption:
              "The same picker on open dates: the range fills live and the total recalculates per night as you extend it.",
          },
          {
            src: "/projects/airbnb-payment.webp",
            alt: "Checkout page listing wallet, VNPay, ZaloPay, MoMo and SePay with an itemised price panel",
            caption:
              "Checkout: four gateways behind one interface, with service fee and promotion rules itemised line by line.",
          },
          {
            src: "/projects/airbnb-success.webp",
            alt: "Confirmation email with a QR code and a numeric room pass",
            caption:
              "Confirmation email ships a ZXing-generated QR plus a numeric pass — no app, no front-desk queue.",
          },
          {
            src: "/projects/airbnb-trips.webp",
            alt: "Profile trips tab listing an upcoming confirmed reservation",
            caption:
              "Trips tab reflects the booking state machine — upcoming, completed and cancelled each have their own list and actions.",
          },
        ],
      },
      {
        id: "messaging",
        title: "Realtime messaging",
        description:
          "One STOMP/SockJS channel serves both sides of the conversation, so a guest message reaches the host inbox without a refresh.",
        shots: [
          {
            src: "/projects/airbnb-chat-guest.webp",
            alt: "Guest inbox with a conversation thread and the booked listing details in the right rail",
            caption:
              "Guest side: thread history, auto-reply and the listing context pinned beside the conversation.",
          },
          {
            src: "/projects/airbnb-chat-host.webp",
            alt: "Host inbox showing the same conversation with the guest message and the guest's profile",
            caption:
              "Host side of the same channel — the message arrives in the inbox list with an unread badge, no reload.",
          },
        ],
      },
      {
        id: "host-admin",
        title: "Host & admin",
        description:
          "The operator side of the product: calendar block management, listing inventory and a revenue dashboard.",
        shots: [
          {
            src: "/projects/airbnb-host-bookings.webp",
            alt: "Host bookings calendar with colour-coded available, booked and blocked nights",
            caption:
              "Host calendar writes straight back into the availability table the guest picker reads from.",
          },
          {
            src: "/projects/airbnb-listings.webp",
            alt: "Host listings table with per-listing status, nightly price and capacity",
            caption:
              "Listing inventory with status, nightly price and capacity per unit, plus create/edit/publish actions.",
          },
          {
            src: "/projects/airbnb-admin.webp",
            alt: "Admin revenue dashboard with monthly revenue, refunds and occupancy charts",
            caption:
              "Admin dashboard aggregates revenue, refunds/failed payments and occupancy per month with Recharts.",
            wide: true,
          },
        ],
      },
    ],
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
    stack: [
      {
        label: "Frontend",
        items: [
          "Next.js 14 (App Router)",
          "TypeScript",
          "Ant Design",
          "Leaflet maps",
          "Recharts",
        ],
      },
      {
        label: "Backend",
        items: [
          "Spring Boot 3.5",
          "Java 17",
          "Spring Security",
          "JWT",
          "WebSocket (STOMP/SockJS)",
        ],
      },
      {
        label: "Data & Infra",
        items: ["PostgreSQL (Supabase)", "Vercel + Render deployment"],
      },
      {
        label: "Integrations",
        items: ["VNPay", "MoMo", "ZaloPay", "SePay", "ZXing QR", "Twilio SMS"],
      },
    ],
    flow: [
      "Guests pick dates on the server-rendered listing and detail pages; each page ships its own metadata for SEO and a fast first load.",
      "The Spring Boot availability engine checks the requested range for overlap before the booking row is written — conflicts are rejected at creation time.",
      "Booking state transitions are automated: pending → confirmed on payment, cancelled on timeout, with the guest and host notified.",
      "A STOMP/SockJS channel pushes chat messages and booking-status changes to both sides without a refresh.",
      "Payments settle through four gateways with checksum verification; QR check-in is generated with ZXing and SMS verification uses Twilio.",
    ],
    outcome:
      "Deployed live on Vercel, Render and Supabase, used by 4–5 active users across the full search → booking → payment → QR check-in flow.",
  },
  {
    slug: "audi-service-booking",
    name: "Audi Service Booking",
    role: "Fullstack Developer",
    period: "Apr 2025 – Oct 2025",
    summary:
      "Vehicle service scheduling with conflict warnings, Redis-cached APIs and automated PDF invoicing.",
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
    stack: [
      {
        label: "Frontend",
        items: ["React 18 + Vite", "TypeScript", "Ant Design"],
      },
      {
        label: "Backend",
        items: ["Spring Boot 3", "Java 17", "Spring Data JPA", "Spring Security", "JWT + RBAC"],
      },
      {
        label: "Data & Infra",
        items: ["MySQL", "Redis (@Cacheable)", "Docker Compose", "Firebase Hosting"],
      },
      {
        label: "Integrations",
        items: ["VNPay", "MoMo", "ZaloPay", "iText PDF"],
      },
    ],
    flow: [
      "The React scheduling view renders available slots and flags overlapping choices before the form is submitted.",
      "A Spring Boot API (40+ REST controllers) validates the booking again server-side and persists it to MySQL.",
      "Frequently read lookups (services, schedules) are served through Redis via @Cacheable, keeping the heavy screens responsive.",
      "Checkout runs through VNPay, MoMo or ZaloPay, and a PDF invoice is generated with iText once a booking is confirmed.",
      "The service team watches revenue statistics on a dashboard; the whole stack runs with one Docker Compose file.",
    ],
    outcome:
      "Deployed live on Firebase Hosting, with 2 active users booking services through the platform.",
  },
  {
    slug: "apple-clone-ecommerce",
    name: "Apple-Style E-commerce Storefront",
    role: "Fullstack Developer",
    period: "Aug 2024 – Dec 2024",
    summary:
      "Apple-inspired storefront with reusable React components, a Spring Boot REST API and BCrypt-secured accounts.",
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
    stack: [
      {
        label: "Frontend",
        items: ["React 18 + Vite", "JavaScript (JSX)", "Ant Design 5"],
      },
      {
        label: "Backend",
        items: ["Spring Boot 3", "Java 17", "Spring Data JPA", "Spring Security", "JWT + BCrypt"],
      },
      {
        label: "Data & Infra",
        items: ["MySQL", "Docker Compose", "Firebase Hosting"],
      },
    ],
    flow: [
      "Product, cart and checkout pages share one set of React components, so a change to a card or button lands everywhere at once.",
      "The Spring Boot API exposes nine controllers covering products, cart, orders and users on top of Spring Data JPA.",
      "Accounts are protected by Spring Security: passwords are hashed with BCrypt and sessions carried by JWT.",
      "Frontend and backend start together with Docker Compose; the storefront build is deployed to Firebase Hosting.",
    ],
    outcome:
      "Deployed live on Firebase Hosting; source kept private, the storefront is publicly reachable.",
  },
  {
    slug: "book-views-online",
    name: "Book Views Online (E-commerce)",
    role: "Backend Developer",
    period: "Apr 2024 – Aug 2024",
    summary:
      "Bookstore REST API with OAuth2 login, Flyway-managed schema and VNPay checkout, consumed by an Angular SSR storefront.",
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
    stack: [
      {
        label: "Frontend",
        items: ["Angular 17 SSR", "TypeScript", "Bootstrap 5"],
      },
      {
        label: "Backend",
        items: [
          "Spring Boot 3",
          "Java 17",
          "Spring Security",
          "OAuth2 / JWT",
          "Swagger / OpenAPI",
        ],
      },
      {
        label: "Data & Infra",
        items: ["MySQL", "Flyway", "Docker", "Railway deployment"],
      },
      {
        label: "Integrations",
        items: ["VNPay"],
      },
    ],
    flow: [
      "The Angular 17 SSR storefront calls the documented API for catalogue, cart and order operations.",
      "Catalogue, cart and order endpoints are secured with JWT / OAuth2 login and role-based access enforced by Spring Security.",
      "Schema changes ship as Flyway migrations, so every environment starts from the same versioned database.",
      "Checkout hands off to VNPay; the backend verifies the return payload before marking an order paid.",
      "The API is documented with Swagger / OpenAPI for the frontend team, and the backend runs in Docker on Railway.",
    ],
    outcome:
      "Deployed on Railway; API contract published through Swagger / OpenAPI for the Angular storefront.",
  },
  {
    slug: "vti-store-b2c",
    name: "VTI Store (B2C E-commerce)",
    role: "Fullstack Developer",
    period: "Jun 2023 – Feb 2024",
    summary:
      "B2C storefront on React + Redux with a Redis-cached Spring Boot backend, Flyway migrations and multi-stage Docker builds.",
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
    stack: [
      {
        label: "Frontend",
        items: ["React 18 + Vite", "Redux", "Ant Design"],
      },
      {
        label: "Backend",
        items: [
          "Spring Boot 3",
          "Java 17",
          "Spring Security",
          "OAuth2 / JWT + RBAC",
          "Spring Actuator",
          "Swagger",
        ],
      },
      {
        label: "Data & Infra",
        items: ["MySQL", "Redis", "Flyway", "Multi-stage Docker (Maven → Java 17)"],
      },
    ],
    flow: [
      "The React + Redux storefront holds cart state on the client and reads its catalogue from the Spring Boot API.",
      "Product reads go through a Redis cache layer that can be switched off through configuration to hit MySQL directly.",
      "Authentication uses JWT / OAuth2 with role-based access, so only privileged roles can manage the catalogue.",
      "Schema changes are applied with Flyway; Swagger documents the API and Spring Actuator exposes health endpoints.",
      "The backend image is built with a multi-stage Docker build from Maven to a slim Java 17 runtime.",
    ],
    outcome:
      "Delivered as a full B2C flow — browsing, cart, checkout — with a configuration-switchable Redis cache and health-checked deployment.",
  },
];

/** Lookup helper for the detail pages. */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export type EducationEntry = {
  org: string;
  detail: string;
  period: string;
};

export const education: EducationEntry[] = [
  {
    org: "Saigon Technology University",
    detail: "Information Technology",
    period: "Oct 2020 – Nov 2024",
  },
];

export const certificates: EducationEntry[] = [
  {
    org: "VTI Academy",
    detail: "Enterprise Passport for Developer (Certificate of Completion, Fullstack Web Track)",
    period: "Jun 2023 – Jan 2024",
  },
];

export type Interest = { label: string; icon: "book" | "plane" | "article" };

export const interests: Interest[] = [
  { label: "Reading", icon: "book" },
  { label: "Traveling", icon: "plane" },
  { label: "Topical blogs & research", icon: "article" },
];

export type Stat = { value: number; suffix: string; label: string };

/** Small, CV-derived facts — no invented metrics. */
export const stats: Stat[] = [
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
