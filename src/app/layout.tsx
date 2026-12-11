import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sjcetpalai.ac.in"),
  title: {
    default:
      "SJCET Palai — St. Joseph's College of Engineering and Technology, Palai (Autonomous)",
    template: "%s | SJCET Palai (Autonomous)",
  },
  description:
    "St. Joseph's College of Engineering and Technology, Palai (Autonomous) — NBA & NAAC Accredited Engineering, MCA, MBA & PhD programmes in Kerala. Silver Jubilee 2002–2027.",
  icons: {
    icon: "https://sjcetpalai.ac.in/wp-content/uploads/2021/12/android-icon-36x36-1.png",
  },
  openGraph: {
    type: "website",
    siteName: "SJCET Palai (Autonomous)",
    title: "SJCET Palai — St. Joseph's College of Engineering and Technology, Palai (Autonomous)",
    description:
      "NBA & NAAC Accredited Engineering, MCA, MBA & PhD programmes in Kerala. Silver Jubilee 2002–2027.",
    url: "https://sjcetpalai.ac.in",
    images: [
      {
        url: "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg",
        width: 1200,
        height: 630,
        alt: "SJCET Palai campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SJCET Palai — St. Joseph's College of Engineering and Technology, Palai (Autonomous)",
    description:
      "NBA & NAAC Accredited Engineering, MCA, MBA & PhD programmes in Kerala. Silver Jubilee 2002–2027.",
    images: ["https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1d1d1f] selection:bg-[#0071e3]/15 selection:text-[#0066cc]">
        {children}
      </body>
    </html>
  );
}
