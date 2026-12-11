export interface DepartmentDetail {
  slug: string;
  code: string;
  name: string;
  degree: string;
  established?: string;
  intake?: string;
  nbaAccredited?: boolean;
  heroImage?: string;
  hod: {
    name: string;
    designation: string;
    email?: string;
    phone?: string;
    photo?: string;
  };
  vision?: string;
  mission?: string[];
  peos?: string[];
  psos?: string[];
  labs?: string[];
  faculty?: string[];
  lmsHref: string;
  subpages?: { label: string; href: string }[];
  pdfs: { title: string; url: string; tag?: string }[];
}

export const DEPARTMENT_DETAILS: Record<string, DepartmentDetail> = {
  adhome: {
    slug: "adhome",
    code: "AD",
    name: "Artificial Intelligence & Data Science",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    established: "2020",
    intake: "60 Seats",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/AIDS-slider-1-Cropped.jpg",
    hod: {
      name: "Dr. Renjith Thomas",
      designation: "Associate Professor & HoD",
      email: "hodad@sjcetpalai.ac.in",
      phone: "9446115817",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2024/01/Dr-Renjith-Thomas.jpeg",
    },
    vision:
      "Achieving excellence in Artificial Intelligence and Data Science to cater the ever-changing industrial and socio-economic needs.",
    mission: [
      "To provide high-quality and value-based technical education in Artificial Intelligence and Data Science programme.",
      "To establish an infrastructure fostering industry-institute interaction in order to meet global expectations and requirements.",
      "To empower students to become globally competent and effective problem-solvers to develop entrepreneurial skills and higher studies.",
    ],
    peos: [
      "PEO1: Develop strong logical, computing, and analytical reasoning as data scientists, researchers, and entrepreneurs.",
      "PEO2: Adapt to technological advancements using CS and mathematical foundations.",
      "PEO3: Uphold ethical values and social commitment.",
    ],
    psos: [
      "PSO1: Apply AI & DS computational knowledge and algorithmic principles to build innovative AI applications.",
      "PSO2: Demonstrate ethics in implementing scientific techniques for intelligent systems.",
    ],
    labs: [
      "Artificial Intelligence & Data Science Lab",
      "Machine Learning and Deep Learning Lab",
      "Department Library and Reprographic Centre",
    ],
    faculty: ["Dr. Renjith Thomas (HoD)", "Ms. Jabin Mathew (Consultancy Coordinator)"],
    lmsHref: "https://ailms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "Newsletter 2025",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/01/Newsletter2025-1.pdf",
      },
      {
        title: "Newsletter 2024–25 (Chapter 1)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/08/Newsletter-24-25-Chapter-1.pdf",
      },
      {
        title: "AD Frontline Newsletter",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/AD-FRONTLINE_opt-2.pdf",
      },
      {
        title: "S1–S8 CO-PO Mapping",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/03/S1_S8_CO_PO_SJCET.pdf",
      },
      {
        title: "Department Placement Report",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/placement.pdf",
      },
    ],
  },
  cehome: {
    slug: "cehome",
    code: "CE",
    name: "Civil Engineering",
    degree: "B.Tech Civil Engineering · M.Tech Structural Engg & Construction Mgmt",
    established: "2002",
    intake: "30 UG · 18 PG",
    nbaAccredited: true,
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/CE-BANNER-1-Cropped.jpg",
    hod: {
      name: "Dr. Ance Mathew",
      designation: "Associate Professor & HoD (M.Tech, Ph.D.)",
      email: "hodce@sjcetpalai.ac.in",
      phone: "+91 9446 459 146",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2022/05/ancy-hod-ce.jpg",
    },
    vision:
      "To develop into a globally reputed center of excellence in the field of Civil Engineering for imparting knowledge and technical skills suiting the needs of the society with distinct identity and character in teaching, research and consultancy.",
    mission: [
      "To follow Teaching–Learning process and conducive infrastructure with the support of qualified and committed faculty in Civil Engineering Programs.",
      "To establish a team of dedicated faculty in academic pace for collaborating with academia and community to serve local and state enterprises.",
      "To make students self-learners and socially committed engineers nurturing moral and ethical values.",
    ],
    peos: [
      "PEO1: Equip graduates with strong structural design, analysis, and construction management expertise.",
      "PEO2: Prepare leading professionals for sustainable infrastructure challenges.",
      "PEO3: Foster lifelong learning, ethical practice, and socio-economic progress.",
    ],
    psos: [
      "PSO1: Deliver sustainable solutions across construction, environmental, geotechnical, structural, transportation, and water resources engineering.",
      "PSO2: Advance technical, managerial, and ethical communication capabilities.",
    ],
    labs: [
      "CAD Lab",
      "Environmental Engineering Lab",
      "Drawing Lab",
      "Transportation & Concrete Lab",
      "Geotechnical Lab",
      "Survey Lab (Total Station)",
    ],
    faculty: [
      "Dr. Ance Mathew (HoD)",
      "Dr. K. J. George",
      "Fr. Dr. Bennet Kuriakose",
      "Mrs. Asha Alice Kulavattom",
      "Mr. Austin T. Sabu",
      "Ms. Dalmiya Rajan",
      "Mr. Manish Jose",
      "Mr. Jose James",
      "Mr. Joby George",
      "Ms. Ligi Simon",
      "Mr. George K. Thomas",
    ],
    lmsHref: "https://celms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "Placement Report 2026 (CE)",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/07/PLACEMENT-REPORT-2026-CE.pdf",
      },
      {
        title: "Placement Report 2025 (CE)",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/PLACEMENT-2025.pdf",
      },
      {
        title: "Placement Report 2024 (CE)",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/PLACEMENT-2024.pdf",
      },
      {
        title: "CE B.Tech CO-PO Justification",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/CE-B.Tech_justification_allscheme_Sign-1.pdf",
      },
      {
        title: "CE Newsletter (November 2021)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2022/04/Newsletter_CE_November-2021.pdf",
      },
    ],
  },
  csehome: {
    slug: "csehome",
    code: "CSE",
    name: "Computer Science & Engineering",
    degree: "B.Tech CSE · M.Tech CSE · Ph.D. CSE",
    established: "2002",
    intake: "180 UG · 12 PG",
    nbaAccredited: true,
    heroImage: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/PLA5.jpeg",
    hod: {
      name: "Dr. Joby P. P.",
      designation: "Professor & Head (M.Tech, Ph.D.)",
      email: "hodcs@sjcetpalai.ac.in",
      phone: "+91 8281 539 018",
      photo: "https://sjcetpalai.ac.in/wp-content/uploads/2021/03/Joby.jpg",
    },
    vision:
      "To evolve as a school of computing with globally reputed centres of excellence and serve the changing needs of the industry and society.",
    mission: [
      "Produce industry-ready, career-oriented graduates via innovative teaching-learning processes.",
      "Nurture professional approach, leadership qualities, and moral values.",
      "Achieve self-sustainability and societal service through research and consultancy.",
    ],
    labs: [
      "Programming Lab",
      "Networking Lab",
      "Software Computing Lab",
      "Department Library",
      "Research Lab",
    ],
    faculty: [
      "Dr. Joby P. P. (Professor & Head)",
      "Dr. George Tom Varghese (Professor & Dean Academics II)",
      "Mrs. Smitha Jacob (AP & NBA Coordinator)",
      "Dr. Kishore Sebastian (Associate Professor)",
      "Mrs. Mereen Thomas",
      "Mrs. Divya Sunny",
      "Mr. Sarju S.",
      "Mrs. Sinu Maria Kurian",
      "Mrs. Angitha George",
      "Mr. Bino Thomas",
      "Ms. Ashly Thomas",
      "Mr. Jikku Thomas",
      "Mr. Jibin Philip",
      "Ms. Anu V. Kottath",
      "Ms. Thushara Sukumar",
      "Ms. Maria Yesudass",
      "Ms. Athirasree Das",
      "Ms. Amala Mathew",
      "Mr. Vimal Babu P.",
      "Ms. Anju B.",
      "Ms. Gayathri R. Krishna",
      "Ms. Syamamol T.",
      "Ms. Devika S.",
      "Ms. Chintu Maria Thomas",
      "Ms. Renju Renjith",
      "Ms. Ariyamol P. G.",
      "Ms. Teena George",
      "Ms. Neena K. Pius",
      "Ms. Irene Molly Varughese",
      "Ms. Merlin Joshi",
      "Ms. Mary Treesa Thomas",
      "Ms. Amala Maria Kuruvilla",
    ],
    lmsHref: "https://cse.lms.sjcetpalai.ac.in/",
    subpages: [
      { label: "NPTEL Chapter", href: "/nptel" },
      { label: "Software Development Center", href: "/sdc" },
      { label: "Red Hat Academy", href: "/sjcet-redhat-academy" },
      { label: "UiPath Academic Alliance", href: "/uipath-academic-alliance-sjcet-palai" },
      { label: "Oracle Academy", href: "/oracle-academy-sjcet-palai" },
      { label: "CSI Student Chapter", href: "/csi" },
      { label: "CSE Student Achievements", href: "/cse-student-achievements" },
      { label: "CSE Faculty Achievements", href: "/cse-faculty-achievements" },
      { label: "CSE Student Projects", href: "/cse-students-projects" },
    ],
    pdfs: [
      {
        title: "CSE Placements 2024–25 (XLSX)",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/12/CSE_24-25_PLACEMENTS.xlsx",
      },
      {
        title: "CSE Placements 2023–24",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/03/CSE_23-24_PLACEMENTS.pdf",
      },
      {
        title: "CSE Newsletter 2025–26 (Issue 1)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/CSE-News-letter-2025-26-Issue-1.pdf",
      },
      {
        title: "Tech Talkies Magazine 2024–25",
        tag: "Magazine",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/12/Tech-Talkies-2024-25.pdf",
      },
      {
        title: "CSE CO-PO Mapping Final",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/03/2.6.1-CSE-Final.pdf",
      },
      {
        title: "PhD Revised Research Regulations",
        tag: "Research",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/03/Revised-Research-Regulations.pdf",
      },
    ],
  },
  cyhome: {
    slug: "cyhome",
    code: "CY",
    name: "Computer Science & Engineering (Cyber Security)",
    degree: "B.Tech in CSE (Cyber Security)",
    intake: "60 Seats",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/03/CY-BANNER-1-1024x186.jpg",
    hod: {
      name: "Dr. Sruthy S.",
      designation: "Associate Professor & HoD (M.Tech, Ph.D.)",
      email: "hodcy@sjcetpalai.ac.in",
      phone: "+91 7907757129",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2026/10/sruthy_s-1024x799.jpg",
    },
    vision:
      "To become a globally recognized hub of excellence in Cyber Security education and research, while upholding the distinctive values of the Institute.",
    mission: [
      "Deliver rigorous education in network defense, cryptography, and resilient computing.",
      "Foster faculty research excellence and continuous skill development.",
      "Collaborate with cybersecurity industry partners and standards bodies.",
    ],
    peos: [
      "PEO1: Effective communication, teamwork, and interdisciplinary collaboration.",
      "PEO2: Leadership and excellence in cybersecurity engineering.",
      "PEO3: Lifelong learning and ethical digital stewardship.",
    ],
    psos: [
      "PSO1: Demonstrate technical proficiency in vulnerability & security assessment.",
      "PSO2: Design and implement secure systems and defensive architectures.",
    ],
    faculty: ["Dr. Sruthy S. (HoD)", "Mr. Sabarinath G. (Assistant Professor)"],
    lmsHref: "https://cscs.lms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "Cyber Security Newsletter (Jan–June 2025)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/NEWSLETTER_CY_2025-_jan-to-june-1.pdf",
      },
      {
        title: "Cyber Security Newsletter (Aug–Dec 2024)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/NEWSLETTER_CY_AUG-DEC-2024.pdf",
      },
      {
        title: "CY B.Tech CO-PO Justification",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/03/CY_B.Tech__justification_19_scheme.docx.pdf",
      },
    ],
  },
  aihome: {
    slug: "aihome",
    code: "AI",
    name: "Computer Science & Engineering (Artificial Intelligence)",
    degree: "B.Tech in CSE (Artificial Intelligence)",
    established: "2024",
    intake: "60 + 60# Seats",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2024/05/AI-BANNER-2024.jpg",
    hod: {
      name: "Dr. Praseetha V. M.",
      designation: "Professor & Head",
      email: "praseetha.v.m@sjcetpalai.ac.in",
      phone: "+91 9447603338",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2021/03/Praseetha-Photo-2.jpg",
    },
    vision:
      "Preparing AI-native software engineers capable of building trustworthy machine learning, computer vision, and intelligent automation systems.",
    faculty: [
      "Dr. Praseetha V. M. (Professor & Head)",
      "Mr. Dheeraj N.",
      "Ms. Sumo Mariyam Mathew",
      "Ms. Josna Jose",
      "Ms. Aleena Roy",
      "Mr. Nidhin R.",
      "Ms. Nilna Babu",
      "Mr. Sajithmon M. B.",
    ],
    lmsHref: "https://ailms.sjcetpalai.ac.in/",
    pdfs: [],
  },
  ecehome: {
    slug: "ecehome",
    code: "ECE",
    name: "Electronics & Communication Engineering",
    degree: "B.Tech ECE · M.Tech VLSI & Embedded Systems · Ph.D. ECE",
    established: "2002",
    intake: "60+60# UG · 9 PG · 15 PG(WP)",
    nbaAccredited: true,
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/ECE-BANNER-Croped.jpg",
    hod: {
      name: "Dr. Arun P.",
      designation: "Professor & Head (M.Tech, Ph.D.)",
      email: "hodec@sjcetpalai.ac.in",
      phone: "+91 9895852842",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2023/07/Arun-P.jpg",
    },
    vision:
      "Develop into a center of excellence in Electronics and Communication Engineering contributing to socio-economic progress.",
    faculty: [
      "Dr. Arun P. (Professor & Head)",
      "Dr. Tomson Devis",
      "Dr. Anuja George",
      "Ms. Sunitha S. Pillai",
      "Ms. Juney M. George",
      "Ms. Nitha M. Biju",
      "Mr. Sanju Sebastian",
      "Ms. Anu Jyothy",
      "Ms. Vijayalekshmi G.",
      "Ms. Sumitha Joseph",
      "Ms. Mable Alex",
      "Ms. Neethan Elizabeth Abraham",
      "Mr. Lijosh Mathews",
      "Ms. Almaria Joseph",
      "Ms. Cincy Mary Sebastian",
      "Ms. Anjumol Antony",
      "Ms. Sherin Samuel",
      "Mr. Ramesh C. R. (AP of Practice)",
    ],
    lmsHref: "https://ecelms.sjcetpalai.ac.in/",
    subpages: [
      { label: "ECSA Association", href: "/ecsa" },
      { label: "ECE Department Library", href: "/ecelib" },
      { label: "ECE Laboratories", href: "/ecelab" },
    ],
    pdfs: [
      {
        title: "ECE Placements 2026 (V1)",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/10/ECE-2026-V1.pdf",
      },
      {
        title: "ECE Placements 2025 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Placement-Details-ECE-2025-batch-complete.pdf",
      },
      {
        title: "ECE Newsletter (Jan–June 2026)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/10/ECE-Newsletter-Jan-2026-June-2026.pdf",
      },
      {
        title: "ECE Department Magazine (52)",
        tag: "Magazine",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/10/ECE_DEP_Magazine52.pdf",
      },
      {
        title: "Tech & Innovix ECE Magazine",
        tag: "Magazine",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/08/TechandInnovix-compressed.pdf",
      },
      {
        title: "ECE CO-PO Mapping & Justification",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/2019-CO-PO-Mapping-and-Justification_ECE.pdf",
      },
    ],
  },
  eshome: {
    slug: "eshome",
    code: "ES",
    name: "Electronics & Computer Engineering",
    degree: "B.Tech in Electronics & Computer Engineering",
    established: "2021",
    intake: "60 Seats",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/ES-DEPARTMENT-HEADING-BANNER-FOR-WEBSITE-2023-Cropped.jpg",
    hod: {
      name: "Dr. Giby Jose",
      designation: "Associate Professor & Head (ME, Ph.D.)",
      email: "giby.jose@sjcetpalai.ac.in",
      phone: "+91 94462 73 933",
      photo:
        "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Giby-180x180.jpg",
    },
    vision:
      "Bridging embedded electronics, VLSI systems, and modern software engineering to shape versatile hardware-software engineers.",
    lmsHref: "https://ecslms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "Placement Details — 2021–25 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/Placement-2021-25-Batch-1.pdf",
      },
      {
        title: "ECS Department Magazine",
        tag: "Magazine",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/04/ECS-MAGAZINE-optimized-Copy.pdf",
      },
      {
        title: "ECS Newsletter 2025",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/newslet-2025.pdf",
      },
      {
        title: "ECS Newsletter 2024",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/ECS-NEWSLETTER-2024.pdf",
      },
      {
        title: "ES CO-PO Justification",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/CO-PO-justfn-ES-1.pdf",
      },
    ],
  },
  eeehome: {
    slug: "eeehome",
    code: "EEE",
    name: "Electrical & Electronics Engineering",
    degree: "B.Tech EEE · B.Tech EEE (Working Professionals) · Ph.D. EEE",
    established: "2004",
    intake: "30 + 30# Seats",
    nbaAccredited: true,
    hod: {
      name: "Dr. Ginu Ann George",
      designation: "Professor & HoD (M.Tech., Ph.D.)",
      email: "hodee@sjcetpalai.ac.in",
      phone: "+91 9562035929",
    },
    vision:
      "Develop technically competent, emotionally strong and socially committed Electrical & Electronics Engineering professionals of international excellence.",
    labs: [
      "Control Systems Lab",
      "Electrical Machines Lab",
      "Electrical Measurement Lab",
      "Computer Simulation Lab",
      "Power Electronics Lab",
      "Applied Electronics Lab",
    ],
    faculty: [
      "Dr. Ginu Ann George (Professor & HoD)",
      "Prof. P. V. Varkey (Electrical Consultant)",
      "Lt. Dr. Tomson Thomas (Associate Professor)",
      "Ms. Shanooga Chandran",
      "Ms. Elizabeth Alphonsa Jose",
      "Dr. Jojin Thomas",
      "Ms. Divya James",
      "Mr. Don Cyril Thomas",
      "Ms. Tissa Tom",
      "Mr. Anoopraj M. R.",
      "Mr. Dawn S. Kurian",
      "Mr. Dennis Joseph T. (Assoc. Prof. of Practice)",
    ],
    lmsHref: "https://eeelms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "EEE Placements 2024 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/PLACEMENT-DETAILS-2024-EEE-BATCH.pdf",
      },
      {
        title: "EEE Placements 2021–2023",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/Placement-2021-2022-2023.pdf",
      },
      {
        title: "EEE Newsletter (July–Dec 2024)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NEWSLETTER-July-to-Dec-2024-2.pdf",
      },
      {
        title: "EEE Newsletter (Jan–June 2024)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/newsletter1jan-to-june-2024.pdf",
      },
      {
        title: "PhD Revised Research Regulations",
        tag: "Research",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/03/Revised-Research-Regulations.pdf",
      },
    ],
  },
  mehome: {
    slug: "mehome",
    code: "ME",
    name: "Mechanical Engineering",
    degree: "B.Tech ME (Honours & Minor) · M.Tech Advanced Mfg · Ph.D. ME",
    established: "2002",
    intake: "60 UG · 12 PG",
    nbaAccredited: true,
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/ME-BANNER-Croped.jpg",
    hod: {
      name: "Dr. Binoy Baby",
      designation: "Professor & Head (M.Tech, Ph.D.)",
      email: "hodme@sjcetpalai.ac.in",
      phone: "9447875050",
    },
    vision:
      "To develop into a centre for imparting knowledge and technical skills of international standards, in Mechanical Engineering.",
    mission: [
      "Follow a teaching-learning process supported by qualified and committed faculty across UG and PG programmes.",
      "Establish infrastructure and academic ambience for collaborating with Industry, Academia, and Community.",
      "Shape students into self-learners and socially committed engineers.",
    ],
    peos: [
      "PEO1: Strong design and analysis skills in theoretical and practical domains.",
      "PEO2: Leading professionals as individuals and team members.",
      "PEO3: Ethical values and social commitment.",
    ],
    psos: [
      "PSO1: Apply ME knowledge and skills for optimum solutions in Design, Thermal, Manufacturing, Industrial Engineering & Management.",
      "PSO2: Adopt advancements in Mechanical Engineering for academic, industrial, and social applications.",
    ],
    labs: [
      "Design & Drawing Hall",
      "Mechanical Workshop",
      "Thermal Engineering Lab",
      "Hydraulics Lab",
      "Machine Tools Lab",
      "CAD Lab",
      "Mechanical Systems Lab",
      "Measurements Lab",
      "Heat Transfer Lab",
      "Research Lab I & II",
      "R&D Lab (Hybrid Micro-Machining, 3D Printing, Heat Pipes)",
      "Industrial Engineering & Computational Lab",
      "Mechanical Museum",
    ],
    faculty: [
      "Dr. Binoy Baby (Professor & Head)",
      "Dr. Nidhish Mathew Nidhiry",
      "Dr. Rajesh Baby",
      "Dr. Lijo Paul",
      "Dr. Jilse Sebastian",
      "Dr. Abyson Scaria",
      "Dr. B. Girinath",
      "Dr. Jeeno Mathew",
      "Mr. Tom Zacharia",
      "Mr. Babu Sankar",
      "Dr. Rajiv Krishnan",
      "Mr. Dinu George",
      "Mr. Shiblemon K. V.",
      "Mr. Pradeep P. V.",
      "Mr. Anooplal B.",
      "Mr. Ivin Jose",
      "Mr. Don George Kurian",
      "Mr. Sachin Jose",
      "Mr. Justin Jose",
      "Mr. Jose Tom Tharappel",
      "Mr. Jacob Thekkekara (AP of Practice)",
    ],
    lmsHref: "https://melms.sjcetpalai.ac.in/",
    subpages: [
      { label: "SAE India Collegiate Club", href: "/sae" },
      { label: "ASME Student Chapter", href: "/asme" },
      { label: "MEA Association", href: "/mea" },
      { label: "ISHMT Chapter", href: "/ishmt" },
      { label: "ISNEE Chapter", href: "/isnee" },
    ],
    pdfs: [
      {
        title: "ME Job Offer List — 2022–26 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/07/Job-Offer-List-ME-AB-2022-26.pdf",
      },
      {
        title: "ME Placement Details — 2021–25 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/ME-Placement-21-25.pdf",
      },
      {
        title: "ME Placement Details — 2020–24 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/09/ME-Placement-24.pdf",
      },
      {
        title: "ME Placement Details — 2019–23 Batch",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/07/ME-Placement-details-2019-2023-Sheet1.pdf",
      },
    ],
  },
  mcahome: {
    slug: "mcahome",
    code: "MCA",
    name: "Department of Computer Applications (MCA)",
    degree: "2-Year MCA · 5-Year Integrated MCA · Ph.D. Computer Applications",
    established: "2009",
    intake: "60 MCA · 60 Int. MCA",
    nbaAccredited: true,
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/MCA-BANNER-2024.jpg",
    hod: {
      name: "Dr. Rahul Shajan",
      designation: "Associate Professor & Head (MCA, Ph.D.)",
      email: "hodmca@sjcetpalai.ac.in",
      phone: "+91 8921397634",
    },
    vision:
      "To emerge as a center of excellence in the field of computer education with distinct identity and quality in all areas of its activities and develop a new generation of computer professionals with proper leadership, commitment and moral values.",
    labs: [
      "Integrated Systems Lab",
      "Research and Computing Lab",
      "MCA Conference Room",
      "MCA Research Room",
      "MCA Seminar Lab",
    ],
    faculty: [
      "Dr. Rahul Shajan (HoD)",
      "Mr. Alex Jose",
      "Ms. Liz George",
      "Mr. Anish Augustine",
      "Mr. Akhil Sekharan",
      "Mr. Sumithmon K. S.",
      "Rev. Dr. Jeethu Mathew",
      "Ms. Jeena Maria Sebastian",
      "Ms. Binila Binoy",
      "Ms. Shilpa Elizabeth Joychen",
      "Mr. Rajesh A. V.",
      "Ms. Nigy Antony",
      "Ms. Regi Manoj",
      "Ms. Neethu Paulose",
      "Ms. Merit C. Thomas",
      "Ms. Anju Saji",
      "Ms. Rinu Rachel (Prof. of Practice)",
      "Ms. Athulya Jose",
      "Mr. Leo Joseph",
      "Mr. Aneesh Sankar",
      "Mr. Ajay S.",
    ],
    lmsHref: "http://117.254.186.104/mca_lms/",
    subpages: [
      { label: "Integrated MCA Admissions", href: "/mca-integrated-admission" },
      { label: "FENSTRA National IT Fest", href: "/fenstra" },
    ],
    pdfs: [
      {
        title: "MCA Prospectus 2026–2027",
        tag: "Admissions",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/MCA-PROSPECTUS-2026-20272.pdf_compressed.pdf",
      },
      {
        title: "MCA Patents List",
        tag: "Research",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/12/patents.pdf",
      },
      {
        title: "MCA Staff Publications",
        tag: "Research",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/12/staff-publications.pdf",
      },
      {
        title: "MCA Student Publications",
        tag: "Research",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/12/student_publications.pdf",
      },
      {
        title: "MCA Placement Details",
        tag: "Placements",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/07/Placement-DETAILS-1.pdf",
      },
      {
        title: "ZYPHUS Department Magazine",
        tag: "Magazine",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/09/ZYPHUS-Dept.-Magazine_compressed.pdf",
      },
      {
        title: "MCA Newsletter 2025–2026",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/07/Newsletter-2025-2026.pdf",
      },
    ],
  },
  mbahome: {
    slug: "mbahome",
    code: "MBA",
    name: "St. Joseph's Business School (MBA)",
    degree: "Master of Business Administration (MBA) · Ph.D. Management",
    intake: "60 Seats",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/MBA-Logo-.png",
    hod: {
      name: "Dr. Pious Thomas",
      designation: "Professor & Head (MA Eco, MBA HRM, Ph.D.)",
      email: "hodmba@sjcetpalai.ac.in",
      phone: "9980795902",
    },
    vision:
      "To emerge as a centre of excellence in the field of management education with a distinct identity and character in all areas of activities.",
    faculty: [
      "Dr. Pious Thomas (Professor & Head)",
      "Rev. Dr. Joseph Purayidathil (Vice-Principal & Assoc. Prof.)",
      "Dr. Suma Mathew",
      "Dr. Soumya Varghese",
      "Rev. Dr. Sebin Joy",
      "Dr. Rosin C. Jacob",
      "Ms. Meera Kuncheria",
      "Ms. Elma Joseph",
      "Mr. Robin Joseph (Professor of Practice)",
    ],
    lmsHref: "https://mbalms.sjcetpalai.ac.in/",
    pdfs: [
      {
        title: "MBA Prospectus 2025",
        tag: "Admissions",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/MBA-Prospectus-2025-compressed.pdf",
      },
      {
        title: "MBA Magazine / Newsletter (Jan–July 2026)",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/11/Newsletter-January-July-2026.pdf",
      },
      {
        title: "MBA Newsletter 2024–25",
        tag: "Newsletter",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/01/Newsletter-2024-25-compressed.pdf",
      },
      {
        title: "MBA CO-PO Mapping Final",
        tag: "Academics",
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/03/2.6.1-MBA-final.pdf",
      },
    ],
  },
  shhome: {
    slug: "shhome",
    code: "S&H",
    name: "Department of Science & Humanities",
    degree: "Mathematics · Physics · Chemistry · English · Physical Education",
    heroImage:
      "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/SH-BANNER-Croped.jpg",
    hod: {
      name: "Dr. Jyothis Thomas",
      designation: "Professor & HoD (M.Sc., M.Phil., B.Ed., Ph.D.)",
      email: "hodsh@sjcetpalai.ac.in",
      phone: "9447205778",
    },
    vision:
      "Holistic development of engineering graduates with updated knowledge in basic sciences and humanities.",
    mission: [
      "Impart foundational concepts in Mathematics, Science, Economics, and Life Skills.",
      "Improve analytical skills for applying mathematical and scientific techniques in engineering.",
      "Motivate students toward fulfilling careers in engineering technology.",
    ],
    labs: [
      "Engineering Chemistry Lab",
      "Engineering Physics Lab",
      "Multi-Media Language Lab",
      "Campus Gymnasium",
    ],
    faculty: [
      "Dr. Jyothis Thomas (Professor & HoD)",
      "Dr. Manju George",
      "Ms. Rani V. T.",
      "Ms. Jiji Joseph",
      "Mr. Binumon P.",
      "Ms. Georgeena Mary George",
      "Mr. Hareesh M. S.",
      "Ms. Ivy Vincent",
      "Ms. Rose Mary John",
      "Dr. Amrutha P. Thankachan",
      "Mrs. Athira Venugopal",
      "Dr. Anu Pius",
      "Dr. Manoj S. (Assistant Director — Physical Education)",
      "Mr. Roy Sebastian",
      "Dr. Steffy Maria Jose",
      "Ms. Dona Jose",
      "Ms. Staphy Jose",
    ],
    lmsHref: "https://shlms.sjcetpalai.ac.in/",
    pdfs: [],
  },
};


