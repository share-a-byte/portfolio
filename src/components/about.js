import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

function Star({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20 0C22 15 25 18 40 20C25 22 22 25 20 40C18 25 15 22 0 20C15 18 18 15 20 0Z" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="hero">
      <div className="wrap hero-inner">
        <div className="intro">
          <h1 className="display">Vani <em>Ramesh</em></h1>
          <p className="hello">Hi there, I’m Vani! <span aria-hidden="true">👋🏽</span></p>
          <p className="bio">
            I’m a computer science student at <strong>UIUC</strong> building software
            for a more sustainable and inclusive world.
          </p>
          <div className="hero-links">
            <a className="pill primary" href="/resume" target="_blank" rel="noopener noreferrer">
              View résumé <ArrowUpRight size={18} />
            </a>
            <a className="round-link" aria-label="LinkedIn" href="https://www.linkedin.com/in/vani-ramesh/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={19} />
            </a>
            <a className="round-link" aria-label="GitHub" href="https://github.com/share-a-byte" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image src="/projects/me.jpg" alt="Vani Ramesh" priority width={640} height={640} sizes="(max-width: 720px) 200px, 340px" />
        </div>
      </div>
    </section>
  );
}
