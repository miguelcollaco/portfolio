import Reveal from "./Reveal";
import Now from "./Now";
import Setup from "./Setup";

const inlineLink =
  "text-foreground underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary";

export default function About() {
  return (
    <section id="about" className="bg-secondary/60 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10">
          <h2 className="section-title">The rest of me</h2>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              The oldest project on my GitHub is{" "}
              <a
                href="https://github.com/miguelcollaco/FiveM-Simple-IP-Lock"
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                a small IP lock for FiveM servers
              </a>
              . I published it in 2021, a year before I started my degree. After that came
              Discord bot libraries, a lot of web apps, and eventually a thesis. That
              little script still has more stars than anything I&apos;ve made since.
            </p>
            <p>
              What hooks me hasn&apos;t changed: how something works under the hood, and
              what happens when it breaks. It&apos;s why I picked the security minor, and
              why I like distributed systems, where the network and the clocks are both
              out to get you.
            </p>
            <p>
              At my desk I also run a 3D printer. It scratches the same itch as software:
              you design something, hit run, and find out how wrong your assumptions were.
              The difference is that you can hold the result.
            </p>
            <p>
              Away from it, I volunteer with Refood, which rescues surplus food and gets it to
              people who need it. The rest is the gym, movies, music and games.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Now />
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <Setup />
        </Reveal>
      </div>
    </section>
  );
}
