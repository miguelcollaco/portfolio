import Image from "next/image";
import CodeBlock from "./CodeBlock";
import SCREENSHOT from "@/public/uptime-monitor.webp";

export default function UptimeMonitor() {
  return (
    <>
      <p>
        An uptime monitor sounds like a weekend project. Request a page every few minutes,
        and shout if it doesn&apos;t answer. I made the first commit on 5 November 2026, and
        a week later that part worked.
      </p>
      <p>
        Then I spent the rest of the month on everything around it. I&apos;d set myself one
        rule: it all had to fit in Cloudflare&apos;s free tier, as a single Worker I could
        deploy with one command. That rule turned out to be where most of the learning was.
      </p>

      <p>
        The first version checked my sites from one place. The trouble is that when a check
        fails, you don&apos;t know whose fault it is. Maybe the site is down. Maybe the
        network between it and your checker is having a bad minute.
      </p>
      <p>
        So now three checkers run in parallel, from Europe, US East and Asia-Pacific, and
        they vote. A run only fails if most regions failed, and it takes two failed runs in
        a row before anything gets marked as down and I get a message.
      </p>
      <p>
        Each region is a Durable Object, which stays wherever it was first created. You ask
        for a location with a hint, and a hint is all it is, so every object also looks up
        which datacenter it really landed in and saves that with the result. And if no
        region answers at all, the Worker does the checks itself. A monitor that goes quiet
        when something breaks isn&apos;t much of a monitor.
      </p>

      <figure>
        <Image
          src={SCREENSHOT}
          alt="Status page with three monitors, 90-day uptime bars, a latency line per region and a list of past incidents"
          sizes="(max-width: 768px) 90vw, 672px"
          className="rounded-lg border"
        />
        <figcaption>The status page, filled with sample data.</figcaption>
      </figure>

      <p>
        Then there was the database. The free plan gives you 5 million database rows read per day. For a handful of
        sites checked every five minutes, that felt like infinity.
      </p>
      <p>
        It wasn&apos;t. A few days after I added regions, most of that quota was going
        somewhere. After every run, the status summary gets rebuilt, and one innocent-looking
        join was reading the entire table of regional checks to do it: about 12,600 rows,
        when it needed 14.
      </p>
      <p>
        The index was there. SQLite had just decided to loop over the tables in the other
        order, which made the index useless. The fix was one word:
      </p>
      <CodeBlock label="SQL join before and after">{`-- before: SQLite picks the order, and picks badly
FROM monitors JOIN region_checks ...

-- after: always start from the few monitors
FROM monitors CROSS JOIN region_checks ...`}</CodeBlock>
      <p>
        In SQLite, <code>CROSS JOIN</code> also tells the planner to keep your table order.
        So it goes through my few monitors and does one quick index lookup for each.
      </p>
      <p>
        I fixed that on 30 November and moved on. On 15 December I found the same mistake
        in a <em>different</em> query, the one for the 24-hour stats. That one read around
        15,000 rows per rebuild, 288 times a day: 4.4 million of my 5 million. It reads 869
        now.
      </p>
      <p>
        Finding it twice is what stuck with me. The first time I fixed a query. What I
        should have done is go and check every other query with the same shape.
      </p>

      <p>
        My favourite bug, though, is a tiny one. When an incident opened, I saved its cause once,
        from the run that opened it. If one region happened to get through on that run, the
        log said &ldquo;down in 2/3 regions&rdquo; forever, even if the site went on to be
        down everywhere.
      </p>
      <p>
        Nothing crashed, and no alert was wrong. The history just wasn&apos;t true. Now an
        open incident keeps the worst run it has seen.
      </p>

      <p>
        There&apos;s still a gap I want to close. When only one region keeps failing, the status page shows it but nobody gets told.
        I&apos;d like a quieter &ldquo;something&apos;s off&rdquo; alert for that. Until then,
        it&apos;s running, and it&apos;s watching this site too.
      </p>
    </>
  );
}
