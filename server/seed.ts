import { db } from "./db";
import { categories, vendors, newsItems, strategicGaps, competitiveAnalysis, gtmResources } from "@shared/schema";

const SEED_CATEGORIES = [
  {
    slug: "aiops",
    title: "AIOps / Observability",
    icon: "Activity",
    description: "Artificial Intelligence for IT Operations and full-stack observability.",
    tam: "$13.5B (2023)",
    cagr: "18.4%",
    projections: [
      { year: "2023", value: 13.5 }, { year: "2024", value: 15.9 }, { year: "2025", value: 18.8 },
      { year: "2026", value: 22.2 }, { year: "2027", value: 26.3 }, { year: "2028", value: 31.1 },
      { year: "2029", value: 36.8 }, { year: "2030", value: 43.5 },
    ],
    useCases: ["Automated Root Cause Analysis", "Predictive Capacity Planning", "Intelligent Alert Noise Reduction", "Full-Stack Anomaly Detection"],
    trends: ["Consolidation of monitoring tools into platforms", "Generative AI for incident remediation", "OpenTelemetry standardization"],
    sortOrder: 0,
  },
  {
    slug: "itsm",
    title: "ITOM / ITSM",
    icon: "Server",
    description: "IT Operations Management and IT Service Management modernization.",
    tam: "$38.2B (2023)",
    cagr: "12.5%",
    projections: [
      { year: "2023", value: 38.2 }, { year: "2024", value: 42.9 }, { year: "2025", value: 48.3 },
      { year: "2026", value: 54.3 }, { year: "2027", value: 61.1 }, { year: "2028", value: 68.7 },
      { year: "2029", value: 77.3 }, { year: "2030", value: 87.0 },
    ],
    useCases: ["Enterprise Service Management (ESM)", "Automated Change Management", "Self-Healing IT Infrastructure", "Virtual Agent Support"],
    trends: ["Shift from ITSM to Enterprise Service Management", "Platform consolidation (ITOM + ITSM)", "AI-driven service desk automation"],
    sortOrder: 1,
  },
  {
    slug: "rpa",
    title: "Intelligent Automation / RPA",
    icon: "Bot",
    description: "Robotic Process Automation and Intelligent Document Processing.",
    tam: "$15.8B (2023)",
    cagr: "22.3%",
    projections: [
      { year: "2023", value: 15.8 }, { year: "2024", value: 19.3 }, { year: "2025", value: 23.6 },
      { year: "2026", value: 28.9 }, { year: "2027", value: 35.3 }, { year: "2028", value: 43.2 },
      { year: "2029", value: 52.8 }, { year: "2030", value: 64.5 },
    ],
    useCases: ["Financial Process Automation", "Supply Chain Optimization", "Customer Onboarding Automation", "Intelligent Document Processing"],
    trends: ["Agentic AI replacing script-based RPA", "Democratization via Low-Code/No-Code", "Convergence with Process Mining"],
    sortOrder: 2,
  },
  {
    slug: "secops",
    title: "Security Operations",
    icon: "Shield",
    description: "Next-gen SIEM, SOAR, and Threat Intelligence.",
    tam: "$32.4B (2023)",
    cagr: "14.1%",
    projections: [
      { year: "2023", value: 32.4 }, { year: "2024", value: 37.0 }, { year: "2025", value: 42.2 },
      { year: "2026", value: 48.1 }, { year: "2027", value: 54.9 }, { year: "2028", value: 62.6 },
      { year: "2029", value: 71.4 }, { year: "2030", value: 81.5 },
    ],
    useCases: ["Automated Incident Response", "Threat Hunting & Intelligence", "Vulnerability Management", "Cloud Security Posture Management"],
    trends: ["XDR replacing traditional SIEM", "Security Data Lakes", "AI-driven SOC automation"],
    sortOrder: 3,
  },
  {
    slug: "ai-obs",
    title: "Observability & Evals for AI",
    icon: "Search",
    description: "LLM Ops, Evaluation Frameworks, and Model Performance Monitoring.",
    tam: "$1.4B (2023)",
    cagr: "42.5%",
    projections: [
      { year: "2023", value: 1.4 }, { year: "2024", value: 2.1 }, { year: "2025", value: 3.2 },
      { year: "2026", value: 4.8 }, { year: "2027", value: 7.1 }, { year: "2028", value: 10.5 },
      { year: "2029", value: 15.2 }, { year: "2030", value: 21.5 },
    ],
    useCases: ["LLM Hallucination Detection", "RAG Performance Tuning", "Cost & Latency Optimization", "A/B Testing Prompts"],
    trends: ["Evaluation as a Service (EaaS)", "Small Language Model (SLM) Optimization", "Feedback loops for RAG systems"],
    sortOrder: 4,
  },
  {
    slug: "ai-sec",
    title: "Security for AI",
    icon: "Lock",
    description: "AI Security Posture Management (AISPM) and Attack Prevention.",
    tam: "$0.7B (2023)",
    cagr: "55.2%",
    projections: [
      { year: "2023", value: 0.7 }, { year: "2024", value: 1.2 }, { year: "2025", value: 2.1 },
      { year: "2026", value: 3.5 }, { year: "2027", value: 5.8 }, { year: "2028", value: 9.2 },
      { year: "2029", value: 14.5 }, { year: "2030", value: 22.0 },
    ],
    useCases: ["Prompt Injection Protection", "Model Theft Prevention", "Training Data Poisoning Defense", "Shadow AI Discovery"],
    trends: ["Rise of 'AI Firewall'", "OWASP Top 10 for LLMs compliance", "Adversarial ML Testing"],
    sortOrder: 5,
  },
];

