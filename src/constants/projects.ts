export interface Project {
  title: string;
  description: string;
  contribution: string;
  tags: string[];
  /** when it was built, e.g. "2026" or "2025 - 2026" */
  year?: string;
  /** whose project it was */
  role?: "Personal" | "Client" | "Volunteer" | "Team" | "Work";
  projectUrl?: string;
  githubUrl?: string;
  highlight: boolean;
  imageUrl?: string;
  /** extra screenshots for the dialog: filenames in src/assets/projects/ */
  screenshots?: string[];
}

export const PROJECTS: Project[] = [
  {
    title: "SiRUP",
    screenshots: ["sirup-2.jpg", "sirup-3.jpg", "sirup-4.jpg", "sirup-5.jpg"],
    description:
      "Indonesia's national procurement planning platform. Government institutions publish what they plan to buy each year, and anyone can look up the plans.",
    contribution:
      "SiRUP is run by LKPP, Indonesia's public procurement agency. Before a ministry, province or city buys anything, it publishes the plan in SiRUP, with the budget, the source of funds and how a supplier will be chosen. In 2026 that adds up to 4.8 million planned purchases worth Rp 1,328 trillion. The old SiRUP was a Java app on an old custom fork of the Play framework, and the new one is built with Next.js and Go. I built most of its public pages. The summary pages count the plans for each type of institution, by activity or by source of funds, and each row opens a list of the institutions behind it. The search pages find planned purchases from suppliers, called penyedia, and work an institution does itself, called swakelola, with filters for institution and budget.",
    tags: ["Government Platform", "Procurement"],
    year: "2026",
    role: "Work",
    projectUrl: "https://pengadaan.inaproc.id/sirup",
    highlight: true,
  },
  {
    title: "Madiun Runners",
    screenshots: [
      "madiun-runners-2.jpg",
      "madiun-runners-3.jpg",
      "madiun-runners-4.jpg",
    ],
    description:
      "The website of Madiun Runners, a running community in Madiun, East Java. It lists the club's weekly runs, special events and partners.",
    contribution:
      "The club has three free runs every week. Most members check the site on their phones, so it opens with the next runs and where they meet, and a month calendar holds everything else. Every event or pre-order can get its own page in its own color, with an address short enough for a poster. The look is a sticker board, with die-cut stickers on cream dotted paper. The club's team updates runs, events and stickers in an admin, and can download a QR code for any page. A scraper reads new posts on the club's Instagram with Gemini and suggests them as events, so the team only approves them.",
    tags: ["Community Website", "Event Calendar"],
    year: "2026",
    role: "Volunteer",
    projectUrl: "https://madiunrunners.id/",
    highlight: true,
  },
  {
    title: "Nasab",
    screenshots: ["nasab-2.jpg", "nasab-3.jpg", "nasab-4.jpg"],
    description:
      "A family tree app that shows who your mahram are and how an estate is shared under faraid, with the reasons. It works in Indonesian and English.",
    contribution:
      "In Islam, mahram are the relatives you may not marry, and faraid is the law that sets each heir's share of an estate. Both depend on how people are related, which is hard to work out in a big family. In Nasab, you build the tree by adding parents, siblings, spouses and children around each person, and the layout arranges itself. Pick someone, and their mahram are marked on the tree, each with its reason. Pick who died, and every heir's share shows on their card, with who is blocked and by whom. The rules follow either the Syafi'i school or Indonesia's Compilation of Islamic Law. The tree stays in the browser without an account, and it exports as an image, a PDF or a JSON backup.",
    tags: ["Family Tree", "Islamic Inheritance"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://nasab.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/nasab",
    highlight: true,
  },
  {
    title: "SUAL",
    screenshots: ["sual-2.jpg", "sual-3.jpg", "sual-4.jpg", "sual-5.jpg"],
    description:
      "A Q&A app for majelis ta'lim, Islamic study gatherings in Indonesia. Students send their questions to the teacher from their phones, and the answers stay online after the session.",
    contribution:
      "In a majelis ta'lim, students usually write questions on paper and pass them forward to the teacher, the syaikh. That takes time out of a short Q&A, and the questions the session runs out of time for are lost. In SUAL, students send questions from their phones, from the room or while watching the livestream. The syaikh reads them full-screen, one at a time, after an admin approves them. Answers show publicly under each question, and questions left open can be answered later, from home. When the session is recorded on YouTube, the app makes a transcript, and Gemini finds the answer to each question in it for an admin to check.",
    tags: ["Q&A App", "Islamic Study"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://sual.online/",
    highlight: false,
  },
  {
    title: "Kartu.me",
    screenshots: ["kartu-me-2.jpg", "kartu-me-3.jpg", "kartu-me-4.jpg"],
    description:
      "A personal page builder. People pick blocks such as links, contacts, a gallery, their work or a CV, and publish the page at kartu.me with their own name.",
    contribution:
      "Kartu.me began as a link-in-bio and grew into a small personal page for people who don't want to build a website. A page is a stack of blocks, such as links, social profiles, text, photos, work and a CV, in any order. The owner sets the colors, font, button corners and background texture. Visitors can save the owner's phone number and email to their contacts in one tap. Every page gets a short address and a QR code, to send in a chat or print on a menu. Owners see views and clicks in their own analytics, which use no cookies, so the page needs no cookie banner.",
    tags: ["Personal Page", "Page Builder"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://kartu.me/",
    highlight: false,
  },
  {
    title: "Resummme",
    screenshots: ["resummme-2.jpg", "resummme-3.jpg", "resummme-4.jpg"],
    description:
      "A free, open-source resume editor. You write once, see the page as you type, and export a PDF without an account.",
    contribution:
      "Resummme is a resume editor that runs in the browser. Form fields sit on the left and the actual page on the right, updating as you type, with no save button. There are 58 templates on 25 layouts, and switching between them keeps every word. The user sets the font, accent color, spacing, margins and paper size, including A4 and Letter. Gemini can read an old resume PDF into the fields, rewrite a bullet point, and score the resume against a job description for applicant tracking systems. The resume stays in the browser unless the user asks for the AI or the PDF export. The code is open under the AGPL license.",
    tags: ["Resume Builder", "Document Editor"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://resummme.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/resummme",
    highlight: true,
  },
  {
    title: "Let's play!",
    screenshots: ["lets-play-2.jpg", "lets-play-3.jpg", "lets-play-4.jpg"],
    description:
      "Small color games for a spare minute, in the browser. There's nothing to sign up for or install.",
    contribution:
      "Let's play! has three games so far, all about color. In Color Recall, you see a color for a few seconds, then find it again on a color wheel from memory. A game is 10 colors, or as many as you can in 60 seconds. In Spot the Difference, one tile in the grid is a slightly different color, and the difference shrinks after each find until it's close to what people can see. In Color Order, you swap shuffled tiles back into a smooth gradient between four fixed corners, and fewer swaps score higher. Each game has Easy, Medium and Hard levels. Colors are compared in OKLab, which follows how people see color differences more closely than RGB, so a score means the same for every hue. Scores stay in the browser. It's built with Astro and TypeScript, with plain CSS and no UI framework.",
    tags: ["Browser Games", "Color"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://play.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/lets-play",
    highlight: false,
    imageUrl: "/projects/lets-play.jpg",
  },
  {
    title: "Kufic Calligraphy Generator",
    screenshots: [
      "kufic-calligraphy-generator-2.jpg",
      "kufic-calligraphy-generator-3.jpg",
      "kufic-calligraphy-generator-4.jpg",
    ],
    description:
      "Turns a name into square Kufic, the blocky style of Arabic calligraphy. You can type it in Latin or Arabic letters, edit it by hand, and save it as SVG or PNG.",
    contribution:
      "In square Kufic, every letter is made of straight strokes on a grid, so a name can fill a square, a column or a frame. The generator draws each letter from strokes on that grid, with its own shape at the start, middle or end of a word, and stretches letters so each layout fills its space. You can type a name in Latin letters, and it suggests Arabic spellings, based on Indonesian or English pronunciation, with other spellings to pick for each word. Common names and phrases come from a word list, and other words are spelled by rules. A wall of layouts shows the name in one line, several lines, stepped, as a four-way frame and more, and scrolling loads more. On the drawing sheet, you can drag lines, move letters, draw, erase and add a hamza, with undo and redo. The work stays in the browser, and the code is open under the MIT license.",
    tags: ["Calligraphy", "Design Tool"],
    year: "2026",
    role: "Personal",
    projectUrl: "https://kufic.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/kufic-generator",
    highlight: false,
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
    screenshots: [
      "fighter-den-iswahjudi-2.jpg",
      "fighter-den-iswahjudi-3.jpg",
      "fighter-den-iswahjudi-4.jpg",
    ],
    description:
      "The website of Fighter Den, a gym at Iswahjudi Air Force Base in East Java. Visitors can compare memberships and register online.",
    contribution:
      "The landing page covers the facilities, equipment, schedule, location and common questions, with scroll animations made with Motion. The memberships go from a daily pass to an annual pass, with a lower price for members from the air force base. The registration form checks every field and uses reCAPTCHA to stop bots. Each sign-up goes into a Google Sheet, so the gym's staff need no admin panel. The animations turn off for visitors who ask for reduced motion.",
    tags: ["Gym Website", "Online Registration"],
    year: "2026",
    role: "Client",
    highlight: true,
    projectUrl: "https://fighterden.id/",
    imageUrl: "/projects/fighter-den-iswahjudi.jpg",
  },
  {
    title: "Dwipatelco Corporate Website",
    screenshots: [
      "dwipatelco-corporate-website-2.jpg",
      "dwipatelco-corporate-website-3.jpg",
      "dwipatelco-corporate-website-4.jpg",
      "dwipatelco-corporate-website-5.jpg",
    ],
    description:
      "The company website of Dwipantara Media Telematika, a telecom infrastructure company that builds fiber optic networks across Indonesia.",
    contribution:
      "Before this, Dwipa's website had only a title, a short company description and contact details. The new home page covers its services, its coverage across Indonesia, its clients and its certifications. Vendors who want to work with Dwipa are sent to its registration form, and job openings have their own careers page. Messages from the contact form go to the company's inbox through Resend. The first version was a React app. Later I moved it to SvelteKit, which renders each page on the server and sends less JavaScript, so pages load faster. In its first 3 months, the site had 4,800 search impressions and 149 clicks, and it scored 91, 93, 100 and 100 in Lighthouse.",
    tags: ["Corporate Website", "Telecom"],
    year: "2025 - 2026",
    role: "Work",
    projectUrl: "https://dwipatelco.co.id/",
    highlight: false,
    imageUrl: "/projects/dwipatelco-corporate-website.jpg",
  },
  {
    title: "MokletDev Community Showcase",
    screenshots: [
      "moklet-dev-community-showcase-2.jpg",
      "moklet-dev-community-showcase-3.jpg",
    ],
    description:
      "The website of MokletDev, the developer community of SMK Telkom Malang. It lists the projects that students, teachers and alumni publish on GitHub.",
    contribution:
      "MokletDev is the developer community of SMK Telkom Malang, a vocational high school, and its members publish their projects in one GitHub organization. The site pulls those repositories through the GitHub API and stores them in a database, instead of calling GitHub on every visit. Visitors can search the projects and filter them by programming language, and each one shows its topics, stars and last update. I first built the site in 2022 as an alumnus, after graduating in 2021, and rebuilt it in 2025.",
    tags: ["Community Website", "GitHub API"],
    year: "2022 - 2025",
    role: "Volunteer",
    projectUrl: "https://dev.moklet.org/",
    githubUrl: "https://github.com/mokletdev/mokletdev",
    highlight: false,
    imageUrl: "/projects/moklet-dev-community-showcase.jpg",
  },
  {
    title: "Timotius Muliawan Portfolio",
    screenshots: [
      "timotius-muliawan-portfolio-2.jpg",
      "timotius-muliawan-portfolio-3.jpg",
      "timotius-muliawan-portfolio-4.jpg",
      "timotius-muliawan-portfolio-5.jpg",
    ],
    description:
      "The portfolio of Timotius Muliawan, a product designer. It shows the designer's case studies, clients and services, and takes project inquiries.",
    contribution:
      "Timotius designed the pages, and I turned the design into a Next.js site. Each project in the work section opens a case study page with its own story and images. The site also has a client list, a workflow, testimonials and a playground of smaller designs that scrolls sideways. Visitors send inquiries through a form that uses reCAPTCHA and saves each message to Firebase. Headings, cards and the menu animate with Motion.",
    tags: ["Portfolio Website", "Motion Design"],
    year: "2025",
    role: "Client",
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
    screenshots: ["visual-json-schema-editor-2.jpg"],
    description:
      "A visual editor for JSON Schema. You build the schema as a tree of fields and copy the finished JSON.",
    contribution:
      "JSON Schema describes the shape of JSON data, such as the fields an API expects and their types. Writing it by hand gets hard once objects nest inside arrays. In this editor, you add fields to a tree and set each one's rules, such as minimum and maximum values, patterns, allowed values and unique items. The JSON next to the tree updates as you edit. You can import an existing schema, or paste plain JSON data and get a schema made from it. The finished schema can be copied or downloaded. The first version in 2025 was inspired by json-schema-editor-antd, and in 2026 I rewrote it from scratch.",
    tags: ["Developer Tool", "JSON Schema"],
    year: "2025 - 2026",
    role: "Personal",
    projectUrl: "https://json-schema-editor.asaa.dev/",
    githubUrl: "https://github.com/angkasa27/json-schema-editor",
    highlight: false,
    imageUrl: "/projects/visual-json-schema-editor.jpg",
  },
  {
    title: "MyTEnS GoBeyond",
    screenshots: [
      "mytens-gobeyond-2.jpg",
      "mytens-gobeyond-3.jpg",
      "mytens-gobeyond-4.jpg",
      "mytens-gobeyond-5.jpg",
      "mytens-gobeyond-6.jpg",
    ],
    description:
      "The new version of MyTEnS, also called MyTEnS V2. It's an internal sales app for Telkom Indonesia's enterprise business, and account managers use it to look after their corporate customers and follow each deal from lead to project.",
    contribution:
      "Each account manager at Telkom looks after a list of corporate customers. In GoBeyond, they see their sales funnel, schedule and progress against target on the dashboard. They also log their visits and meetings, and move each project through the stages of a sale on a kanban board. Each customer has a detail page with its business profile, ICT needs, competitors, active services and contracts. Managers follow the projects of corporate and regional units on the monitoring pages, and subsidiary companies get their own project pages. Many forms are built from JSON schemas that the backend sends, so a form can change without a new release. I was a frontend developer on the Next.js app from 2023 to 2025. I worked most on the dashboard, the activity log, the customer pages and the project pages for subsidiaries.",
    tags: ["Sales CRM", "Internal Tool"],
    year: "2023 - 2025",
    role: "Work",
    highlight: false,
    imageUrl: "/projects/mytens-gobeyond.jpg",
  },
  {
    title: "MyTEnS Approval Management",
    screenshots: [
      "mytens-approval-management-2.jpg",
      "mytens-approval-management-3.jpg",
      "mytens-approval-management-4.jpg",
      "mytens-approval-management-5.jpg",
    ],
    description:
      "An admin tool for building approval flows without code. Telkom's internal teams use it to decide who approves each kind of request in MyTEnS GoBeyond, in what order and how fast.",
    contribution:
      "Before this tool, every approval in GoBeyond was written into the code, so changing who approves a request needed a developer and a new release. In Approval Management, an admin builds an approval process for a module instead. Rules decide when the process applies, such as a project worth more than Rp 1 billion or a customer in a certain segment. The process has steps, which run one after another or in parallel, and each step has its approvers. An approver can be one person or a workgroup, where either every member or any one member must approve. Each approver has its own time limit, called an SLA, and gets reminders by WhatsApp, email or in the app. Admins drag the steps to reorder them, and the detail page draws the whole flow from start to end. I built most of the frontend in Next.js, in 2023 and 2024. It was still in development when I left, but GoBeyond already used it for its sales funnel.",
    tags: ["Approval Workflow", "Internal Tool"],
    year: "2023 - 2024",
    role: "Work",
    highlight: false,
    imageUrl: "/projects/mytens-approval-management.jpg",
  },
  {
    title: "neuCentrIX Corporate Website",
    screenshots: [
      "neucentrix-corporate-website-2.jpg",
      "neucentrix-corporate-website-3.jpg",
      "neucentrix-corporate-website-4.jpg",
    ],
    description:
      "The website of neuCentrIX, Telkom Indonesia's data center brand, with data centers in 17 cities across Indonesia.",
    contribution:
      "Before this, neuCentrIX had a website built on an old template. I was the frontend developer in the team that rebuilt it with Next.js. All the content comes from a CMS, including services, locations, certifications and insight articles, so changing a page needs no developer. I also handled the SEO, such as each page's title, description and the sitemap.",
    tags: ["Corporate Website", "Data Center"],
    year: "2024",
    role: "Work",
    projectUrl: "https://neucentrix.telkom.co.id/en/",
    highlight: false,
    imageUrl: "/projects/neucentrix-corporate-website.jpg",
  },
  {
    title: "Eid Mubarak Digital Card",
    screenshots: ["eid-mubarak-digital-card-2.jpg"],
    description:
      "A site for making your own Eid greeting page. You pick a theme, write a message, and share the link with family and friends.",
    contribution:
      "People sign up, choose one of six themes and write their greeting, and the site gives the greeting its own page. Each page comes with a QR code and a button to share it on WhatsApp. Visitors can leave comments under a greeting, and the owner can delete them. I made it for Eid al-Fitr in 2023 with Next.js.",
    tags: ["Greeting Card", "Seasonal Project"],
    year: "2023",
    role: "Personal",
    projectUrl: "https://eid-mubarak-project.vercel.app/",
    githubUrl: "https://github.com/angkasa27/eid-mubarak-project",
    highlight: false,
    imageUrl: "/projects/eid-mubarak-digital-card.jpg",
  },
  {
    title: "MyComplaint",
    screenshots: ["mycomplaint-2.jpg"],
    description:
      "A complaint reporting system, made as my final task at vocational school.",
    contribution:
      "MyComplaint was my final task at SMK Telkom Malang in 2021. People submit complaints, and an admin dashboard tracks them. I built the frontend with React and Tailwind. I also worked on the Node.js backend, with help from others.",
    tags: ["Reporting System", "Student Project"],
    year: "2021",
    role: "Personal",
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
