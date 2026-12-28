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
  return (
    <section className="wrap section" id="experience">
      <h2 className="display text-center">Work <em>experience</em></h2>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <Job
          icon={<LineChart />}
          color="bg-blue-500"
          timePeriod="Jan 2026"
          jobTitle="Software Intern"
          company="Five Rings"
          description="Implementing trading system enhancements, using C++."
        />
        <Job
          icon={<ShoppingCart />}
          color="bg-yellow-200"
          timePeriod="May 2025 – Aug 2025"
          jobTitle="AI/ML Intern"
          company="Amazon"
          description="Implemented LLM inference model in OpenRTB bidding system, designing large-scale A/B tests and using distributed compute to analyze large datasets."
        />
        <Job
          icon={<FuelIcon />}
          color="bg-pink-300"
          timePeriod="Jan 2025 – May 2025"
          jobTitle="Data Engineering Intern"
          company="Ameren"
          description="Worked with Databricks and AWS to streamline data processing pipelines."
        />
        <Job
          icon={<Recycle />}
          color="bg-violet-300"
          timePeriod="July 2024 – September 2024"
          jobTitle="Full-Stack Intern"
          company="Ensaras"
          description="Created complex visualizations with Grafana, developed web dashboards and APIs, and utilized CI/CD pipelines to ensure a smooth deployment process."
        />
        <Job
          icon={<Sun />}
          color="bg-cyan-300"
          timePeriod="May 2024 – July 2024"
          jobTitle="SWE Intern"
          company="California ISO"
          description="Created Python scripts to interact with various APIs, developing real-time responsiveness to critical power grid issues."
        />
        <Job
          icon={<BriefcaseBusinessIcon />}
          color="bg-emerald-300"
          timePeriod="June 2023 – May 2024"
          jobTitle="Software Intern"
          company="Versogen"
          description="Developed a database system and a proprietary web dashboard that streamlined hundreds of hours of data collection and plotting, deployed it on a Linux server."
        />
      </div>
    </section>
  );
}

function Job({ icon, color, company, jobTitle, description, timePeriod }) {
  return (
    <details className="group text-center sm:text-left">
      <summary className="block cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
        <span className="flex items-center text-black" aria-hidden="true">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${color} motion-safe:transition-transform motion-safe:group-hover:-translate-y-1`}>
            {icon}
          </span>
          <span className="h-0.5 flex-1 bg-gray-200" />
        </span>
        <span className="mt-3 flex items-center gap-2 pl-7 sm:pl-0">
          <span className="flex-1 text-lg font-semibold group-hover:text-purple-200">
            {jobTitle} @ {company}
            <span className="mt-1 block text-sm font-normal text-gray-300">{timePeriod}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-purple-300 motion-safe:transition-transform group-open:rotate-180"
          />
        </span>
      </summary>
      <p className="mt-3 leading-relaxed text-zinc-300 sm:pr-7">{description}</p>
    </details>
  );
}
