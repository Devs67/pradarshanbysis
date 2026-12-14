/* ------------------------------------------------------------
   PRADARSHAN — SITE CONTENT
   Edit the text between the quotes. No other coding needed.
   ------------------------------------------------------------ */

window.SITE = {
  year: "2026–27",
  yearPage: "2026-27.html",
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
  { title: "Leadership Review Walk", photo: "images/2026-27/photos/walk/mg_9541-s.webp", href: "visit.html", sdgs: [4, 17, 16] },
  { title: "Reel to Real: SDG Movie Day", photo: "", href: null, sdgs: [13, 14, 15] },
  { title: "SDG Showdown, run by MYP4", photo: "", href: "SHOWDOWN", sdgs: [7, 11, 3] }
];

/* ------------------------------------------------------------
   STUDENT WORK 2026–27 (work.html). Each project also appears in its goal's panel on the wheel.
   sdgs: the goals it serves, main goal first.  grade: leave "" when not known.
   decks: presentations shown page by page; each name is a folder in images/2026-27/work/
     (page images 01.webp, 02.webp … and small copies 01-t.webp …). Page counts live in WORK_MEDIA below.
   photos: a folder in images/2026-27/photos/.  file: a download, such as a PowerPoint.
   ------------------------------------------------------------ */
window.WORK = [
  { id: "grow-more-spend-less", sdgs: [1, 2, 12], title: "Grow More, Spend Less", grade: "MYP 4",
    team: ["Yatish", "Anirudh", "Suchith", "Tatva"],
    summary: "Kitchen-garden kits made from recycled bottles. Can reusing plastic bottles help families grow some greens at an affordable cost? Three kits, six bottles, and a plan to measure real costs and harvests.",
    decks: [], file: { href: "content/2026-27/grow-more-spend-less.pptx", label: "Download the presentation (PowerPoint)" } },
  { id: "zero-hunger", sdgs: [2], title: "Zero Hunger", grade: "MYP 1",
    team: ["Avyan", "Ashwath", "Vansh", "Vishwa", "Imroz"],
    summary: "Simple ways for families without a farm, or the money for vegetables, to grow their own food, with three planter designs made from bottles, trays and straws.",
    decks: ["sdg2-zero-hunger", "sdg2-designs"], photos: "sdg2" },
  { id: "health-and-safety", sdgs: [3], title: "Health & Safety", grade: "", team: [],
    summary: "A guide to everyday health: eating well, staying active, personal hygiene, and why these habits matter.",
    decks: ["sdg3-health-safety"] },
  { id: "healthy-students", sdgs: [3], title: "Healthy Students, Safer Communities", grade: "", team: [],
    summary: "School advocacy for SDG 3: small, visible habits that make health and well-being practical and shared.",
    decks: ["sdg3-healthy-students"] },
  { id: "quality-education", sdgs: [4], title: "Quality Education", grade: "MYP 2",
    team: ["Reyansh", "Shrigvith", "Chitral", "Srivastav", "Mansujal", "Darsh", "Arsh", "Teja", "Avyukth"],
    summary: "Many schools lack proper equipment. The team made three study aids from recycled waste, so students can learn with interactive models as well as notebooks.",
    decks: ["sdg4-quality-education"] },
  { id: "clean-water", sdgs: [6], title: "Clean Water & Sanitation", grade: "MYP 2",
    team: ["Likhit", "Drithvik", "Vihaan C", "Suryansh", "Jaivardhan", "Vishik", "Sonu", "Shivansh"],
    summary: "Three products for clean water and sanitation: an animal water filter, soap pellets and a trekking filter.",
    decks: ["sdg6-clean-water"] },
  { id: "harness-the-wind", sdgs: [7], title: "Harness the Wind, Power a Greener Sreenidhi", grade: "", team: [],
    summary: "A working model wind turbine built from waste materials that lights an LED, and a plan for testing where wind energy could work around the school.",
    decks: ["sdg7-wind"] },
  { id: "desk-organiser", sdgs: [8], title: "The Interchangeable Desk Organiser", grade: "MYP 2",
    team: ["Ronith", "Arnav", "Pranav", "Ayansh"],
    summary: "A cardboard desk organiser whose dividers can be moved to suit each worker's needs, plus a paper organiser: products that link design, enterprise and decent work.",
    decks: ["sdg8-desk-organiser"] },
  { id: "reworx-eco", sdgs: [8], title: "ReWorx Eco", grade: "MYP 2", team: ["Yashaswini", "Kriti"],
    summary: "Waste today, resources tomorrow: a pitch for a small business that turns discarded newspapers and craft materials into useful stationery.",
    decks: ["sdg8-reworx"] },
  { id: "equality-and-human-rights", sdgs: [10], title: "Equality and Human Rights", grade: "", team: [],
    summary: "How unequal opportunities hold people back, whether through money, disability or culture, and the solutions already in use, from scholarships to ramps.",
    decks: ["sdg10-reduced-inequalities"], photos: "sdg10" },
  { id: "beyond-barriers", sdgs: [10, 12], title: "Beyond Barriers", grade: "", team: ["Krisha", "Aaradhya T"],
    summary: "Two products, SpaceForAll and ReStitch, that make everyday spaces and resources more accessible while reusing what would be thrown away.",
    decks: ["sdg10-beyond-barriers"] },
  { id: "sustainable-cities", sdgs: [11], title: "Sustainable Cities and Communities", grade: "",
    team: ["Anekan", "Adrith", "Xerxeces", "Monish", "Kiansh", "Jai", "Ritvik"],
    summary: "Disaster risk reduction and sustainable transport: what makes a city safer and greener for the people who live in it.",
    decks: ["sdg11-cities"] },
  { id: "bookmarks-bands-plant-pots", sdgs: [12], title: "Bookmarks, Bands and Plant Pots", grade: "MYP 3",
    team: ["Advika", "Daanya", "Pragnya"],
    summary: "Paper bands, bookmarks and plant pots made from old newspapers, storybook pages and recycled cardboard, each one different.",
    decks: ["sdg12-products", "sdg12-paper-products"] },
  { id: "climate-action", sdgs: [13], title: "Climate Action", grade: "",
    team: ["Vanmayee", "Lakshmi", "Anika", "Kriti M", "Jhanvi"],
    summary: "A self-watering plant made from a recycled bottle and yarn, and a cardboard insulation house: small ways to save water and energy as the climate changes.",
    decks: ["sdg13-climate"] },
  { id: "life-below-water", sdgs: [14], title: "Life Below Water: Turning Waste into Solutions", grade: "MYP 3",
    team: ["Adhvik", "Nirvin", "Yathin", "Ridhaansh", "Joshua V", "Vahin", "Joshua S"],
    summary: "Prototypes built from reused and natural materials, such as mesh, rope, coconut husk and old bottles, to stop plastic and oil reaching rivers and the sea.",
    decks: ["sdg14-turning-waste", "sdg14-life-below-water"] },
  { id: "ecobin-ecoworld", sdgs: [15], title: "EcoBin and EcoWorld", grade: "",
    team: ["Senna", "Shaurya", "Mehdi", "Manish", "Sarvagna", "Kayaan", "Vihaan"],
    summary: "A three-compartment waste segregation bin for schools, and a miniature model showing two futures for our land, both made from recycled cardboard.",
    decks: ["sdg15-ecobin", "sdg15-ecoworld"] },
  { id: "peace-and-justice", sdgs: [16], title: "Peace, Justice and Strong Institutions", grade: "MYP 1", team: [],
    summary: "A documentary about peace and justice, with a board game and posters the group made to go with it.",
    decks: [], photos: "sdg16" },
  { id: "partnerships", sdgs: [17], title: "Partnerships for the Goals", grade: "MYP 1",
    team: ["Vishrut", "Ayank", "Prabhat", "Vikranth", "Hanshal", "Roshan"],
    summary: "A two-act short film showing students how to use the SDGs at home, bins made from recycled cardboard for litter-prone spots, and origami from waste paper.",
    decks: ["sdg17-partnerships"], photos: "sdg17" }
];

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
  photos: "walk" /* a folder in images/2026-27/photos/, listed in WORK_MEDIA below */
};

