export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  isPdf?: boolean;
  badge?: string;
}

export interface NavColumn {
  heading: string;
  items: NavLinkItem[];
}

export interface TopNavCategory {
  id: string;
  label: string;
  href?: string;
  columns?: NavColumn[];
}

export const HERO_VIDEO = {
  localSrc: "/videos/hero.mp4",
  youtubeId: "x_PxffbMw7Q",
  title: "SJCET Palai Campus Film",
  watchUrl: "https://www.youtube.com/watch?v=x_PxffbMw7Q",
  overviewVideoUrl: "https://www.youtube.com/watch?v=x_PxffbMw7Q",
  posterUrl: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
  description:
    "St. Joseph's College of Engineering and Technology, Palai (Autonomous) campus overview.",
};

export interface GatewayOption {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export const AUDIENCE_GATEWAY_OPTIONS: GatewayOption[] = [
  { id: "btech", label: "Explore B.Tech Admissions (9 Branches)", href: "/b-tech-admission" },
  { id: "overview", label: "View Admission Overview & Seat Intake", href: "/admission-overview" },
  { id: "scholarships", label: "Check Scholarships & Fee Concessions", href: "/sjcet-palai-scholarships" },
  { id: "pg", label: "M.Tech, MBA, MCA & Integrated MCA", href: "/mba-admission" },
  { id: "phd", label: "Ph.D. Research Programmes", href: "/phdprogramme" },
  { id: "placements", label: "Placements & Top Recruiters (486+ Offers)", href: "/sjcet-palai-placement" },
  { id: "results", label: "Autonomous Exam Results & Timetables", href: "/results" },
  { id: "keam", label: "KEAM Entrance Coaching 2027 (Online)", href: "https://training.sjcetpalai.ac.in/", external: true },
  { id: "documents", label: "Official PDFs & Statutory Disclosures", href: "/documents" },
];

export const UTILITY_INFO_FOR: NavLinkItem[] = [
  { label: "Prospective Students & Admissions", href: "/admission-overview" },
  { label: "Current Students (etlab Portal)", href: "https://sjcetpalai.etlab.in/", external: true },
  { label: "Faculty & Staff (etlab HRM)", href: "https://hrm.sjcetpalai.etlab.in/site/login", external: true },
  { label: "Parents & Campus Transport", href: "/transportation-facility" },
  { label: "Alumni (SJCETPAAN)", href: "/sjcet-palai-alumni-association-sjcetpaan" },
];

export const UTILITY_QUICK_LINKS: NavLinkItem[] = [
  { label: "Admission Portal — Apply Now", href: "https://sjcetpalai.ac.in/admissionportal/", external: true },
  { label: "KEAM Coaching 2027", href: "https://training.sjcetpalai.ac.in/", external: true },
  { label: "Online Fee Payment", href: "http://pay.sjcetpalai.ac.in/", external: true },
  { label: "Library Book Search (OPAC)", href: "https://opac.sjcetpalai.ac.in/", external: true },
  { label: "Autonomous Exam Results", href: "/results" },
  { label: "27 Campus Bus Routes", href: "/transportation-facility" },
  { label: "Telephone Directory", href: "/telephone-directory" },
  { label: "Campus Map & Layout", href: "/sjcet-palai-location" },
];

export const UTILITY_PORTALS: NavLinkItem[] = [
  { label: "etlab SJCET Student/Staff", href: "https://sjcetpalai.etlab.in/", external: true },
  { label: "etlab HRM", href: "https://hrm.sjcetpalai.etlab.in/site/login", external: true },
  { label: "Learning Management System", href: "https://lms.sjcetpalai.ac.in/", external: true },
  { label: "Campus Mail", href: "https://mail.google.com/a/sjcetpalai.ac.in", external: true },
  { label: "Online Fee Payment", href: "http://pay.sjcetpalai.ac.in/", external: true },
  { label: "Grievance Redressal", href: "http://gms.sjcetpalai.ac.in/sjcet", external: true },
  { label: "All 12 Dept LMS & Portals", href: "/directory" },
];

export const SITE_BRAND = {
  shortName: "SJCET Palai",
  fullName: "St. Joseph's College of Engineering and Technology, Palai",
  status: "Autonomous",
  tagline: "From Strong Foundations to Boundless Horizons",
  jubilee: "Silver Jubilee 2002 – 2027",
  logoUrl:
    "https://sjcetpalai.ac.in/wp-content/uploads/2026/10/College-typo-with-silver-Jubilee-Logo-1.png",
  faviconUrl:
    "https://sjcetpalai.ac.in/wp-content/uploads/2021/12/android-icon-36x36-1.png",
  admissionImageUrl:
    "https://sjcetpalai.ac.in/wp-content/uploads/2025/10/sjcet_admission-400x400.png",
  helplines: {
    primary: "+91 8078 925 111",
    nri: "+91 8078 925 222",
    office: ["04822 239 700", "04822 239 712", "04822-239301", "04822-239302"],
    principal: "9447820405",
    pro: "8078701702",
    principalEmail: "principal@sjcetpalai.ac.in",
    infoEmail: "info@sjcetpalai.ac.in",
    address:
      "St. Joseph's College of Engineering and Technology, Palai, Choondacherry P.O, Palai, Kottayam 686 579, Kerala, India.",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/SJCETPALA/" },
    { label: "Instagram", href: "https://www.instagram.com/sjcet_palai/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/13462646/" },
    { label: "YouTube", href: "https://www.youtube.com/user/SJCETPALAI" },
    { label: "Twitter / X", href: "https://twitter.com/sjcet_palai" },
  ],
};

export const TOP_NAV_CATEGORIES: TopNavCategory[] = [
  {
    id: "about",
    label: "About",
    columns: [
      {
        heading: "Institution",
        items: [
          { label: "Overview", href: "/sjcet-overview" },
          { label: "Leadership", href: "/leadership" },
          { label: "Governing Body", href: "/governing-body" },
          { label: "Telephone Directory", href: "/telephone-directory" },
          { label: "Location & Campus Layout", href: "/sjcet-palai-location" },
        ],
      },
      {
        heading: "Statutory Committees & Charts",
        items: [
          {
            label: "Governing Body Notification (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Notification-4-Governing-Body-2024_22-02-2025.pdf",
            isPdf: true,
          },
          {
            label: "Academic Council Order (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/01/01.-204-Order_Academic-Council_28-10-2024.pdf",
            isPdf: true,
          },
          {
            label: "Board of Studies — All Depts (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/02/00.-Board-of-Studies_All-Departments.pdf",
            isPdf: true,
          },
          {
            label: "Finance Committee Order (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/01/01.-202-Order_Finance-Committee_22-10-2024.pdf",
            isPdf: true,
          },
          {
            label: "SJCET Organogram (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/SJCET-Organogram-1.pdf",
            isPdf: true,
          },
        ],
      },
    ],
  },
  {
    id: "quality",
    label: "Quality",
    columns: [
      {
        heading: "Accreditations & Rankings",
        items: [
          { label: "IQAC", href: "/iqac" },
          { label: "NBA Accreditation", href: "/nba-2" },
          { label: "NAAC Accreditation", href: "/naac" },
          { label: "NIRF", href: "/nirf" },
          { label: "KIRF", href: "/kirf" },
          { label: "ISO Certification", href: "/iso" },
        ],
      },
      {
        heading: "Autonomous & Governance",
        items: [
          {
            label: "Autonomous Status by UGC (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Autonomous-Status_UGC-Order_No.F.2-102023AC-Policy-10-07-2024-3.pdf",
            isPdf: true,
          },
          {
            label: "Autonomous Status by KTU (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/UO-No.2474-2024-KTU-Conferring-autonomous-status-to-4-colleges-3.pdf",
            isPdf: true,
          },
          {
            label: "UGC Autonomous Regulations (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/UGCAutonomousCollegesRegulations202393832.pdf",
            isPdf: true,
          },
          { label: "Other Committees", href: "/sjcet-committee" },
          { label: "Policy Documents", href: "/policy-documents" },
          {
            label: "Academic Audit Report July 2026 (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/09/SJCET-Extrnal-Peer-Team-Report_July-2026.pdf",
            isPdf: true,
          },
        ],
      },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    columns: [
      {
        heading: "Get Started",
        items: [
          { label: "Admission Overview", href: "/admission-overview" },
          { label: "Scholarships", href: "/sjcet-palai-scholarships" },
          { label: "Prospectus & Brochures", href: "/brochures" },
          {
            label: "Admission Portal — Apply Now",
            href: "https://sjcetpalai.ac.in/admissionportal/",
            external: true,
            badge: "Portal",
          },
          {
            label: "KEAM Entrance Coaching 2027",
            href: "https://training.sjcetpalai.ac.in/",
            external: true,
          },
        ],
      },
      {
        heading: "Undergraduate & Lateral",
        items: [
          { label: "B.Tech Admission", href: "/b-tech-admission" },
          { label: "B.Tech Lateral Entry", href: "/b-tech-admission-lateral-entry" },
          { label: "B.Tech Working Professionals", href: "/b-tech-working-professionals" },
        ],
      },
      {
        heading: "Postgraduate & Research",
        items: [
          { label: "M.Tech Admission", href: "/m-tech-admission" },
          { label: "MBA Admission", href: "/mba-admission" },
          { label: "MCA Admission", href: "/mca-admission" },
          { label: "MCA Integrated Admission", href: "/mca-integrated-admission" },
          { label: "PhD Programmes", href: "/phdprogramme" },
        ],
      },
    ],
  },
  {
    id: "academics",
    label: "Academics",
    columns: [
      {
        heading: "How We Teach",
        items: [
          { label: "Academic Calendar — Autonomous", href: "/academic-calendar-autonomous" },
          { label: "Regulation, Curriculum & Syllabus (Autonomous)", href: "/curriculum-autonomous" },
          {
            label: "Academic Calendar — KTU (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/1._B._Tech_Academic_Calender__S2_S4_S6_S8_Jan_24-Jun_24_v3.pdf",
            isPdf: true,
          },
          { label: "Curriculum & Syllabus — KTU", href: "/curriculum" },
          { label: "Workshops & Seminars", href: "/workshops-seminars" },
          { label: "Mentoring & Advising", href: "/mentoring-and-advising" },
        ],
      },
      {
        heading: "Engineering & Tech Departments",
        items: [
          { label: "Artificial Intelligence & Data Science", href: "/adhome" },
          { label: "Civil Engineering", href: "/cehome" },
          { label: "Computer Science & Engineering", href: "/csehome" },
          { label: "CSE (Cyber Security)", href: "/cyhome" },
          { label: "CSE (Artificial Intelligence)", href: "/aihome" },
          { label: "Electronics & Communication Engg", href: "/ecehome" },
          { label: "Electronics & Computer Engg", href: "/eshome" },
          { label: "Electrical & Electronics Engg", href: "/eeehome" },
          { label: "Mechanical Engineering", href: "/mehome" },
        ],
      },
      {
        heading: "PG, Science & Divisions",
        items: [
          { label: "Computer Applications (MCA)", href: "/mcahome" },
          { label: "Master of Business Administration (MBA)", href: "/mbahome" },
          { label: "Science & Humanities", href: "/shhome" },
          { label: "Research Division", href: "/research" },
          { label: "Office & Administration", href: "/office" },
          { label: "Library & Information", href: "/library-and-information-division" },
          { label: "Physical Education", href: "/pehome" },
          { label: "Software Development Center", href: "/sdc" },
          { label: "IEDC SJCET", href: "https://iedc.sjcetpalai.ac.in/", external: true },
          { label: "SIIF Incubator", href: "https://siifincubator.org/", external: true },
        ],
      },
    ],
  },
  {
    id: "programmes",
    label: "Programmes",
    columns: [
      {
        heading: "UG — B.Tech Programmes",
        items: [
          { label: "Artificial Intelligence & Data Science", href: "/adhome" },
          { label: "Civil Engineering", href: "/cehome" },
          { label: "Computer Science & Engineering", href: "/csehome" },
          { label: "CSE (Cyber Security)", href: "/cyhome" },
          { label: "CSE (Artificial Intelligence)", href: "/aihome" },
          { label: "Electronics & Communication Engg", href: "/ecehome" },
          { label: "Electronics & Computer Engg", href: "/eshome" },
          { label: "Electrical & Electronics Engg", href: "/eeehome" },
          { label: "Mechanical Engineering", href: "/mehome" },
        ],
      },
      {
        heading: "PG — M.Tech, MBA & MCA",
        items: [
          { label: "M.Tech Advanced Manufacturing & Production", href: "/mehome" },
          { label: "M.Tech Computer Science & Engineering", href: "/csehome" },
          { label: "M.Tech Structural Engg & Construction Mgmt", href: "/cehome" },
          { label: "M.Tech VLSI and Embedded Systems", href: "/ecehome" },
          { label: "Master of Business Administration (MBA)", href: "/mbahome" },
          { label: "Master of Computer Applications (MCA)", href: "/mcahome" },
          { label: "Integrated MCA (5-Year)", href: "/mcahome" },
        ],
      },
      {
        heading: "Doctoral — PhD Research",
        items: [
          { label: "PhD in Computer Science & Engineering", href: "/csehome" },
          { label: "PhD in Electronics & Communication", href: "/ecehome" },
          { label: "PhD in Electrical & Electronics", href: "/eeehome" },
          { label: "PhD in Mechanical Engineering", href: "/mehome" },
          { label: "PhD in Management", href: "/mbahome" },
          { label: "PhD in Computer Applications", href: "/mcahome" },
        ],
      },
    ],
  },
  {
    id: "campus-life",
    label: "Campus Life",
    columns: [
      {
        heading: "Student Engagement & Fests",
        items: [
          { label: "Student Affairs", href: "/student-affairs" },
          { label: "Asthra Tech Fest", href: "https://asthra.sjcet.in/", external: true },
          { label: "Arts & Culture (Sargam)", href: "/sargam" },
          { label: "TEDxSJCETPalai", href: "/tedxsjcetpalai" },
          { label: "Campus Events", href: "/campus-events" },
          { label: "Sports", href: "/sports" },
          { label: "Heritage Museum", href: "/heritage-museum" },
        ],
      },
      {
        heading: "Clubs, Societies & Service",
        items: [
          { label: "Professional Societies (IEEE, CSI, SAE, ISTE, ASME)", href: "/professional-societies" },
          { label: "Red Hat® Academy", href: "/sjcet-redhat-academy" },
          { label: "Industrial Consultancy", href: "/sjcet-industrial-consultancy" },
          { label: "NCC (National Cadet Corps)", href: "/ncc-sjcet" },
          { label: "NSS (National Service Scheme)", href: "/nss-sjcet" },
          { label: "Women in Development Cell", href: "/women-development" },
          { label: "Karate Club", href: "/karate-club" },
          { label: "Catholic Students Movement", href: "/catholic-students-movement" },
        ],
      },
      {
        heading: "Campus Amenities",
        items: [
          { label: "College Library", href: "/library-and-information-division" },
          { label: "Residential Facilities (Hostels)", href: "/residential-facilities" },
          { label: "Banking, ATM & Postal Services", href: "/bank-atm-and-postal-services" },
          { label: "Transportation Facilities", href: "/transportation-facility" },
          { label: "Medicare", href: "/medicare-sjcet" },
          { label: "Student Counseling", href: "/student-counseling" },
        ],
      },
    ],
  },
  {
    id: "placements",
    label: "Placements",
    href: "/sjcet-palai-placement",
  },
  {
    id: "exams",
    label: "Exams",
    columns: [
      {
        heading: "Autonomous Examination Cell",
        items: [
          { label: "Controller of Examinations", href: "/exam-controller" },
          { label: "Exam Calendar", href: "/exam-calendar" },
          { label: "Exam Notifications", href: "/exams" },
          { label: "Instructions", href: "/instructions" },
        ],
      },
      {
        heading: "Schedules, Results & Forms",
        items: [
          { label: "Series Exam", href: "/series-exam" },
          { label: "End Semester Exam Timetable", href: "/exam-timetable" },
          { label: "Results", href: "/results" },
          { label: "Examination Forms", href: "/forms" },
          {
            label: "Certificate Verification",
            href: "https://exam.sjcet.etlab.app/certificate-verification",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "portals",
    label: "Portals",
    columns: [
      {
        heading: "Campus Systems",
        items: [
          { label: "etlab SJCET", href: "https://sjcetpalai.etlab.in/", external: true },
          { label: "etlab HRM", href: "https://hrm.sjcetpalai.etlab.in/site/login", external: true },
          { label: "Online Fee Payment", href: "http://pay.sjcetpalai.ac.in/", external: true },
          { label: "Library OPAC Search", href: "https://opac.sjcetpalai.ac.in/", external: true },
          { label: "Library Book Portal", href: "https://sjcet.lib.sjcetpalai.ac.in/", external: true },
          { label: "Swayam Portal", href: "https://swayam.gov.in/", external: true },
          {
            label: "MATLAB Campus Portal",
            href: "https://in.mathworks.com/academia/tah-portal/st-josephs-college-of-engineering-and-technology-31385844.html",
            external: true,
          },
          { label: "SJCLL Language Lab", href: "http://117.254.186.118/langlab/", external: true },
        ],
      },
      {
        heading: "Department LMS",
        items: [
          { label: "AI & Data Science LMS", href: "https://ailms.sjcetpalai.ac.in/", external: true },
          { label: "Civil Engineering LMS", href: "https://celms.sjcetpalai.ac.in/", external: true },
          { label: "CSE LMS", href: "https://cse.lms.sjcetpalai.ac.in/", external: true },
          { label: "CSE (Cyber Security) LMS", href: "https://cscs.lms.sjcetpalai.ac.in/", external: true },
          { label: "ECE LMS", href: "https://ecelms.sjcetpalai.ac.in/", external: true },
          { label: "ECE (Comp Engg) LMS", href: "https://ecslms.sjcetpalai.ac.in/", external: true },
          { label: "EEE LMS", href: "https://eeelms.sjcetpalai.ac.in/", external: true },
          { label: "EIE LMS", href: "https://aeilms.sjcetpalai.ac.in/", external: true },
          { label: "Mechanical Engg LMS", href: "https://melms.sjcetpalai.ac.in/", external: true },
          { label: "MCA LMS", href: "http://117.254.186.104/mca_lms/", external: true },
          { label: "MBA LMS", href: "https://mbalms.sjcetpalai.ac.in/", external: true },
          { label: "Science & Humanities LMS", href: "https://shlms.sjcetpalai.ac.in/", external: true },
        ],
      },
      {
        heading: "Feedback & Alumni",
        items: [
          { label: "Programme Exit Survey", href: "/programme-exit-survey" },
          {
            label: "Sample Feedback Form — Infrastructure (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/22SampFrm_Infra_Sign.pdf",
            isPdf: true,
          },
          {
            label: "Filled-in Feedback Forms (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/FilledInForm_indextoweb.pdf",
            isPdf: true,
          },
          {
            label: "Feedback Action Taken Report (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/actiontaken_Indextoweb.pdf",
            isPdf: true,
          },
          { label: "SJCETPAAN Alumni Association", href: "/sjcet-palai-alumni-association-sjcetpaan" },
          { label: "Alumni Registration", href: "https://alumni.sjcetpalai.ac.in/alumni/register", external: true },
          { label: "Alumni Mentorship Portal", href: "https://alumni.sjcetpalai.ac.in/", external: true },
        ],
      },
    ],
  },
  {
    id: "documents",
    label: "Documents",
    href: "/documents",
  },
];

export const FOOTER_COLUMNS: NavColumn[] = [
  {
    heading: "Statutory & Disclosures",
    items: [
      { label: "Home", href: "/" },
      { label: "Telephone Directory", href: "/telephone-directory" },
      { label: "Student Verification", href: "/student-verification" },
      {
        label: "Mandatory Disclosure 2025 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Mandatory-Disclosure-2025.pdf",
        isPdf: true,
      },
      { label: "University Affiliation Orders", href: "/university-affiliation-orders" },
      { label: "Environmental Clearance", href: "/environmental-clearance" },
      { label: "Auditors Reports", href: "/financialreports" },
      {
        label: "Staff Policy (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2022/04/SJCET-STAFF-POLICY-compressed.pdf",
        isPdf: true,
      },
      { label: "AICTE VAANI", href: "/aicte-vaani" },
      {
        label: "AICTE Scholarship Schemes",
        href: "https://www.aicte.gov.in/schemes/students-development-schemes",
        external: true,
      },
    ],
  },
  {
    heading: "AICTE EOA & Accreditation",
    items: [
      {
        label: "EOA Report 2026–2027 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/EOA-Report-2026-2027.pdf",
        isPdf: true,
      },
      {
        label: "EOA Report 2025–2026 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/AICTE-EOA-2025-26.pdf",
        isPdf: true,
      },
      {
        label: "EOA Report 2024–2025 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2024/05/EOA-Report-2024-2025.pdf",
        isPdf: true,
      },
      {
        label: "EOA Report 2023–2024 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2023/06/EOA-Report-2023-24.pdf",
        isPdf: true,
      },
      {
        label: "EOA Report 2002–2021 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2022/04/SJCET_EOA-2002-TO-2021-22.pdf",
        isPdf: true,
      },
      {
        label: "NBA Cert — ECE & ME (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/07/St.-Josephs-College-of-Engg.-_-Tech.-Kerala19_1_2026_10_55_18.pdf",
        isPdf: true,
      },
      {
        label: "NBA Cert — CSE & CE (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/08/St.-Josephs-College-of-Engineering-and-Technology-Kerala11_8_2025_16_4_48.pdf",
        isPdf: true,
      },
      {
        label: "NBA Cert — EEE & MCA (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2024/06/NBA_EEE_MCA.pdf",
        isPdf: true,
      },
      {
        label: "NBA Cert — MCA 2026 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/05/St.-Josephs-College-of-Engg-and-Technology27_4_2026_11_59_2.pdf",
        isPdf: true,
      },
      {
        label: "NAAC Accreditation Certificate (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/NAAC-Certificate-3-1.pdf",
        isPdf: true,
      },
    ],
  },
  {
    heading: "Campus Logins",
    items: [
      { label: "etlab SJCET", href: "https://sjcetpalai.etlab.in/user/login", external: true },
      { label: "etlab HRM", href: "https://sjcetpalai.hrm.etlab.in/backend/web/site/login", external: true },
      { label: "Learning Management System", href: "https://lms.sjcetpalai.ac.in/", external: true },
      { label: "Campus Mail", href: "https://mail.google.com/a/sjcetpalai.ac.in", external: true },
      { label: "Grievance Redressal", href: "http://gms.sjcetpalai.ac.in/sjcet", external: true },
      {
        label: "Anti-Ragging Report 2026 (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/09/2026-Antiragging-awareness-week-report.pdf",
        isPdf: true,
      },
      {
        label: "Ombudsman Order (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/OMBUDSPERSON-ORDER.pdf",
        isPdf: true,
      },
      { label: "SJCLL Language Lab", href: "http://117.254.186.118/langlab/", external: true },
    ],
  },
  {
    heading: "My SJCET",
    items: [
      { label: "Careers @ SJCET", href: "/careers-sjcet-palai" },
      { label: "Publications", href: "/publications-sjcet-palai" },
      { label: "SJCET Newsletters", href: "/sjcet-newsletters" },
      { label: "SJCETPAAN Alumni", href: "/sjcet-palai-alumni-association-sjcetpaan" },
      { label: "Image Gallery (Instagram)", href: "https://www.instagram.com/sjcet_palai/", external: true },
      { label: "Video Gallery (YouTube)", href: "https://www.youtube.com/user/SJCETPALAI/videos", external: true },
      { label: "Teachers Feedback Form", href: "https://forms.gle/L4B8UFeJNk4R1rte9", external: true },
      { label: "Students Feedback Form", href: "https://forms.gle/Yx3N4yTG5m3nQLR36", external: true },
      { label: "All Pages & Sitemap Index", href: "/directory" },
    ],
  },
  {
    heading: "Appraisal & Documents",
    items: [
      { label: "Full PDF & Document Vault", href: "/documents" },
      {
        label: "Self Appraisal — HOD (DOCX)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2020/12/HoD-2020.docx",
        isPdf: true,
      },
      {
        label: "Self Appraisal — Faculty (DOCX)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2021/03/Appraisal-360-1.docx",
        isPdf: true,
      },
      {
        label: "Self Appraisal — Staff (DOCX)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2020/12/Non-Teaching-Staff-2020.docx",
        isPdf: true,
      },
      {
        label: "360 Feedback Score Calculation (PDF)",
        href: "https://sjcetpalai.ac.in/wp-content/uploads/2021/03/AICTE-Pay-Revision-Kerala.16.2.211.pdf",
        isPdf: true,
      },
      { label: "AICTE Feedback", href: "https://www.aicte.gov.in/feedback/", external: true },
    ],
  },
];

export const MAIN_NAV_CATEGORIES: TopNavCategory[] = [
  {
    id: "about",
    label: "About",
    columns: [
      {
        heading: "Institution",
        items: [
          { label: "SJCET Overview", href: "/sjcet-overview" },
          { label: "Leadership", href: "/leadership" },
          { label: "Governing Body", href: "/governing-body" },
          { label: "Telephone Directory", href: "/telephone-directory" },
          { label: "Location & Campus Layout", href: "/sjcet-palai-location" },
          { label: "Careers @ SJCET", href: "/careers-sjcet-palai" },
        ],
      },
      {
        heading: "Statutory Orders & Alumni",
        items: [
          {
            label: "Governing Body Notification (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/05/Notification-4-Governing-Body-2024_22-02-2025.pdf",
            isPdf: true,
          },
          {
            label: "Academic Council Order (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/01/01.-204-Order_Academic-Council_28-10-2024.pdf",
            isPdf: true,
          },
          {
            label: "Board of Studies — All Depts (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/02/00.-Board-of-Studies_All-Departments.pdf",
            isPdf: true,
          },
          {
            label: "SJCET Organogram (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/SJCET-Organogram-1.pdf",
            isPdf: true,
          },
          { label: "SJCETPAAN Alumni Association", href: "/sjcet-palai-alumni-association-sjcetpaan" },
          { label: "Alumni Mentorship Portal", href: "https://alumni.sjcetpalai.ac.in/", external: true },
        ],
      },
    ],
  },
  {
    id: "academics",
    label: "Academics",
    columns: [
      {
        heading: "Curriculum & Teaching",
        items: [
          { label: "Academic Calendar — Autonomous", href: "/academic-calendar-autonomous" },
          { label: "Regulation, Curriculum & Syllabus (Autonomous)", href: "/curriculum-autonomous" },
          { label: "Curriculum & Syllabus — KTU", href: "/curriculum" },
          { label: "Research Division", href: "/research" },
          { label: "Library & Information", href: "/library-and-information-division" },
          { label: "Workshops & Seminars", href: "/workshops-seminars" },
          { label: "Mentoring & Advising", href: "/mentoring-and-advising" },
        ],
      },
      {
        heading: "Engineering Departments",
        items: [
          { label: "AI & Data Science (B.Tech)", href: "/adhome" },
          { label: "Civil Engineering (B.Tech · M.Tech)", href: "/cehome" },
          { label: "Computer Science & Engg (B.Tech · M.Tech · PhD)", href: "/csehome" },
          { label: "CSE — Cyber Security (B.Tech)", href: "/cyhome" },
          { label: "CSE — Artificial Intelligence (B.Tech)", href: "/aihome" },
          { label: "Electronics & Communication (B.Tech · M.Tech · PhD)", href: "/ecehome" },
          { label: "Electronics & Computer Engg (B.Tech)", href: "/eshome" },
          { label: "Electrical & Electronics (B.Tech · PhD)", href: "/eeehome" },
          { label: "Mechanical Engineering (B.Tech · M.Tech · PhD)", href: "/mehome" },
        ],
      },
      {
        heading: "PG, Science & Centres",
        items: [
          { label: "Computer Applications (MCA · Int. MCA · PhD)", href: "/mcahome" },
          { label: "Business School (MBA · PhD)", href: "/mbahome" },
          { label: "Science & Humanities", href: "/shhome" },
          { label: "Physical Education", href: "/pehome" },
          { label: "Software Development Center", href: "/sdc" },
          { label: "IEDC Startup Bootcamp", href: "https://iedc.sjcetpalai.ac.in/", external: true },
          { label: "SIIF Technology Incubator", href: "https://siifincubator.org/", external: true },
        ],
      },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    columns: [
      {
        heading: "Get Started",
        items: [
          { label: "Admission Overview & Seat Intake", href: "/admission-overview" },
          { label: "Scholarships & Fee Structure", href: "/sjcet-palai-scholarships" },
          { label: "Prospectus & Brochures", href: "/brochures" },
          { label: "Admission Portal — Apply Now", href: "https://sjcetpalai.ac.in/admissionportal/", external: true },
          { label: "KEAM Entrance Coaching 2027", href: "https://training.sjcetpalai.ac.in/", external: true },
        ],
      },
      {
        heading: "Undergraduate",
        items: [
          { label: "B.Tech Admission (9 Branches)", href: "/b-tech-admission" },
          { label: "B.Tech Lateral Entry", href: "/b-tech-admission-lateral-entry" },
          { label: "B.Tech Working Professionals", href: "/b-tech-working-professionals" },
        ],
      },
      {
        heading: "Postgraduate & Research",
        items: [
          { label: "M.Tech Admission", href: "/m-tech-admission" },
          { label: "MBA Admission (2026–2028)", href: "/mba-admission" },
          { label: "MCA Admission", href: "/mca-admission" },
          { label: "MCA Integrated (5-Year)", href: "/mca-integrated-admission" },
          { label: "Ph.D. Programmes", href: "/phdprogramme" },
        ],
      },
    ],
  },
  {
    id: "programmes",
    label: "Programmes Offered",
    columns: [
      {
        heading: "UG — B.Tech Programmes",
        items: [
          { label: "Artificial Intelligence & Data Science", href: "/adhome" },
          { label: "Civil Engineering", href: "/cehome" },
          { label: "Computer Science & Engineering", href: "/csehome" },
          { label: "CSE (Cyber Security)", href: "/cyhome" },
          { label: "CSE (Artificial Intelligence)", href: "/aihome" },
          { label: "Electronics & Communication Engg", href: "/ecehome" },
          { label: "Electronics & Computer Engg", href: "/eshome" },
          { label: "Electrical & Electronics Engg", href: "/eeehome" },
          { label: "Mechanical Engineering", href: "/mehome" },
        ],
      },
      {
        heading: "PG — M.Tech, MBA & MCA",
        items: [
          { label: "M.Tech Advanced Manufacturing & Production", href: "/mehome" },
          { label: "M.Tech Computer Science & Engineering", href: "/csehome" },
          { label: "M.Tech Structural Engg & Construction Mgmt", href: "/cehome" },
          { label: "M.Tech VLSI and Embedded Systems", href: "/ecehome" },
          { label: "Master of Business Administration (MBA)", href: "/mbahome" },
          { label: "Master of Computer Applications (MCA)", href: "/mcahome" },
          { label: "Integrated MCA (5-Year)", href: "/mcahome" },
        ],
      },
      {
        heading: "Doctoral — PhD Research",
        items: [
          { label: "PhD in Computer Science & Engineering", href: "/csehome" },
          { label: "PhD in Electronics & Communication", href: "/ecehome" },
          { label: "PhD in Electrical & Electronics", href: "/eeehome" },
          { label: "PhD in Mechanical Engineering", href: "/mehome" },
          { label: "PhD in Management", href: "/mbahome" },
          { label: "PhD in Computer Applications", href: "/mcahome" },
        ],
      },
    ],
  },
  {
    id: "campus-life",
    label: "Campus Life",
    columns: [
      {
        heading: "Student Culture & Fests",
        items: [
          { label: "Student Affairs", href: "/student-affairs" },
          { label: "Asthra Tech Fest", href: "https://asthra.sjcet.in/", external: true },
          { label: "Sargam Cultural Fest", href: "/sargam" },
          { label: "TEDxSJCETPalai", href: "/tedxsjcetpalai" },
          { label: "Campus Events", href: "/campus-events" },
          { label: "Merit Day", href: "/merit-day" },
          { label: "Prathibha Puraskaram", href: "/prathibha-puraskaram" },
          { label: "Sports & Athletics", href: "/sports" },
          { label: "Heritage Museum", href: "/heritage-museum" },
        ],
      },
      {
        heading: "Societies & Service",
        items: [
          { label: "Professional Societies (IEEE, CSI, SAE, ISTE, ASME)", href: "/professional-societies" },
          { label: "Red Hat® Academy", href: "/sjcet-redhat-academy" },
          { label: "NCC (National Cadet Corps)", href: "/ncc-sjcet" },
          { label: "NSS (National Service Scheme)", href: "/nss-sjcet" },
          { label: "Women in Development Cell", href: "/women-development" },
          { label: "Karate Club", href: "/karate-club" },
          { label: "Catholic Students Movement", href: "/catholic-students-movement" },
        ],
      },
      {
        heading: "Campus Amenities",
        items: [
          { label: "College Library (65,000+ Vols)", href: "/library-and-information-division" },
          { label: "Residential Hostels (1,400+ Capacity)", href: "/residential-facilities" },
          { label: "27 Campus Bus Routes", href: "/transportation-facility" },
          { label: "Banking, ATM & Postal", href: "/bank-atm-and-postal-services" },
          { label: "Medicare & Hospital MoU", href: "/medicare-sjcet" },
          { label: "Student Counseling", href: "/student-counseling" },
        ],
      },
      {
        heading: "Conferences, FDP & Societies",
        items: [
          { label: "International Symposium", href: "/international-symposium" },
          { label: "Faculty Development Programme (FDP)", href: "/fdp" },
          { label: "RAEREST Conference", href: "/raerest" },
          { label: "ACM Student Chapter", href: "/acm" },
        ],
      },
    ],
  },
  {
    id: "placements",
    label: "Placements",
    columns: [
      {
        heading: "Career Launchpad",
        items: [
          { label: "Placement Cell Overview (486+ Offers)", href: "/sjcet-palai-placement" },
          {
            label: "Placed Students 2025–26 Batch (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2026/04/Placement-2025-26-batch-Details-17-04-26.pdf",
            isPdf: true,
          },
          {
            label: "All Recruiters Directory (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2024/05/Company-Logo-of-Recruiters-2024.pdf",
            isPdf: true,
          },
          {
            label: "Higher Studies Details 2024–25 (PDF)",
            href: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/NBA-Higher-Studies-2023-2025-2025.pdf",
            isPdf: true,
          },
        ],
      },
      {
        heading: "Industry & Innovation",
        items: [
          { label: "Industrial Consultancy", href: "/sjcet-industrial-consultancy" },
          { label: "Software Development Center", href: "/sdc" },
          { label: "SIIF Incubator", href: "https://siifincubator.org/", external: true },
          { label: "IEDC @ SJCET", href: "https://iedc.sjcetpalai.ac.in/", external: true },
          { label: "Student Verification", href: "/student-verification" },
        ],
      },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    columns: [
      {
        heading: "Share Your Feedback",
        items: [
          { label: "Student Feedback Form", href: "https://forms.gle/Yx3N4yTG5m3nQLR36", external: true },
          { label: "Faculty Feedback Form", href: "https://forms.gle/L4B8UFeJNk4R1rte9", external: true },
          { label: "Programme Exit Survey", href: "/programme-exit-survey" },
          { label: "Feedback System", href: "/feedback-system" },
          { label: "Feedback System — NAAC 1.4", href: "/1-4-feedback-system" },
        ],
      },
      {
        heading: "Reports & Actions",
        items: [
          {
            label: "Sample Feedback Form — Infrastructure (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/22SampFrm_Infra_Sign.pdf",
            isPdf: true,
          },
          {
            label: "Filled-in Feedback Forms (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/FilledInForm_indextoweb.pdf",
            isPdf: true,
          },
          {
            label: "Feedback Action Taken Report (PDF)",
            href: "https://web.sjcetpalai.ac.in/wp-content/uploads/2023/06/C1/1.4/1.4.1/actiontaken_Indextoweb.pdf",
            isPdf: true,
          },
        ],
      },
    ],
  },
  {
    id: "alumni",
    label: "Alumni",
    columns: [
      {
        heading: "SJCETPAAN Network",
        items: [
          { label: "SJCETPAAN Alumni Association", href: "/sjcet-palai-alumni-association-sjcetpaan" },
          { label: "Alumni Registration", href: "https://alumni.sjcetpalai.ac.in/alumni/register", external: true },
          { label: "Alumni Mentorship Portal", href: "https://alumni.sjcetpalai.ac.in/", external: true },
          { label: "Alumni Engagement — NAAC 5.4", href: "/5-4-alumni-engagement" },
          { label: "SJCET Alumni", href: "/sjcet-alumni" },
        ],
      },
      {
        heading: "Departments & News",
        items: [
          { label: "CSE Alumni Corner", href: "/cse-alumni-corner" },
          { label: "ECE Alumni", href: "/ece-alumni" },
          { label: "SJCET Newsletters", href: "/sjcet-newsletters" },
        ],
      },
    ],
  },
  {
    id: "exams-quality",
    label: "Exams & Quality",
    columns: [
      {
        heading: "Autonomous Examinations",
        items: [
          { label: "Controller of Examinations", href: "/exam-controller" },
          { label: "Exam Calendar", href: "/exam-calendar" },
          { label: "Exam Notifications", href: "/exams" },
          { label: "Series Exam Schedules", href: "/series-exam" },
          { label: "End Semester Timetables", href: "/exam-timetable" },
          { label: "Examination Results", href: "/results" },
          { label: "Candidate Instructions & Forms", href: "/instructions" },
          { label: "Certificate Verification", href: "https://exam.sjcet.etlab.app/certificate-verification", external: true },
        ],
      },
      {
        heading: "Quality & Accreditations",
        items: [
          { label: "IQAC", href: "/iqac" },
          { label: "NBA Accreditation", href: "/nba-2" },
          { label: "NAAC Accreditation (Grade A)", href: "/naac" },
          { label: "NIRF Rankings", href: "/nirf" },
          { label: "KIRF Rankings", href: "/kirf" },
          { label: "ISO 9001 & 14001", href: "/iso" },
          { label: "Institutional Committees", href: "/sjcet-committee" },
          { label: "Policy Documents & Disclosures", href: "/policy-documents" },
        ],
      },
      {
        heading: "Feedback & Archives",
        items: [
          { label: "Full PDF & Disclosures Vault", href: "/documents" },
          { label: "Complete Site Directory (All Pages & Flipbooks)", href: "/directory" },
          { label: "Programme Exit Survey", href: "/programme-exit-survey" },
          { label: "Student Feedback Form", href: "https://forms.gle/Yx3N4yTG5m3nQLR36", external: true },
          { label: "Faculty Feedback Form", href: "https://forms.gle/L4B8UFeJNk4R1rte9", external: true },
        ],
      },
    ],
  },
];


