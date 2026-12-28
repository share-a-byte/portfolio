import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GraphicsDemo from "@/components/graphicsdemo";

const demos = [
  {
    title: "GPU animation", path: "/graphics_demo/gpu_jitter/index.html",
    explanation: "I built a 2D model and moved the animation calculations from the CPU to parallel operations on the GPU.",
  },
  {
    title: "Orbits", path: "/graphics_demo/orbits/orbits.html",
    explanation: "A solar system simulation that uses matrix transformations to model orbits and rotation.",
  },
  {
    title: "Terrain textures", path: "/graphics_demo/textures/textures.html",
    explanation: "I generated a synthetic 3D dataset and mapped one-dimensional data onto the surface.",
  },
  {
    title: "Driving in 3D", path: "/graphics_demo/drive/drive.html",
    explanation: "An interactive scene with a moving camera and real-time lighting.",
  },
  {
    title: "3D models", path: "/graphics_demo/obj/test.html",
    explanation: "A custom parser for loading 3D geometry from different file formats.",
  },
];

export default function Graphics() {
  return (
    <main className="subpage">
      <div className="wrap">
        <Link className="back-link" href="/#projects"><ArrowLeft size={17} /> Back to projects</Link>
        <h1 className="display">Graphics <em>projects</em></h1>
        <p className="mt-5 mb-12 max-w-xl text-lg leading-relaxed text-zinc-300">
          I built a rendering pipeline from scratch in WebGL2 to explore how the GPU turns data into interactive scenes.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {demos.map(demo => <li key={demo.path}><GraphicsDemo {...demo} /></li>)}
        </ul>
      </div>
    </main>
  );
}
