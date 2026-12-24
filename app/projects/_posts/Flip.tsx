import CodeBlock from "./CodeBlock";

export default function Flip() {
  return (
    <>
      <p>
        Every student at NOVA FCT knows CLIP. It&apos;s where your schedule, your tests and
        your course files live, and getting to any of them can take more than 20 clicks and
        a fair amount of waiting.
      </p>
      <p>
        FLIP is a desktop app that logs into CLIP for you and puts all of it on one screen.
        I didn&apos;t start it. That was{" "}
        <a href="https://github.com/miguelflor" target="_blank" rel="noopener noreferrer">
          Miguel Flor
        </a>
        , in 2025. I joined in April 2026, days after a full rewrite in Rust and Vue. So yes, it&apos;s built by two Miguels.
      </p>
      <p>
        The encrypted cache and the schedule parser are Flor&apos;s work. I ended up mostly in the
        part that talks to CLIP: logging in, staying logged in, and getting files out.
      </p>

      <p>
        CLIP has no API, so FLIP reads the same web pages you would and picks the data out of the HTML. That
        means CLIP never tells you what went wrong. It just sends a page, and you have to
        work out what it means.
      </p>
      <p>
        Even the letters are a trap. CLIP says its pages use one text encoding, but browsers
        quietly read them as a slightly different one. We believed CLIP, so dashes, curly
        quotes and euro signs came out garbled. The fix was to stop trusting the label and do
        what browsers do.
      </p>

      <p>
        Logging in was worse. Our original check for a successful login was, more or less:
      </p>
      <CodeBlock label="Original login check, simplified">{`if page contains "Autenticação inválida" {
    // wrong password
} else {
    // welcome!
}`}</CodeBlock>
      <p>
        Read that <code>else</code> again. A blocked account? Welcome. CLIP changed its page?
        Welcome. You&apos;d get in, and find an app with no student in it.
      </p>
      <p>
        I turned it around, so that a login only counts if we can see the things a logged-in
        student would see. A week or so later CLIP began sending students to a mandatory form
        before letting them do anything, and that got past us as well. FLIP now recognises
        the form and tells you to go and fill it in.
      </p>
      <p>
        It&apos;s the lesson I&apos;ve kept from this project: check for success, not for the
        absence of the one failure you thought of.
      </p>

      <p>
        Staying logged in had its own surprise. CLIP sessions expire, and if you asked FLIP to remember you, your password sits in your
        operating system&apos;s keyring, and FLIP logs back in without bothering you.
      </p>
      <p>
        But FLIP also loads several things in parallel. When a session expired, every one of
        those requests noticed at the same time, and every one of them logged in again. Now
        they queue: the first one logs in, and the rest wake up, find a working session and
        carry on.
      </p>

      <p>
        In November I went through the app asking what it would do if I didn&apos;t trust it.
        A few of the answers weren&apos;t great.
      </p>
      <p>
        The cache answered anyone. Pages were saved by address, without checking who was
        asking, so if two people used FLIP on the same computer, one login could read pages
        saved for the other. Every request is now checked against the students that belong to
        your session.
      </p>
      <p>
        Logging out didn&apos;t really log you out, either. It forgot your password, but the
        live session stayed in memory and your data stayed in the cache for days. Now it all
        goes.
      </p>
      <p>
        And we were telling Google. Every launch fetched a font from Google Fonts, which hands
        over your IP address for the sake of some nice letters. The font now ships with the
        app, and a test fails if an outside address sneaks back in.
      </p>
      <p>
        None of it was exotic. It was all sitting in code that worked fine, which is exactly
        why nobody had looked.
      </p>

      <p>
        I also tried to be kinder to CLIP itself. &ldquo;Download everything&rdquo; used to request every file in a course at the same
        moment and build the whole ZIP in memory. That&apos;s rough on your laptop, and
        rougher on a portal that&apos;s already struggling. It now fetches at most four files
        at a time and writes each one to disk as it arrives. If some fail, it tells you how
        many, instead of handing you a ZIP with quiet gaps in it.
      </p>

      <p>
        If you&apos;re at NOVA FCT, there are installers for Windows, macOS and Linux on the{" "}
        <a
          href="https://github.com/miguelflor/FLIP/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
        >
          releases page
        </a>
        . It&apos;s a student project, not an official one, and your login only ever goes to
        CLIP.
      </p>
    </>
  );
}
