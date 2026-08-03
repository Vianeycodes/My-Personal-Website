import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MouseGlow } from "@/components/MouseGlow";

export const metadata: Metadata = {
  title: { default: "Vianey Jimenez | Software Engineer", template: "%s | Vianey Jimenez" },
  description: "Computer Science student and AI/full-stack developer building thoughtful software, modern websites, and intelligent applications.",
  keywords: ["Vianey Jimenez", "software engineer", "web developer", "AI developer", "computer science", "portfolio"],
  openGraph: {
    title: "Vianey Jimenez | Software Engineer",
    description: "Turning ideas into software.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MouseGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
