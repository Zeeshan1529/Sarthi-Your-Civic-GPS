import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sarthi - Your Civic GPS | Step-by-Step Indian Govt Guides",
  description: "Navigate complex Indian government processes (PAN Card, Aadhaar, Passport, Voter ID) with turn-by-turn guidance, checklists, and direct tracking.",
  keywords: ["Aadhaar update", "PAN Card application", "Passport India", "DigiLocker setup", "Voter registration", "Govt services India", "Civic GPS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased text-gray-200 bg-brand-dark min-h-screen flex flex-col`}
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

