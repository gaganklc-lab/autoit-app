import { 
  Activity, 
  Server, 
  Bot, 
  Shield, 
  Eye, 
  TrendingUp, 
  Users, 
  Zap, 
  AlertCircle,
  Brain,
  Lock,
  Search
} from "lucide-react";

export interface CategoryData {
  id: string;
  title: string;
  icon: any;
  description: string;
  tam: string;
  cagr: string;
  projections: { year: string; value: number }[];
  useCases: string[];
  leaders: { name: string; revenue: string; logo: string }[];
  emerging: { name: string; funding: string; logo: string }[];
  trends: string[];
  news: { title: string; source: string; date: string }[];
  gaps: { gap: string; opportunity: string; upside: string }[];
  competitiveAnalysis: { 
    incumbent: string; 
    vulnerability: string; 
    challengerWin: string;
  }[];
  gtmResources: {
    resource: string;
    type: "Whitepaper" | "Playbook" | "Webinar";
    downloads: string;
  }[];
}

export const CATEGORIES: CategoryData[] = [
  {
    id: "aiops",
    title: "AIOps / Observability",
    icon: Activity,
    description: "Artificial Intelligence for IT Operations and full-stack observability.",
    tam: "$13.5B (2023)",
    cagr: "18.4%",
    projections: [
      { year: "2023", value: 13.5 },
      { year: "2024", value: 15.9 },
      { year: "2025", value: 18.8 },
      { year: "2026", value: 22.2 },
      { year: "2027", value: 26.3 },
      { year: "2028", value: 31.1 },
      { year: "2029", value: 36.8 },
      { year: "2030", value: 43.5 },
    ],
    useCases: [
      "Automated Root Cause Analysis",
      "Predictive Capacity Planning",
      "Intelligent Alert Noise Reduction",
      "Full-Stack Anomaly Detection"
    ],
    leaders: [
      { name: "Dynatrace", revenue: "$1.3B", logo: "DT" },
      { name: "Datadog", revenue: "$2.1B", logo: "DD" },
      { name: "Splunk", revenue: "$3.8B", logo: "SP" },
      { name: "New Relic", revenue: "$950M", logo: "NR" }
    ],
    emerging: [
      { name: "Cribl", funding: "$400M", logo: "CB" },
      { name: "Chronosphere", funding: "$340M", logo: "CS" },
      { name: "BigPanda", funding: "$280M", logo: "BP" }
    ],
    trends: [
      "Consolidation of monitoring tools into platforms",
      "Generative AI for incident remediation",
      "OpenTelemetry standardization"
    ],
    news: [
      { title: "Cisco completes acquisition of Splunk for $28B", source: "TechCrunch", date: "2 days ago" },
      { title: "Dynatrace announces new Grail data lakehouse capabilities", source: "VentureBeat", date: "5 days ago" },
      { title: "OpenTelemetry becomes second most active CNCF project", source: "CNCF Blog", date: "1 week ago" }
    ],
    gaps: [
      { gap: "High cardinality data costs", opportunity: "Data optimization pipelines", upside: "$4.2B" },
      { gap: "Siloed observability data", opportunity: "Unified data planes", upside: "$3.5B" }
    ],
    competitiveAnalysis: [
      { incumbent: "Splunk", vulnerability: "High TCO & Storage Costs", challengerWin: "Edge Processing & Routing (Cribl)" },
      { incumbent: "Datadog", vulnerability: "Pricing Scaling Issues", challengerWin: "Cost-Control focused Observability" }
    ],
    gtmResources: [
      { resource: "Displacing Legacy SIEM with AIOps", type: "Playbook", downloads: "2.4k" },
      { resource: "The CFO's Guide to Observability Costs", type: "Whitepaper", downloads: "5.1k" }
    ]
  },
  {
    id: "itsm",
    title: "ITOM / ITSM",
    icon: Server,
    description: "IT Operations Management and IT Service Management modernization.",
    tam: "$38.2B (2023)",
    cagr: "12.5%",
    projections: [
      { year: "2023", value: 38.2 },
      { year: "2024", value: 42.9 },
      { year: "2025", value: 48.3 },
      { year: "2026", value: 54.3 },
      { year: "2027", value: 61.1 },
      { year: "2028", value: 68.7 },
      { year: "2029", value: 77.3 },
      { year: "2030", value: 87.0 },
    ],
    useCases: [
      "Enterprise Service Management (ESM)",
      "Automated Change Management",
      "Self-Healing IT Infrastructure",
      "Virtual Agent Support"
    ],
    leaders: [
      { name: "ServiceNow", revenue: "$8.9B", logo: "SN" },
      { name: "BMC Software", revenue: "$2.2B", logo: "BMC" },
      { name: "Atlassian", revenue: "$3.5B", logo: "AT" }
    ],
    emerging: [
      { name: "Freshworks", funding: "IPO", logo: "FW" },
      { name: "Aisera", funding: "$150M", logo: "AI" },
      { name: "Espressive", funding: "$85M", logo: "ES" }
    ],
    trends: [
      "Shift from ITSM to Enterprise Service Management",
      "Platform consolidation (ITOM + ITSM)",
      "AI-driven service desk automation"
    ],
    news: [
      { title: "ServiceNow unveils new generative AI capabilities for Pro Plus", source: "CIO Dive", date: "1 day ago" },
      { title: "Atlassian acquires Loom to enhance async collaboration", source: "The Verge", date: "3 days ago" }
    ],
    gaps: [
      { gap: "Complex legacy migrations", opportunity: "Automated migration tools", upside: "$2.1B" },
      { gap: "Employee experience friction", opportunity: "Consumer-grade internal apps", upside: "$5.8B" }
    ],
    competitiveAnalysis: [
      { incumbent: "ServiceNow", vulnerability: "Complexity & Licensing Cost", challengerWin: "Mid-market specific AI-first ITSM" },
      { incumbent: "BMC", vulnerability: "Legacy Architecture", challengerWin: "Cloud-native fast deployment" }
    ],
    gtmResources: [
      { resource: "Selling Against ServiceNow", type: "Playbook", downloads: "8.2k" },
      { resource: "EX (Employee Experience) ROI Calculator", type: "Webinar", downloads: "3.1k" }
    ]
  },
  {
    id: "rpa",
    title: "Intelligent Automation / RPA",
    icon: Bot,
    description: "Robotic Process Automation and Intelligent Document Processing.",
    tam: "$15.8B (2023)",
    cagr: "22.3%",
    projections: [
      { year: "2023", value: 15.8 },
      { year: "2024", value: 19.3 },
      { year: "2025", value: 23.6 },
      { year: "2026", value: 28.9 },
      { year: "2027", value: 35.3 },
      { year: "2028", value: 43.2 },
      { year: "2029", value: 52.8 },
      { year: "2030", value: 64.5 },
    ],
    useCases: [
      "Financial Process Automation",
      "Supply Chain Optimization",
      "Customer Onboarding Automation",
      "Intelligent Document Processing"
    ],
    leaders: [
      { name: "UiPath", revenue: "$1.3B", logo: "UI" },
      { name: "Automation Anywhere", revenue: "$600M", logo: "AA" },
      { name: "Microsoft (Power Automate)", revenue: "N/A", logo: "MS" }
    ],
    emerging: [
      { name: "Robocorp", funding: "$60M", logo: "RC" },
      { name: "Bardeen", funding: "$25M", logo: "BD" },
      { name: "Levity", funding: "$12M", logo: "LV" }
    ],
    trends: [
      "Agentic AI replacing script-based RPA",
      "Democratization via Low-Code/No-Code",
      "Convergence with Process Mining"
    ],
    news: [
      { title: "UiPath introduces Autopilot across its platform", source: "Business Wire", date: "4 days ago" },
      { title: "Microsoft expands Power Automate with new AI agents", source: "MSFT Blog", date: "1 week ago" }
    ],
    gaps: [
      { gap: "Brittle bot maintenance", opportunity: "Self-healing AI agents", upside: "$6.5B" },
      { gap: "Unstructured data handling", opportunity: "Multimodal IDP", upside: "$3.9B" }
    ],
    competitiveAnalysis: [
      { incumbent: "UiPath", vulnerability: "Heavy Infrastructure Requirement", challengerWin: "Browser-based automation" },
      { incumbent: "Blue Prism", vulnerability: "Developer-centric", challengerWin: "No-code business user enablement" }
    ],
    gtmResources: [
      { resource: "From RPA to AI Agents: The Pitch", type: "Playbook", downloads: "4.5k" },
      { resource: "Automation Center of Excellence (CoE) Blueprint", type: "Whitepaper", downloads: "1.2k" }
    ]
  },
  {
    id: "secops",
    title: "Security Operations",
    icon: Shield,
    description: "Next-gen SIEM, SOAR, and Threat Intelligence.",
    tam: "$32.4B (2023)",
    cagr: "14.1%",
    projections: [
      { year: "2023", value: 32.4 },
      { year: "2024", value: 37.0 },
      { year: "2025", value: 42.2 },
      { year: "2026", value: 48.1 },
      { year: "2027", value: 54.9 },
      { year: "2028", value: 62.6 },
      { year: "2029", value: 71.4 },
      { year: "2030", value: 81.5 },
    ],
    useCases: [
      "Automated Incident Response",
      "Threat Hunting & Intelligence",
      "Vulnerability Management",
      "Cloud Security Posture Management"
    ],
    leaders: [
      { name: "Palo Alto Networks", revenue: "$6.9B", logo: "PAN" },
      { name: "CrowdStrike", revenue: "$3.1B", logo: "CS" },
      { name: "Splunk (Security)", revenue: "N/A", logo: "SP" }
    ],
    emerging: [
      { name: "Wiz", funding: "$900M", logo: "WZ" },
      { name: "Hunters", funding: "$118M", logo: "HT" },
      { name: "Tines", funding: "$95M", logo: "TN" }
    ],
    trends: [
      "XDR replacing traditional SIEM",
      "Security Data Lakes",
      "AI-driven SOC automation"
    ],
    news: [
      { title: "CrowdStrike acquires Bionic to enter ASPM market", source: "TechCrunch", date: "2 weeks ago" },
      { title: "Palo Alto Networks launches Cortex XSIAM 2.0", source: "Dark Reading", date: "3 weeks ago" }
    ],
    gaps: [
      { gap: "Alert fatigue in SOC", opportunity: "Autonomous SOC analysts", upside: "$8.2B" },
      { gap: "Cloud complexity visibility", opportunity: "Graph-based security correlation", upside: "$4.5B" }
    ],
    competitiveAnalysis: [
      { incumbent: "Legacy SIEM", vulnerability: "Slow Query Speeds", challengerWin: "Cloud-native Data Lake Architecture" },
      { incumbent: "Palo Alto", vulnerability: "Vendor Lock-in", challengerWin: "Open XDR approach" }
    ],
    gtmResources: [
      { resource: "CISO Budget Priorities 2026", type: "Whitepaper", downloads: "6.7k" },
      { resource: "Winning the XDR Argument", type: "Playbook", downloads: "3.2k" }
    ]
  },
  {
    id: "ai-obs",
    title: "Observability & Evals for AI",
    icon: Search,
    description: "LLM Ops, Evaluation Frameworks, and Model Performance Monitoring.",
    tam: "$1.4B (2023)",
    cagr: "42.5%",
    projections: [
      { year: "2023", value: 1.4 },
      { year: "2024", value: 2.1 },
      { year: "2025", value: 3.2 },
      { year: "2026", value: 4.8 },
      { year: "2027", value: 7.1 },
      { year: "2028", value: 10.5 },
      { year: "2029", value: 15.2 },
      { year: "2030", value: 21.5 },
    ],
    useCases: [
      "LLM Hallucination Detection",
      "RAG Performance Tuning",
      "Cost & Latency Optimization",
      "A/B Testing Prompts"
    ],
    leaders: [
      { name: "Weights & Biases", revenue: "N/A", logo: "WB" },
      { name: "Arize AI", revenue: "N/A", logo: "AR" },
      { name: "Fiddler AI", revenue: "N/A", logo: "FD" }
    ],
    emerging: [
      { name: "LangSmith", funding: "N/A", logo: "LS" },
      { name: "HoneyHive", funding: "$12M", logo: "HH" },
      { name: "Helicone", funding: "Seed", logo: "HC" }
    ],
    trends: [
      "Evaluation as a Service (EaaS)",
      "Small Language Model (SLM) Optimization",
      "Feedback loops for RAG systems"
    ],
    news: [
      { title: "LangChain launches LangSmith for production LLM apps", source: "AI News", date: "1 week ago" },
      { title: "Arize AI expands platform to cover Generative AI", source: "Business Wire", date: "3 weeks ago" }
    ],
    gaps: [
      { gap: "Lack of standard eval metrics", opportunity: "Universal AI Benchmark Platform", upside: "$2.5B" },
      { gap: "Black box model behavior", opportunity: "Explainable AI (XAI) for LLMs", upside: "$1.8B" }
    ],
    competitiveAnalysis: [
      { incumbent: "Manual Evaluation", vulnerability: "Unscalable & Subjective", challengerWin: "Automated Algorithmic Evals" },
      { incumbent: "General Observability", vulnerability: "Lacks LLM Context", challengerWin: "Trace-level Prompt/Response Analysis" }
    ],
    gtmResources: [
      { resource: "The LLM Stack: Build vs Buy", type: "Whitepaper", downloads: "9.5k" },
      { resource: "Prompt Engineering Best Practices", type: "Webinar", downloads: "12.1k" }
    ]
  },
  {
    id: "ai-sec",
    title: "Security for AI",
    icon: Lock,
    description: "AI Security Posture Management (AISPM) and Attack Prevention.",
    tam: "$0.7B (2023)",
    cagr: "55.2%",
    projections: [
      { year: "2023", value: 0.7 },
      { year: "2024", value: 1.2 },
      { year: "2025", value: 2.1 },
      { year: "2026", value: 3.5 },
      { year: "2027", value: 5.8 },
      { year: "2028", value: 9.2 },
      { year: "2029", value: 14.5 },
      { year: "2030", value: 22.0 },
    ],
    useCases: [
      "Prompt Injection Protection",
      "Model Theft Prevention",
      "Training Data Poisoning Defense",
      "Shadow AI Discovery"
    ],
    leaders: [
      { name: "HiddenLayer", revenue: "N/A", logo: "HL" },
      { name: "Protect AI", revenue: "N/A", logo: "PA" },
      { name: "Robust Intelligence", revenue: "N/A", logo: "RI" }
    ],
    emerging: [
      { name: "Lakera", funding: "$30M", logo: "LK" },
      { name: "Tropea", funding: "Seed", logo: "TR" },
      { name: "Apex Security", funding: "Seed", logo: "AS" }
    ],
    trends: [
      "Rise of 'AI Firewall'",
      "OWASP Top 10 for LLMs compliance",
      "Adversarial ML Testing"
    ],
    news: [
      { title: "NIST releases AI Risk Management Framework 2.0", source: "NIST.gov", date: "1 week ago" },
      { title: "HiddenLayer wins RSA Innovation Sandbox", source: "RSA Conference", date: "1 month ago" }
    ],
    gaps: [
      { gap: "Real-time attack prevention", opportunity: "In-line AI Firewalls", upside: "$3.1B" },
      { gap: "Data leakage via LLMs", opportunity: "DLP for Generative AI", upside: "$4.2B" }
    ],
    competitiveAnalysis: [
      { incumbent: "Traditional WAF", vulnerability: "Cannot detect semantic attacks", challengerWin: "Context-aware AI Firewalls" },
      { incumbent: "DLP Solutions", vulnerability: "Blind to vector embeddings", challengerWin: "AI-native Data Governance" }
    ],
    gtmResources: [
      { resource: "Securing the AI Supply Chain", type: "Playbook", downloads: "3.8k" },
      { resource: "Red Teaming LLMs: A Guide", type: "Whitepaper", downloads: "5.5k" }
    ]
  }
];