/* reports.html — the MYP4 student supervisors' cohort reports */
window.REPORTS = {
  stats: [
    { n: 2, label: "Cohort reports" },
    { n: 14, label: "Groups mentored" },
    { n: 11, label: "Goals covered" }
  ],
  /* one entry per cohort. grade groups the reports into tabs (e.g. "MYP 1"). href: a link to the full report */
  reports: [
    { grade: "MYP 1", cohort: "MYP 1 supervisor team", supervisors: ["Om", "Meru", "Rithvik", "Pranav"], sdgs: [17, 10, 16, 3, 2, 1],
      summary: "We helped MYP 1 students turn SDG ideas into products through mentoring, finding resources, support with making and video, and progress reviews. We checked work midway and gave feedback to help groups improve.",
      highlights: ["Seven groups across six goals, from a vertical vegetable garden with drip irrigation to documentaries on peace, justice and partnership",
        "A midway progress test for every group, with feedback on what to finish next",
        "Om and Meru helped Prabhat's group make its SDG 17 documentary"], href: "" },
    { grade: "MYP 3", cohort: "MYP 3, supervised by MYP 4", supervisors: ["Polasani Samanyu Rao", "Varshil Vallur", "Falak Gupta"], sdgs: [7, 8, 10, 12, 14, 15],
      summary: "We guided about 25 MYP 3 students in seven groups through their SDG journey, helping them build models for Pradarshan. In about a month most groups finished all three of their models.",
      highlights: ["Wind turbines, solar panels, sustainable buildings, plant pots, oil-spill kits and river trash collectors, mostly from recycled cardboard",
        "Three review rounds, marked on one shared grading sheet",
        "On exhibition day we showed teachers around and introduced them to the projects"],
      href: "content/2026-27/myp4-supervisors-report.pdf" }
  ],
  learnt: [
    { quote: "Leadership is not only about supervising people; it also means helping them overcome practical challenges.", name: "Om", grade: "MYP 1 supervisor team" },
    { quote: "Leadership involves more than giving instructions. It also means being responsible, patient and supportive.", name: "MYP 4 supervisors", grade: "for MYP 3" }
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

/* Generated from the converted files: pages in each presentation [pages, width, height],
   and the photos in each folder [file, width, height]. */
window.WORK_MEDIA = {
  decks: {
    "sdg2-zero-hunger":[7,1600,1131],
    "sdg2-designs":[3,1508,2133],
    "sdg3-health-safety":[7,1600,900],
    "sdg3-healthy-students":[13,1600,900],
    "sdg4-quality-education":[16,1600,900],
    "sdg6-clean-water":[16,1600,900],
    "sdg7-wind":[10,1600,902],
    "sdg8-desk-organiser":[8,1600,900],
    "sdg8-reworx":[21,1600,900],
    "sdg10-reduced-inequalities":[10,1600,900],
    "sdg10-beyond-barriers":[9,1600,900],
    "sdg11-cities":[10,1600,900],
    "sdg12-paper-products":[7,1600,900],
    "sdg12-products":[5,1600,900],
    "sdg13-climate":[9,1600,900],
    "sdg14-turning-waste":[10,1600,902],
    "sdg14-life-below-water":[9,1600,901],
    "sdg15-ecobin":[6,1600,900],
    "sdg15-ecoworld":[7,1600,900],
    "sdg17-partnerships":[11,1600,900]},
  photos: {
    "walk":[["img_7774",1200,1600],["img_7775",1200,1600],["img_7776",1200,1600],["mg_9507",1600,1067],["mg_9508",1600,1067],["mg_9509",1600,1067],["mg_9511",1600,1067],["mg_9512",1600,1067],["mg_9513",1600,1067],["mg_9540",1600,1067],["mg_9541",1600,1067],["mg_9554",1600,1067],["mg_9555",1600,1067],["mg_9556",1600,1067],["mg_9557",1600,1067],["mg_9581",1600,1067],["mg_9583",1600,1067],["mg_9585",1600,1067],["mg_9586",1600,1067],["mg_9588",1600,1067],["mg_9589",1600,1067],["mg_9590",1600,1067],["mg_9591",1600,1067],["mg_9592",1600,1067],["mg_9593",1600,1067],["mg_9594",1600,1067],["mg_9595",1600,1067],["mg_9596",1600,1067],["mg_9612",1600,1067],["mg_9619",1600,1067],["mg_9627",1600,1067],["mg_9628",1600,1067],["mg_9629",1600,1067],["mg_9631",1600,1067]],
    "myp1":[["img_2233",1600,1200],["img_2239",1200,1600],["img_2240",1200,1600],["img_2241",1200,1600],["img_2267",1600,1200],["img_2268",1600,1200],["img_2578",1600,1200],["img_2579",1600,1200],["img_7675",1600,1200],["img_7677",1600,1200],["img_7678",1600,1200],["img_7763",1600,1200],["img_7764",1600,1200],["img_7765",1600,1200],["img_7766",1600,1200],["img_7783",1600,1200],["img_7784",1200,1600],["img_7786",1600,1200],["img_7787",1200,1600]],
    "myp2":[["img_2269",1600,1200],["img_2270",1600,1200],["img_2271",1200,1600],["img_2272",1200,1600],["img_2273",1200,1600],["img_2298",1600,1200],["img_2299",1600,1200],["img_2300",1200,1600],["img_2301",1200,1600],["img_7777",1600,1200],["img_7778",1600,1200],["img_7779",1600,1200],["img_7780",1200,1600],["img_7781",1200,1600],["img_7782",1200,1600],["img_7785",1200,1600]],
    "myp3":[["img_2482",1200,1600],["img_2483",1200,1600],["img_2484",1600,1200],["img_2485",1600,1200],["img_2486",1600,1200],["img_2487",1200,1600],["img_2491",1600,1200],["img_2515",1600,1200],["img_2578",1600,1200],["img_2579",1600,1200],["img_2584",1600,1200],["img_2585",1600,1200],["img_2586",1600,1200],["img_2587",1600,1200],["img_2588",1600,1200],["img_2589",1600,1200],["img_2590",1600,1200],["img_2591",1600,1200],["img_2592",1200,1600],["img_2593",1600,1200],["img_7767",1200,1600],["img_7768",1200,1600],["img_7769",1600,1200],["img_7770",1200,1600],["img_7771",1200,1600],["img_7772",1200,1600],["img_7773",1600,1200],["img_7790",1200,1600],["img_7791",1200,1600],["img_7792",1200,1600]],
    "myp4":[["img_2511",1200,1600]],
    "sdg2":[["img_1862",471,352],["img_1863",402,266],["img_1864",539,382]],
    "sdg10":[["img_6689",1600,1200],["img_6693",1600,1200],["img_6697",1600,1542],["img_6698",1600,1200],["img_6699",1600,1200]],
    "sdg16":[["img_0705",1600,1200],["img_0706",1600,1200],["img_6922",1600,1200],["img_6924",1600,1200]],
    "sdg17":[["film-1",794,1018],["film-2",1600,737]]
  }
};
