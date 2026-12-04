// Todas as fotos saem de scripts/optimize-images.mjs (raw-images/*.jpg → public/images/*.webp).
// Galeria: fotos reais do restaurante. Hero, ambientes e destaques: imagens geradas
// por IA (Canva) para a versão de portfólio — mesma paleta das fotos reais.
// Os placeholders SVG de scripts/generate-placeholders.mjs ficam como fallback.
const PHOTO_EXT = ".webp";

const photo = (name: string) => `/images/${name}${PHOTO_EXT}`;

export const images = {
  hero: photo("hero"),
  ambiente1: photo("ambiente-1"),
  ambiente2: photo("ambiente-2"),
  destaques: {
    polvoRisoto: photo("polvo-risoto"),
    camaraoKingGeorge: photo("camarao-king-george"),
    primeRib: photo("prime-rib"),
    bruschettaBlumenau: photo("bruschetta-blumenau"),
    atumSelado: photo("atum-selado"),
    trioDoSanta: photo("trio-do-santa"),
  },
  galeria: [1, 2, 3, 4, 5, 6].map((n) => photo(`galeria-${n}`)),
} as const;
