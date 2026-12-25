import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { CV } from "@/lib/site";

type Role = { title: string; period: string; summary: string };
type Place = { org: string; about: string; roles: Role[] };

// Grouped by place, most recent first. The CV has the full detail.
const places: Place[] = [
  {
    org: "Sky",
    about: "Summer internship",
    roles: [
      {
        title: "Software Engineering Intern",
        period: "Jul – Aug 2026",
        summary:
          "When a PS4 app crashed, someone had to dig through a slow crash portal and two other platforms by hand. I built a tool that pulls the data together and uses an LLM to suggest the likely cause and a fix, which took an investigation from about 15 minutes to 1. I also built a multi-agent Slack bot that sends a team of 8 their device KPIs every day.",
      },
    ],
  },
  {
    org: "In-Nova",
    about: "Non-profit tech consultancy run by students. I joined as a developer and kept getting handed bigger problems.",
    roles: [
      {
        title: "Chief Financial Officer",
        period: "Jun 2026 – now",
        summary:
          "Budgets, forecasts and cash flow. I'm still an engineer, so I also moved our project hosting to a VPS we run ourselves with Dokploy. We used to pay up to €50 a month for one website. Now 8 projects cost about €21.",
      },
      {
        title: "Projects Department Director",
        period: "Jun 2025 – Jun 2026",
        summary:
          "Led 30 developers and project managers across about 10 projects at a time, and represented them on the board.",
      },
      {
        title: "Developer & Project Manager",
        period: "Apr 2024 – Jun 2025",
        summary:
          "Built web and mobile apps with Next.js and React Native in teams of four, and was the person clients and developers both talked to.",
      },
    ],
  },
  {
    org: "Clearis",
    about: "Procurement software",
    roles: [
      {
        title: "Full-stack Developer Intern",
        period: "Feb – Jul 2025",
        summary:
          "Worked on a platform used by GALP: Vue.js interfaces, Node.js behind them, and a MongoDB query I took from up to 3 minutes to about 30 seconds.",
      },
    ],
  },
  {
    org: "NOVA FCT",
    about: "Computer Science and Engineering",
    roles: [
      {
        title: "MSc, minor in Systems and Software Security",
        period: "Sep 2025 – Jun 2027",
        summary: "Major in Programming Languages and Software Systems. Thesis on TLA+ specifications for REST APIs.",
      },
      {
        title: "BSc",
        period: "Sep 2022 – Jul 2025",
        summary: "Where I learnt the theory behind the things I was already building.",
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="journey" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="section-title">Where I&apos;ve worked and studied</h2>
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link shrink-0"
          >
            Full CV
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>

        {places.map((place) => (
          <Reveal
            key={place.org}
            className="grid gap-6 border-t py-8 md:grid-cols-[16rem_1fr] md:gap-12"
          >
            <div>
              <h3 className="text-2xl font-semibold">{place.org}</h3>
              <p className="mt-1 text-muted-foreground">{place.about}</p>
            </div>
            <ol className="space-y-7">
              {place.roles.map((role) => (
                <li key={role.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h4 className="text-lg font-medium">{role.title}</h4>
                    <p className="text-sm tabular-nums text-muted-foreground">{role.period}</p>
                  </div>
                  <p className="mt-1.5 max-w-2xl leading-relaxed text-muted-foreground">{role.summary}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
