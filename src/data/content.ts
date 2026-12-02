// Copy follows the `copywriting` skill: plain, business-first, no dashes or hype.

export const profile = {
  name: "Syah Bintang",
  role: "Software Engineer",
  location: "Depok, Indonesia",
  education: "Software Engineering, IPB University",
  bio: "I build software around how a business actually runs. Most of my work starts with a messy process, like purchasing on spreadsheets or payroll done by hand, and ends with one system the whole team works from. I care about getting the business logic right first, then building it cleanly on the backend, the database, and the screens people use every day.",
  email: "syahbintang30@gmail.com",
  github: "https://github.com/Syahbintang30",
  linkedin: "https://linkedin.com/in/syahbintang",
  whatsapp: "https://wa.me/6287894020939",
  instagram: "https://instagram.com/syahbintang30",
  cvUrl: "#",
  avatar: "/syahbintang.png",
  available: true,
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  type: string;
  category: "Enterprise" | "Web3" | "Client web";
  role: string; // TODO(Syah): confirm your role on each project
  status: string;
  confidential?: boolean; // client under NDA: name hidden, no public link
  summary: string;
  description: string;
  overview: string;
  features: { title: string; body: string }[];
  image?: string; // screenshot; when missing, a recreated screen is shown
  gallery: { src: string; alt: string }[];
  stack: string[];
  url?: string;
  domain?: string;
};

