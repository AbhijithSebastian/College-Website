export interface UpdateEntry {
  title: string;
  href: string;
  isPdf?: boolean;
  external?: boolean;
  category: string;
  date?: string;
}

export interface DepartmentSummary {
  code: string;
  slug: string;
  name: string;
  shortName: string;
  degree: string;
  tagline: string;
  accent: string;
  lmsHref: string;
  nbaNote?: string;
}

export const MARQUEE_NOTICE = {
  label: "KEAM Entrance Coaching 2027 (Online) — Register Here",
  href: "https://training.sjcetpalai.ac.in/",
};

export const VISION_MISSION = {
  vision:
    "Developing into a world-class, pace-setting Institute of Engineering and Technology with distinct identity and character, meeting the goals and aspirations of the society.",
  mission: [
    "To maintain a conducive infrastructure and learning environment for world class education.",
    "To nurture a team of dedicated, competent and research oriented faculty.",
    "To develop students with moral & ethical values, for their successful career by offering variety of programmes and services.",
  ],
};

export const AUTONOMOUS_UPDATES: {
  group: string;
  moreHref: string;
  items: UpdateEntry[];
}[] = [
  {
    group: "Exam Calendar",
    moreHref: "/exam-calendar",
    items: [
      {
        title: "Examination Calendar Odd Semester 2026–27",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/09/Examination_Calendar_With_Schedule_Odd-sem-2026-27.xlsx",
        isPdf: true,
        category: "Exam Calendar",
        date: "Sep 2026",
      },
      {
        title: "Examination Calendar – April–May–June 2026",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/SJCET-PALAI-SLOT-CALENDER.pdf",
        isPdf: true,
        category: "Exam Calendar",
        date: "Mar 2026",
      },
    ],
  },
  {
    group: "Exam Notifications",
    moreHref: "/exams",
    items: [
      {
        title: "Conduct of End Semester Laboratory Examinations",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/170_Conduct-of-End-Semster-Laboratory-Examinations.pdf",
        isPdf: true,
        category: "Exam Notifications",
        date: "Nov 2026",
      },
      {
        title: "Valuation Schedule Nov–Dec 2026",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/171_Valuation_Schedule_Nov-Dece.2026.pdf",
        isPdf: true,
        category: "Exam Notifications",
        date: "Nov 2026",
      },
    ],
  },
  {
    group: "Series Exam",
    moreHref: "/series-exam",
    items: [
      {
        title: "2nd Internal Retest – S1 B.Tech, MCA, Int. MCA",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/2nd-Internal-Retest-S1-B-TechMCA-Int.-MCA.pdf",
        isPdf: true,
        category: "Series Exam",
        date: "Nov 2026",
      },
      {
        title: "Rescheduling II IE : B.Tech, MCA & Int. MCA and IE - S1 M.Tech",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/Rescheduling-II-IE-Nov-2026-S1-B.Tech-MCA-Int.-MCA-and-IE-S1-M-Tech.pdf",
        isPdf: true,
        category: "Series Exam",
        date: "Nov 2026",
      },
    ],
  },
  {
    group: "End Sem Exam Timetable",
    moreHref: "/exam-timetable",
    items: [
      {
        title:
          "End Semester Examination – S1(R) B.Tech, December 2026 (2024 Scheme) – 24SJICSEM129 – Digital 101 (NASSCOM)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/178_NASSCOM_Detailed-Exam-Schedule.pdf",
        isPdf: true,
        category: "Exam Timetable",
        date: "Nov 2026",
      },
      {
        title: "PhD Coursework Exam – Dec 2026",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/174_PhD-Coursework-Exam_Dec-2026.pdf",
        isPdf: true,
        category: "Exam Timetable",
        date: "Nov 2026",
      },
    ],
  },
  {
    group: "Results",
    moreHref: "/results",
    items: [
      {
        title: "S1 (R, S) M.Tech Examination Results",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/01/S1-RS-MTech.pdf",
        isPdf: true,
        category: "Results",
        date: "Jan 2026",
      },
      {
        title: "S1 (R, S) Integrated MCA Examination Results",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/01/S1RS-Integrated-MCA.pdf",
        isPdf: true,
        category: "Results",
        date: "Jan 2026",
      },
    ],
  },
];

