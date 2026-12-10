export const OVERVIEW_DATA = {
  bannerImage: "https://sjcetpalai.ac.in/wp-content/uploads/2018/04/OVERVIEW.jpg",
  campusPhotos: [
    "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
    "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/PHOTO-1802-X-1128.jpg",
  ],
  emblemImage:
    "https://sjcetpalai.ac.in/wp-content/uploads/2019/01/SJCET-LOGO-Orginal-1200x1161.png",
  highlights: [
    { label: "Management", value: "Diocesan Technical Education Trust, Palai" },
    { label: "Minority Status", value: "Conferred in 2006" },
    { label: "Autonomy", value: "UGC Autonomous from 2024–25 Academic Year" },
    { label: "NAAC Accreditation", value: "'A' Grade in First Cycle" },
    { label: "NBA Accreditation", value: "6 Programmes (CE, ME, ECE, CSE, EEE, MCA)" },
    { label: "ISO Certifications", value: "ISO 9001:2015 & ISO 14001:2015" },
  ],
  narrative: [
    "St. Joseph's College of Engineering and Technology (SJCET), Palai is an autonomous engineering and management institution managed by the Diocesan Technical Education Trust, Palai under the Diocese of Palai, built on Christian values with the motto 'education that WORKS!'.",
    "Conferred minority status in 2006 and granted UGC Autonomous status starting from the 2024–25 academic year, SJCET holds ISO 9001:2015 and ISO 14001:2015 certifications, NAAC 'A' grade in its first cycle, NBA accreditation across six academic programmes (CE, ME, ECE, CSE, EEE, and MCA), and KIRF recognition.",
    "Recognized among the top engineering colleges in Kerala with >80% pass performance and an active Training & Placement Cell, SJCET combines strong academic foundations with mentoring, evening/remedial coaching, and holistic sports and cultural development.",
  ],
  emblemMeaning:
    "The college emblem depicts the revolving green mother Earth surrounded by Fire, a Gear wheel, and a Satellite — light represents wisdom, knowledge, and God; green depicts fertility; and motion symbolizes life and continuous progress.",
};

export interface LeadershipProfile {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    name: "Mar Joseph Kallarangatt",
    role: "Patron · Bishop, Diocese of Palai",
    image: "https://sjcetpalai.ac.in/wp-content/uploads/2023/05/bishop.jpg",
    bio: "Author of 35 scholarly books and Former President & Vice-Chancellor of Paurastya Vidyapitham, Vadavathoor. Polyglot scholar fluent in English, Latin, Spanish, German, and East Syrian.",
  },
  {
    name: "Msgr. Dr. Joseph Thadathil",
    role: "Chairman, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/DSC04805-min-1024x647.jpg",
    bio: "Assumed office as Chairman on February 22, 2025. Proto-Syncellus of the Diocese of Palai with a PhD in Philosophy from the Pontifical Gregorian Institute, Rome (1993). Inaugural Rector of St. Alphonsa Shrine and first Archpriest of Kuravilangad Major Archiepiscopal Pilgrim Church.",
  },
  {
    name: "Rev. Prof. James John Mangalathu",
    role: "Director, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/Director-SJCET-min-1024x683.jpg",
    bio: "Catholic Priest of the Diocese of Palai holding an MA in History (MS University, Baroda) and PhD in Indo-Portuguese History (Pondicherry Central University). Author published by Routledge, London with 20+ research articles and 22+ years teaching & leadership at St. Thomas College, Palai (Principal 2018–2024).",
  },
  {
    name: "Dr. V. P. Devassia, Ph.D.",
    role: "Principal, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/DSC04938-min-1024x666.jpg",
    bio: "BE Electrical Engineering, MTech Industrial Electronics, and PhD in Signal Processing (CUSAT). Over 27 years of academic & industrial experience including Principal at Model Engineering College and College of Engineering, Chengannur, and Additional Director of IHRD, Govt. of Kerala. Chartered Engineer, FIETE, FIE(I), MISTE, and NBA/AICTE expert.",
  },
  {
    name: "Rev. Dr. Joseph Purayidathil, M.M., Ph.D.",
    role: "Vice-Principal, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/Vice-Principal-min-1024x683.jpg",
    bio: "Master's in Management and Ph.D. in Educational Leadership (Assumption University of Thailand). Joined SJCET in 2017 in the MBA Department, appointed Vice-Principal on Sept 24, 2024, and promoted to Associate Professor effective Jan 1, 2026. Author of 'Ethical Leadership: A Model for Character Formation' and recipient of the Most Impactful Paper Award 2024 (FIIB/Sage).",
  },
  {
    name: "Rev. Fr. Thomas Njavallil, BSc Engg.",
    role: "Lab Manager, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2025/04/MMP6441-min-1024x683.jpg",
    bio: "Mechanical Engineering graduate who served in the Merchant Navy as a Marine Engineer before answering the call to priesthood and overseeing SJCET's laboratory infrastructure.",
  },
  {
    name: "Rev. Dr. George Karamvelil",
    role: "Bursar, SJCET Palai",
    image:
      "https://sjcetpalai.ac.in/wp-content/uploads/2026/02/Fr-KARAMVELIL-GEORGE-MA-PhD.jpeg",
    bio: "Ordained in 1996; holds degrees in Philosophy, Education, Journalism, three Master's degrees, and a Ph.D. in Sociology. Author of 20 books across four languages and former director/coordinator of major educational and pastoral missions in North India and Telangana.",
  },
];

