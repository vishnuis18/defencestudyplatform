import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Veer Bharat (वीर भारत) — Defence Knowledge + Heroes Digital Library",
  description:
    "Interactive storybooks honoring India's bravehearts, armed forces directory, defence technology library, military history timeline, and high-yield exam preparation for CDS, NDA, AFCAT, CAPF, and Agniveer aspirants.",
  keywords: [
    "Veer Bharat",
    "Indian Army",
    "Indian Navy",
    "Indian Air Force",
    "Captain Vikram Batra",
    "Param Vir Chakra",
    "NDA preparation",
    "CDS exam",
    "AFCAT",
    "BrahMos",
    "Agni-V",
    "Kargil War",
    "Siachen Glacier"
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#070b12] text-[#f0f4f8] selection:bg-amber-500/30 selection:text-amber-200">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
