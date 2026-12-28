import { ArrowUpRight } from "lucide-react";

export default function GraphicsDemo({ title, explanation, path }) {
  return (
    <section>
      <iframe
        className="w-full rounded-2xl border border-white/10 bg-black aspect-square"
        src={path} title={title} loading="lazy"
      />
      <h2 className="mt-5 mb-2 text-xl font-semibold">
        <a className="inline-flex items-center gap-2 hover:text-purple-200" href={path} target="_blank" rel="noopener noreferrer">
          {title} <ArrowUpRight size={19} />
        </a>
      </h2>
      <p className="leading-relaxed text-zinc-300">{explanation}</p>
    </section>
  );
}
