import DriftDemo from "../../_components/DriftDemo";
import CodeBlock from "./CodeBlock";

export default function WatchParty() {
  return (
    <>
      <p>
        You know the ritual. &ldquo;Ready? Three, two, one, play.&rdquo; Then someone&apos;s
        video buffers, and for the rest of the film one of you laughs two seconds before the
        other.
      </p>
      <p>
        Watch Party is a browser extension that does the counting for you on Stremio Web.
        You create a room, send a link, and play, pause and seek stay in sync for everyone.
        There&apos;s chat and voice too. What there isn&apos;t is a server, or an account.
      </p>

      <p>
        Everyone in a room is connected directly to everyone else over WebRTC. To find each
        other in the first place, they use public Nostr relays, and the room code encrypts
        what passes through them.
      </p>
      <p>
        That&apos;s lovely, because there&apos;s nothing for me to host and nothing to shut
        down. It also means there&apos;s no one to ask &ldquo;so where are we in the
        film?&rdquo; If two people press buttons at the same moment, every browser has to
        reach the same answer by itself.
      </p>
      <p>
        My rule is that the newest action wins. Easy, until you remember that
        &ldquo;newest&rdquo; depends on whose clock you ask.
      </p>

      <p>
        Computers disagree about the time, sometimes by seconds. So every message says when
        it was sent, and you compare that with your own clock when it arrives. The snag is
        that the message also took a while to get to you, so that difference is always a bit
        too low, by however long the trip took.
      </p>
      <p>
        You can&apos;t measure the delay directly, but you can wait for a lucky message. The
        one that travelled fastest has the smallest error, and since every error pushes the
        same way, the best guess is simply the largest one you&apos;ve seen:
      </p>
      <CodeBlock label="Clock offset estimate">{`const sample = sent - Date.now();
if (p.offset === null || sample > p.offset) p.offset = sample;`}</CodeBlock>
      <p>I like how much thinking fits in those two lines.</p>

      <p>
        Even after you agree on the time, players drift. The obvious fix is to jump to the
        right spot, but jumping makes the video stutter, and doing that every few seconds is
        worse than being slightly off.
      </p>
      <p>
        So I cheat. If you&apos;re a little behind, your video plays 5% faster until
        you&apos;ve caught up. A two-second gap closes in about 35 seconds, and nothing
        jumps. Only a gap over three seconds gets a real seek. Try to break it:
      </p>
      <DriftDemo />
      <p>
        (The demo runs at 8× speed and eases the rate in and out. The extension is blunter:
        it&apos;s 5% or nothing.)
      </p>

      <p>
        Then there&apos;s the echo. Say you pause. My browser gets the message and pauses my video. But now <em>my</em>{" "}
        video has just paused, which looks exactly like me pressing pause, so I tell you
        about it, and you tell me&hellip;
      </p>
      <p>
        I didn&apos;t want to track which events were &ldquo;real&rdquo;. Instead, a browser
        only speaks up when its video disagrees with what the room already believes. Once
        I&apos;ve applied your pause, I agree with the room, so there&apos;s nothing to say.
        The echo never starts.
      </p>

      <p>
        Some things fought back. Firefox&apos;s sandbox for extension scripts breaks WebRTC, so
        the main script has to run inside the page itself, with a second small one passing
        notes between it and the extension. And when I checked the relays in October, four of
        the five my library had picked were down or refusing the messages I needed. I now keep
        my own list of six, and a script that tests them.
      </p>
      <p>
        Some pairs of people can&apos;t connect directly at all, on mobile hotspots for
        example. The only cure is a relay server for the connection, and you have to bring
        your own.
      </p>

      <p>
        There&apos;s also a host mode, where only one person controls playback. It&apos;s enforced
        by everybody&apos;s own extension, so it stops accidents and not someone running
        modified code. Without a server there&apos;s no referee, and I&apos;d rather say that
        out loud than pretend otherwise.
      </p>
    </>
  );
}