export const ANNOUNCEMENTS: UpdateEntry[] = [
  {
    title: "Notice: Revised Campus Time Schedule",
    href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/06/48.-Notice-Revised-Time-Schedule_26-06-2025.pdf",
    isPdf: true,
    category: "Announcement",
    date: "26 Jun 2025",
  },
  {
    title: "KEAM Entrance Coaching 2027 (Online) — Registration Open",
    href: "https://training.sjcetpalai.ac.in/",
    external: true,
    category: "Admissions & Training",
    date: "2026–27",
  },
];

export const CAMPUS_EVENTS_LIST = [
  {
    dateBadge: "30 NOV – 05 DEC",
    month: "December",
    title: "Machine Learning: From Fundamentals to Emerging AI",
    type: "FDP / Workshop",
    href: "/campus-events",
  },
  {
    dateBadge: "ANNUAL",
    month: "Campus Fest",
    title: "Asthra — Annual Technical Festival",
    type: "Technical Fest",
    href: "https://asthra.sjcet.in/",
    external: true,
  },
  {
    dateBadge: "ANNUAL",
    month: "Arts & Culture",
    title: "Sargam — Annual Cultural Festival",
    type: "Cultural Fest",
    href: "/sargam",
  },
];

export const UNIVERSITY_ALERTS: UpdateEntry[] = [
  {
    title: "B.Tech S3 (WP) (S,FE) Exam Nov 2025 (2019 Scheme)",
    href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/10/KTU-EX-II6-3850-2025-B.Tech-S3-WP-SFE-Exam-Nov-2025.pdf",
    isPdf: true,
    category: "KTU Alert",
    date: "Oct 2025",
  },
  {
    title:
      "Exam Registrations (Supplementary) for B.Tech S1–S8 (Special Exam) Aug 2025 (2015 Scheme)",
    href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/06/KTU-EX-VI1-2899-2022.pdf",
    isPdf: true,
    category: "KTU Alert",
    date: "Jun 2025",
  },
  {
    title: "B.Tech S1 (S,FE), S2 (S,FE) Exam May 2025 (2019 Scheme)",
    href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/KTU-EX-VI-B.Tech-S1-SFE-S2-SFE-Exam-May-2025-2019-Scheme.pdf",
    isPdf: true,
    category: "KTU Alert",
    date: "Apr 2025",
  },
];

