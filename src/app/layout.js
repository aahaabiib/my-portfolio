import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata = {
  title: "Ahsan Habib — Frontend Developer",
  description:
    "Ahsan Habib - Frontend Developer focused on building clean, responsive web applications with React and Next.js.",
  openGraph: {
    title: "Ahsan Habib — Frontend Developer",
    description:
      "Frontend developer based in Bangladesh. React, Next.js, Tailwind CSS.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
