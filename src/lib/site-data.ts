export const company = {
  name: "Headers Software Solutions Pvt Ltd",
  shortName: "Headers Software",
  tagline: "Bridging the gap between code and industrial excellence.",
  email: "headerssoftware@gmail.com",
  phones: ["+91 98404 97248", "+91 87781 46056"],
  website: "www.headerssoftware.com",
  linkedin: "https://www.linkedin.com/company/headers-software-solutions-pvt-ltd/",
  address:
    "No 396, 2nd Floor, TVS Avenue 35th Street, Anna Nagar West Extn, Chennai - 600101",
  whatsapp: "919840497248",
};

export const heroSlides = [
  {
    line1: "Bridging Code &",
    line2: "Industrial Excellence",
    line3: "Custom",
    highlight: "Software & ERP",
    description:
      "We bridge the gap between technology and industrial operations through powerful custom software and ERP solutions. We help manufacturers and businesses streamline production, automate workflows, improve visibility, and enhance operational efficiency with scalable, industry-focused digital solutions.",
    primaryCta: { label: "Explore Services", href: "#services" },
    secondaryCta: { label: "Get a Quote", href: "/contact" },
    tech: [".NET", "React", "ERP", "IoT"],
    panel: {
      title: "ERP Integration — Live",
      metrics: [
        { label: "Sync Status", value: "Online", width: 99, variant: "cyan" as const },
        { label: "Data Accuracy", value: "100%", width: 100, variant: "magenta" as const },
      ],
    },
  },
  {
    line1: "Enterprise",
    line2: "Mobile Applications",
    line3: "With",
    highlight: "ERP Connectivity",
    description:
      "High-performance Android and iOS applications built for shop-floor operators, supervisors, and field teams — with real-time dashboards and quality approvals.",
    primaryCta: { label: "Our Projects", href: "#portfolio" },
    secondaryCta: { label: "Start Your App", href: "/contact" },
    tech: ["Android", "Kotlin", "Flutter", "React Native"],
    panel: {
      title: "Shop Floor Workflow",
      logs: [
        "Batch traceability logged ✓",
        "Quality approval synced",
        "Production schedule updated",
      ],
    },
  },
  {
    line1: "Industrial IoT &",
    line2: "Traceability Systems",
    line3: "",
    highlight: "Real-Time Monitoring",
    description:
      "Transform manual, error-prone shop-floor processes into intelligent automated workflows — traceability from raw materials to final dispatch with live production monitoring.",
    primaryCta: { label: "See Solutions", href: "#services" },
    secondaryCta: { label: "Talk to Experts", href: "/contact" },
    tech: ["IoT", "Barcode", "RF Terminals", "AI", "Automation"],
    panel: {
      title: "Production Monitor — Live",
      metrics: [
        { label: "Traceability", value: "100%", width: 100, variant: "cyan" as const },
        { label: "Ensuring FIFO-based pickup", value: "100%", width: 100, variant: "magenta" as const },
        { label: "Smarter Decision-Making", value: "100%", width: 100, variant: "cyan" as const },
      ],
    },
  },
];

export const stats = [
  { icon: "users", target: 10, suffix: "+", label: "Developers & Engineers" },
  { icon: "projects", target: 50, suffix: "+", label: "Projects Delivered" },
  { icon: "clients", target: 3, suffix: "+", label: "Global Clients" },
  { icon: "accuracy", target: 100, suffix: "%", label: "Accuracy Focus", featured: true },
];

export const hardwareSynergy = {
  title: "Hardware & Software Synergy",
  subtitle: "Complete Automation Solutions",
  intro:
    "We provide a curated range of high-performance hardware integrated with our custom software stacks:",
  categories: [
    {
      label: "Industrial Hardware",
      text: "Barcode Printers, Scanners, and Handheld RF Terminals.",
    },
    {
      label: "Integrated Systems",
      text: "Auto Weighing & Printing, Vehicle Monitoring, and Quality Tracking.",
    },
    {
      label: "Consumables",
      text: "Premium Barcode Labels and Ribbons for harsh industrial environments.",
    },
  ],
};

export const services = [
  {
    title: "Custom Software",
    description:
      "Tailored application development for Windows, macOS, and Web platforms.",
    tags: [".NET", "React", "Web"],
    icon: "monitor",
  },
  {
    title: "Mobile Apps",
    description:
      "Enterprise Android and iOS applications with seamless ERP connectivity.",
    tags: ["Android", "iOS", "Flutter"],
    icon: "smartphone",
  },
  {
    title: "Industrial IoT",
    description:
      "Traceability, automation, and real-time production monitoring systems.",
    tags: ["IoT", "GPS", "Live Monitor"],
    icon: "network",
  },
  {
    title: "Barcode & Traceability",
    description:
      "Barcode without PC, direct printer logic, premium labels and ribbons for harsh industrial environments.",
    tags: ["Scanners", "Printers", "RF"],
    icon: "scan",
  },
  {
    title: "Auto Weighing & Printing",
    description:
      "Integrated with weighing scales to eliminate shortage and wrong supply — improving dispatch accuracy.",
    tags: ["Scales", "ERP", "Dispatch"],
    icon: "gauge",
  },
  {
    title: "Right Part Right Location",
    description:
      "Warehouse management with ERP integration and image display for 100% inventory accuracy and location tracking.",
    tags: ["WMS", "ERP", "Inventory"],
    icon: "package",
  },
  {
    title: "Vehicle Monitoring",
    description:
      "Supply chain visibility with IoT and GPS tracking for fleet and logistics operations.",
    tags: ["GPS", "IoT", "Fleet"],
    icon: "truck",
  },
  {
    title: "Implementation & Support",
    description:
      "Dedicated support and implementation team with strong industrial domain knowledge across manufacturing sectors.",
    tags: ["Support", "Training", "Deploy"],
    icon: "headset",
  },
];