export const GOVERNING_BODY_MEMBERS = [
  {
    name: "His Excellency Mar Joseph Kallarangattu",
    designation: "Bishop of Palai & Patron (Bishop since 2004; Author of 30+ books)",
  },
  {
    name: "Msgr. Dr. Joseph Thadathil",
    designation: "Chairman, SJCET Palai (since Feb 22, 2025) & Proto-Syncellus, Diocese of Palai",
  },
  {
    name: "Rev. Prof. Dr. James John Mangalathu",
    designation: "Director, SJCET Palai",
  },
  {
    name: "Mr. T. K. Jose, IAS (Retd.)",
    designation: "Chairman, Kerala State Electricity Regulatory Commission; Former Additional Chief Secretary, Govt. of Kerala",
  },
  {
    name: "Dr. Tessy Thomas",
    designation: "Distinguished Scientist & Director General Aeronautical Systems (DRDO); Project Director Agni 4 & Agni 5",
  },
  {
    name: "Dr. Ramesh Unnikrishnan",
    designation: "Director, AICTE Regional Office, Kerala & Advisor, Approval Bureau, AICTE New Delhi",
  },
  {
    name: "Dr. Ginu Ann George",
    designation: "Professor & Head, Electrical & Electronics Engineering, SJCET Palai",
  },
  {
    name: "Mr. K. M. Thomas",
    designation: "Senior Administrative Officer, SJCET Palai (35+ yrs MG University administration)",
  },
  {
    name: "Dr. Alexander Varghese",
    designation: "President, UST Global; Chairman GTECH India & Director, ICT Academy of Kerala",
  },
  {
    name: "Prof. Sanjeev G",
    designation: "Associate Professor, NSS College of Engineering & Member, Syndicate, APJAKTU",
  },
  {
    name: "Mr. Rajesh Madhavan",
    designation: "Higher Education Department, Govt. Secretariat of Kerala",
  },
  {
    name: "Rev. Dr. Joseph Purayidathil",
    designation: "Vice-Principal, SJCET Palai & Chief Warden",
  },
  {
    name: "Dr. V. P. Devassia",
    designation: "Principal, SJCET Palai (Member Secretary)",
  },
];

