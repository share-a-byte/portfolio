import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projects } from "@/lib/project_constants";
import Modal from "./modal";

const categories = ["All", "Environment", "Finance", "Other"];

const badgeColors = {
  emerald: "bg-emerald-400",
  fuchsia: "bg-fuchsia-400",
  indigo: "bg-indigo-400",
};

export default function Projects() {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [project, setProject] = useState(null);
  const matches = projects.filter(item => active === "All" || item.category === active);
  const visible = expanded || active !== "All" ? matches : matches.slice(0, 3);

  return (
    <section className="wrap section projects" id="projects">
      <div className="project-header">
        <h2 className="display">Selected <em>projects</em></h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map(category => (
            <button
              key={category} aria-pressed={active === category}
              onClick={() => { setActive(category); setExpanded(false); }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {visible.map(item => (
          <button className="project" key={item.title} onClick={() => setProject(item)} aria-haspopup="dialog">
            <span className="project-image">
              <Image src={item.image} alt="" fill sizes="(max-width: 700px) 95vw, (max-width: 1050px) 45vw, 380px" />
            </span>
            <span aria-hidden="true" className={`project-badge ${badgeColors[item.color]}`}>
              {item.icon}
            </span>
            <span className="project-name">{item.title} <ArrowUpRight size={21} /></span>
            <span className="project-description">{item.description}</span>
          </button>
        ))}
      </div>
      {active === "All" && matches.length > 3 && (
        <div className="text-center mt-10">
          <button className="pill" aria-expanded={expanded} onClick={() => {
            if (expanded) document.getElementById("projects")?.scrollIntoView();
            setExpanded(!expanded);
          }}>
            {expanded ? "Show fewer projects" : `View all ${matches.length} projects`}
            <ChevronDown size={18} className={expanded ? "rotate-180" : ""} />
          </button>
        </div>
      )}
      {project && <Modal content={project} onClose={() => setProject(null)} />}
    </section>
  );
}
