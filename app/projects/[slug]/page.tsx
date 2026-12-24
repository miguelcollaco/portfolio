import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Github } from "@/components/icons";
import Footer from "../../_components/Footer";
import ThemeToggle from "../../_components/ThemeToggle";
import { NAME, SITE_URL, EMAIL } from "@/lib/site";
import { PROJECTS, getProject } from "@/lib/projects";
import UptimeMonitor from "../_posts/UptimeMonitor";
import WatchParty from "../_posts/WatchParty";
import Flip from "../_posts/Flip";

const POSTS: Record<string, ComponentType> = {
  "uptime-monitor": UptimeMonitor,
  "watch-party-for-stremio": WatchParty,
  flip: Flip,
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const { name, description, tags } = project;
  const title = `${name} | ${NAME}`;
  return {
    title,
    description,
    keywords: [name, ...tags],
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description,
      url: `/projects/${slug}`,
      siteName: NAME,
      locale: "en_US",
      type: "article",
      authors: [SITE_URL],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const metaLink =
  "group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary";

export default async function ProjectPost({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const Post = POSTS[slug];
  if (!project || !Post) notFound();

  const others = PROJECTS.filter((p) => p.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name}: ${project.tagline}`,
    description: project.description,
    url: `${SITE_URL}/projects/${slug}`,
    mainEntityOfPage: `${SITE_URL}/projects/${slug}`,
    image: `${SITE_URL}/projects/${slug}/opengraph-image`,
    author: { "@type": "Person", name: NAME, url: SITE_URL },
    keywords: project.tags.join(", "),
    about: {
      "@type": "SoftwareSourceCode",
      name: project.name,
      codeRepository: project.repo,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Home" className="font-mono text-base font-semibold">
          <span className="text-primary">~/</span>mc
        </Link>
        <ThemeToggle />
      </header>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-2xl flex-1 px-6 pt-10 pb-20 outline-none">
        <article>
          <header className="mb-12">
            <Link href="/#projects" className={metaLink}>
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
              all projects
            </Link>
            <h1 className="mt-10 text-3xl font-bold tracking-tight md:text-4xl">{project.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className={metaLink}>
                <Github className="size-4" />
                source code
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={metaLink}>
                  see it live
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
          </header>

          <div className="post">
            <Post />
          </div>

          <ul aria-label="Technologies" className="mt-12 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="skill-badge px-2.5 py-1 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </article>

        <aside className="mt-16 border-t pt-10">
          <p className="leading-relaxed text-muted-foreground">
            I&apos;m available for work, full-time or as an intern, so if
            this is the kind of problem you have,{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              write to me
            </a>
            .
          </p>

          <h2 className="mt-12 font-mono text-sm text-muted-foreground">more projects</h2>
          <ul className="mt-4 space-y-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <span>
                    <span className="block font-medium">{p.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.tagline}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