export const PLACEMENT_DATA = {
  stats: [
    { value: "60", label: "Days Intensive Training" },
    { value: "486+", label: "Placement Offers" },
    { value: "₹300K", label: "Average Salary P.A." },
    { value: "55+", label: "Companies Visited" },
  ],
  vision:
    "Training and moulding engineers to global excellence; and making them fit for careers worldwide.",
  mission: [
    "Provide best-in-class training and career guidance across every academic year.",
    "Build awareness of contemporary industry expectations and systematically bridge skill gaps.",
    "Maximize career opportunities through structured on-campus and pooled recruitment drives.",
    "Extend continuous career and placement support to SJCET alumni.",
  ],
  guidelines: [
    "Minimum eligibility: 60% consistency from Class X onwards with zero live backlogs; students must keep academic profiles updated.",
    "Submit Dream Job & Core Job company preferences prior to first drive; up to 2 additional upgrade chances allowed post-offer.",
    "Mandatory attendance in campus selection drives for eligible students until placed.",
    "Opt-out requires a formal written explanation of alternative plans countersigned by parents.",
  ],
  recruiters2024_25: [
    "Schneider Electric",
    "Infosys",
    "UST Global",
    "Ernst & Young",
    "Cognizant",
    "TCS",
    "Deloitte",
    "Experion Technologies",
    "Guidehouse",
    "Quest Global",
    "IBS Software",
    "Mindtree",
    "South Indian Bank",
    "Federal Bank",
    "Sutherland Global",
    "TVS-SFL",
    "RDC Concrete",
    "Thejo Engineering",
    "Innovature",
    "Armia Systems",
    "6D Technologies",
    "Movate Technologies",
    "KeyValue",
    "Montra Electric",
    "Evobi Automation",
    "Wheels India",
    "Aries Marine",
    "Apollo Tyres",
    "Yes Bank",
    "ESAF Bank",
    "Axis Bank",
    "Kuttukaran Group",
  ],
  recruiterLogos: [
    {
      name: "Infosys",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/SJCET-Infosys.jpg",
    },
    {
      name: "TCS",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/08/TCS-SJCET-new.png",
    },
    {
      name: "UST Global",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2022/01/UST-SJCET-200x167_2.jpg",
    },
    {
      name: "Cognizant",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/CTS-SJCET-200x167.jpg",
    },
    {
      name: "IBS Software",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/IBS-SJCET-200x167.jpg",
    },
    {
      name: "Mindtree",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/Mindtree-SJCET-200x167.jpg",
    },
    {
      name: "South Indian Bank",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/SIB-SJCET-200x167.jpg",
    },
    {
      name: "Federal Bank",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/FB-SJCET-200x167.jpg",
    },
    {
      name: "Quest Global",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/Quest-SJCET-200x167.jpg",
    },
    {
      name: "Sutherland",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/sutherland-sjcet-200x167.jpg",
    },
    {
      name: "Paradigm",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2022/08/paradigam-sjcet-200x167-1.jpg",
    },
  ],
  contacts: [
    {
      name: "Prof. Sachin Jose",
      role: "Head — Corporate Relations",
      email: "placement@sjcetpalai.ac.in",
      phone: "+91 9744881113",
      image:
        "https://sjcetpalai.ac.in/wp-content/uploads/2023/05/Sachin-J-pp-photo3.jpg",
      bio: "16+ years of industrial and academic experience; former Marine Engineer (National Company of Singapore) and Auditor (Bureau Veritas France).",
    },
    {
      name: "Ms. Kissa Joseph",
      role: "Executive — Corporate Relations",
      email: "placement@sjcetpalai.ac.in",
      phone: "04822 239 700",
      image:
        "https://sjcetpalai.ac.in/wp-content/uploads/2025/06/kissa-150x150.jpg",
      bio: "MBA in HR & Marketing with experience across India and UAE.",
    },
  ],
  pdfs: [
    {
      title: "Placement Details 2025–26 Batch",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/04/Placement-2025-26-batch-Details-17-04-26.pdf",
    },
    {
      title: "Placed Students — 2024–25 Graduation",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Placed-List-of-2024-25-graduation.pdf",
    },
    {
      title: "Placed Students — 2023–24 Graduation",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Placed-list-of-2023-24-graduation.pdf",
    },
    {
      title: "Placed Students — 2022–23 Graduation",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Placed-students-of-2022-23-graduation.pdf",
    },
    {
      title: "Placement Details 2021–22",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/21-22.pdf",
    },
    {
      title: "Placement Details 2020–21",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/20-21.pdf",
    },
    {
      title: "Placement Details 2019–20",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/19-20.pdf",
    },
    {
      title: "Placement Details 2018–19",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/18-19.pdf",
    },
    {
      title: "All Recruiters Directory (PDF)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/05/Company-Logo-of-Recruiters-2024.pdf",
    },
  ],
  higherStudiesPdfs: [
    {
      title: "Higher Studies 2024–25 (NBA)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-Higher-Studies-2023-2025-2025.pdf",
    },
    {
      title: "Higher Studies 2023–24 (NBA)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-Higher-Studies-2023-2025-2024.pdf",
    },
    {
      title: "Higher Studies 2022–23 (NBA)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-Higher-Studies-2023-2025-2023.pdf",
    },
    {
      title: "Higher Studies 2021–22",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/hs21-22.pdf",
    },
    {
      title: "Higher Studies 2020–21",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/hs20-21.pdf",
    },
    {
      title: "Higher Studies 2019–20",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/hs19-20.pdf",
    },
    {
      title: "Higher Studies 2018–19",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/hs18-19.pdf",
    },
  ],
  nbaDeptPdfs: [
    {
      title: "NBA — ECE 2023–24",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ECE-2023-24.pdf",
    },
    {
      title: "NBA — ECE 2022–23",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ECE-2022-23.pdf",
    },
    {
      title: "NBA — ME 2024–25",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ME-2024-25.pdf",
    },
    {
      title: "NBA — ME 2022–23",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ME-2022-23.pdf",
    },
    {
      title: "NBA — ME & ECE (ME 2023–24)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ME-ECE-ME-2023-24.pdf",
    },
    {
      title: "NBA — ME & ECE (ECE 2024–25)",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-ME-ECE-ECE-2024-25.pdf",
    },
  ],
};

