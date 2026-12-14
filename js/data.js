/* ------------------------------------------------------------
   PRADARSHAN — SITE CONTENT
   Edit the text between the quotes. No other coding needed.
   ------------------------------------------------------------ */

window.SITE = {
  year: "2026–27",
  school: "Sreenidhi International School",
  city: "Hyderabad",
  showdownUrl: "https://claude.ai/artifact/5kYBKkVNeuCjUuJivc6b8h",
  previousYears: [
    { label: "2023–24", href: "https://sites.google.com/sis.edu.in/pradarshan-sis/academic-year/2023-24" },
    { label: "2024–25", href: "https://sites.google.com/sis.edu.in/pradarshan-sis/academic-year/2024-25" },
    { label: "2025–26", href: "2025-26.html" }
  ]
};

/* The 17 Sustainable Development Goals: official names, colours and goal statements (UN). */
window.SDGS = [
  { name: "No Poverty", color: "#E5243B", goal: "End poverty in all its forms everywhere." },
  { name: "Zero Hunger", color: "#DDA63A", goal: "End hunger, achieve food security and improved nutrition and promote sustainable agriculture." },
  { name: "Good Health and Well-being", color: "#4C9F38", goal: "Ensure healthy lives and promote well-being for all at all ages." },
  { name: "Quality Education", color: "#C5192D", goal: "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all." },
  { name: "Gender Equality", color: "#FF3A21", goal: "Achieve gender equality and empower all women and girls." },
  { name: "Clean Water and Sanitation", color: "#26BDE2", goal: "Ensure availability and sustainable management of water and sanitation for all." },
  { name: "Affordable and Clean Energy", color: "#FCC30B", goal: "Ensure access to affordable, reliable, sustainable and modern energy for all." },
  { name: "Decent Work and Economic Growth", color: "#A21942", goal: "Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all." },
  { name: "Industry, Innovation and Infrastructure", color: "#FD6925", goal: "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation." },
  { name: "Reduced Inequalities", color: "#DD1367", goal: "Reduce inequality within and among countries." },
  { name: "Sustainable Cities and Communities", color: "#FD9D24", goal: "Make cities and human settlements inclusive, safe, resilient and sustainable." },
  { name: "Responsible Consumption and Production", color: "#BF8B2E", goal: "Ensure sustainable consumption and production patterns." },
  { name: "Climate Action", color: "#3F7E44", goal: "Take urgent action to combat climate change and its impacts." },
  { name: "Life Below Water", color: "#0A97D9", goal: "Conserve and sustainably use the oceans, seas and marine resources for sustainable development." },
  { name: "Life on Land", color: "#56C02B", goal: "Protect, restore and promote sustainable use of terrestrial ecosystems, sustainably manage forests, combat desertification, halt and reverse land degradation and halt biodiversity loss." },
  { name: "Peace, Justice and Strong Institutions", color: "#00689D", goal: "Promote peaceful and inclusive societies, provide access to justice for all and build effective, accountable and inclusive institutions at all levels." },
  { name: "Partnerships for the Goals", color: "#19486A", goal: "Strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development." }
];

/* The rings of the wheel. Each item opens a panel when clicked.
   "lines" is how the label is split on the wheel. */
window.RINGS = {
  practice: [
    { key: "idu", lines: ["IDU links"], title: "IDU links",
      kicker: "Subject groups",
      text: "Every Pradarshan model is an interdisciplinary unit. Students combine MYP subject groups to investigate a real problem drawn from an SDG, then design a solution that neither subject could reach alone.",
      link: null },
    { key: "atl", lines: ["ATL in", "action"], title: "ATL in action",
      kicker: "Approaches to Learning",
      text: "Research, communication, collaboration and self-management: the skills students practise at every stage, from inquiry to the final presentation.",
      link: null },
    { key: "saa", lines: ["Service", "as Action"], title: "Service as Action",
      kicker: "Service and Action",
      text: "MYP4 supervisors and Legacy Products: learning that continues as action in the school and the wider community.",
      link: { label: "Read the supervisors' reports", href: "reports.html" } },
    { key: "feedback", lines: ["Feedback", "cycles"], title: "Feedback cycles",
      kicker: "Approaches to Teaching",
      text: "Mentored, not managed. Teachers guide each team through cycles of feedback and refinement.",
      link: null }
  ],
  people: [
    { key: "ambassador", lines: ["SDG", "Ambassador"], title: "Ms. Aprajita", photo: "images/people/aprajita-ralli.jpg",
      kicker: "SDG Ambassador",
      text: "Principal, Secondary School.",
      link: { label: "See her visit", href: "visit.html" } },
    { key: "mypc", lines: ["MYPC"], title: "Ms. Sonal Shrivastava",
      kicker: "MYP Coordinator",
      text: "Helped organise the journey and reviewed the models.",
      link: { label: "See the leadership visit", href: "visit.html" } },
    { key: "supervisors", lines: ["Student", "Supervisors"], short: "Supervisors", title: "MYP4 Student Supervisors",
      kicker: "Service as Action",
      text: "MYP4 students who supervised the younger cohorts through their SDG journey.",
      link: { label: "Read their cohort reports", href: "reports.html" } },
    { key: "coleads", lines: ["Co-leads"], title: "Ms. Shilpa, Ms. Shalini, Dr. Apoorva",
      kicker: "Programme co-leads",
      text: "The team behind the wheel.",
      link: { label: "Behind the Wheel: our reflection", href: "coleads.html" } }
  ],
  centre: { key: "learner", title: "The Learner", kicker: "IB Learner Profile",
    text: "Our SDG Detectives. Just as the learner sits at the centre of the IB MYP, our learners sit at the centre of Pradarshan.",
    link: null }
};