const SEED_VENDORS: Record<string, { leaders: any[]; emerging: any[] }> = {
  aiops: {
    leaders: [
      { name: "Dynatrace", revenue: "$1.3B", logo: "DT", sortOrder: 0 },
      { name: "Datadog", revenue: "$2.1B", logo: "DD", sortOrder: 1 },
      { name: "Splunk", revenue: "$3.8B", logo: "SP", sortOrder: 2 },
      { name: "New Relic", revenue: "$950M", logo: "NR", sortOrder: 3 },
    ],
    emerging: [
      { name: "Cribl", funding: "$400M", logo: "CB", sortOrder: 0 },
      { name: "Chronosphere", funding: "$340M", logo: "CS", sortOrder: 1 },
      { name: "BigPanda", funding: "$280M", logo: "BP", sortOrder: 2 },
    ],
  },
  itsm: {
    leaders: [
      { name: "ServiceNow", revenue: "$8.9B", logo: "SN", sortOrder: 0 },
      { name: "BMC Software", revenue: "$2.2B", logo: "BMC", sortOrder: 1 },
      { name: "Atlassian", revenue: "$3.5B", logo: "AT", sortOrder: 2 },
    ],
    emerging: [
      { name: "Freshworks", funding: "IPO", logo: "FW", sortOrder: 0 },
      { name: "Aisera", funding: "$150M", logo: "AI", sortOrder: 1 },
      { name: "Espressive", funding: "$85M", logo: "ES", sortOrder: 2 },
    ],
  },
  rpa: {
    leaders: [
      { name: "UiPath", revenue: "$1.3B", logo: "UI", sortOrder: 0 },
      { name: "Automation Anywhere", revenue: "$600M", logo: "AA", sortOrder: 1 },
      { name: "Microsoft (Power Automate)", revenue: "N/A", logo: "MS", sortOrder: 2 },
    ],
    emerging: [
      { name: "Robocorp", funding: "$60M", logo: "RC", sortOrder: 0 },
      { name: "Bardeen", funding: "$25M", logo: "BD", sortOrder: 1 },
      { name: "Levity", funding: "$12M", logo: "LV", sortOrder: 2 },
    ],
  },
  secops: {
    leaders: [
      { name: "Palo Alto Networks", revenue: "$6.9B", logo: "PAN", sortOrder: 0 },
      { name: "CrowdStrike", revenue: "$3.1B", logo: "CS", sortOrder: 1 },
      { name: "Splunk (Security)", revenue: "N/A", logo: "SP", sortOrder: 2 },
    ],
    emerging: [
      { name: "Wiz", funding: "$900M", logo: "WZ", sortOrder: 0 },
      { name: "Hunters", funding: "$118M", logo: "HT", sortOrder: 1 },
      { name: "Tines", funding: "$95M", logo: "TN", sortOrder: 2 },
    ],
  },
  "ai-obs": {
    leaders: [
      { name: "Weights & Biases", revenue: "N/A", logo: "WB", sortOrder: 0 },
      { name: "Arize AI", revenue: "N/A", logo: "AR", sortOrder: 1 },
      { name: "Fiddler AI", revenue: "N/A", logo: "FD", sortOrder: 2 },
    ],
    emerging: [
      { name: "LangSmith", funding: "N/A", logo: "LS", sortOrder: 0 },
      { name: "HoneyHive", funding: "$12M", logo: "HH", sortOrder: 1 },
      { name: "Helicone", funding: "Seed", logo: "HC", sortOrder: 2 },
    ],
  },
  "ai-sec": {
    leaders: [
      { name: "HiddenLayer", revenue: "N/A", logo: "HL", sortOrder: 0 },
      { name: "Protect AI", revenue: "N/A", logo: "PA", sortOrder: 1 },
      { name: "Robust Intelligence", revenue: "N/A", logo: "RI", sortOrder: 2 },
    ],
    emerging: [
      { name: "Lakera", funding: "$30M", logo: "LK", sortOrder: 0 },
      { name: "Tropea", funding: "Seed", logo: "TR", sortOrder: 1 },
      { name: "Apex Security", funding: "Seed", logo: "AS", sortOrder: 2 },
    ],
  },
};

