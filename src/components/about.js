import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

const fullName = "Vani Ramesh";

function ResumeLink() {
  return (
    <a className="pill primary resume-link" href="/resume" target="_blank" rel="noopener noreferrer" aria-label="View resume">
      <svg className="resume-ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="resume-circle" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" />
        </defs>
        <text fill="currentColor" textAnchor="middle">
          <textPath href="#resume-circle" startOffset="25%">VIEW RESUME</textPath>
          <textPath href="#resume-circle" startOffset="75%">VIEW RESUME</textPath>
        </text>
        <circle cx="8" cy="60" r="2.3" fill="currentColor" />
        <circle cx="112" cy="60" r="2.3" fill="currentColor" />
      </svg>
      <span>View resume</span>
      <ArrowUpRight size={18} className="resume-arrow" aria-hidden="true" />
    </a>
  );
}

export default function About() {
  return (
    <section id="about" className="hero">
      <div className="hero-inner">
        <div className="hero-art">
          <Image
            src="/img/vani.webp"
            alt="Vani Ramesh among pink flowers"
            width={1120}
            height={1120}
            sizes="(max-width: 960px) min(70vw, 410px), min(39vw, 540px)"
            quality={88}
            priority
          />
          <h1 className="display">
            {fullName.split(" ").map(word => (
              <span className="name-line" key={word}>
                {word}
                <span aria-hidden="true">{word}</span>
              </span>
            ))}
          </h1>
        </div>
        <div className="intro">
          <p className="hello">Hi there, I’m Vani! <span aria-hidden="true">👋🏽</span></p>
          <p className="bio">
            Interested in building software for a more sustainable and inclusive world.
            Studied computer science at <strong>UIUC</strong>.
          </p>
          <div className="hero-links">
            <ResumeLink />
            <a className="round-link" aria-label="LinkedIn" href="https://www.linkedin.com/in/vani-ramesh/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={19} />
            </a>
            <a className="round-link" aria-label="GitHub" href="https://github.com/share-a-byte" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
