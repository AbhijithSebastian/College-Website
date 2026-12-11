import type { Metadata } from "next";

export const SITE_URL = "https://sjcetpalai.ac.in";
export const SITE_NAME = "SJCET Palai (Autonomous)";
export const SITE_OG_IMAGE =
  "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg";
export const SITE_OG_IMAGE_ALT = "SJCET Palai campus";

/**
 * Preview photo for a page, taken from the college website. Pages that are not
 * listed here use the site-wide campus photo.
 */
export const PAGE_OG_IMAGES: Record<
  string,
  { url: string; width: number; height: number; alt: string }
> = {
  "/adhome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/08/Machine-Learning-and-Deep-Learning-Lab-scaled.jpg",
    width: 2560,
    height: 1389,
    alt: "Machine Learning and Deep Learning Lab",
  },
  "/aihome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/06/Artificial-Intelligence-Data-Science-Lab-min.png",
    width: 1280,
    height: 960,
    alt: "Artificial Intelligence and Data Science Lab",
  },
  "/cehome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/CAD-Lab.jpg",
    width: 1280,
    height: 960,
    alt: "Civil Engineering CAD Lab",
  },
  "/csehome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/programing-lab.jpg",
    width: 1280,
    height: 589,
    alt: "CSE Programming Lab",
  },
  "/cyhome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/02/Cyber-Security-FDP.jpg",
    width: 1280,
    height: 960,
    alt: "Cyber Security faculty development programme",
  },
  "/ecehome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2018/12/vlsi.png",
    width: 602,
    height: 338,
    alt: "ECE VLSI Lab",
  },
  "/eeehome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/SJCET-EEE-2021-25-batch-min-scaled.jpg",
    width: 2560,
    height: 1244,
    alt: "EEE 2021-25 batch",
  },
  "/eshome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-04-24-at-12.02.41-PM.jpeg",
    width: 1600,
    height: 1066,
    alt: "Electronics and Computer Engineering department event",
  },
  "/mbahome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/11/MBA-students-and-faculty-members.jpg",
    width: 1379,
    height: 919,
    alt: "MBA students and faculty members",
  },
  "/mcahome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/12/MCA-Inaguration-2026.JPG-scaled.jpeg",
    width: 2560,
    height: 1440,
    alt: "MCA inauguration 2026",
  },
  "/mehome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/02/2.-Mechanical-Workshop-min-scaled.jpg",
    width: 2560,
    height: 1707,
    alt: "Mechanical Engineering workshop",
  },
  "/shhome": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2018/01/SJCET-Library1.jpg",
    width: 4928,
    height: 3280,
    alt: "Student reading in the SJCET central library",
  },
  "/admission-overview": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
    width: 1920,
    height: 883,
    alt: "SJCET Palai campus",
  },
  "/b-tech-admission": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/PHOTO-1802-X-1128.jpg",
    width: 1802,
    height: 1128,
    alt: "SJCET Palai campus",
  },
  "/m-tech-admission": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Research-Lab-I.jpg",
    width: 1280,
    height: 960,
    alt: "SJCET research lab",
  },
  "/mba-admission": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/11/MBA-students-and-faculty-members.jpg",
    width: 1379,
    height: 919,
    alt: "MBA students and faculty members",
  },
  "/mca-admission": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/07/MCA-Convocation.png",
    width: 1379,
    height: 920,
    alt: "MCA convocation",
  },
  "/phdprogramme": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Research-Lab-II.jpg",
    width: 1280,
    height: 960,
    alt: "SJCET research lab",
  },
  "/sjcet-palai-placement": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/03/Placement-2026.4.jpeg",
    width: 1600,
    height: 900,
    alt: "SJCET Palai students placed at Skyline Builders",
  },
  "/research": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Research-Lab-I.jpg",
    width: 1280,
    height: 960,
    alt: "SJCET research lab",
  },
  "/naac": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/06/DSC00526_1.jpg",
    width: 6000,
    height: 4000,
    alt: "SJCET Palai main building",
  },
  "/iqac": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/09/Ministers-Excellence-Award-2025-.jpg",
    width: 2560,
    height: 1920,
    alt: "SJCET Palai team at the Excellence Award 2025",
  },
  "/nirf": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2023/06/DSC07684.jpg",
    width: 6000,
    height: 3376,
    alt: "SJCET Palai campus from above",
  },
  "/sargam": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2025/02/20230419113109_IMG_5651-min-scaled.jpg",
    width: 2560,
    height: 1707,
    alt: "Students dance at the Sargam cultural festival",
  },
  "/tedxsjcetpalai": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2018/04/TEDxSJCETPalai-Team.jpg",
    width: 2048,
    height: 1033,
    alt: "TEDxSJCETPalai team",
  },
  "/sports": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2024/04/Basketball-boys.jpg",
    width: 1431,
    height: 771,
    alt: "SJCET Palai basketball team on the court",
  },
  "/campus-events": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2026/12/Merit-Day.JPG.jpeg",
    width: 1316,
    height: 877,
    alt: "SJCET Palai Merit Day 2026",
  },
  "/residential-facilities": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2022/10/stalphonsahostelnew.jpg",
    width: 1600,
    height: 798,
    alt: "St. Alphonsa hostel at SJCET Palai",
  },
  "/library-and-information-division": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2018/01/SJCET-Library2.jpg",
    width: 4787,
    height: 2992,
    alt: "Reading room of the SJCET central library",
  },
  "/transportation-facility": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2018/04/Bus1.jpg",
    width: 1024,
    height: 683,
    alt: "SJCET Palai campus buses",
  },
  "/nba-2": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2020/06/SJCET-Infosys.jpg",
    width: 400,
    height: 334,
    alt: "SJCET Palai NBA accreditation recruiters",
  },
  "/kirf": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/PHOTO-1802-X-1128.jpg",
    width: 1802,
    height: 1128,
    alt: "SJCET Palai campus",
  },
  "/iso": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
    width: 1920,
    height: 883,
    alt: "SJCET Palai campus",
  },
  "/medicare-sjcet": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2021/02/Medicare-min.jpg",
    width: 4317,
    height: 2698,
    alt: "Medicare hospital exterior",
  },
  "/bank-atm-and-postal-services": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
    width: 1920,
    height: 883,
    alt: "SJCET Palai campus",
  },
  "/sjcet-palai-location": {
    url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/PHOTO-1802-X-1128.jpg",
    width: 1802,
    height: 1128,
    alt: "SJCET Palai campus",
  },
};

type PageMetadataInput = {
  /** Page title, without the site suffix. */
  title: string;
  /** Short page description for search results and link previews. */
  description: string;
  /** Route path, starting with a slash, for example "/naac". */
  path: string;
};

/**
 * Title and description plus the Open Graph and Twitter fields that social
 * apps need. Without them, link previews fall back to the site-wide card in
 * the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const shareTitle = `${title} | ${SITE_NAME}`;
  const image = PAGE_OG_IMAGES[path] ?? {
    url: SITE_OG_IMAGE,
    width: 1200,
    height: 630,
    alt: SITE_OG_IMAGE_ALT,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}