const SEED_NEWS: Record<string, any[]> = {
  aiops: [
    { title: "Cisco completes acquisition of Splunk for $28B", source: "TechCrunch", date: "2 days ago" },
    { title: "Dynatrace announces new Grail data lakehouse capabilities", source: "VentureBeat", date: "5 days ago" },
    { title: "OpenTelemetry becomes second most active CNCF project", source: "CNCF Blog", date: "1 week ago" },
  ],
  itsm: [
    { title: "ServiceNow unveils new generative AI capabilities for Pro Plus", source: "CIO Dive", date: "1 day ago" },
    { title: "Atlassian acquires Loom to enhance async collaboration", source: "The Verge", date: "3 days ago" },
  ],
  rpa: [
    { title: "UiPath introduces Autopilot across its platform", source: "Business Wire", date: "4 days ago" },
    { title: "Microsoft expands Power Automate with new AI agents", source: "MSFT Blog", date: "1 week ago" },
  ],
  secops: [
    { title: "CrowdStrike acquires Bionic to enter ASPM market", source: "TechCrunch", date: "2 weeks ago" },
    { title: "Palo Alto Networks launches Cortex XSIAM 2.0", source: "Dark Reading", date: "3 weeks ago" },
  ],
  "ai-obs": [
    { title: "LangChain launches LangSmith for production LLM apps", source: "AI News", date: "1 week ago" },
    { title: "Arize AI expands platform to cover Generative AI", source: "Business Wire", date: "3 weeks ago" },
  ],
  "ai-sec": [
    { title: "NIST releases AI Risk Management Framework 2.0", source: "NIST.gov", date: "1 week ago" },
    { title: "HiddenLayer wins RSA Innovation Sandbox", source: "RSA Conference", date: "1 month ago" },
  ],
};

const SEED_GAPS: Record<string, any[]> = {
  aiops: [
    { gap: "High cardinality data costs", opportunity: "Data optimization pipelines", upside: "$4.2B" },
    { gap: "Siloed observability data", opportunity: "Unified data planes", upside: "$3.5B" },
  ],
  itsm: [
    { gap: "Complex legacy migrations", opportunity: "Automated migration tools", upside: "$2.1B" },
    { gap: "Employee experience friction", opportunity: "Consumer-grade internal apps", upside: "$5.8B" },
  ],
  rpa: [
    { gap: "Brittle bot maintenance", opportunity: "Self-healing AI agents", upside: "$6.5B" },
    { gap: "Unstructured data handling", opportunity: "Multimodal IDP", upside: "$3.9B" },
  ],
  secops: [
    { gap: "Alert fatigue in SOC", opportunity: "Autonomous SOC analysts", upside: "$8.2B" },
    { gap: "Cloud complexity visibility", opportunity: "Graph-based security correlation", upside: "$4.5B" },
  ],
  "ai-obs": [
    { gap: "Lack of standard eval metrics", opportunity: "Universal AI Benchmark Platform", upside: "$2.5B" },
    { gap: "Black box model behavior", opportunity: "Explainable AI (XAI) for LLMs", upside: "$1.8B" },
  ],
  "ai-sec": [
    { gap: "Real-time attack prevention", opportunity: "In-line AI Firewalls", upside: "$3.1B" },
    { gap: "Data leakage via LLMs", opportunity: "DLP for Generative AI", upside: "$4.2B" },
  ],
};