export const DEPARTMENTS: DepartmentSummary[] = [
  {
    code: "AD",
    slug: "adhome",
    name: "Artificial Intelligence & Data Science",
    shortName: "AI & Data Science",
    degree: "B.Tech",
    tagline: "Machine learning, big data analytics, and intelligent systems engineering.",
    accent: "from-sky-500/15 to-indigo-500/15",
    lmsHref: "https://ailms.sjcetpalai.ac.in/",
  },
  {
    code: "CSE",
    slug: "csehome",
    name: "Computer Science & Engineering",
    shortName: "Computer Science",
    degree: "B.Tech · M.Tech · PhD",
    tagline: "Software architecture, cloud systems, algorithms, and full-stack research.",
    accent: "from-blue-500/15 to-cyan-500/15",
    lmsHref: "https://cse.lms.sjcetpalai.ac.in/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "AI",
    slug: "aihome",
    name: "Computer Science & Engineering (Artificial Intelligence)",
    shortName: "CSE (AI)",
    degree: "B.Tech",
    tagline: "Deep learning, computer vision, NLP, and autonomous cognitive systems.",
    accent: "from-violet-500/15 to-blue-500/15",
    lmsHref: "https://ailms.sjcetpalai.ac.in/",
  },
  {
    code: "CY",
    slug: "cyhome",
    name: "Computer Science & Engineering (Cyber Security)",
    shortName: "CSE (Cyber Security)",
    degree: "B.Tech",
    tagline: "Network defense, cryptography, ethical hacking, and resilient infrastructure.",
    accent: "from-emerald-500/15 to-teal-500/15",
    lmsHref: "https://cscs.lms.sjcetpalai.ac.in/",
  },
  {
    code: "ECE",
    slug: "ecehome",
    name: "Electronics & Communication Engineering",
    shortName: "Electronics & Comm.",
    degree: "B.Tech · M.Tech · PhD",
    tagline: "VLSI, embedded systems, signal processing, and next-gen wireless networks.",
    accent: "from-amber-500/15 to-orange-500/15",
    lmsHref: "https://ecelms.sjcetpalai.ac.in/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "ES",
    slug: "eshome",
    name: "Electronics & Computer Engineering",
    shortName: "Electronics & Comp.",
    degree: "B.Tech",
    tagline: "Bridging hardware design, IoT microcontrollers, and modern software systems.",
    accent: "from-cyan-500/15 to-emerald-500/15",
    lmsHref: "https://ecslms.sjcetpalai.ac.in/",
  },
  {
    code: "EEE",
    slug: "eeehome",
    name: "Electrical & Electronics Engineering",
    shortName: "Electrical & Electronics",
    degree: "B.Tech · PhD",
    tagline: "Smart grids, power electronics, EV drives, and renewable energy systems.",
    accent: "from-yellow-500/15 to-amber-500/15",
    lmsHref: "https://eeelms.sjcetpalai.ac.in/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "ME",
    slug: "mehome",
    name: "Mechanical Engineering",
    shortName: "Mechanical",
    degree: "B.Tech · M.Tech · PhD",
    tagline: "Advanced manufacturing, robotics, thermal energy, and CAD/CAM innovation.",
    accent: "from-rose-500/15 to-orange-500/15",
    lmsHref: "https://melms.sjcetpalai.ac.in/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "CE",
    slug: "cehome",
    name: "Civil Engineering",
    shortName: "Civil",
    degree: "B.Tech · M.Tech",
    tagline: "Structural engineering, sustainable materials, and smart construction design.",
    accent: "from-stone-500/15 to-amber-500/15",
    lmsHref: "https://celms.sjcetpalai.ac.in/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "MCA",
    slug: "mcahome",
    name: "Computer Applications (MCA)",
    shortName: "MCA & Integrated MCA",
    degree: "MCA · Int. MCA · PhD",
    tagline: "Enterprise computing, mobile apps, and 5-year Integrated MCA pathways.",
    accent: "from-indigo-500/15 to-purple-500/15",
    lmsHref: "http://117.254.186.104/mca_lms/",
    nbaNote: "NBA Accredited",
  },
  {
    code: "MBA",
    slug: "mbahome",
    name: "Master of Business Administration (MBA)",
    shortName: "School of Management",
    degree: "MBA · PhD",
    tagline: "Finance, HR, marketing, analytics, and global leadership development.",
    accent: "from-slate-500/15 to-blue-500/15",
    lmsHref: "https://mbalms.sjcetpalai.ac.in/",
  },
  {
    code: "S&H",
    slug: "shhome",
    name: "Science & Humanities Department",
    shortName: "Science & Humanities",
    degree: "Foundational Sciences",
    tagline: "Mathematics, physics, chemistry, and communication building blocks.",
    accent: "from-teal-500/15 to-sky-500/15",
    lmsHref: "https://shlms.sjcetpalai.ac.in/",
  },
];

export const COLLABORATIONS = [
  {
    title: "IIT Bombay",
    subtitle: "Spoken Tutorial Project",
    description:
      "Active collaboration with IIT Bombay Spoken Tutorial to deliver hands-on open-source software training and certification.",
    href: "/sjcet-overview",
  },
  {
    title: "IIT Madras (NPTEL)",
    subtitle: "NPTEL Local Chapter",
    description:
      "Recognized NPTEL Local Chapter connecting students and faculty with premier IIT & IISc online courses and certifications.",
    href: "/nptel",
  },
  {
    title: "IEDC @ SJCET Palai",
    subtitle: "Kerala Startup Mission",
    description:
      "Innovation and Entrepreneurship Development Centre fostering student-led startups, prototypes, and product ventures.",
    href: "https://iedc.sjcetpalai.ac.in/",
    external: true,
  },
  {
    title: "ASAP Kerala",
    subtitle: "Skill Acquisition MoU",
    description:
      "Partnering with Additional Skill Acquisition Programme (ASAP) to bridge academic curricula with industry-ready competencies.",
    href: "/sjcet-overview",
  },
  {
    title: "ICT Academy of Kerala",
    subtitle: "Premium Institutional Member",
    description:
      "Faculty upskilling, industry workshops, and student career readiness programmes in emerging digital technologies.",
    href: "/sjcet-overview",
  },
  {
    title: "GitHub Campus",
    subtitle: "GitHub Campus Program",
    description:
      "Empowering students and developer clubs with industry-standard software collaboration, CI/CD, and open-source tooling.",
    href: "/sjcet-overview",
  },
  {
    title: "Red Hat Academy",
    subtitle: "Enterprise Linux & Cloud",
    description:
      "Official Red Hat Academy center offering Linux administration, containerization, and Red Hat certification pathways.",
    href: "/sjcet-redhat-academy",
  },
  {
    title: "UiPath Academic Alliance",
    subtitle: "Robotic Process Automation",
    description:
      "Training future automation engineers through official UiPath RPA curriculum, labs, and developer certifications.",
    href: "/uipath-academic-alliance-sjcet-palai",
  },
  {
    title: "Oracle Academy",
    subtitle: "Database & Cloud Curriculum",
    description:
      "Advancing computer science education with Oracle Database, Java, and cloud infrastructure learning resources.",
    href: "/oracle-academy-sjcet-palai",
  },
];

