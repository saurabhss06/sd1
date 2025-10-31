'use client';

import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from 'next-themes';
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins" 
});

export const metadata = {
  title: "Shreeja Digital Technology - Transforming Offline Businesses Into Online Success",
  description: "Professional web design and development services. We build custom websites and web applications that transform your offline business into online success.",
  keywords: "web design, web development, web applications, digital transformation, e-commerce, business websites",
  openGraph: {
    title: "Shreeja Digital Technology - Web Design & Development",
    description: "Transforming offline businesses into online success with custom digital solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LanguageProvider>
            <div className="min-h-screen bg-gradient-to-br from-white via-accent/30 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
              <Navbar />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
