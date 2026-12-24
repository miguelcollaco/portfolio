"use client";

import { useEffect, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { gossip } from "@/lib/gossip.mjs";
import { cn } from "@/lib/utils";

const COLS = 8;
const ROWS = 9;
const COUNT = COLS * ROWS;
const SIZE = 100;
const ROUND_MS = 130;
const DELIVERY_RATE = 0.65;

// How long the wall rests on a pattern before a random tile starts the next one.
const REST_MS = 15000;

/*
 * Single tiles cut from photos of real ones. The camellias came out of old Lisbon
 * workshops; the other two are on walls in the city, credited in the footer.
 * `uniform` tiles are all laid the same way up. The rest are laid in four rotations.
 */
const PATTERNS: { name: string; src: string; uniform?: boolean }[] = [
  { name: "Blue camellia", src: "/tiles/camellia-blue.webp" },
  { name: "Diamond point", src: "/tiles/diamond.webp", uniform: true },
  { name: "Yellow camellia", src: "/tiles/camellia-yellow.webp" },
  { name: "Largo da Graça", src: "/tiles/graca.webp" },
];

// The first turn after load brings the motifs together.
const BASE_TURN = [
  [1, 2],
  [0, -1],
];

const swatch =
  "size-8 rounded-sm ring-offset-2 ring-offset-background transition-shadow sm:size-9";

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

/** A random tile switches to a pattern the wall is not showing. */
function surprise(wall: Wall): Wall {
  const step = 1 + Math.floor(Math.random() * (PATTERNS.length - 1));
  const next = (wall.log[wall.log.length - 1] + step) % PATTERNS.length;
  return announce(wall, Math.floor(Math.random() * COUNT), next);
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** An azulejo wall that reaches agreement by gossip: turn a tile, the rest follow. */
export default function TileWall({ children }: { children?: React.ReactNode }) {
  const [wall, setWall] = useState(initialWall);
  const [shuffling, setShuffling] = useState(true);
  const wallRef = useRef<SVGSVGElement>(null);
  const newest = wall.log.length - 1;
  const settled = wall.tiles.every((t) => t === newest);

  // Turn one tile shortly after load, so the wall shows what it does.
  useEffect(() => {
    if (prefersReducedMotion()) return;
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
    if (!shuffling || !settled || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      const onScreen = (wallRef.current?.getBoundingClientRect().bottom ?? 0) > 0;
      if (onScreen && !document.hidden) setWall(surprise);
    }, REST_MS);
    return () => clearInterval(timer);
  }, [shuffling, settled, wall]);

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
            const pattern = PATTERNS[wall.log[version]];
            const turns = (pattern.uniform ? 0 : BASE_TURN[row % 2][col % 2]) + version;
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
      <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
        Turn a tile, the wall follows.
        <span role="group" aria-label="Tile pattern" className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Change at random"
            title="Change at random"
            aria-pressed={shuffling}
            onClick={() => {
              setShuffling(true);
              setWall(surprise);
            }}
            className={cn(
              swatch,
              "flex items-center justify-center bg-secondary text-foreground",
              shuffling ? "ring-2 ring-primary" : "hover:ring-2 hover:ring-border",
            )}
          >
            <Shuffle className="size-4" />
          </button>
          {PATTERNS.map((pattern, i) => {
            const fixed = !shuffling && wall.log[newest] === i;
            return (
              <button
                key={pattern.name}
                type="button"
                aria-label={pattern.name}
                title={pattern.name}
                aria-pressed={fixed}
                // Start in the corner nearest the picker, so the change visibly spreads.
                onClick={() => {
                  setShuffling(false);
                  setWall((w) => announce(w, COUNT - 1, i));
                }}
                className={cn(
                  swatch,
                  "bg-cover",
                  fixed ? "ring-2 ring-primary" : "hover:ring-2 hover:ring-border",
                )}
                style={{ backgroundImage: `url(${pattern.src})` }}
              />
            );
          })}
        </span>
      </figcaption>
    </figure>
  );
}