// Enterprise and Web3 work. Clients under NDA are anonymised.
// TODO(Syah): check features and stack match what you built, and add years
// plus any real numbers (users, transactions, hours saved).
const enterpriseAndWeb3: Project[] = [
  {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    client: "PT. ███████ · Manufacturing company",
    type: "Enterprise resource planning",
    category: "Enterprise",
    role: "Full-stack Developer",
    status: "In use internally",
    confidential: true,
    summary: "One system for inventory, purchasing, production, and finance, replacing spreadsheets and chat threads.",
    description:
      "Stock across warehouses, purchase requests with approvals, bills of materials and work orders, invoicing, and management reports.",
    overview:
      "This manufacturer ran purchasing, stock, and production on spreadsheets and chat. I built an ERP that follows the real flow of the business: a purchase request becomes a purchase order, goods arrive into a warehouse, materials go into production, and the numbers land in finance. Every department now works from the same data.",
    features: [
      { title: "Inventory and warehouses", body: "Stock in every warehouse, with transfers and stock counts, each movement traced back to the document that caused it." },
      { title: "Purchasing with approvals", body: "Purchase request to purchase order to goods receipt, approved by the right people based on amount and department." },
      { title: "Production planning", body: "Bills of materials and work orders that reserve and use raw materials automatically." },
      { title: "Finance and reporting", body: "Invoices, payables, receivables, and management reports built from the same operational data." },
      { title: "Roles and audit trail", body: "Each person sees only the modules they need, and every change records who made it and when." },
      { title: "Rust backend, Next.js frontend", body: "A separate Rust API handles the heavy transactions and reports, so the interface stays fast." },
    ],
    gallery: [],
    stack: ["Rust", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  {
    slug: "hris-payroll",
    title: "HRIS & Payroll",
    client: "PT. ███████ · Multi-branch company",
    type: "Human resource information system",
    category: "Enterprise",
    role: "Full-stack Developer",
    status: "In use internally",
    confidential: true,
    summary: "Employee data, attendance, leave, and payroll in one place, with PPh 21 and BPJS calculated automatically.",
    description:
      "Employee records and org structure, attendance and leave with approvals, payroll with PPh 21 and BPJS, and a self service portal for staff.",
    overview:
      "This company has several branches, and every month the HR team matched attendance and payroll by hand. I built an HRIS that keeps employee data in one place, sends leave and overtime to the right approver, and calculates payroll with PPh 21 and BPJS. Payday no longer takes a week of manual checking.",
    features: [
      { title: "Employees and org structure", body: "One record per employee, with position, branch, and who they report to." },
      { title: "Attendance and leave", body: "Daily attendance, overtime, and leave requests that go to the right approver automatically." },
      { title: "Payroll", body: "Salary, allowances, deductions, PPh 21, and BPJS calculated per period, with payslips generated in bulk." },
      { title: "Self service for staff", body: "Employees check their own attendance, leave balance, and payslips without asking HR." },
      { title: "Background processing", body: "Large payroll runs and exports go through a queue, so the app stays responsive." },
      { title: "Express backend, Vue frontend", body: "Backend and frontend are separate apps, so each one can be deployed and scaled on its own." },
    ],
    gallery: [],
    stack: ["Express", "Node.js", "Vue", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  {
    slug: "solana-program",
    title: "Solana Program & dApp",
    client: "███████ · Web3 company",
    type: "On-chain program and web app",
    category: "Web3",
    role: "Smart Contract and Frontend Developer",
    status: "Deployed on-chain",
    confidential: true,
    summary: "A Rust program on Solana and the web app people use to connect a wallet and interact with it.",
    description:
      "A Solana program in Rust with Anchor, account and PDA design, IPFS for metadata, wallet connection, and tests on a local validator and devnet.",
    overview:
      "I wrote the on-chain program in Rust for Solana and built the web app around it. The work covered the program's accounts and instructions, the rules it enforces on-chain, and a dApp where people connect a wallet, sign a transaction, and see the result right away.",
    features: [
      { title: "Program in Rust", body: "Instructions and account checks written in Rust with the Anchor framework." },
      { title: "Account and PDA design", body: "Program derived addresses and account layouts planned for safety and low rent cost." },
      { title: "Wallet connected app", body: "A Next.js frontend where people connect a wallet, sign, and confirm transactions." },
      { title: "Storage on IPFS", body: "Metadata and media live on IPFS, and only the content hash goes on-chain to keep fees low." },
      { title: "Tested before deploy", body: "Every instruction tested on a local validator and devnet before going to mainnet." },
    ],
    gallery: [],
    stack: ["Rust", "Solana", "Anchor", "Next.js", "TypeScript", "IPFS"],
  },
  {
    slug: "rust-indexer",
    title: "On-chain Indexer & API",
    client: "███████ · Web3 company",
    type: "Backend service in Rust",
    category: "Web3",
    role: "Backend Developer",
    status: "Running in production",
    confidential: true,
    summary: "A Rust service that reads blockchain activity, stores it, and serves it through a fast API.",
    description:
      "Reads events from chain RPC, processes them safely on retry, stores app data in PostgreSQL and history in ClickHouse, and serves a cached REST API.",
    overview:
      "Reading data straight from the chain is slow and hard to query from a frontend. I built a Rust service that follows on-chain activity, organises it in PostgreSQL and ClickHouse, and exposes a clean API. The app can now load history, balances, and events instantly instead of calling RPC nodes on every request.",
    features: [
      { title: "Chain ingestion", body: "Pulls transactions and program events from RPC and processes them in order." },
      { title: "Safe on retry", body: "Writes are idempotent, so restarts and retries never create duplicate records." },
      { title: "Storage built for the queries", body: "PostgreSQL holds the data the app reads and writes, shaped around the queries the product needs." },
      { title: "Analytics at volume", body: "Event history streams into ClickHouse, so totals and dashboards stay fast as the data grows." },
      { title: "Fast API", body: "REST endpoints with Redis caching for the data people ask for most." },
    ],
    gallery: [],
    stack: ["Rust", "PostgreSQL", "ClickHouse", "Redis", "Docker", "Solana"],
  },
  {
    slug: "pos-inventory",
    title: "POS & Inventory",
    client: "PT. ███████ · Retail business",
    type: "Point of sale system",
    category: "Enterprise",
    role: "Full-stack Developer",
    status: "In use",
    confidential: true,
    summary: "Checkout, stock, and sales reports for every outlet, so the owner sees the whole business on one screen.",
    description:
      "A fast checkout, stock per outlet, transfers between outlets, shift closing, and daily sales reports.",
    overview:
      "This retailer has several outlets, and the owner used to collect sales reports from each store. I built a point of sale and inventory system where cashiers check out quickly, stock updates with every sale, and the owner sees sales and stock for all outlets in one dashboard.",
    features: [
      { title: "Fast checkout", body: "Search or scan, apply a discount, take payment, and print the receipt in a few taps." },
      { title: "Stock per outlet", body: "Every sale and transfer updates stock for the right outlet automatically." },
      { title: "Shift closing", body: "Cash is reconciled at the end of each shift, so any difference shows up the same day." },
      { title: "Owner dashboard", body: "Daily sales, best sellers, and low stock alerts across all outlets." },
    ],
    gallery: [],
    stack: ["Express", "Node.js", "Vue", "TypeScript", "MySQL"],
  },
];

const clientWeb: Project[] = [
  {
    slug: "guitarclassbynde",
    title: "Guitarclassbynde",
    client: "Online music education",
    type: "Online learning platform",
    category: "Client web",
    role: "Full-stack Developer",
    status: "Live in production",
    summary: "An online guitar school with a structured video course and 1-on-1 coaching.",
    description:
      "A video course in a clear order, 1-on-1 video coaching with mentor Nde, chord and scale practice tools, and member access control.",
    overview:
      "Guitarclassbynde teaches guitar online to players of every level. I built the platform where students follow the course in order, book 1-on-1 video coaching with mentor Nde, and practise with chord and scale tools. A membership system decides who can open which lessons.",
    features: [
      { title: "Structured video course", body: "Lessons arranged as a learning path, so students always know what to practise next." },
      { title: "1-on-1 coaching", body: "Video call sessions with mentor Nde for personal feedback." },
      { title: "Practice tools", body: "Chord and scale references students can use while they play." },
      { title: "Membership and access", body: "Sign up and access control, so paid lessons stay with paying members." },
    ],
    image: "/project-guitarclass.webp",
    gallery: [],
    stack: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "MySQL"],
    url: "https://guitarclassbynde.id/ndeofficial",
    domain: "guitarclassbynde.id",
  },
  {
    slug: "nutrafood",
    title: "Nutrafood",
    client: "PT. Nutrafood",
    type: "Company website",
    category: "Client web",
    role: "Full-stack Developer",
    status: "Live in production",
    summary: "The company website for a food manufacturer, built to turn visitors into business inquiries.",
    description:
      "A responsive site that presents the factory, product formulation, and past work, with clear paths to contact sales.",
    overview:
      "Nutrafood is the website for PT. Nutrafood, a food processing and contract manufacturing company. I built it to show prospective clients the facility, what the team can formulate, and the work they have done, and to make it easy for interested companies to reach sales.",
    features: [
      { title: "Works on every device", body: "A responsive layout for buyers browsing on a laptop or a phone." },
      { title: "Formulation capabilities", body: "Sections that explain what the factory can produce in terms a buyer understands." },
      { title: "Company portfolio", body: "The facility and past work, shown to build trust with new clients." },
      { title: "Inquiry paths", body: "Clear routes to contact sales from every page." },
    ],
    image: "/project-nutrafood.png",
    gallery: [
      { src: "/project-nutrafood-facility.jpg", alt: "Nutrafood manufacturing facility" },
      { src: "/project-nutrafood-slide.png", alt: "Nutrafood website section" },
    ],
    stack: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "MySQL", "Vite"],
    url: "https://nutrafood.id/",
    domain: "nutrafood.id",
  },
  {
    slug: "eshbi",
    title: "ESHBI",
    client: "PT. Eshbi Putra Indonesia",
    type: "B2B web portal",
    category: "Client web",
    role: "Full-stack Developer",
    status: "Live in production",
    summary: "A B2B portal for a contract manufacturer, covering formulation through BPOM and Halal registration.",
    description:
      "The full manufacturing service as one journey, a guide to help clients pick the right service, and pages built to be found on search.",
    overview:
      "ESHBI is the portal for PT. Eshbi Putra Indonesia, a contract manufacturer founded in 2019. I built it to walk a business through the whole journey, from formulation and packaging design to BPOM and Halal registration and distribution, and to bring those businesses in through search.",
    features: [
      { title: "One service journey", body: "Formulation, design, BPOM and Halal registration, and distribution explained in order." },
      { title: "Service guide", body: "Helps a prospective client find the right service for where they are." },
      { title: "Compliance up front", body: "BPOM and Halal requirements explained early, because regulated buyers ask first." },
      { title: "Built for search", body: "Page structure and metadata set up so the business is easy to find." },
    ],
    image: "/project-eshbi.webp",
    gallery: [],
    stack: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    url: "https://eshbi.id/",
    domain: "eshbi.id",
  },
];

const [erp, hris, solana, indexer, pos] = enterpriseAndWeb3;

// display order: real, publicly visible client work first
export const projects: Project[] = [...clientWeb, erp, hris, solana, indexer, pos];

// Outside of software. TODO(Syah): add RakyatDendang's website (embedUrl),
// Instagram/marketplace links, product photo, and which markets you trade.
export const ventures = {
  business: {
    name: "RakyatDendang",
    role: "Founder",
    kind: "Food business",
    product: "Dendeng, Indonesian spiced dried beef",
    url: "" as string, // live site, once it's ready
    embedUrl: "" as string, // set this to embed the site in the card
  },
  markets: {
    role: "Trader and investor",
  },
};
