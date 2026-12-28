import { useRef, useState } from "react";
import { UserRound, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const links = [
  ["about", "Home", HomeIcon],
  ["projects", "Projects", ProjectsIcon],
  ["experience", "Experience", ExperienceIcon],
  ["skills", "Skills", SkillIcon],
  ["contact", "Contact", ContactIcon],
  ["bookshelf", "About", UserRound],
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const [cursor, setCursor] = useState({ left: 0, width: 0, opacity: 0 });
  const reduceMotion = useReducedMotion();

  function highlight(event) {
    const link = event.currentTarget;
    setCursor({ left: link.offsetLeft, width: link.offsetWidth, opacity: 1 });
  }

  function hideCursor() {
    setCursor(previous => ({ ...previous, opacity: 0 }));
  }

  return (
    <header>
      <nav
        aria-label="Main"
        className="fixed left-1/2 top-5 z-50 hidden -translate-x-1/2 rounded-full border-2 border-black bg-white p-1 md:flex"
        onMouseLeave={hideCursor}
        onBlur={hideCursor}
      >
        {links.map(([id, label, Icon]) => (
          <a
            key={id}
            href={`#${id}`}
            onMouseEnter={highlight}
            onFocus={highlight}
            className="relative z-10 flex items-center gap-2 rounded-full px-3 py-3 text-sm text-white mix-blend-difference lg:px-5 lg:text-base"
          >
            {label} <Icon />
          </a>
        ))}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-1 rounded-full bg-black"
          initial={false}
          animate={cursor}
          transition={reduceMotion ? { duration: 0 } : undefined}
        />
      </nav>
      <div
        className="md:hidden"
        onKeyDown={event => {
          if (event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <button
          ref={toggle}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-links"
          onClick={() => setOpen(!open)}
          className="fixed right-5 top-5 z-50 rounded-full border-2 border-black bg-white p-2 text-black"
        >
          {open ? <X /> : <MenuIcon />}
        </button>
        <nav
          id="mobile-links"
          aria-label="Main"
          hidden={!open}
          className="fixed inset-0 z-40 overflow-auto bg-white p-5 pt-20 text-black"
        >
          {links.map(([id, label, Icon]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-end gap-4 py-2.5 text-lg"
            >
              {label} <Icon />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="#000000"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
      />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
      />
    </svg>
  );
}

function SkillIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z"
      />
    </svg>
  );
}

function ProjectsIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
      />
    </svg>
  );
}

function HomeIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819"
      />
    </svg>
  );
}

function ExperienceIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
      />
    </svg>
  );
}
