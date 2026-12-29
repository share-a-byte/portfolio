import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

export function Dialog({ titleId, closeLabel, onClose, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref} className="site-dialog" aria-labelledby={titleId} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button className="round-link close-dialog" aria-label={closeLabel} onClick={onClose}><X size={20} /></button>
      <article>{children}</article>
    </dialog>
  );
}

export default function Modal({ onClose, content }) {
  return (
    <Dialog titleId="project-title" closeLabel="Close project" onClose={onClose}>
      <div className="relative aspect-video bg-black">
        <Image src={content.image} alt="" fill sizes="(max-width: 650px) 90vw, 600px" className="object-contain" />
      </div>
      <div className="p-6 sm:p-8">
        <p className="eyebrow">{content.category}</p>
        <h2 id="project-title" className="display mt-3">{content.title}</h2>
        <p className="mt-4 leading-relaxed text-zinc-300">{content.description} {content.accomplishments}</p>
        <p className="mt-4 text-sm text-purple-200">{content.tech}</p>
        {content.link !== "#" && (
          <a className="pill primary mt-6" href={content.link} target="_blank" rel="noopener noreferrer">
            View project <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </Dialog>
  );
}
