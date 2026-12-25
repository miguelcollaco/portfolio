import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { Github, LinkedIn } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { GITHUB, LINKEDIN, CV } from "@/lib/site";
import TileWall from "./TileWall";

import PHOTO from "@/public/photo.webp";

const iconLinks = [
  { label: "GitHub", href: GITHUB, icon: Github },
  { label: "LinkedIn", href: LINKEDIN, icon: LinkedIn },
];

export default function Hero() {
  return (
    <section id="hero" className="pt-36 pb-16 md:pt-32 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="reveal-load">
          <h1 className="text-5xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">
            Miguel Collaço
          </h1>
          <p className="mt-5 max-w-md text-xl leading-snug text-muted-foreground text-balance md:text-2xl">
            Software engineer in Lisbon. I build things, then find out how they break.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                See what I&apos;ve built
                <ArrowDown />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="hover:bg-secondary hover:text-foreground">
              <a href={CV} target="_blank" rel="noopener noreferrer">
                <FileText />
                View CV
              </a>
            </Button>
            <div className="flex items-center gap-1">
              {iconLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-10 rounded-md p-2.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
          <a href="#contact" className="text-link mt-6">
            Available for full-time roles and internships
          </a>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <TileWall>
            <Image
              src={PHOTO}
              alt="Miguel Collaço"
              preload
              sizes="(max-width: 1024px) 340px, 380px"
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-3/4 drop-shadow-[0_4px_12px_rgb(0_0_0/0.95)]"
            />
          </TileWall>
        </div>
      </div>
    </section>
  );
}
