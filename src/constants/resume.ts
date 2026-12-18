export interface Role {
  title: string;
  /** left empty until known; empty dates are not rendered */
  startDate?: string;
  endDate?: string;
  /** shown under the role in the dialog */
  highlights?: string[];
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
    roles: [
      {
        title: "Frontend Developer",
        highlights: [
          "SiRUP, short for Sistem Informasi Rencana Umum Pengadaan, is where government institutions publish what they plan to buy each year.",
          "Government procurement starts in SiRUP. A purchase is planned there first, and then the other LKPP apps handle the rest.",
          "The old SiRUP ran on Java 8 and an old custom fork of the Play framework, with no automated tests and no monitoring. The new one runs on Go and Next.js, with GraphQL, Redis caching, automated and load tests, and tracing, so it is faster and problems show up early.",
          "I build most of SiRUP's public pages, the national summaries and the package searches.",
          "SiRUP connects with many other government apps. The main ones send budget data from the Ministry of Finance and the Ministry of Home Affairs, so each plan matches the budget the institution has.",
        ],
      },
    ],
    projects: ["SiRUP"],
    summary:
      "Working on the frontend of the SiRUP rewrite, Indonesia's national procurement planning platform. In 2026 it holds **4.8 million planned purchases** worth **Rp 1,328 trillion**, from **600+ government institutions**.",
  },
  {
    company: "Dwipantara Media Telematika",
    logo: "dwipa.jpg",
    startDate: "Apr 2025",
    endDate: "Jun 2026",
    roles: [
      {
        title: "Developer",
        highlights: [
          "Simantara tracked each fiber optic project from the first survey to the end. Staff used it to create purchase orders, assign field teams, manage each project's inventory, and send purchase orders to the partner teams working under Dwipa.",
          "I designed Simantara and built its frontend, backend and servers. It was split into repositories for user management, project operations and infrastructure, plus a Next.js dashboard.",
          "Every action had its own permission, such as creating or updating a record. With 211 of them across 13 roles, I could set exactly what each role, or even a single user, could do.",
          "Set up 5 repositories on 2 servers with Proxmox and Docker, and GitHub webhooks deployed each change. A deploy went from 10 minutes to under 4.",
          "Moved vendor registration online. Vendors uploaded 17 standard documents, and Legal, Sales and Procurement each got a notification. A submission took 15 to 30 minutes instead of days.",
          "Rebuilt the company website. In its first 3 months it had 4,800 search impressions and 149 clicks.",
          "Besides the software, I looked after the company's IT. I managed the business email, set up new laptops for staff, and did design work such as the new logo and the company letterhead.",
        ],
      },
    ],
    summary:
      "Built Simantara, the internal platform Dwipa used to run its fiber optic projects, with **13 roles and 211 permissions**, and cut deploys from **10 to under 4 minutes**.",
    projects: ["Dwipatelco Corporate Website"],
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
        highlights: [
          "Developed internal web platforms for Telkom product sales, empowering account managers and stakeholders with centralized dashboard workflows.",
          "Led development and maintenance of a centralized approval management application, streamlining internal processes and owning its frontend repository.",
          "Revamped MyTEnS V2, migrating frontend from React.js to Next.js/TypeScript, cutting local build time from 15 to under 3 minutes.",
          "Developed reusable UI components and design system patterns for MyTEnS V2, enhancing consistency and establishing a scalable foundation.",
          "Engineered a dynamic executive dashboard for sales, account managers, and management, enabling flexible, role-based content via backend configuration.",
          "Implemented MyTEnS V2 customer management (listing, multi-tab views) with structured UI, separating backend logic from frontend data rendering.",
          "Maintained MyTEnS V2 and legacy V1 frontend during transition, ensuring business continuity while new modules were rebuilt.",
        ],
      },
      {
        title: "Frontend Developer (Internship)",
        startDate: "Jun 2020",
        endDate: "Jun 2021",
        highlights: [
          "Developed an internal admin dashboard to centralize Telkom product sales workflows for UMKM-focused operations.",
          "Gained hands-on experience working in a real-world software delivery environment using SDLC and Scrum while building production frontend features with React.js.",
          "Collaborated with the team to translate business requirements into internal dashboard interfaces and learned modern frontend development practices in an enterprise setting.",
        ],
      },
    ],
    summary:
      "Led the MyTEnS V2 migration from React to **Next.js/TypeScript**, cutting local builds from **15 to under 3 minutes**, and built its component library.",
    projects: ["neuCentrIX Corporate Website"],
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
