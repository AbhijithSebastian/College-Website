import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
