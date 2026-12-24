import { NAME, EMAIL, GITHUB, LINKEDIN, CV } from "@/lib/site";

const links = [
  { label: "GitHub", href: GITHUB, external: true },
  { label: "LinkedIn", href: LINKEDIN, external: true },
  { label: "Email", href: `mailto:${EMAIL}`, external: false },
  { label: "CV", href: CV, external: true },
];

// CC BY-SA 4.0 asks for the author, the source and a note that they were changed.
// The two camellia tiles are public domain and need no credit.
const tilePhotos = [
  { author: "LightWord", href: "https://commons.wikimedia.org/wiki/File:Azulejos_Gra%C3%A7a_Lisbon_Portugal.jpg" },
  { author: "LBM1948", href: "https://commons.wikimedia.org/wiki/File:Lisboa,_azulejos_01.jpg" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-6">
      <div className="mx-auto max-w-6xl px-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} {NAME}. All rights reserved.
        </p>
        <ul className="flex gap-5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                className="hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-6 text-xs text-muted-foreground">
        Tile photos cropped from{" "}
        {tilePhotos.map(({ author, href }, i) => (
          <span key={href}>
            {i > 0 && " and "}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              {author}
            </a>
          </span>
        ))}
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground"
        >
          CC BY-SA 4.0
        </a>
        .
      </p>
    </footer>
  );
}
