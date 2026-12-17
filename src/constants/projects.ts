export interface Project {
  title: string;
  description: string;
  contribution: string;
  tags: string[];
  projectUrl?: string;
  githubUrl?: string;
  highlight: boolean;
  imageUrl?: string;
  /** extra screenshots for the dialog: filenames in src/assets/projects/ */
  screenshots?: string[];
}

export const PROJECTS: Project[] = [
  {
    title: "Madiun Runners",
    description:
      "A community website for runners in Madiun, Indonesia, providing event information, schedules, and contact details",
    contribution:
      "Designed and developed a community website that aggregates running events, schedules, and contact information, with an admin interface for managing content and auto-scraping events from social media",
    tags: ["Community Website", "Event Aggregator"],
    projectUrl: "https://madiunrunners.id/",
    highlight: true,
  },
  {
    title: "Nasab",
    description:
      "An open-source family tree app that shows who your mahram are and works out each heir's share of waris under faraid, with the reasons.",
    contribution:
      "Designed and built a visual family tree editor with a mahram checker and a faraid inheritance calculator that explains every share, running fully in the browser so each family's data stays on their own device",
    tags: ["Family Tree", "Islamic Inheritance"],
    projectUrl: "https://nasab.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/nasab",
    highlight: false,
  },
  {
    title: "SUAL",
    description:
      "A digital knowledge-based platform for anyone to ask questions, search for answers, and find references from various fields.",
    contribution:
      "Designed and developed a knowledge-sharing platform that enables users to ask questions, provide answers, and explore curated content across multiple domains, fostering a collaborative learning environment",
    tags: ["Q&A Platform", "Community Learning"],
    projectUrl: "https://sual.online/",
    highlight: false,
  },
  {
    title: "Kartu.me",
    description:
      "Just-works, easy-to-use yet highly customizable link-in-bio platform",
    contribution:
      "Designed and built a link-in-bio platform that balances simplicity and customization, allowing users to create personalized landing pages with ease while offering flexible design options to suit individual branding needs",
    tags: ["Link-in-Bio", "Personal Branding"],
    projectUrl: "https://kartu.me/",
    highlight: false,
  },
  {
    title: "Resummme",
    description:
      "A free, open-source, professional, ATS-friendly resumes editor with live preview and AI-powered writing assistance",
    contribution:
      "Designed and developed a resume editor that combines user-friendly design controls with powerful AI features, enabling users to craft tailored resumes with real-time feedback, AI-driven content improvement, and high-fidelity PDF export, all without needing an account",
    tags: ["Resume Builder", "Document Editor", "Productivity"],
    projectUrl: "https://resummme.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/resummme",
    highlight: true,
  },
  // {
  //   title: "Email Operations Dashboard",
  //   description:
  //     "Internal dashboard for monitoring inbound and outbound company email activity across connected mailboxes",
  //   contribution:
  //     "Built a searchable operations dashboard with IMAP sync, message audit trails, and near-real-time monitoring to give the company clearer visibility into email traffic and mailbox health",
  //   // tags: ["Internal Tool", "Operations Dashboard", "Email Monitoring"],
  //   tags: ["Internal Tool", "Email Monitoring"],
  //   githubUrl: "https://github.com/angkasa27/email-ops-dashboard",
  //   highlight: false,
  // },
  {
    title: "Fighter Den Iswahjudi",
    description: "Marketing website for a gym at Iswahjudi Air Force Base",
    contribution:
      "Designed and developed a responsive site that packages memberships, facilities, schedules, and contact flows into a clearer visitor journey and a stronger online presence",
    tags: ["Marketing Website", "Motion Design"],
    highlight: true,
    projectUrl: "https://fighterden.id/",
    imageUrl: "/projects/fighter-den-iswahjudi.jpg",
  },
  {
    title: "Dwipatelco Corporate Website",
    description:
      "Corporate website for a telecom infrastructure company specializing in fiber optic and tower projects",
    contribution:
      "Rebuilt the company’s public web presence from the ground up, improving how services, company information, vendor flows, and contact entry points are presented to prospects and partners",
    tags: ["Corporate Website", "B2B", "Lead Capture"],
    projectUrl: "https://dwipatelco.co.id/",
    highlight: false,
    imageUrl: "/projects/dwipatelco-corporate-website.jpg",
  },
  {
    title: "MokletDev Community Showcase",
    description:
      "Community website that showcases GitHub projects from students, teachers, and alumni of SMK Telkom Malang",
    contribution:
      "Built a browsable project showcase that aggregates repositories through the GitHub API, making community work easier to explore and discover",
    tags: ["Community Platform", "GitHub API"],
    projectUrl: "https://dev.moklet.org/",
    githubUrl: "https://github.com/mokletdev/mokletdev",
    highlight: false,
    imageUrl: "/projects/moklet-dev-community-showcase.png",
  },
  {
    title: "Timotius Muliawan Portfolio",
    description: "Interactive portfolio website for a product designer",
    contribution:
      "Crafted a motion-driven portfolio experience with structured case-study storytelling and polished responsive layouts to better communicate the designer’s work and personality",
    // tags: ["Portfolio Website", "Motion Design", "Case Studies"],
    tags: ["Portfolio Website", "Motion Design"],
    projectUrl: "https://www.timotiusmuliawan.com/",
    highlight: true,
    imageUrl: "/projects/timotius-muliawan-portfolio.jpg",
  },
  // {
  //   title: "MeteoID",
  //   description:
  //     "Weather dashboard concept focused on presenting forecast information in a clear and compact interface",
  //   contribution:
  //     "Built a responsive weather UI that emphasizes quick-glance metrics, forecast cards, and a polished dashboard layout for everyday usability",
  //   tags: ["Dashboard UI", "Weather App"],
  //   projectUrl: "https://meteoid.vercel.app/",
  //   githubUrl: "https://github.com/angkasa27/meteoid",
  //   highlight: false,
  //   imageUrl: "/projects/meteoid.jpg",
  // },
  {
    title: "Visual JSON Schema Editor",
    description:
      "Browser-based tool for building, editing, and validating JSON Schema visually",
    contribution:
      "Built a structured editor with recursive schema controls, import/export, and live synchronization to make complex schema authoring more approachable than editing raw JSON by hand",
    tags: ["Developer Tool", "Interactive UI", "JSON Schema"],
    projectUrl: "https://json-schema-editor.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/json-schema-editor",
    highlight: false,
    imageUrl: "/projects/visual-json-schema-editor.jpg",
  },
  {
    title: "neuCentrIX Corporate Website",
    description:
      "Corporate landing pages for Telkom’s data center and digital infrastructure brand",
    contribution:
      "Built landing pages that translate enterprise service offerings, certifications, and nationwide coverage into a clearer digital experience for prospective customers",
    tags: ["Enterprise Website", "Corporate Landing Page"],
    projectUrl: "https://neucentrix.telkom.co.id/en/",
    highlight: false,
    imageUrl: "/projects/neucentrix-corporate-website.jpg",
  },
  {
    title: "Eid Mubarak Digital Card",
    description:
      "Interactive digital greeting card created for Eid al-Fitr celebrations",
    contribution:
      "Designed and built a lightweight celebratory web experience focused on visual presentation, festive interaction, and shareable seasonal messaging",
    tags: ["Interactive Web", "Seasonal Project", "Frontend"],
    projectUrl: "https://eid-mubarak-project.vercel.app/",
    githubUrl: "https://github.com/angkasa27/eid-mubarak-project",
    highlight: false,
    imageUrl: "/projects/eid-mubarak-digital-card.jpg",
  },
  {
    title: "MyComplaint",
    description:
      "Digital reporting platform created as a final vocational school project",
    contribution:
      "Designed and developed a web-based complaint and reporting system, helping communicate the product’s purpose and workflow more clearly",
    tags: ["Digital Reporting", "Student Project"],
    projectUrl: "https://angkasa27.github.io/react-tailwind-mycomplaint/",
    githubUrl:
      "https://github.com/angkasa27/react-tailwind-mycomplaint-dashboard",
    highlight: false,
    imageUrl: "/projects/mycomplaint.jpg",
  },
  // {
  //   title: "Socied",
  //   description:
  //     "Concept social platform for education, designed during a web design competition with a pandemic-learning theme",
  //   contribution:
  //     "Built a pure HTML, CSS, and JavaScript prototype in a 40-hour competition setting, translating the idea of a professional-network-style platform into an education-focused product concept",
  //   // tags: ["Competition Project", "Educational Platform", "HTML CSS JS"],
  //   tags: ["Competition Project", "Educational Platform"],
  //   projectUrl: "https://socied.web.app/",
  //   githubUrl: "https://github.com/angkasa27/PD_hiedescom_final",
  //   highlight: false,
  //   imageUrl: "/projects/socied.jpg",
  // },
  // {
  //   title: "Traveline",
  //   description:
  //     "Tourism landing page concept created for a web design competition themed around destinations in Indonesia",
  //   contribution:
  //     "Built a pure HTML, CSS, and JavaScript promotional website that presents Indonesian travel destinations through a clean, campaign-style landing page experience",
  //   // tags: ["Competition Project", "Tourism Website", "HTML CSS JS"],
  //   tags: ["Competition Project", "Tourism Website"],
  //   projectUrl: "https://traveline.web.app/",
  //   githubUrl: "https://github.com/angkasa27/PD-hiedescom2k20",
  //   highlight: false,
  //   imageUrl: "/projects/traveline.jpg",
  // },
];
