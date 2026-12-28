import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useIntersectionObserver } from "@/lib/useIntersectionObserver";
import {
  BriefcaseBusinessIcon,
  ChevronDown,
  FuelIcon,
  LineChart,
  Recycle,
  ShoppingCart,
  Sun,
} from "lucide-react";

export default function Experience() {
  const controls = useAnimation();
  const [ref, inView] = useIntersectionObserver();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const jobVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className="py-12 md:py-24 lg:py-32 mx-10 text-white"
      id="experience"
    >
      <motion.h2
        variants={headerVariants}
        className="text-3xl text-center font-bold tracking-tighter sm:text-4xl md:text-5xl"
      >
        Work Experience
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-10">
        <Job
          variants={jobVariants}
          icon={<LineChart />}
          color="bg-blue-500"
          timePeriod="Jan 2026"
          jobTitle="Software Intern"
          company="Five Rings"
          description="Implementing trading system enhancements, using C++."
        />
        <Job
          variants={jobVariants}
          icon={<ShoppingCart />}
          color="bg-yellow-200"
          timePeriod="May 2025 - Aug 2025"
          jobTitle="AI/ML Intern"
          company="Amazon"
          description="Implemented LLM inference model in OpenRTB bidding system, designing large-scale A/B tests and using distributed compute to analyze large datasets."
        />
        <Job
          variants={jobVariants}
          icon={<FuelIcon />}
          color="bg-pink-300"
          timePeriod="Jan 2025 - May 2025"
          jobTitle="Data Engineering Intern"
          company="Ameren"
          description="Worked with Databricks and AWS to streamline data processing pipelines."
        />
        <Job
          variants={jobVariants}
          icon={<Recycle />}
          color="bg-violet-300"
          timePeriod="July 2024 - September 2024"
          jobTitle="Full-Stack Intern"
          company="Ensaras"
          description="Created complex visualizations with Grafana, developed web dashboards and APIs, and utilized CI/CD pipelines to ensure a smooth deployment process."
        />
        <Job
          variants={jobVariants}
          icon={<Sun />}
          color="bg-cyan-300"
          timePeriod="May 2024 - July 2024"
          jobTitle="SWE Intern"
          company="California ISO"
          description="Created Python scripts to interact with various APIs, developing real-time responsiveness to critical power grid issues."
        />
        <Job
          variants={jobVariants}
          icon={<BriefcaseBusinessIcon />}
          color="bg-emerald-300"
          timePeriod="June 2023 - May 2024"
          jobTitle="Software Intern"
          company="Versogen"
          description="Developed a database system and a proprietary web dashboard that streamlined hundreds of hours of data collection and plotting, deployed it on a Linux server."
        />
      </div>
    </motion.section>
  );
}

function Job({ variants, ...props }) {
  return (
    <motion.div variants={variants} className="relative mb-6 sm:mb-0">
      <div className="flex items-center text-black">
        <div
          className={`z-10 flex items-center justify-center w-10 h-10 ${props.color} rounded-full ring-1 ring-black shrink-0 transition-transform duration-300 ease-in-out hover:-translate-y-2`}
        >
          {props.icon}
        </div>
        <div className="sm:flex w-full bg-gray-200 h-0.5"></div>
      </div>
      <details className="group mt-3 text-center sm:text-left">
        <summary className="block cursor-pointer list-none rounded-sm focus-visible:outline-offset-4 focus-visible:outline-indigo-300 [&::-webkit-details-marker]:hidden">
          <h3 className="flex items-center gap-2 pl-7 text-lg font-semibold group-hover:text-indigo-200 sm:pl-0">
            <span className="flex-1">
              {props.jobTitle} @ {props.company}
              <time className="block mt-1 text-sm font-normal text-gray-300">
                {props.timePeriod}
              </time>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-indigo-300 motion-safe:transition-transform group-open:rotate-180"
            />
          </h3>
        </summary>
        <p className="mt-2 text-base font-normal sm:pr-8">{props.description}</p>
      </details>
    </motion.div>
  );
}
