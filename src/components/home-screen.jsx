"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "./styles.css";
import { NavBar } from "./nav";
import Skills from "./skills";
import ContactForm from "./contact";
import About from "./about";
import Projects from "./projects";
import Experience from "./experience";
import Bookshelf from "./bookshelf";
import Blog from "./blogs";

function CopyrightYear() {
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}

export function HomeScreen() {
  return (
    <>
      <NavBar />
      <main>
        <About />
        <hr className="section-divider" aria-hidden="true" />
        <Projects />
        <Experience />
        <Skills />
        <ContactForm />
        <Bookshelf />
        <Blog />
      </main>
      <footer className="wrap site-footer">
        <p>© <CopyrightYear /> Vani Ramesh. All rights reserved.</p>
        <a href="#about">Back to top <ArrowUp size={16} /></a>
      </footer>
    </>
  );
}
