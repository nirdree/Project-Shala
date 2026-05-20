import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ProjectShala | Final Year Project Marketplace",
  description: "ProjectShala is India’s student project marketplace for buying, selling and custom building final year projects.",
  openGraph: {
    title: "ProjectShala | Final Year Project Marketplace",
    description: "Browse student projects, sell your final year project or request a custom build with full handover.",
    type: "website",
    siteName: "ProjectShala",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