/* "Our support system" cards. */
window.SUPPORT = [
  { role: "SDG Ambassador", name: "Ms. Aprajita", note: "Principal, Secondary School · see her visit", href: "visit.html", tone: "red", photo: "images/people/aprajita-ralli.jpg" },
  { role: "MYP Coordinator", name: "Ms. Sonal Shrivastava", note: "Helped organise the journey · reviewed the models", href: "visit.html", tone: "sky", mono: ["SS"] },
  { role: "Programme co-lead", name: "Ms. Shilpa", note: "Behind the Wheel: our reflection", href: "coleads.html", tone: "orange", mono: ["S"], big: true },
  { role: "Programme co-lead", name: "Ms. Shalini", note: "Behind the Wheel: our reflection", href: "coleads.html", tone: "orange", mono: ["S"] },
  { role: "Programme co-lead", name: "Dr. Apoorva", note: "Behind the Wheel: our reflection", href: "coleads.html", tone: "orange", mono: ["A"] },
  { role: "Service as Action", name: "MYP4 Student Supervisors", note: "Read their cohort reports", href: "reports.html", tone: "navy", mono: ["MYP4"] }
];

/* "How our SDG wheel mirrors the IB MYP". */
window.MYP = [
  { k: "IB Learner Profile", v: "The Learner: our SDG Detectives" },
  { k: "Approaches to Teaching", v: "Mentored, not managed: feedback cycles" },
  { k: "Approaches to Learning", v: "Research, communication, collaboration, self-management" },
  { k: "Global Contexts", v: "Globalization and sustainability" },
  { k: "Subject groups", v: "IDU links in every model" },
  { k: "Service and Action", v: "MYP4 supervisors and Legacy Products" },
  { k: "Community Project", v: "Pradarshan, our community showcase" },
  { k: "International-mindedness", v: "Think global, act local" }
];

/* Message from the SDG Ambassador. Leave quote empty ("") to hide the block. */
window.AMBASSADOR = { quote: "", name: "Ms. Aprajita", role: "Principal and SDG Ambassador", photo: "images/people/aprajita-ralli.jpg" };

/* Featured moments. Add a photo path (e.g. "images/2026-27/walk.jpg") to show a photo. */
/* Voices of this year's Pradarshan: teachers and mentors with a photo and a write-up, and student quotes.
   people: photo (path), width/height of the photo (w, h), a one-line quote, and text: the first paragraph shows, the rest opens on "Read the full reflection".
   mentors: same without a photo (shown with their initials). Entries marked todo: true stay hidden on the home page;
   remove todo: true once an entry holds real content. With no finished entries the Voices section does not show. */
window.VOICES = {
  people: [
    { todo: true, name: "Name to be added", role: "Role · Subject", photo: "", quote: "A line from their reflection on this year's Pradarshan.",
      text: ["A short write-up about their part in Pradarshan 2026–27.", "Further paragraphs open with Read the full reflection."] },
    { todo: true, name: "Name to be added", role: "Role · Subject", photo: "", quote: "A line from their reflection on this year's Pradarshan.",
      text: ["A short write-up about their part in Pradarshan 2026–27."] }
  ],
  mentors: [],
  students: [
    { todo: true, quote: "A student's thoughts on Pradarshan 2026–27.", name: "Student name", grade: "Grade" },
    { todo: true, quote: "A student's thoughts on Pradarshan 2026–27.", name: "Student name", grade: "Grade" },
    { todo: true, quote: "A student's thoughts on Pradarshan 2026–27.", name: "Student name", grade: "Grade" }
  ]
};

window.MOMENTS = [
  { title: "Leadership Review Walk", photo: "", href: "visit.html", sdgs: [4, 17, 16] },
  { title: "Reel to Real: SDG Movie Day", photo: "", href: null, sdgs: [13, 14, 15] },
  { title: "SDG Showdown, run by MYP4", photo: "", href: "SHOWDOWN", sdgs: [7, 11, 3] }
];

/* IDUs for this year. Each one appears in its SDG's panel on the wheel.
   { sdg: 13, title: "…", grade: "MYP 3", subjects: ["Sciences", "Design"], students: ["…"], summary: "…" } */
window.IDUS = [];