export const techTabs = {
  frontend: ["React", "Angular", "JavaScript", "TypeScript", "HTML5 / CSS3"],
  backend: [".NET Core", "Node.js", "Python", "Java"],
  mobile: ["Android", "Kotlin", "Flutter", "React Native"],
  industrial: [
    "Barcode Systems",
    "RF Terminals",
    "GPS / IoT",
    "AI / Automation",
    "Label Printing",
    "Weighing Integration",
  ],
  database: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB"],
};

export const portfolio = [
  {
    tag: "Manufacturing",
    title: "Cots & Aprons Parts Traceability System",
    description:
      "A flagship implementation featuring end-to-end traceability from raw materials to final dispatch. Includes an Android-driven workflow for operators and a real-time supervisor dashboard for quality approvals and production scheduling.",
    tech: ["Android", "Traceability", "Live Monitor"],
    icon: "network",
  },
  {
    tag: "Operations",
    title: "Auto Weighing & Printing",
    description:
      "Directly integrated with weighing scales to eliminate shortage and wrong supply. It significantly improves dispatch accuracy and reduces manual errors.",
    tech: ["Scales", "ERP"],
    icon: "gauge",
  },
  {
    tag: "Stores",
    title: "Right Part Right Location",
    description:
      "A warehouse management enhancement that uses ERP integration and image display to ensure 100% inventory accuracy and location tracking.",
    tech: ["WMS", "ERP"],
    icon: "package",
  },
  {
    tag: "Healthcare",
    title: "Ambulance Management",
    description:
      "Real-time scheduling and fleet coordination system deployed for healthcare operations in Singapore.",
    tech: ["Scheduling", "Real-time"],
    icon: "heart",
  },
  {
    tag: "Supply Chain",
    title: "Vehicle Monitoring System",
    description: "IoT and GPS tracking for supply chain visibility and fleet management.",
    tech: ["IoT", "GPS"],
    icon: "truck",
  },
  {
    tag: "Logistics",
    title: "Online GRN System",
    description:
      "Web-based goods receipt note system with ERP synchronization for logistics and finance teams.",
    tech: ["Web", "ERP Sync"],
    icon: "receipt",
  },
  {
    tag: "Shop Floor",
    title: "Barcode without PC",
    description:
      "Direct printer logic solution for fast barcode generation on the shop floor without depending on a workstation.",
    tech: ["Barcode", "Printer Logic", "RF"],
    icon: "receipt",
  },
  {
    tag: "Operations",
    title: "ERP-Connected Mobile Workflow",
    description:
      "Mobile-first production workflow with ERP connectivity for operator updates, approvals, and real-time task visibility.",
    tech: ["Android", "ERP", "Workflow"],
    icon: "network",
  },
  {
    tag: "Quality",
    title: "Production Quality Approval Dashboard",
    description:
      "Supervisor dashboard for live production review, quality approvals, and faster decision-making across manufacturing lines.",
    tech: ["Dashboard", "Quality", "Live Monitor"],
    icon: "gauge",
  },
];

export const teamStrength = [
  "10+ Experienced Developers & Engineers",
  "Experts in Automation, ERP & Barcode Solutions",
  "Dedicated Support & Implementation Team",
  "Strong Industrial Domain Knowledge",
  "Skilled in Web, Mobile & Enterprise Applications",
  "Focused on Innovation, Quality & Timely Delivery",
];

export const whyHeaders = [
  "Delivering intelligent industrial automation and manufacturing software solutions tailored to optimize business operations and production workflows.",
  "Providing customized end-to-end solutions including software development, hardware integration, ERP connectivity, and technical support.",
  "Enabling real-time monitoring of production, quality, and inventory through advanced dashboards and automated tracking systems.",
  "Helping industries reduce manual effort, operational errors, and delays by implementing smart automation and process-driven technologies.",
];

export const industries = [
  "Manufacturing",
  "Logistics & Distribution",
  "Healthcare",
  "Supply Chain",
  "Retail & Stores",
  "Industrial IoT",
  "Finance & GRN",
  "Tier 2 & Tier 3 Enterprises",
];

export const clients = [
  "Moldwell Products India Private Limited",
  "Bagavathi Precision Products",
  "Acme Fasteners Pvt Ltd",
  "Zenith Mould & Tool (P) Ltd",
  "Precicraft Components India Private Limited",
  "Harini Fibres",
  "Tier 2 and Tier 3 Companies",
];

export const featuredClients = [
  {
    name: "Lakshmi Machine Works",
    shortName: "LMW",
    logo: "/assets/clients/image19.png",
  },
  {
    name: "WABCO",
    shortName: "Commercial Vehicle Systems",
    logo: "/assets/clients/image20.png",
  },
  {
    name: "Brakes India Private Limited",
    shortName: "Tier 1 Manufacturing Partner",
    logo: "/assets/clients/image21.jpeg",
  },
  {
    name: "Lakshmi Electrical Control Systems Ltd",
    shortName: "LECS",
    logo: "/assets/clients/image22.jpeg",
  },
  {
    name: "Royal Ambulance",
    shortName: "Healthcare Operations",
    logo: "/assets/clients/image23.png",
  },
  {
    name: "Adwaith Lakshmi",
    shortName: "Industrial Engineering",
    logo: "/assets/clients/image24.jpeg",
  },
];
