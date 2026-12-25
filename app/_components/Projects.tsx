import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import DriftDemo from "./DriftDemo";
import VoteDemo from "./VoteDemo";

type ProjectProps = {
  /** Its page under /projects, see lib/projects.ts. */
  slug: string;
  title: string;
  tagline: string;
  tech: string;
  links: { label: string; href: string }[];
  demo: ReactNode;
  children: ReactNode;
};

function Project({ slug, title, tagline, tech, links, demo, children }: ProjectProps) {
  return (
    <Reveal className="grid gap-8 border-t py-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
        <p className="mt-2 text-lg">{tagline}</p>
        <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
        <p className="mt-5 text-sm">
          <span className="text-muted-foreground">Built with </span>
          {tech}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <Link href={`/projects/${slug}`} aria-label={`Read the story of ${title}`} className="text-link">
            Read the story
            <ArrowRight className="size-4" />
          </Link>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {link.label}
              <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
      </div>
      {demo}
    </Reveal>
  );
}

function TimeChart() {
  return (
    <div className="self-center rounded-lg border bg-card p-5">
      <p className="text-sm text-muted-foreground">Time to check your schedule</p>
      {[
        { name: "Student portal", label: "2–5 min", seconds: 300, color: "bg-destructive/60" },
        { name: "FLIP", label: "about 5 s", seconds: 5, color: "bg-primary" },
      ].map((row) => (
        <div key={row.name} className="mt-5">
          <div className="flex items-baseline justify-between">
            <span className="font-medium">{row.name}</span>
            <span className="text-2xl font-semibold tabular-nums">{row.label}</span>
          </div>
          {/* Drawn to scale against the slowest check. */}
          <div
            aria-hidden
            className={`mt-2 h-7 rounded-xs ${row.color}`}
            style={{ width: `${(row.seconds / 300) * 100}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10">
          <h2 className="section-title">Things I&apos;ve built</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Three side projects. You can break the first two right here.
          </p>
        </Reveal>

        <Project
          slug="uptime-monitor"
          title="Uptime Monitor"
          tagline="It tells me when my sites go down, and stays quiet when they don't."
          tech="TypeScript, Cloudflare Workers, Durable Objects, D1 and React"
          links={[
            { label: "See it live", href: "https://uptime.miguelcollaco.com" },
            { label: "Code", href: "https://github.com/miguelcollaco/uptime-monitor" },
          ]}
          demo={<VoteDemo />}
        >
          <p>
            Every 5 minutes it checks my sites from Europe, the US and Asia-Pacific. One
            region having a bad network day shouldn&apos;t wake anyone up, so a check only
            fails when most regions agree, and a site is only down after two failed checks
            in a row.
          </p>
          <p>
            It all runs as one Worker on Cloudflare&apos;s free tier. The summary is built
            once per run and pushed to every open page over WebSockets, so more visitors
            never means more database reads.
          </p>
        </Project>

        <Project
          slug="watch-party-for-stremio"
          title="Watch Party for Stremio"
          tagline="Movie night with friends who aren't in the room."
          tech="JavaScript, WebRTC and Nostr"
          links={[{ label: "Code", href: "https://github.com/miguelcollaco/watch-party-for-stremio" }]}
          demo={<DriftDemo />}
        >
          <p>
            A browser extension that keeps playback, chat and voice in sync. Browsers talk
            directly to each other over WebRTC and find each other through public Nostr
            relays. There&apos;s no server to run and no account to make.
          </p>
          <p>
            The hard part is drift. Jumping to fix every small gap makes the video stutter,
            so the extension plays up to 5% faster or slower until everyone lines up, and
            only jumps when the gap is over 3 seconds. Stall your friend&apos;s player and
            watch it recover.
          </p>
        </Project>

        <Project
          slug="flip"
          title="FLIP"
          tagline="Checking my schedule took minutes. Now it takes 5 seconds."
          tech="Rust, Tauri, Vue.js and TypeScript"
          links={[{ label: "Code", href: "https://github.com/miguelflor/FLIP" }]}
          demo={<TimeChart />}
        >
          <p>
            A desktop app I co-built for NOVA students. It gets you straight
            to what you were looking for, and lets you search and download course files.
          </p>
          <p>
            I wrote the Rust session layer and extended the portal parser. Your password
            stays in the operating system&apos;s keyring, and when a session expires it
            logs you back in without you noticing.
          </p>
        </Project>
      </div>
    </section>
  );
}
