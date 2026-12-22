// CV-only content. Experience and education live in src/components/about/ (one source for the
// site and the CV); the PDF is printed from /cv/ at build time (tools/make-cv-pdf.mjs).

export const headline =
  "Software Engineer & Engineering Leader · Distributed Systems & Software Architecture";

export const location = "Volos, Greece";

export const contacts = [
  { label: "nikooiko.com", href: "https://nikooiko.com" },
  { label: "linkedin.com/in/nikos-oikonomou", href: "https://www.linkedin.com/in/nikos-oikonomou/" },
  { label: "github.com/nikooiko", href: "https://github.com/nikooiko" },
];

export const expertise = [
  "Full-stack system design across backend and frontend layers",
  "Distributed systems architecture and clear service boundaries",
  "Data-intensive platforms and indexing-heavy workloads",
  "SEO optimization and web performance at scale",
  "Event-driven architectures and asynchronous workflows",
  "Cloud-native infrastructure and Kubernetes operations",
  "Technical leadership and architecture ownership across multiple teams",
];

// Side projects, one line each; the full story is on /projects/ (same names, same claims).
export const projects: { name: string; role?: string; href: string; label: string; what: string }[] = [
  {
    name: "DTP Tech Studio",
    role: "Founder",
    href: "https://dtptech.studio",
    label: "dtptech.studio",
    what: "Independent game & technology studio. In development: Shuttered Hearth and REMANENCE.",
  },
  { name: "Mnemi", href: "https://mnemi.app", label: "mnemi.app", what: "Private AI memory companion." },
  { name: "Brandoor", href: "https://brandoor.io", label: "brandoor.io", what: "Curated remote jobs at companies that matter." },
  { name: "GS Atelier", href: "https://gsatelier.gr", label: "gsatelier.gr", what: "Portfolio and shop for a Greek artisan." },
];

export const technologies: { group: string; items: string }[] = [
  { group: "Languages", items: "TypeScript, JavaScript, C, Python, Java" },
  { group: "Runtime & Frameworks", items: "Node.js, NestJS, Express, Loopback, React, NextJS" },
  { group: "Data & Storage", items: "PostgreSQL, Elasticsearch, MongoDB, S3, Azure Blob Storage, Redis" },
  { group: "Messaging & Streaming", items: "Kafka, RabbitMQ" },
  { group: "Cloud & Infrastructure", items: "Kubernetes, AWS (EKS, Kops), Azure (AKS), ArgoCD" },
  { group: "CI/CD & Testing", items: "GitLab CI, GitHub Actions, Jest, Mocha, Cypress" },
];

export const languages = "Greek, English";
export const interests = "Traveling · Gaming · Cooking · Writing";
