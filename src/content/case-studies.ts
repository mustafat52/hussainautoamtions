/**
 * Featured case studies.
 *
 * To add a project: append an object below. The Work section renders any number of entries.
 * Rules (from the brand brief): use only verified facts — no invented statistics, testimonials or functionality.
 * Fields left undefined are simply not shown. `image` is optional; cards without a genuine screenshot
 * use a neutral typographic header instead of a fabricated interface.
 *
 * `match` links an entry to a project in public/projects.json (managed in /project-manager) so its image
 * can be reused. Managed projects that are NOT listed here are still shown after these cards.
 */
export type CaseStudy = {
  id: string;
  index: string;
  client: string;
  title: string;
  match?: string;
  problem?: string;
  solution?: string;
  capabilities: string[];
  outcome?: string;
  /** Hide the cover image even when `match` finds one. */
  noCover?: boolean;
  /** Short industry label shown above the artwork. */
  sector?: string;
  /** Which line drawing to show: inventory | qr | plan | chat | college. */
  art?: string;
  status?: "published" | "in-preparation";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "saifee-hardware",
    sector: "Hardware & plywood · Inventory",
    art: "inventory",
    index: "01",
    client: "Saifee Hardware",
    title: "Smart Inventory Management System",
    match: "Saifee Inventory",
    noCover: true,
    // From the existing projects.json description (written by the client team).
    problem: "A hardware and plywood business with a large product catalogue was managing stock manually — slow search, inconsistent counts and no central view.",
    solution: "A centralised inventory system with fast search, bulk entry, role-based access and WhatsApp billing workflows.",
    capabilities: [
      "Product and stock management",
      "Bulk product entry",
      "Multi-user access",
      "Role-based permissions",
      "Activity tracking",
      "WhatsApp billing workflows",
      "Inventory alerts",
    ],
    outcome: "One central, searchable view of stock — with alerts when items run low and a record of who changed what.",
  },
  {
    id: "hardware-wood-showroom",
    sector: "Showroom · QR & operations",
    art: "qr",
    index: "02",
    client: "Hardware & Wood Showroom",
    title: "Integrated Business Management System",
    // VERIFY: problem / solution / outcome wording below is a conservative summary of the brief — please confirm or replace.
    problem: "A showroom with a large SKU catalogue needed one system to identify, track and manage its products and staff operations.",
    solution: "An integrated management system that brings products, inventory, staff operations and business workflows into one place.",
    capabilities: [
      "Large SKU catalogue",
      "QR-based product identification",
      "Inventory and product management",
      "Staff operations",
      "Centralised business workflows",
    ],
    outcome: "Products, stock and staff operations managed from one system, with QR codes to identify any item quickly.",
  },
  {
    id: "architecture-firm",
    sector: "Architecture · Sites & finance",
    art: "plan",
    index: "03",
    client: "Architecture Firm",
    title: "Custom Project Management System",
    // VERIFY: only the headline fact (a custom project management system for an architecture firm) is confirmed.
    // Add the real problem, functionality and outcome here when you have them.
    problem: "An architecture firm needed one organised way to manage its projects instead of relying on separate tools.",
    solution: "A custom system that brings site management, finances, expenses, vendors and client documents together in one place.",
    capabilities: [
      "Multi-site management",
      "Finance tracker",
      "Expense tracker",
      "Vendor management",
      "Client-wise document storage",
      "Project management",
    ],
    outcome: "Sites, money, vendors and client documents are managed in one purpose-built system.",
  },
  {
    id: "ngo-helpline",
    sector: "Non-profit · Helpline",
    art: "chat",
    index: "04",
    client: "Women's Support NGO",
    title: "Helpline Platform",
    // Client intentionally not named (sensitive work). VERIFY wording; add real functionality if you want more detail.
    problem: "An NGO supporting women facing domestic violence and related issues needed a safe, dependable way for women to reach trained volunteers.",
    solution: "A helpline platform that connects women who need support with volunteers, built for an organisation where reliability and privacy matter.",
    capabilities: ["Connects women with volunteers", "Built for sensitive conversations", "Designed for reliability"],
    outcome: "Women can reach volunteers through one dedicated platform, and the organisation runs its helpline from a single system.",
  },
  {
    id: "college-management",
    sector: "Education · Fees & records",
    art: "college",
    index: "05",
    client: "College",
    title: "Unified College Management System",
    // VERIFY wording; add anything further (reports, roles, receipts) that is actually in the system.
    problem: "A college was handling fees, records and important documents across separate tools and paperwork, with no single place for it all.",
    solution: "One unified system for the college: fee management, UPI payments for students, secure document storage and day-to-day administration.",
    capabilities: ["Fee management", "Student fee payments via UPI", "Important document storage", "College administration", "One unified system"],
    outcome: "Fees, payments and documents live in one system, and students can pay their fees by UPI.",
  },
  {
    id: "zribbleos",
    index: "06",
    client: "ZribbleOS",
    title: "Sales & Renewal Operations System",
    match: "ZribbleOS",
    sector: "Services · Sales & renewals",
    art: "renewals",
    // Facts below come from the project entry in public/projects.json. Result line is a conservative summary: VERIFY.
    problem: "A recurring-services business had its client, contract and payment information scattered across spreadsheets and chats.",
    solution: "One operating system that centralises contracts, renewals, payments, payment promises and reporting, with role-based views for admins, accounts, executives and account managers.",
    capabilities: ["Contracts", "Renewals", "Payments", "Payment promises", "MIS reporting", "Role-based views"],
    outcome: "Contracts, renewals and payments are tracked in one place, and each role sees the view it needs.",
  },
];