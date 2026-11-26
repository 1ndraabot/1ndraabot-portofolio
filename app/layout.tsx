import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

// Font desain — docs/design-system.md §1.2. Anton selalu weight 400 (display),
// Inter variable (body). Variabel CSS-nya dipetakan di globals.css (@theme inline).
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Metadata sesuai PRD §4.1 F7, diturunkan dari data profil (single source of truth).
export const metadata: Metadata = {
  title: `Portofolio ${profile.nama}, ${profile.peran.toLowerCase()}`,
  description: profile.intro.utama,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-cream">
        {children}
      </body>
    </html>
  );
}
