export const projects = [
  {
    slug: "offline-petrol-pump-manager",
    name: "Offline Petrol Pump Manager",
    year: "2026",
    role: "Collaborator",
    summary:
      "Offline desktop build of a petrol-pump management system, packaged with Electron so it runs on one Windows laptop with no internet, no Docker, and no cloud dependency.",
    description:
      "Electron starts a bundled Postgres binary and a Next.js server as child processes bound to localhost only. Ships with encrypted local backups, a licence-key system, and a self-updater that checks a public releases repo in the background.",
    tags: ["Next.js", "Electron", "PostgreSQL", "Recharts"],
    href: "https://github.com/Ammar-Sagheer/Offline-Petrol-Pump-Manager",
    featured: true,
  },
  {
    slug: "saamj-store",
    name: "SAAMJ Store",
    year: "2026",
    role: "Collaborator",
    summary:
      "Full-stack e-commerce storefront with browsing, search, cart, manual checkout, customer accounts, and a complete admin panel — built as a reusable client-ready template.",
    description:
      "Google OAuth customer accounts with saved addresses and order history, Stripe-ready checkout, a dark-mode admin panel with bulk CSV import, and hardened auth/session security across the whole surface.",
    tags: ["Next.js", "Supabase", "Stripe", "Tailwind v4"],
    href: "https://github.com/Ammar-Sagheer/saam-s-store",
    featured: true,
  },
  {
    slug: "meridian-consulting",
    name: "Meridian Digital Consulting",
    year: "2026",
    role: "Solo",
    summary:
      "Marketing and client-intake site for a digital consultancy, with an AI-assisted intake form and GSAP-driven entrance choreography across the admin dashboard.",
    description:
      "Built on Next.js 16 with Supabase for data and auth, an AI SDK-powered intake flow, and hand-tuned GSAP fade/stagger sequences gated behind pre-hidden markup to avoid animation flash.",
    tags: ["Next.js", "GSAP", "Supabase", "AI SDK"],
    href: "https://github.com/owaisikhan/merdian-consulting",
    featured: true,
  },
  {
    slug: "the-wild-oasis",
    name: "The Wild Oasis",
    year: "2026",
    role: "Solo",
    summary:
      "Guest-facing booking platform for a cabin rental business: browse cabins, manage a stay, and handle account auth end to end.",
    description:
      "Next.js App Router with TypeScript, Supabase as the data layer, and better-auth/NextAuth for guest sessions. Focused on clean route organisation and server-first data fetching.",
    tags: ["Next.js", "TypeScript", "Supabase", "Auth"],
    href: "https://github.com/owaisikhan/the-wild-oasis",
    featured: true,
  },
  {
    slug: "react-pizza",
    name: "React Pizza Co.",
    year: "2026",
    role: "Solo",
    summary:
      "Full-featured pizza ordering SPA — live menu, real-time cart controls, priority delivery, and order tracking, no login required.",
    description:
      "React 19 with Redux Toolkit for cart/user state and React Router v7 loaders/actions for data. A hand-built Tailwind v4 design system with eleven custom colour palettes defined in @theme.",
    tags: ["React", "Redux Toolkit", "React Router", "Vite"],
    href: "https://github.com/owaisikhan/react-pizza",
    featured: false,
  },
  {
    slug: "pizza-made-by-us",
    name: "Pizza Made By Us",
    year: "2026",
    role: "Collaborator",
    summary:
      "A second pass at the pizza-ordering concept, built collaboratively to compare architecture choices against React Pizza Co.",
    description:
      "React and Vite, styled with Tailwind, built alongside a collaborator as a paired-programming exercise in component structure and state management trade-offs.",
    tags: ["React", "Vite", "Tailwind"],
    href: "https://github.com/Ammar-Sagheer/Pizza_Made_BY_US",
    featured: false,
  },
];
