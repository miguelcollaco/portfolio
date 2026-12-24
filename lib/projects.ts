export type Project = {
  slug: string;
  name: string;
  /** One line, shown under the name. */
  tagline: string;
  description: string;
  repo: string;
  live?: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "uptime-monitor",
    name: "Uptime Monitor",
    tagline: "Multi-region uptime checks on Cloudflare's free tier.",
    description:
      "Building a multi-region uptime monitor on Cloudflare's free tier, and the query that quietly used up most of its daily quota. Twice.",
    repo: "https://github.com/miguelcollaco/uptime-monitor",
    live: "https://uptime.miguelcollaco.com",
    tags: ["TypeScript", "Cloudflare Workers", "Durable Objects", "D1", "React"],
  },
  {
    slug: "watch-party-for-stremio",
    name: "Watch Party for Stremio",
    tagline: "Watch together, with no server and no account.",
    description:
      "How I keep video players in sync with no server: clocks that disagree, echoes, buffering, and fixing drift without anyone noticing.",
    repo: "https://github.com/miguelcollaco/watch-party-for-stremio",
    tags: ["JavaScript", "WebRTC", "Nostr", "Browser extension"],
  },
  {
    slug: "flip",
    name: "FLIP",
    tagline: "NOVA's student portal, minus the waiting.",
    description:
      "What I learned co-building a faster way into NOVA's student portal: fake logins, expired sessions and a cache that trusted too much.",
    repo: "https://github.com/miguelflor/FLIP",
    tags: ["Rust", "Tauri", "Vue.js", "TypeScript"],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
