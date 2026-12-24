import assert from "node:assert/strict";
import { test } from "node:test";
import { gossip } from "./gossip.mjs";

test("news moves one tile per round and never wraps around a row", () => {
  // 3 x 2 grid, news starts at the end of the first row.
  assert.deepEqual(gossip([0, 0, 1, 0, 0, 0], 3, () => true), [0, 1, 1, 0, 0, 1]);
});

test("nothing changes when no message gets through", () => {
  assert.deepEqual(gossip([0, 2, 1, 0], 2, () => false), [0, 2, 1, 0]);
});

test("the wall settles on the newest version, even with lost messages", () => {
  let tiles = [0, 0, 0, 0, 3, 0, 0, 1, 0];
  let n = 0;
  for (let i = 0; i < 20; i++) tiles = gossip(tiles, 3, () => n++ % 2 === 0);
  assert.deepEqual(tiles, Array(9).fill(3));
});