export const CAMPUS_ACTIVITIES = [
  {
    title: "Sargam",
    subtitle: "Annual Cultural Festival",
    description: "Celebrating music, dance, theatre, literary arts, and creative expression across campus.",
    href: "/sargam",
  },
  {
    title: "Asthra",
    subtitle: "Annual Technical Fest",
    description: "National-level tech fest featuring hackathons, robotics, coding challenges, and expos.",
    href: "https://asthra.sjcet.in/",
    external: true,
  },
  {
    title: "NCC",
    subtitle: "National Cadet Corps",
    description: "Building character, discipline, leadership, and national service spirit among cadets.",
    href: "/ncc-sjcet",
  },
  {
    title: "NSS",
    subtitle: "National Service Scheme",
    description: "Community outreach, social impact camps, environmental drives, and civic responsibility.",
    href: "/nss-sjcet",
  },
];

export const ENTREPRENEURIAL_INITIATIVES = [
  {
    title: "SIIF Incubator",
    subtitle: "Startup Incubation & Innovation",
    description: "Dedicated technology business incubator supporting early-stage founders from idea to market.",
    href: "https://siifincubator.org/",
    external: true,
  },
  {
    title: "AICTE IDEA Lab",
    subtitle: "Hands-On Prototyping Hub",
    description: "24x7 multidisciplinary maker space for 3D printing, PCB fabrication, and product design.",
    href: "/research",
  },
  {
    title: "IEDC",
    subtitle: "Innovation & Entrepreneurship Cell",
    description: "Student-driven innovation ecosystem mentoring pitch competitions and prototype grants.",
    href: "https://iedc.sjcetpalai.ac.in/",
    external: true,
  },
  {
    title: "IIC SJCET",
    subtitle: "Institution's Innovation Council",
    description: "Ministry of Education IIC chapter driving IPR awareness, hackathons, and design thinking.",
    href: "/research",
  },
];

export const PROFESSIONAL_SOCIETIES = [
  {
    code: "IEEE",
    title: "IEEE Student Branch @ SJCET Palai",
    description: "Global engineering community advancing robotics, signal processing, and technical research.",
    href: "/ieee-sjcet",
  },
  {
    code: "CSI",
    title: "Computer Society of India",
    description: "Coding workshops, software showcases, and computing leadership programmes.",
    href: "/csi",
  },
  {
    code: "SAE",
    title: "SAE India Collegiate Club",
    description: "Automotive design, BAJA/Formula engineering builds, and mobility innovation.",
    href: "/sae",
  },
  {
    code: "ISTE",
    title: "Indian Society for Technical Education",
    description: "Student & faculty chapters promoting pedagogy, technical quizzes, and paper presentations.",
    href: "/iste",
  },
  {
    code: "ASME",
    title: "ASME Student Chapter",
    description: "Mechanical design competitions, CAD challenges, and global engineering standards.",
    href: "/asme",
  },
];

export const ACHIEVEMENTS_AWARDS = [
  {
    badge: "GTech µLearn · Permute 2025",
    title: "2 Million Karma Point Milestone Award",
    description:
      "Honoured at Permute 2025 for surpassing 2 million peer-learning Karma points through active student upskilling.",
  },
  {
    badge: "Government of Kerala",
    title: "Net Zero Carbon Kerala Certification",
    description:
      "Recognized by the Govt. of Kerala for campus sustainability, green energy practices, and carbon-neutral initiatives.",
  },
  {
    badge: "NASSCOM FutureSkills Prime",
    title: "MoU with NASSCOM",
    description:
      "Strategic MoU integrating FutureSkills Prime Digital 101 and emerging-tech industry certifications into academics.",
  },
];

