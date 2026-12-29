import { DM_Sans, Unbounded } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], display: "swap" });
const headline = Unbounded({
  weight: "variable",
  subsets: ["latin"],
  variable: "--display",
});

export const metadata = {
  title: "Vani Ramesh",
  description: "Interested in building software for a more sustainable and inclusive world. Studied computer science at UIUC. Explore my projects, work experience, bookshelf, and writing.",
  icons: { icon: "/img/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.className} ${headline.variable}`}>{children}</body>
    </html>
  );
}
