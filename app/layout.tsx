import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mudipalli Kiran Tej | Computer Science Engineer & Developer Portfolio",
  description:
    "Enterprise-grade developer portfolio for Mudipalli Kiran Tej. Computer Science undergraduate specializing in web application development, Python, JavaScript, and AI system integration.",
  keywords: [
    "Mudipalli Kiran Tej",
    "Kiran Tej",
    "Software Engineer Portfolio",
    "Computer Science Student",
    "Web Developer",
    "Python Developer",
    "Prompt Engineering",
    "VEMU Institute of Technology",
  ],
  authors: [{ name: "Mudipalli Kiran Tej" }],
  openGraph: {
    title: "Mudipalli Kiran Tej | Computer Science Engineer & Developer Portfolio",
    description: "Computer Science Undergraduate | Web Developer & AI Prompt Engineering Specialist.",
    url: "https://kiran92345.github.io",
    siteName: "Mudipalli Kiran Tej Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}>
      <body className="bg-bgDark text-textMain antialiased font-sans selection:bg-primary selection:text-bgDark">
        {children}
      </body>
    </html>
  );
}
