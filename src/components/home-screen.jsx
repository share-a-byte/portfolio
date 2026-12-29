"use client";

import { useEffect, useState } from "react";
import { inView } from "framer-motion";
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

function revealSection({ target: section }) {
  const items = section.querySelectorAll(".project, details, .skill-groups > div");
  const heading = section.querySelector(".project-header, h2");

  function reveal(element, transform, delay = 0) {
    element.animate(
      [{ opacity: 0, transform }, { opacity: 1, transform: "none" }],
      { duration: 600, delay, easing: "ease-out", fill: "backwards" }
    );
  }

  if (!items.length) {
    reveal(section, "translateY(24px)");
    return;
  }

  reveal(heading, "translateY(-20px)");
  const slide = section.id === "projects" ? "translateX(-30px)" : "translateY(30px)";
  items.forEach((item, index) => reveal(item, slide, 120 + index * 120));
}

export function HomeScreen() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    return inView("main > section:not(#about)", revealSection);
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <About />
        <hr className="section-divider" aria-hidden="true" />
        <Projects />
        <Experience />
        <Bookshelf />
        <Blog />
        <Skills />
        <ContactForm />
      </main>
      <footer className="wrap site-footer">
        <p>© <CopyrightYear /> Vani Ramesh. All rights reserved.</p>
        <a href="#about">Back to top <ArrowUp size={16} /></a>
      </footer>
    </>
  );
}