/* ------------------------------------------------------------
   THE THREE INNER PAGES: Leadership Visit, Supervisors' Reports, Behind the Wheel
   Anything marked todo: true shows as a dashed "To be added" box.
   Replace the sample text, then delete todo: true from that entry.
   sdgs: goal numbers 1–17.  photo: a path such as "images/2026-27/visit-01.jpg".
   ------------------------------------------------------------ */

/* visit.html — the Leadership Review Walk */
window.VISIT = {
  people: [
    { name: "Ms. Aprajita", role: "SDG Ambassador · Principal, Secondary School", photo: "images/people/aprajita-ralli.jpg" },
    { name: "Ms. Sonal Shrivastava", role: "MYP Coordinator", mono: "SS" }
  ],
  facts: [
    { todo: true, k: "Date", v: "Day Month" },
    { todo: true, k: "Spaces visited", v: "0" },
    { todo: true, k: "Teams met", v: "0" }
  ],
  /* each stop on the walk, in the order they visited */
  stops: [
    { todo: true, title: "First stop on the walk", where: "Grade · Room", sdgs: [], saw: "What they saw at this stop: the team's problem and the model they built.", said: "A line of feedback they gave the team.", photo: "" },
    { todo: true, title: "Second stop", where: "Grade · Room", sdgs: [], saw: "What they saw at this stop.", said: "A line of feedback they gave the team.", photo: "" },
    { todo: true, title: "Third stop", where: "Grade · Room", sdgs: [], saw: "What they saw at this stop.", said: "A line of feedback they gave the team.", photo: "" },
    { todo: true, title: "Fourth stop", where: "Grade · Room", sdgs: [], saw: "What they saw at this stop.", said: "A line of feedback they gave the team.", photo: "" }
  ],
  words: [
    { todo: true, by: "Ms. Aprajita", role: "SDG Ambassador", quote: "Her reflection on the walk and on what the students built." },
    { todo: true, by: "Ms. Sonal Shrivastava", role: "MYP Coordinator", quote: "Her reflection on the walk and on what the students built." }
  ],
  photos: [] /* e.g. { src: "images/2026-27/visit-01.jpg", caption: "…" } */
};

/* reports.html — the MYP4 student supervisors' cohort reports */
window.REPORTS = {
  stats: [
    { todo: true, n: 0, label: "Student supervisors" },
    { todo: true, n: 0, label: "Cohorts supervised" },
    { todo: true, n: 0, label: "Models built" }
  ],
  /* one entry per cohort. grade groups the reports into tabs (e.g. "MYP 1"). href: a link to the full report, e.g. on Google Drive */
  reports: [
    { todo: true, grade: "", cohort: "Grade · Section", supervisors: ["Supervisor name", "Supervisor name"], sdgs: [], summary: "What this cohort set out to solve, and how they got there.", highlights: ["A highlight from the report", "Another highlight"], href: "" },
    { todo: true, grade: "", cohort: "Grade · Section", supervisors: ["Supervisor name", "Supervisor name"], sdgs: [], summary: "What this cohort set out to solve, and how they got there.", highlights: ["A highlight from the report", "Another highlight"], href: "" },
    { todo: true, grade: "", cohort: "Grade · Section", supervisors: ["Supervisor name", "Supervisor name"], sdgs: [], summary: "What this cohort set out to solve, and how they got there.", highlights: ["A highlight from the report", "Another highlight"], href: "" },
    { todo: true, grade: "", cohort: "Grade · Section", supervisors: ["Supervisor name", "Supervisor name"], sdgs: [], summary: "What this cohort set out to solve, and how they got there.", highlights: ["A highlight from the report", "Another highlight"], href: "" }
  ],
  learnt: [
    { todo: true, quote: "What supervising a younger cohort taught them.", name: "Supervisor name", grade: "MYP4" },
    { todo: true, quote: "What supervising a younger cohort taught them.", name: "Supervisor name", grade: "MYP4" },
    { todo: true, quote: "What supervising a younger cohort taught them.", name: "Supervisor name", grade: "MYP4" }
  ]
};

/* coleads.html — Behind the Wheel: the co-leads' reflection */
window.COLEADS = {
  people: [
    { todo: true, name: "Ms. Shilpa", mono: "S", subject: "Subject", line: "One line about her part in Pradarshan 2026–27." },
    { todo: true, name: "Ms. Shalini", mono: "S", subject: "Subject", line: "One line about her part in Pradarshan 2026–27." },
    { todo: true, name: "Dr. Apoorva", mono: "A", subject: "Subject", line: "One line about her part in Pradarshan 2026–27." }
  ],
  /* the reflection, chapter by chapter. The titles are suggestions: change them freely */
  chapters: [
    { todo: true, title: "Why a wheel", text: ["How the idea of the SDG wheel started, and what it had to show."] },
    { todo: true, title: "How it came together", text: ["Planning, timelines and the teams who made it happen."] },
    { todo: true, title: "What worked", text: ["The moments that went better than planned."] },
    { todo: true, title: "What we would change", text: ["What we learnt, and what we would do differently."] },
    { todo: true, title: "What comes next", text: ["Where Pradarshan goes from here."] }
  ]
};
