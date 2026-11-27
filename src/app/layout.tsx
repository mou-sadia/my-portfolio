import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sadia Khandaker Moumita | Software Developer Portfolio",
  applicationName: "Sadia Moumita Portfolio",
  creator: "Sadia Khandaker Moumita",
  description: "Portfolio of Sadia Khandaker Moumita, a Computer Science and Engineering student at AIUB, featuring web development projects, technical skills, education, and experience.",
  keywords: ["Sadia Khandaker Moumita", "software engineering student", "web development portfolio", "AIUB", "Dhaka"],
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "Sadia Khandaker Moumita Portfolio",
    title: "Sadia Khandaker Moumita | Software Developer Portfolio",
    description: "Explore Sadia Khandaker Moumita's web development projects, technical skills, education, and experience.",
  },
  twitter: {
    card: "summary",
    title: "Sadia Khandaker Moumita | Software Developer Portfolio",
    description: "Explore Sadia Khandaker Moumita's web development projects, technical skills, education, and experience.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}