export const ADMISSIONS_DATA = {
  quickFacts: [
    { value: "1,400", label: "Hostel Inmate Capacity" },
    { value: "27", label: "College Buses Across Kottayam & Idukki" },
    { value: "₹2 Cr+", label: "Annual Merit & Support Scholarships" },
    { value: "60 Acres", label: "Wi-Fi Enabled Green Campus" },
  ],
  whySjcet: [
    "Consistent campus placement track record with 55+ visiting recruiters.",
    "Over 30 APJAKTU University Ranks across batches.",
    "Structured Faculty Student Mentoring & Advising System.",
    "World-class Central Library with 70,000+ books, journals, and digital repositories.",
    "Active IEEE, CSI, ISTE, SAE, ASME, and ISOI student chapters.",
    "Experienced faculty with M.Tech & Ph.D. qualifications from IITs, NITs, and premier universities.",
    "SJCET Startup Bootcamp (IEDC), SIIF Incubator, and AICTE IDEA Lab.",
  ],
  btechIntake: [
    { name: "Artificial Intelligence & Data Science", seats: "60", slug: "/adhome", nba: false },
    { name: "Civil Engineering", seats: "30", slug: "/cehome", nba: true },
    { name: "Computer Science & Engineering", seats: "180", slug: "/csehome", nba: true },
    { name: "CSE (Cyber Security)", seats: "60", slug: "/cyhome", nba: false },
    { name: "CSE (Artificial Intelligence)", seats: "60 + 60#", slug: "/aihome", nba: false },
    { name: "Electronics & Communication Engineering", seats: "60 + 60#", slug: "/ecehome", nba: true },
    { name: "Electronics & Computer Engineering", seats: "60", slug: "/eshome", nba: false },
    { name: "Electrical & Electronics Engineering", seats: "30 + 30#", slug: "/eeehome", nba: true },
    { name: "Mechanical Engineering", seats: "60", slug: "/mehome", nba: true },
  ],
  pgIntake: [
    { name: "M.Tech — Advanced Manufacturing & Production Mgmt", seats: "12", slug: "/mehome" },
    { name: "M.Tech — Computer Science & Engineering", seats: "12", slug: "/csehome" },
    { name: "M.Tech — Structural Engg & Construction Mgmt", seats: "18", slug: "/cehome" },
    { name: "M.Tech — VLSI & Embedded Systems", seats: "9", slug: "/ecehome" },
    { name: "MBA — Master of Business Administration", seats: "60", slug: "/mbahome" },
    { name: "MCA — Master of Computer Applications (NBA)", seats: "60", slug: "/mcahome" },
    { name: "Integrated MCA (5-Year)", seats: "60", slug: "/mcahome" },
  ],
  btechFees: [
    { item: "Admission Fee", amount: "₹500" },
    { item: "Caution Deposit (Refundable)", amount: "₹10,000" },
    { item: "Tuition Fee (Per Semester)", amount: "₹52,762.50" },
    { item: "Special Fee (Per Year)", amount: "₹10,000" },
    { item: "KTU Student Administration Fee", amount: "₹1,050" },
    { item: "KTU Student Affiliation Fee", amount: "₹790" },
    { item: "KTU Arts & Sports Fee (Per Year)", amount: "₹530" },
    { item: "Examination Fee (Per Semester)", amount: "₹1,995" },
  ],
  btechScholarships: [
    {
      streams: "CS & CT",
      tiers: [
        "Cat I (KEAM Rank up to 2,000): ₹90,500 / year",
        "Cat II (KEAM Rank 2,001 – 5,000): ₹60,500 / year",
      ],
    },
    {
      streams: "AD & CY",
      tiers: [
        "Cat I (KEAM Rank up to 5,000): ₹90,500 / year",
        "Cat II (KEAM Rank 5,001 – 10,000): ₹60,500 / year",
      ],
    },
    {
      streams: "EC & ES",
      tiers: [
        "Cat I (KEAM Rank up to 5,000): ₹90,500 / year",
        "Cat II (KEAM Rank 5,001 – 10,000): ₹60,500 / year",
        "Cat III (KEAM Rank 10,001 – 15,000): ₹35,500 / year",
      ],
    },
    {
      streams: "ME, CE & EEE",
      tiers: [
        "Cat I (KEAM Rank up to 5,000): ₹90,500 / year",
        "Cat II (KEAM Rank 5,001 – 10,000 or ≥95% +2 PCM): ₹60,500 / year",
        "Cat III (KEAM Rank 10,001 – 15,000 or ≥90% +2 PCM): ₹35,500 / year",
        "Cat IV (KEAM Rank 15,001 – 20,000 or ≥85% +2 PCM): ₹25,500 / year",
      ],
    },
  ],
  mbaFees: [
    { stage: "Admission Confirmation Fee", amount: "₹25,000" },
    { stage: "Semester 1", amount: "₹1,19,090" },
    { stage: "Semester 2", amount: "₹81,960" },
    { stage: "Semester 3", amount: "₹81,280" },
    { stage: "Semester 4", amount: "₹79,750" },
    { stage: "Total (2026–2028 Batch)", amount: "₹3,62,080" },
  ],
  mcaFees: [
    { stage: "Semester 1", amount: "₹51,360" },
    { stage: "Semester 2", amount: "₹39,230" },
    { stage: "Semester 3", amount: "₹38,030" },
    { stage: "Semester 4", amount: "₹36,500" },
    { stage: "Grand Total (MCA)", amount: "₹1,65,120" },
  ],
  mtechFees: [
    { item: "Admission Fee / Application", amount: "₹500 / ₹750" },
    { item: "Caution Deposit (Refundable)", amount: "₹5,000" },
    { item: "Tuition Fee (Per Semester)", amount: "₹15,000" },
    { item: "Special Fee (Per Year)", amount: "₹5,000" },
    { item: "Exam Fee (Per Semester)", amount: "₹2,270" },
    { item: "Industry Connect Training + Conveyance", amount: "₹4,000 + ₹3,000" },
  ],
  brochures: [
    {
      title: "B.Tech Prospectus 2026",
      pages: "30 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/05/Prospectus-B.Tech-2026.pdf",
    },
    {
      title: "B.Tech Lateral Entry Prospectus",
      pages: "15 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/05/Prospectus-B.Tech-Lateral-Entry.pdf",
    },
    {
      title: "B.Tech Working Professionals Prospectus",
      pages: "12 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/05/Prospectus-B.Tech-Working-Professionals.pdf",
    },
    {
      title: "SJCET Palai Scholarship Flyer",
      pages: "2 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/FLYER-2025-WITH-SCHOLARSHIPpdf-1_compressed.pdf",
    },
    {
      title: "SJCET B.Tech Prospectus 2025",
      pages: "16 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/B.-Tech-Prospectus-2025-compressed.pdf",
    },
    {
      title: "MBA Prospectus 2025",
      pages: "12 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/MBA-Prospectus-2025-compressed.pdf",
    },
    {
      title: "MBA Flyer",
      pages: "2 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/Brochure-Mobile-Device.pdf",
    },
    {
      title: "MCA Prospectus 2026–2027",
      pages: "8 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/MCA-PROSPECTUS-2026-20272.pdf_compressed.pdf",
    },
    {
      title: "MCA Admission Flyer",
      pages: "2 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/02/MCA-Admission-Mobile-Device-Flyer.pdf",
    },
    {
      title: "Integrated MCA Flyer",
      pages: "2 pages",
      url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Int.-MCA-Admission-Mobile-Device-Flyer.pdf",
    },
  ],
};