const SEED_COMPETITIVE: Record<string, any[]> = {
  aiops: [
    { incumbent: "Splunk", vulnerability: "High TCO & Storage Costs", challengerWin: "Edge Processing & Routing (Cribl)" },
    { incumbent: "Datadog", vulnerability: "Pricing Scaling Issues", challengerWin: "Cost-Control focused Observability" },
  ],
  itsm: [
    { incumbent: "ServiceNow", vulnerability: "Complexity & Licensing Cost", challengerWin: "Mid-market specific AI-first ITSM" },
    { incumbent: "BMC", vulnerability: "Legacy Architecture", challengerWin: "Cloud-native fast deployment" },
  ],
  rpa: [
    { incumbent: "UiPath", vulnerability: "Heavy Infrastructure Requirement", challengerWin: "Browser-based automation" },
    { incumbent: "Blue Prism", vulnerability: "Developer-centric", challengerWin: "No-code business user enablement" },
  ],
  secops: [
    { incumbent: "Legacy SIEM", vulnerability: "Slow Query Speeds", challengerWin: "Cloud-native Data Lake Architecture" },
    { incumbent: "Palo Alto", vulnerability: "Vendor Lock-in", challengerWin: "Open XDR approach" },
  ],
  "ai-obs": [
    { incumbent: "Manual Evaluation", vulnerability: "Unscalable & Subjective", challengerWin: "Automated Algorithmic Evals" },
    { incumbent: "General Observability", vulnerability: "Lacks LLM Context", challengerWin: "Trace-level Prompt/Response Analysis" },
  ],
  "ai-sec": [
    { incumbent: "Traditional WAF", vulnerability: "Cannot detect semantic attacks", challengerWin: "Context-aware AI Firewalls" },
    { incumbent: "DLP Solutions", vulnerability: "Blind to vector embeddings", challengerWin: "AI-native Data Governance" },
  ],
};

const SEED_GTM: Record<string, any[]> = {
  aiops: [
    { resource: "Displacing Legacy SIEM with AIOps", type: "Playbook", downloads: "2.4k" },
    { resource: "The CFO's Guide to Observability Costs", type: "Whitepaper", downloads: "5.1k" },
  ],
  itsm: [
    { resource: "Selling Against ServiceNow", type: "Playbook", downloads: "8.2k" },
    { resource: "EX (Employee Experience) ROI Calculator", type: "Webinar", downloads: "3.1k" },
  ],
  rpa: [
    { resource: "From RPA to AI Agents: The Pitch", type: "Playbook", downloads: "4.5k" },
    { resource: "Automation Center of Excellence (CoE) Blueprint", type: "Whitepaper", downloads: "1.2k" },
  ],
  secops: [
    { resource: "CISO Budget Priorities 2026", type: "Whitepaper", downloads: "6.7k" },
    { resource: "Winning the XDR Argument", type: "Playbook", downloads: "3.2k" },
  ],
  "ai-obs": [
    { resource: "The LLM Stack: Build vs Buy", type: "Whitepaper", downloads: "9.5k" },
    { resource: "Prompt Engineering Best Practices", type: "Webinar", downloads: "12.1k" },
  ],
  "ai-sec": [
    { resource: "Securing the AI Supply Chain", type: "Playbook", downloads: "3.8k" },
    { resource: "Red Teaming LLMs: A Guide", type: "Whitepaper", downloads: "5.5k" },
  ],
};

async function seed() {
  console.log("Seeding database...");

  // Clear existing data
  await db.delete(gtmResources);
  await db.delete(competitiveAnalysis);
  await db.delete(strategicGaps);
  await db.delete(newsItems);
  await db.delete(vendors);
  await db.delete(categories);

  // Insert categories and get their IDs
  const catMap: Record<string, number> = {};
  for (const cat of SEED_CATEGORIES) {
    const [inserted] = await db.insert(categories).values(cat).returning();
    catMap[cat.slug] = inserted.id;
    console.log(`  Created category: ${cat.title} (id=${inserted.id})`);
  }

  // Insert vendors
  for (const [slug, data] of Object.entries(SEED_VENDORS)) {
    const categoryId = catMap[slug];
    for (const leader of data.leaders) {
      await db.insert(vendors).values({ categoryId, type: "leader", ...leader });
    }
    for (const em of data.emerging) {
      await db.insert(vendors).values({ categoryId, type: "emerging", ...em });
    }
  }
  console.log("  Vendors seeded");

  // Insert news
  for (const [slug, items] of Object.entries(SEED_NEWS)) {
    const categoryId = catMap[slug];
    for (const item of items) {
      await db.insert(newsItems).values({ categoryId, ...item });
    }
  }
  console.log("  News seeded");

  // Insert gaps
  for (const [slug, items] of Object.entries(SEED_GAPS)) {
    const categoryId = catMap[slug];
    for (const item of items) {
      await db.insert(strategicGaps).values({ categoryId, ...item });
    }
  }
  console.log("  Strategic gaps seeded");

  // Insert competitive analysis
  for (const [slug, items] of Object.entries(SEED_COMPETITIVE)) {
    const categoryId = catMap[slug];
    for (const item of items) {
      await db.insert(competitiveAnalysis).values({ categoryId, ...item });
    }
  }
  console.log("  Competitive analysis seeded");

  // Insert GTM resources
  for (const [slug, items] of Object.entries(SEED_GTM)) {
    const categoryId = catMap[slug];
    for (const item of items) {
      await db.insert(gtmResources).values({ categoryId, ...item });
    }
  }
  console.log("  GTM resources seeded");

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
