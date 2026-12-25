export type Tile = {
  name: string;
  /** Where this one was photographed, or where the pattern is usually seen. */
  place: string;
  src: string;
  /** Laid all the same way up. The rest are laid in four rotations. */
  uniform?: boolean;
};

/*
 * Single tiles cut from photos of real ones on Wikimedia Commons. Most street tiles have
 * no recorded name, so those names only describe what they look like.
 */
export const TILES: Tile[] = [
  { name: "Camélia azul", place: "Churches and convents", src: "/tiles/camellia-blue.webp" },
  { name: "Camélia amarela", place: "Churches and convents", src: "/tiles/camellia-yellow.webp" },
  {
    name: "Flor da Graça",
    place: "Largo da Graça",
    src: "/tiles/graca.webp",
  },
  {
    name: "Folhagem azul",
    place: "Baixa",
    src: "/tiles/folhagem.webp",
  },
  {
    name: "Quadrifólio azul",
    place: "Carmo",
    src: "/tiles/quadrifolio.webp",
  },
  {
    name: "Círculos azuis",
    place: "Rua da Verónica, Graça",
    src: "/tiles/veronica.webp",
  },
  {
    name: "Estrela verde",
    place: "Baixa",
    src: "/tiles/estrela-verde.webp",
  },
  { name: "Gafanhotos, de Bordalo Pinheiro", place: "National Tile Museum", src: "/tiles/gafanhotos.webp" },
  {
    name: "Bacalhoa, de Bordalo Pinheiro",
    place: "Bordalo Pinheiro Museum",
    src: "/tiles/bacalhoa.webp",
  },
  { name: "Maçaroca", place: "Churches and convents", src: "/tiles/macaroca.webp" },
  {
    name: "Tapete azul e ouro",
    place: "Madre de Deus cloister",
    src: "/tiles/claustro.webp",
  },
  {
    name: "Tapete seiscentista",
    place: "National Tile Museum",
    src: "/tiles/tapete.webp",
  },
  {
    name: "Octógono azul",
    place: "Bairro Alto",
    src: "/tiles/octogono.webp",
  },
  {
    name: "Volutas cor de mel",
    place: "Rua da Madalena",
    src: "/tiles/mel.webp",
  },
  {
    name: "Cruz em medalhão",
    place: "Rua de São Mamede",
    src: "/tiles/medalhao.webp",
  },
  {
    name: "Pétalas azuis",
    place: "Sé",
    src: "/tiles/petalas.webp",
  },
  {
    name: "Octógono lilás",
    place: "Rua de Cascais, Alcântara",
    src: "/tiles/lilas.webp",
  },
  {
    name: "Geométrico azul e verde",
    place: "On the way up to the castle",
    src: "/tiles/castelo.webp",
  },
  {
    name: "Girassol",
    place: "Lisbon façades",
    src: "/tiles/girassol.webp",
  },
  {
    name: "Cruz e losango",
    place: "Lisbon façades",
    src: "/tiles/cruz.webp",
  },
  {
    name: "Flor azul e laranja",
    place: "Lisbon façades",
    src: "/tiles/laranja.webp",
  },
  {
    name: "Laçaria amarela",
    place: "Lisbon façades",
    src: "/tiles/lacaria.webp",
  },
  {
    name: "Rosácea amarela e verde",
    place: "Lisbon façades",
    src: "/tiles/rosacea.webp",
  },
  {
    name: "Medalhão azul",
    place: "Lisbon façades",
    src: "/tiles/gota.webp",
    uniform: true,
  },
  {
    name: "Folha verde e ouro",
    place: "Lisbon façades",
    src: "/tiles/ferradura.webp",
    uniform: true,
  },
  {
    name: "Estrela mourisca",
    place: "Lisbon façades",
    src: "/tiles/mourisca.webp",
  },
];
