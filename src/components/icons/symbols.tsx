/**
 * Kailaya symbol icons.
 *
 * A small family of engraved-line drawings for the Eastern symbols the
 * jewellery is built around. Every icon sits in a 64 x 64 box with about six
 * units of padding and is drawn with strokes only, so it takes its colour from
 * `currentColor`. Shapes carry `vector-effect: non-scaling-stroke`, which keeps
 * the line a 1.25px hairline at every rendered size (28px to 160px and beyond).
 *
 * The path data is constructed geometry: true arcs, mirrored halves, computed
 * occlusion and over-under gaps. Treat the coordinates as a finished drawing
 * and redraw an icon whole rather than nudging single points.
 *
 * Server-safe: no hooks, no client boundary.
 */
import type { ReactElement, SVGProps } from 'react';

export const symbolIcons = {
  /** Taiji (yin-yang): the S-curve of two half-radius arcs; the yin eye is solid, the yang eye open. */
  taiji: () => (
    <>
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={26} />
      <path vectorEffect="non-scaling-stroke" d="M32 6A13 13 0 0 1 32 32A13 13 0 0 0 32 58" />
      <circle fill="currentColor" stroke="none" cx={32} cy={19} r={2.4} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={45} r={2.4} />
    </>
  ),
  /** Bagua, King Wen (Later Heaven) arrangement with south at the top: Li, Kun, Dui, Qian, Kan, Gen, Zhen, Xun clockwise; first line of each trigram faces the centre taiji. */
  bagua: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M26.6 16.4L37.4 16.4M26.6 11.2L30.1 11.2M33.9 11.2L37.4 11.2M26.6 6L37.4 6M39.21 17.15L41.69 19.63M44.37 22.31L46.85 24.79M42.89 13.47L45.36 15.95M48.05 18.64L50.53 21.11M46.57 9.8L49.04 12.27M51.73 14.96L54.2 17.43M47.6 26.6L47.6 37.4M52.8 26.6L52.8 37.4M58 26.6L58 30.1M58 33.9L58 37.4M46.85 39.21L39.21 46.85M50.53 42.89L42.89 50.53M54.2 46.57L46.57 54.2M37.4 47.6L33.9 47.6M30.1 47.6L26.6 47.6M37.4 52.8L26.6 52.8M37.4 58L33.9 58M30.1 58L26.6 58M24.79 46.85L22.31 44.37M19.63 41.69L17.15 39.21M21.11 50.53L18.64 48.05M15.95 45.36L13.47 42.89M17.43 54.2L9.8 46.57M16.4 37.4L16.4 26.6M11.2 37.4L11.2 33.9M11.2 30.1L11.2 26.6M6 37.4L6 33.9M6 30.1L6 26.6M17.15 24.79L19.63 22.31M22.31 19.63L24.79 17.15M13.47 21.11L21.11 13.47M9.8 17.43L17.43 9.8" />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={8} />
      <path vectorEffect="non-scaling-stroke" d="M32 24A4 4 0 0 1 32 32A4 4 0 0 0 32 40" />
      <circle fill="currentColor" stroke="none" cx={32} cy={28} r={0.95} />
      <circle fill="currentColor" stroke="none" cx={32} cy={36} r={0.95} />
    </>
  ),
  /** Wuxing: five phases on a pentagon; the generating cycle is the circle, the controlling cycle the lighter star. */
  wuxing: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M33.39 16.38L43.54 47.62M49.28 29.95L22.71 49.25M41.29 49.25L14.72 29.95M20.46 47.62L30.61 16.38M15.58 27.3L48.42 27.3M36.48 12.56A22 22 0 0 1 51.1 23.19M53.87 31.7A22 22 0 0 1 48.28 48.9M41.04 54.16A22 22 0 0 1 22.96 54.16M15.72 48.9A22 22 0 0 1 10.13 31.7M12.9 23.19A22 22 0 0 1 27.52 12.56" opacity={0.55} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={12.1} r={4.5} />
      <circle vectorEffect="non-scaling-stroke" cx={52.92} cy={27.3} r={4.5} />
      <circle vectorEffect="non-scaling-stroke" cx={44.93} cy={51.9} r={4.5} />
      <circle vectorEffect="non-scaling-stroke" cx={19.07} cy={51.9} r={4.5} />
      <circle vectorEffect="non-scaling-stroke" cx={11.08} cy={27.3} r={4.5} />
    </>
  ),
  /** Lotus in elevation: seven layered petals, back petals hidden where the front ones overlap. */
  lotus: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M32 48.5C24.27 43.67 24.4 38.62 24.4 32.16C24.4 24.56 29.65 17.73 32 10.5C34.35 17.73 39.6 24.56 39.6 32.16C39.6 38.62 39.73 43.67 32 48.5ZM32 48.5C23.36 48.35 20.66 44.39 17.51 39.15C13.8 32.97 15.08 24.66 13.46 17.64C17.02 20.73 21.65 22.99 25.46 25.92M38.54 25.92C42.35 22.99 46.98 20.73 50.54 17.64C48.92 24.66 50.2 32.97 46.49 39.15C43.34 44.39 40.64 48.35 32 48.5M32 48.5C25.64 51.88 21.75 50.66 17.33 48.11C12.13 45.11 10.03 37.96 6.02 33.5C8.98 34.13 12.3 33.99 15.52 34.09M48.48 34.09C51.7 33.99 55.02 34.13 57.98 33.5C53.97 37.96 51.87 45.11 46.67 48.11C42.25 50.66 38.36 51.88 32 48.5M32 48.5C28.39 53.47 24.98 53.42 20.64 53.12C15.53 52.76 11.21 48.63 6.46 46.71C8.71 46.15 10.93 45.14 13.16 44.22M50.84 44.22C53.07 45.14 55.29 46.15 57.54 46.71C52.79 48.63 48.47 52.76 43.36 53.12C39.02 53.42 35.61 53.47 32 48.5" />
    </>
  ),
  /** Bodhi (Ficus religiosa) leaf: cordate blade, long drip tip, midrib and veins. */
  bodhi: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M32 16.8C34.36 14.95 36.01 13.28 40.6 13.6C45.99 13.98 51.63 19.4 51.4 26C51.14 33.4 44.88 37.24 40.2 41.6C36.84 44.74 32.99 48.55 32 58C31.01 48.55 27.16 44.74 23.8 41.6C19.12 37.24 12.86 33.4 12.6 26C12.37 19.4 18.01 13.98 23.4 13.6C27.99 13.28 29.64 14.95 32 16.8ZM32 16.8C32 13 32.5 9.4 34.2 6.2M32 16.8L32 51.5M32 20.8C37 21.4 42.4 23.4 46 26.8M32 28C36.2 29.4 40 31.8 42.8 35M32 35.4C34.2 36.8 36 38.6 37.2 40.6M32 20.8C27 21.4 21.6 23.4 18 26.8M32 28C27.8 29.4 24 31.8 21.2 35M32 35.4C29.8 36.8 28 38.6 26.8 40.6" />
    </>
  ),
  /** Hulu, the calabash gourd: two bulbs, tied waist, stem. */
  hulu: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M32 10A8.8 8.8 0 0 1 39.27 23.75A6.5 6.5 0 0 0 40.68 32.56A14.2 14.2 0 0 1 32 58A14.2 14.2 0 0 1 23.32 32.56A6.5 6.5 0 0 0 24.73 23.75A8.8 8.8 0 0 1 32 10ZM32 10C32 7.8 32.8 6.6 34.8 5.9M25.74 26.21C29.18 27.51 34.82 27.51 38.26 26.21M25.74 28.61C29.18 29.91 34.82 29.91 38.26 28.61M32 29.66C31.6 32.26 30.2 34.26 28 35.46M32 29.66C32.4 32.26 33.8 34.26 36 35.46" />
    </>
  ),
  /** Xiangyun, the auspicious cloud, as a ruyi head with two inward spiral curls. */
  xiangyun: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M32 16.38A8.72 8.72 0 0 1 39.4 29.72A9.86 9.86 0 1 1 48.1 44.21M48.1 44.21A7.58 7.58 0 0 1 40.52 36.63A5.88 5.88 0 0 1 46.4 30.75A4.36 4.36 0 0 1 50.76 35.11A3.13 3.13 0 0 1 47.63 38.24A2.18 2.18 0 0 1 45.48 35.68M48.1 44.21C41.94 44.21 35.38 46.27 32 48.38M32 16.38A8.72 8.72 0 0 0 24.6 29.72A9.86 9.86 0 1 0 15.9 44.21M15.9 44.21A7.58 7.58 0 0 0 23.48 36.63A5.88 5.88 0 0 0 17.6 30.75A4.36 4.36 0 0 0 13.24 35.11A3.13 3.13 0 0 0 16.37 38.24A2.18 2.18 0 0 0 18.52 35.68M15.9 44.21C22.06 44.21 28.62 46.27 32 48.38" />
    </>
  ),
  /** Ancient cash coin: round, square hole, raised rim; four studs stand in for the inscription. */
  coin: () => (
    <>
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={26} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={21.6} />
      <path vectorEffect="non-scaling-stroke" d="M25.2 25.2L38.8 25.2L38.8 38.8L25.2 38.8L25.2 25.2Z" />
      <circle fill="currentColor" stroke="none" cx={32} cy={17.8} r={1.1} />
      <circle fill="currentColor" stroke="none" cx={46.2} cy={32} r={1.1} />
      <circle fill="currentColor" stroke="none" cx={32} cy={46.2} r={1.1} />
      <circle fill="currentColor" stroke="none" cx={17.8} cy={32} r={1.1} />
    </>
  ),
  /** Ping an kou: a smooth flat jade ring hung from a knotted cord loop. */
  pingankou: () => (
    <>
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={39.2} r={18.6} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={39.2} r={5.6} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={18.3} r={1.9} />
      <path vectorEffect="non-scaling-stroke" d="M32 33.6L32 20.2M32 16.4C30.62 14.2 28.7 11.9 28.7 9.3A3.3 3.3 0 0 1 32 6A3.3 3.3 0 0 1 35.3 9.3C35.3 11.9 33.38 14.2 32 16.4" />
    </>
  ),
  /** Endless knot (shrivatsa / pan chang): one closed strand, nine alternating over-under crossings. */
  endlessKnot: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M39.39 26.66L51.09 38.36L44.73 44.73L39.39 39.39M37.34 37.34L26.66 26.66M24.61 24.61L19.27 19.27L12.91 25.64L24.61 37.34M26.66 39.39L38.36 51.09L32 57.46L25.64 51.09L30.97 45.75M33.03 43.7L43.7 33.03M45.75 30.97L51.09 25.64L44.73 19.27L33.03 30.97M30.97 33.03L19.27 44.73L12.91 38.36L18.25 33.03M20.3 30.97L30.97 20.3M33.03 18.25L38.36 12.91L32 6.54L25.64 12.91L37.34 24.61" />
    </>
  ),
  /** Dorje / vajra: central sphere, lotus collars, and prongs closing on the axis at both ends. */
  dorje: () => (
    <>
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={4} />
      <path vectorEffect="non-scaling-stroke" d="M29.4 25.7L34.6 25.7M27.8 23.2L36.2 23.2M29 23.2C26.06 21.5 24.2 19.4 24.2 16.4C24.2 12 28.28 10.5 32 7.8M35 23.2C37.94 21.5 39.8 19.4 39.8 16.4C39.8 12 35.72 10.5 32 7.8M32 23.2L32 5.8M29.4 38.3L34.6 38.3M27.8 40.8L36.2 40.8M29 40.8C26.06 42.5 24.2 44.6 24.2 47.6C24.2 52 28.28 53.5 32 56.2M35 40.8C37.94 42.5 39.8 44.6 39.8 47.6C39.8 52 35.72 53.5 32 56.2M32 40.8L32 58.2" />
    </>
  ),
  /** Nine-eye dzi bead: three eyes face on, six more wrapping over the edges. */
  dzi: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M9.6 27A59.22 59.22 0 0 1 54.4 27L54.4 37A59.22 59.22 0 0 1 9.6 37L9.6 27ZM5.8 32L9.6 32M54.4 32L58.2 32M23.05 23.29A3.2 3.2 0 0 1 20 25.53A3.2 3.2 0 0 1 17.56 24.4M17.56 39.6A3.2 3.2 0 0 1 20 38.47A3.2 3.2 0 0 1 23.05 40.71M34.79 22.67A3.2 3.2 0 0 1 32 24.3A3.2 3.2 0 0 1 29.21 22.67M29.21 41.33A3.2 3.2 0 0 1 32 39.7A3.2 3.2 0 0 1 34.79 41.33M46.44 24.4A3.2 3.2 0 0 1 44 25.53A3.2 3.2 0 0 1 40.95 23.29M40.95 40.71A3.2 3.2 0 0 1 44 38.47A3.2 3.2 0 0 1 46.44 39.6" />
      <circle vectorEffect="non-scaling-stroke" cx={20} cy={32} r={3.2} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={3.2} />
      <circle vectorEffect="non-scaling-stroke" cx={44} cy={32} r={3.2} />
      <circle vectorEffect="non-scaling-stroke" cx={20} cy={32} r={1.15} />
      <circle vectorEffect="non-scaling-stroke" cx={32} cy={32} r={1.15} />
      <circle vectorEffect="non-scaling-stroke" cx={44} cy={32} r={1.15} />
    </>
  ),
  /** The sacred peak, after the mountain and star of the Kailaya mark. */
  mountain: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M6 53L16.8 37.6L21.4 42.6L32 17.5L43.6 40.6L48.2 36L58 53M32 17.5L29.6 28L34.4 33.6L31.2 43.4M6 53L58 53" />
      <circle fill="currentColor" stroke="none" cx={32} cy={11.4} r={1.1} />
    </>
  ),
  /** Crystal point: a hexagonal quartz prism with its six-sided termination. */
  crystal: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M20.4 54.4L20.4 21.2L32 6L43.6 21.2L43.6 54.4L37.4 58L26.6 58L20.4 54.4ZM20.4 21.2L26.6 24.8L37.4 24.8L43.6 21.2M26.6 24.8L32 6M37.4 24.8L32 6M26.6 24.8L26.6 58M37.4 24.8L37.4 58" />
    </>
  ),
  /** Red-thread knot: the double coin knot, two interlaced loops with eight alternating crossings. */
  knot: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M6 28.7L9.56 28.7A10 10 0 0 1 15.34 30.54L16.22 31.16M18.58 32.84L31.92 42.28A12.6 12.6 0 0 0 51.07 36.24M51.72 33.42A12.6 12.6 0 0 0 33.23 20.9M30.82 22.5L15.34 33.46A10 10 0 0 1 13.88 34.32M11.12 35.18A10 10 0 0 1 9.56 35.3L6 35.3M58 35.3L54.44 35.3A10 10 0 0 1 48.66 33.46L47.78 32.84M45.42 31.16L32.08 21.72A12.6 12.6 0 0 0 12.93 27.76M12.28 30.58A12.6 12.6 0 0 0 30.77 43.1M33.18 41.5L48.66 30.54A10 10 0 0 1 50.12 29.68M52.88 28.82A10 10 0 0 1 54.44 28.7L58 28.7" />
    </>
  ),
  /** Singing bowl on its ring cushion, the mallet held against the rim. */
  singingBowl: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M6.2 31C6.2 42 12.1 52.4 19.1 52.4L34.1 52.4C40.03 52.4 45.17 44.93 46.6 35.96M47 31.17C47 31.11 47 31.06 47 31M47 31C47 33.43 37.87 35.4 26.6 35.4C15.33 35.4 6.2 33.43 6.2 31M6.2 31C6.2 28.57 15.33 26.6 26.6 26.6C37.87 26.6 47 28.57 47 31M46.31 37.54C43.98 39.42 36.04 40.8 26.6 40.8C17.16 40.8 9.22 39.42 6.89 37.54M46.18 34.02L53.62 8.07A2.1 2.1 0 0 1 57.66 9.22L50.22 35.18A2.1 2.1 0 0 1 46.18 34.02ZM49.46 22.6L53.49 23.76M38.47 51.02C41.04 51.73 42.6 52.67 42.6 53.7C42.6 55.91 35.44 57.7 26.6 57.7C17.76 57.7 10.6 55.91 10.6 53.7C10.6 52.67 12.16 51.73 14.73 51.02" />
    </>
  ),
  /** Pixiu, couchant: horned, bearded, winged, the tail curled over the haunch. */
  pixiu: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M38.5 33.32C41.03 33.38 43.69 32.79 46.5 32.4C49.47 31.98 53.1 34.37 54.6 37.2C56.01 39.85 56.7 42.2 56.6 45.2C56.5 48.2 55.89 50.76 55 53.2L7.6 53.2C6.9 53.2 6.4 52.4 6.4 51.6C6.4 50.7 7.45 49.8 8.6 49C10.98 48.67 12.64 47.92 15 47.5C13.65 45.77 11.7 44 11.7 41.2C11.7 38.2 13.9 35.13 16.2 33.2C15 33.12 14.6 33 13.2 33C12.2 33 11.47 34.5 10.4 35.4C10.16 34.02 8.76 32.75 8.4 31.4C8.17 30.53 7.95 30.21 8.3 29.6C8.65 28.99 11.62 28.53 14 28.2C11.62 27.87 8.38 27.59 7.4 26.9C6.83 26.5 6.27 25.6 6.3 24.6C6.33 23.6 7.14 22.66 8.2 22.1C8.91 21.72 9.52 22.05 10.2 22.2C10.73 21.12 11.74 20.2 12.6 19.1C13.34 18.15 15.81 16.37 18.4 16.1C21.71 13.51 26.9 11.56 31.4 10.6C28.11 12.06 24.02 15.5 21.8 17.8C23.69 17.97 25.09 19.36 24.6 21.2C26.49 21.37 27.49 23.36 27 25.2C28.89 25.37 29.69 27.96 29.2 29.8C29.42 29.89 29.64 29.99 29.86 30.08M22.6 41.8C22.68 39.4 24.72 33.69 27.4 31.6C30.87 28.89 37.87 27.13 43.2 25.4C40.73 26.71 38.16 31.35 35.6 31.8C37.73 32.33 39.42 34.07 41 35.6C37.87 36.27 33.96 42.44 30 43C26.83 43.45 23.4 43.19 22.6 41.8ZM15 47.5C17.79 47.7 22.11 47.66 23.6 49C24.79 50.07 25.16 51.41 25 53.2M39.8 53.2C39.28 50.25 40.44 46.39 41.6 43.2C42.76 40.01 45.2 37.8 48.6 37.8C51.2 37.8 52.54 38.85 53 41C53.33 42.57 53.01 43.7 51.8 44.4M12.2 22.1C13.56 21.25 15.23 20.77 16.8 21.1M51 33.7L50.23 31.32A16 16 0 0 1 49.53 24.71A4.1 4.1 0 0 1 57.36 23.47A2.8 2.8 0 0 1 54.99 27.4A1.9 1.9 0 0 1 52.97 25.3" />
      <circle fill="currentColor" stroke="none" cx={14.5} cy={23.4} r={0.75} />
    </>
  ),
  /** Jade: a polished river pebble, tilted; two inner contours (scaled copies of the outline, drawn toward the crown) catch the light. */
  jade: () => (
    <>
      <path vectorEffect="non-scaling-stroke" d="M57.41 29.48C57.49 32.63 56.23 36.01 54.44 38.93C52.64 41.85 50 44.95 46.64 47C43.28 49.05 38.48 50.73 34.28 51.2C30.09 51.67 25.3 50.94 21.46 49.82C17.62 48.7 13.9 46.79 11.25 44.46C8.6 42.14 6.04 38.94 5.54 35.85C5.04 32.75 6.18 28.74 8.25 25.9C10.32 23.06 14.37 20.6 17.97 18.79C21.56 16.98 25.67 15.73 29.84 15.04C34.01 14.35 38.97 13.82 42.98 14.66C47 15.49 51.53 17.59 53.93 20.06C56.34 22.53 57.33 26.33 57.41 29.48ZM15.03 38.14C14.45 37.43 12.14 35.47 11.53 33.9C10.92 32.33 10.79 30.38 11.36 28.74C11.93 27.09 13.39 25.34 14.96 24.02C16.52 22.69 18.69 21.64 20.74 20.78C22.78 19.91 24.95 19.26 27.21 18.81C29.46 18.35 33.09 18.17 34.26 18.04M18.58 30.86C18.47 30.39 17.67 28.94 17.89 28.01C18.11 27.07 18.97 26.01 19.9 25.25C20.82 24.49 22.19 23.91 23.46 23.45C24.72 22.98 26.8 22.62 27.47 22.46" />
    </>
  ),
} satisfies Record<string, () => ReactElement>;

export type SymbolIconName = keyof typeof symbolIcons;

/** Every icon name, in catalogue order. */
export const symbolIconNames = Object.keys(symbolIcons) as SymbolIconName[];

export type SymbolIconProps = Omit<SVGProps<SVGSVGElement>, 'name' | 'viewBox' | 'children'> & {
  name: SymbolIconName;
  /** Accessible name. Leave it out when the icon is decorative. */
  title?: string;
};

/**
 * Renders one symbol. Size it with `className` (or `width` / `height`); it
 * defaults to its natural 64px. Without a `title` it is hidden from assistive
 * technology; with one it is exposed as an image carrying that name.
 */
export function SymbolIcon({ name, className, title, ...svgProps }: SymbolIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={64}
      height={64}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...(title ? { role: 'img' } : { 'aria-hidden': true, focusable: false })}
      {...svgProps}
    >
      {title ? <title>{title}</title> : null}
      {symbolIcons[name]()}
    </svg>
  );
}
