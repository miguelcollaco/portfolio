/**
 * One gossip round on a grid. Every tile keeps the newest version it has heard
 * of, from itself or from a direct neighbour. `hears` decides whether a message
 * gets through, so the wall can run on an unreliable network.
 *
 * Plain JS so `node --test` can run it on any Node build.
 *
 * @param {number[]} tiles
 * @param {number} cols
 * @param {() => boolean} hears
 * @returns {number[]}
 */
export function gossip(tiles, cols, hears) {
  return tiles.map((own, i) => {
    const col = i % cols;
    const neighbours = [
      tiles[i - cols],
      tiles[i + cols],
      col > 0 ? tiles[i - 1] : undefined,
      col < cols - 1 ? tiles[i + 1] : undefined,
    ];
    return neighbours.reduce((best, n) => (n > best && hears() ? n : best), own);
  });
}
