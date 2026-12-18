export interface Role {
  title: string;
  /** left empty until known; empty dates are not rendered */
  startDate?: string;
  endDate?: string;
}

export interface ExperienceItem {
  company: string;
  /** filename in src/assets/companies/ */
  logo: string;
  startDate: string;
  endDate: string;
  roles: [Role, ...Role[]];
  /** one sentence; wrap key numbers in **double asterisks** to bold them */
  summary?: string;
  /** titles from PROJECTS, linked at the bottom of the dialog */
  projects?: string[];
  highlights: string[];
}

export interface EducationItem {
  school: string;
  /** filename in src/assets/schools/ */
  logo: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface RecognitionItem {
  title: string;
  /** publisher or issuer */
  source: string;
  url?: string;
  /** a year or a year range; the list is sorted on its first year */
  date: string;
  /** long text in the dialog */
  description?: string;
  /** filenames in src/assets/awards/; the first one also shows on hover */
  images?: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "GovTech Procurement",
    logo: "govtech.png",
    startDate: "Jul 2026",
    endDate: "Now",
    roles: [{ title: "Frontend Developer" }],
    projects: ["SiRUP"],
    summary:
      "Working on the frontend of the SiRUP rewrite, Indonesia's national procurement planning platform. In 2026 it holds **4.8 million planned purchases** worth **Rp 1,328 trillion**, from **600+ government institutions**.",
    highlights: [
      "SiRUP, short for Sistem Informasi Rencana Umum Pengadaan, is where government institutions publish what they plan to buy each year.",
      "Government procurement starts in SiRUP. A purchase is planned there first, and then the other LKPP apps handle the rest.",
      "The old SiRUP ran on Java 8 and an old custom fork of the Play framework, with no automated tests and no monitoring. The new one runs on Go and Next.js, with GraphQL, Redis caching, automated and load tests, and tracing, so it is faster and problems show up early.",
      "I build most of the public pages. They include the summary pages with their detail pages, and the search for planned purchases. The search covers purchases from suppliers, called penyedia, and work the institution does itself, called swakelola.",
      "SiRUP connects with many other government apps. The main ones send budget data from the Ministry of Finance and the Ministry of Home Affairs, so each plan matches the budget the institution has.",
    ],
  },
  {
    company: "Dwipantara Media Telematika",
    logo: "dwipa.jpg",
    startDate: "Apr 2025",
    endDate: "Jun 2026",
    roles: [{ title: "Developer" }],
    summary:
      "Sole engineer on the internal platform for fiber-optic project delivery, **13 roles and 211 feature flags**, and cut deploys from **10 to under 4 minutes**.",
    projects: ["Dwipatelco Corporate Website"],
    highlights: [
      "Led corporate website rebuild, establishing credible digital presence; generated 4.8K impressions and 149 clicks in 3 months, and achieved Lighthouse scores of 91/93/100/100.",
      "Solely architected and developed internal operations platform for fiber-optic project delivery, owning full lifecycle from discovery to iteration.",
      "Developed multi-repository platform (user management, project operations, infrastructure, Next.js dashboard), supporting 13 roles and 211 feature flags.",
      "Engineered application infrastructure across 2 servers and 5 repositories, leveraging Proxmox, Docker, and GitHub webhooks to reduce deployment time from 10 to under 4 minutes.",
      "Automated vendor registration workflow, standardizing 17 documents and routing notifications to Legal, Sales, and Procurement, slashing submission time from days to 15–30 minutes.",
    ],
  },
  {
    company: "Telkom Indonesia",
    logo: "telkom.png",
    startDate: "Jun 2020",
    endDate: "Mar 2025",
    roles: [
      {
        title: "Frontend Developer",
        startDate: "Jul 2021",
        endDate: "Mar 2025",
      },
      {
        title: "Frontend Developer (Internship)",
        startDate: "Jun 2020",
        endDate: "Jun 2021",
      },
    ],
    summary:
      "Led the MyTEnS V2 migration from React to **Next.js/TypeScript**, cutting local builds from **15 to under 3 minutes**, and built its component library.",
    projects: ["neuCentrIX Corporate Website"],
    highlights: [
      "Developed internal web platforms for Telkom product sales, empowering account managers and stakeholders with centralized dashboard workflows.",
      "Led development and maintenance of a centralized approval management application, streamlining internal processes and owning its frontend repository.",
      "Revamped MyTEnS V2, migrating frontend from React.js to Next.js/TypeScript, cutting local build time from 15 to under 3 minutes.",
      "Developed reusable UI components and design system patterns for MyTEnS V2, enhancing consistency and establishing a scalable foundation.",
      "Engineered a dynamic executive dashboard for sales, account managers, and management, enabling flexible, role-based content via backend configuration.",
      "Implemented MyTEnS V2 customer management (listing, multi-tab views) with structured UI, separating backend logic from frontend data rendering.",
      "Maintained MyTEnS V2 and legacy V1 frontend during transition, ensuring business continuity while new modules were rebuilt.",
      "Internship: Developed an internal admin dashboard to centralize Telkom product sales workflows for UMKM-focused operations.",
      "Internship: Gained hands-on experience working in a real-world software delivery environment using SDLC and Scrum while building production frontend features with React.js.",
      "Internship: Collaborated with the team to translate business requirements into internal dashboard interfaces and learned modern frontend development practices in an enterprise setting.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Binus University",
    logo: "binus.png",
    degree: "Bachelor of Information Systems",
    startDate: "Aug 2021",
    endDate: "Aug 2025",
    gpa: "3.83",
  },
  {
    school: "SMK Telkom Malang",
    logo: "moklet.png",
    degree: "Software Engineering (RPL)",
    startDate: "Jul 2018",
    endDate: "Jun 2021",
  },
];

export const RECOGNITION: RecognitionItem[] = [
  {
    title: "UX Analysis of an AI-Based Interview Platform for Job Seekers",
    source: "ICIMTech 2025 (IEEE)",
    url: "https://ieeexplore.ieee.org/document/11265385",
    date: "2025",
    description:
      "Co-authored a usability study evaluating an AI-based interview platform using SUS and Concurrent Think Aloud with 100 survey respondents and 30 task-based participants.",
  },
  {
    title: "1st Non-Academic Best Graduate",
    source: "SMK Telkom Malang",
    date: "2021",
  },
  {
    title: "4× first place in web design competitions",
    source: "HIEDESCOM 2K19 and 2K20, UNIPRO V, Institut Asia Malang",
    date: "2019 - 2020",
    description:
      "1st place in the national web design competitions HIEDESCOM 2K19 and 2K20 (Universitas Airlangga) and UNIPRO V (Universitas Kanjuruhan Malang), and in the regional competition at Institut Asia Malang.",
  },
];
