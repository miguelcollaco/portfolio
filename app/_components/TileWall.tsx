"use client";

import { useEffect, useRef, useState } from "react";
import { gossip } from "@/lib/gossip.mjs";
import { TILES } from "@/lib/tiles";

const COLS = 8;
const ROWS = 9;
const COUNT = COLS * ROWS;
const SIZE = 100;
const ROUND_MS = 130;
const DELIVERY_RATE = 0.65;

// How long the wall rests on a pattern before a random tile starts the next one.
const REST_MS = 15000;

// Quarter turns that bring four tiles together into one motif.
const BASE_TURN = [
  [1, 2],
  [0, -1],
];

// `log[v]` is the pattern chosen at version `v`. Tiles only pass versions around.
type Wall = { tiles: number[]; log: number[] };

const initialWall: Wall = { tiles: Array<number>(COUNT).fill(0), log: [0] };

/** Gives one tile a newer version, and optionally a new pattern, for the rest to hear about. */
function announce(wall: Wall, index: number, pattern = wall.log[wall.log.length - 1]): Wall {
  const version = wall.log.length;
  return {
    tiles: wall.tiles.map((t, i) => (i === index ? version : t)),
    log: [...wall.log, pattern],
  };
}

/** A pattern the wall is not showing. */
function another(current: number) {
  return (current + 1 + Math.floor(Math.random() * (TILES.length - 1))) % TILES.length;
}

/** An azulejo wall that reaches agreement by gossip: turn a tile, the rest follow. */
export default function TileWall({ children }: { children?: React.ReactNode }) {
  const [wall, setWall] = useState(initialWall);
  const wallRef = useRef<SVGSVGElement>(null);
  const newest = wall.log.length - 1;
  const current = TILES[wall.log[newest]];
  const settled = wall.tiles.every((t) => t === newest);

  // Turn one tile shortly after load, so the wall shows what it does.
  useEffect(() => {
    const timer = setTimeout(() => setWall((w) => announce(w, COLS - 1)), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (settled) return;
    const timer = setTimeout(
      () =>
        setWall((w) => ({
          ...w,
          tiles: gossip(w.tiles, COLS, () => Math.random() < DELIVERY_RATE),
        })),
      ROUND_MS,
    );
    return () => clearTimeout(timer);
  }, [wall, settled]);

  // Once the wall has agreed, let it rest, then have a random tile change its mind.
  useEffect(() => {
    if (!settled) return;
    let live = true;
    const next = another(wall.log[newest]);
    // Fetched during the rest, so the new tile never shows up blank.
    const image = new Image();
    image.src = TILES[next].src;
    const timer = setInterval(async () => {
      const onScreen = (wallRef.current?.getBoundingClientRect().bottom ?? 0) > 0;
      if (!onScreen || document.hidden) return;
      const loaded = await image.decode().then(() => true, () => false);
      if (live && loaded) setWall((w) => announce(w, Math.floor(Math.random() * COUNT), next));
    }, REST_MS);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [settled, wall, newest]);

  return (
    <figure>
      <div className="relative overflow-hidden rounded-lg">
        <svg
          ref={wallRef}
          viewBox={`0 0 ${COLS * SIZE} ${ROWS * SIZE}`}
          className="block w-full dark:brightness-85"
          aria-hidden
        >
          {wall.tiles.map((version, i) => {
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            const pattern = TILES[wall.log[version]];
            // Half a turn per version, because a quarter turn would break the motifs apart.
            const turns = (pattern.uniform ? 0 : BASE_TURN[row % 2][col % 2]) + version * 2;
            return (
              <g
                key={i}
                transform={`translate(${col * SIZE} ${row * SIZE})`}
                onClick={() => setWall((w) => announce(w, i))}
              >
                <image
                  href={pattern.src}
                  width={SIZE}
                  height={SIZE}
                  className="tile"
                  style={{ transform: `rotate(${turns * 90}deg)` }}
                />
              </g>
            );
          })}
        </svg>
        {children}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        <span lang="pt" className="font-medium text-foreground">
          {current.name}
        </span>{" "}
        · {current.place}
      </figcaption>
    </figure>
  );
}
