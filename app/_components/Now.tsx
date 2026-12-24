import { ArrowUpRight } from "lucide-react";

// Update by hand. Keep entries short and in the present tense.
const now: { title: string; href?: string; text: string }[] = [
  {
    title: "Writing a thesis",
    text: "I watch how a REST API behaves, infer the rules it seems to follow, and turn them into TLA+ specifications that a model checker can try to break.",
  },
  {
    title: "Keeping In-Nova's books",
    href: "https://innova.pt",
    text: "I'm CFO of the student consultancy where I started as a developer.",
  },
  {
    title: "Learning CAD",
    text: "In Fusion 360, so I can print my own designs instead of other people's.",
  },
];

export default function Now() {
  return (
    <div id="now" className="scroll-mt-28 rounded-lg border bg-card p-6 md:p-7">
      <h3 className="text-xl font-semibold">What I&apos;m up to now</h3>
      <dl className="mt-5 space-y-5">
        {now.map((item) => (
          <div key={item.title}>
            <dt className="font-medium">
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link text-foreground">
                  {item.title}
                  <ArrowUpRight className="size-4" />
                </a>
              ) : (
                item.title
              )}
            </dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
