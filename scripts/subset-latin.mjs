#!/usr/bin/env node
/**
 * Latin web fonts — `pnpm fonts:latin`
 *
 * Builds the three self-hosted Latin fonts that src/app/fonts.ts loads with
 * next/font/local. Each is ONE variable woff2 holding Basic Latin through
 * Latin Extended Additional, punctuation, arrows and common symbols — as far
 * as the typeface itself has the glyphs. Extra design axes are pinned to the
 * house setting and the weight axis is narrowed to the range the site uses:
 *
 *   src/fonts/NotoSerifDisplay-Variable.woff2          display serif, upright   (wdth 87.5, wght 300–500)
 *   src/fonts/NotoSerifDisplay-Italic-Variable.woff2   display serif, italic    (wdth 87.5, wght 300–500)
 *   src/fonts/NunitoSans-Variable.woff2                UI / body sans           (opsz 12, wdth 100, wght 300–800)
 *
 * Sources are the full variable TTFs from github.com/google/fonts. They are
 * large and git-ignored (scripts/font-src/); the script says how to fetch any
 * that are missing. Output is deterministic, so re-running is always safe —
 * unchanged fonts are left untouched.
 *
 * The copy sets pinyin and Sanskrit (IAST) transliteration in running text, so
 * every run prints a coverage report read from each font's cmap. Characters a
 * font lacks fall back to the next font in the CSS stack; romanised terms are
 * always set in the serif italic, which is the font that must cover them.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { create as openFont } from 'fontkit';
import subsetFont from 'subset-font';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The two overrides exist so the script can be exercised without touching the repo.
const SOURCE_DIR = process.env.FONT_SOURCE_DIR ?? path.join(ROOT, 'scripts', 'font-src');
const OUT_DIR = process.env.FONT_OUT_DIR ?? path.join(ROOT, 'src', 'fonts');
const GOOGLE_FONTS = 'https://raw.githubusercontent.com/google/fonts/main/ofl';

/** Unicode blocks to keep. Code points a font does not have are skipped. */
const KEEP_RANGES = [
  [0x0020, 0x007e, 'Basic Latin'],
  [0x00a0, 0x00ff, 'Latin-1 Supplement'],
  [0x0100, 0x017f, 'Latin Extended-A'],
  [0x0180, 0x024f, 'Latin Extended-B (pinyin ǎ ǐ ǒ ǔ ǖ ǘ ǚ ǜ)'],
  [0x02b0, 0x02ff, 'Spacing modifier letters (ʻ ʼ ˇ)'],
  [0x1e00, 0x1eff, 'Latin Extended Additional (IAST ṣ ṇ ṭ ḍ ṃ ḥ ṛ)'],
  [0x2000, 0x206f, 'General punctuation (— – ’ “ ” …)'],
  [0x2070, 0x209f, 'Superscripts and subscripts'],
  [0x20a0, 0x20cf, 'Currency symbols'],
  [0x2100, 0x214f, 'Letterlike symbols (№ ™)'],
  [0x2150, 0x218f, 'Number forms'],
  [0x2190, 0x21ff, 'Arrows (← → ↗)'],
  [0x2200, 0x22ff, 'Mathematical operators (− ≈)'],
  [0x25a0, 0x25ff, 'Geometric shapes (◆ ○)'],
  [0x2600, 0x27bf, 'Miscellaneous symbols and dingbats (❦)'],
  [0xfb00, 0xfb06, 'Latin ligature presentation forms'],
];

/**
 * Combining diacritics are kept only in fonts that can position them, i.e.
 * that have a GPOS `mark` feature (Cormorant). Jost has none, and there the
 * marks do harm: a shaper that finds no ǎ in the font decomposes it to
 * a + U+030C, finds both, and draws the caron beside the letter — instead of
 * letting the browser fall back to a font that has the real glyph.
 */
const COMBINING_MARKS = [0x0300, 0x036f];

/**
 * The site is English with romanised names (pinyin, Sanskrit IAST, Tibetan). Rather than whole Unicode
 * blocks beyond Latin-1, keep exactly the letters those romanisations use, plus Latin Extended-A
 * (European names), punctuation and a few symbols. Combining marks are dropped: every letter we
 * use exists precomposed. This keeps a large family like Noto Serif Display small.
 */
const ROMANISATION = [...'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜśṣṇṅñṭḍṃḥṛṝḷśŚṢṆṄÑṬḌṂḤṚ'].map((c) => c.codePointAt(0));
const COMPACT_RANGES = [
  [0x0020, 0x007e], [0x00a0, 0x00ff], [0x0100, 0x017f],
  [0x02bb, 0x02bc], [0x02c6, 0x02c7], [0x02d8, 0x02dd],
  [0x2010, 0x2027], [0x2030, 0x203a], [0x2044, 0x2044],
  [0x20ac, 0x20ac], [0x2116, 0x2116], [0x2122, 0x2122], [0x2212, 0x2212],
  ...ROMANISATION.map((cp) => [cp, cp]),
];
/** Features nobody reaches without hand-written font-feature-settings — they only add glyphs. */
const DROP_RARE_FEATURES = /^(aalt|smcp|c2sc|mgrk|rtlm|cpsp|zero|ordn|dlig|sinf|ss\d\d)$/;

const FONTS = [
  {
    label: 'Noto Serif Display',
    source: 'NotoSerifDisplay[wdth,wght].ttf',
    url: `${GOOGLE_FONTS}/notoserifdisplay/NotoSerifDisplay%5Bwdth%2Cwght%5D.ttf`,
    out: 'NotoSerifDisplay-Variable.woff2',
    // Slightly condensed: the house cut. The weight range covers light headings to medium labels.
    axes: { wdth: 87.5, wght: { min: 300, max: 500 } },
    weight: '300–500',
    ranges: COMPACT_RANGES,
    dropFeatures: DROP_RARE_FEATURES,
  },
  {
    label: 'Noto Serif Display Italic',
    source: 'NotoSerifDisplay-Italic[wdth,wght].ttf',
    url: `${GOOGLE_FONTS}/notoserifdisplay/NotoSerifDisplay-Italic%5Bwdth%2Cwght%5D.ttf`,
    out: 'NotoSerifDisplay-Italic-Variable.woff2',
    axes: { wdth: 87.5, wght: { min: 300, max: 500 } },
    weight: '300–500',
    ranges: COMPACT_RANGES,
    dropFeatures: DROP_RARE_FEATURES,
  },
  {
    label: 'Nunito Sans',
    source: 'NunitoSans[YTLC,opsz,wdth,wght].ttf',
    url: `${GOOGLE_FONTS}/nunitosans/NunitoSans%5BYTLC%2Copsz%2Cwdth%2Cwght%5D.ttf`,
    out: 'NunitoSans-Variable.woff2',
    axes: { YTLC: 500, opsz: 12, wdth: 100, wght: { min: 300, max: 800 } },
    weight: '300–800',
    ranges: COMPACT_RANGES,
    dropFeatures: DROP_RARE_FEATURES,
  },
];

/** name-table records kept beyond HarfBuzz's defaults: credits + OFL licence. */
const KEEP_NAME_IDS = [0, 7, 8, 9, 11, 12, 13, 14];

/** Transliteration letters the copy relies on; their capitals are checked too. */
const TRANSLITERATION =
  'ā á ǎ à ē é ě è ī í ǐ ì ō ó ǒ ò ū ú ǔ ù ǖ ǘ ǚ ǜ ü ś ṣ ṇ ṅ ñ ṭ ḍ ṃ ḥ ṛ'.split(' ');
const SYMBOLS = [...'←→↗·—–’“”…×°№™'];

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
const hex = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
const describe = (chars) => (chars.length ? chars.map((c) => `${c} ${hex(c)}`).join(', ') : 'none');
const weightAxis = (font) => {
  const axis = font.variationAxes?.wght;
  return axis ? `${axis.min}–${axis.max}` : null;
};

function reportMissingSources(missing) {
  console.error('\nFont sources are missing from scripts/font-src/ (git-ignored, so every');
  console.error('checkout has to download them once). Fetch them with:\n');
  console.error('  mkdir -p scripts/font-src');
  for (const font of missing) {
    console.error(`  curl -fL -o 'scripts/font-src/${font.source}' '${font.url}'`);
  }
  console.error('\nthen run `pnpm fonts:latin` again.');
  console.error('No GitHub access? Download the same families from https://fonts.google.com');
  console.error('and copy the variable TTFs into scripts/font-src/ under the names above.\n');
}

async function build(font) {
  const sourceBuffer = await readFile(path.join(SOURCE_DIR, font.source));
  const source = openFont(sourceBuffer);
  if (!weightAxis(source)) {
    throw new Error(`${font.source} has no weight axis — expected the variable TTF from google/fonts.`);
  }

  const positionsMarks = source.availableFeatures.includes('mark');
  const ranges = font.ranges ?? (positionsMarks ? [...KEEP_RANGES, COMBINING_MARKS] : KEEP_RANGES);
  const available = new Set(source.characterSet);
  const keep = [];
  for (const [from, to] of ranges) {
    for (let cp = from; cp <= to; cp += 1) if (available.has(cp)) keep.push(cp);
  }
  const keepFeatures = [...new Set(source.availableFeatures)].filter((tag) => !font.dropFeatures?.test(tag));

  const output = await subsetFont(sourceBuffer, String.fromCodePoint(...keep), {
    targetFormat: 'woff2',
    keepFeatures,
    preserveNameIds: KEEP_NAME_IDS,
    variationAxes: font.axes,
  });

  // Re-open what we are about to ship and prove nothing was lost on the way.
  const result = openFont(output);
  const lost = keep.filter((cp) => !result.hasGlyphForCodePoint(cp));
  if (lost.length) {
    throw new Error(`${font.out}: ${lost.length} requested characters did not survive subsetting.`);
  }
  if (weightAxis(result) !== font.weight) {
    throw new Error(`${font.out}: expected weight axis ${font.weight}, got ${weightAxis(result)}.`);
  }
  const extraAxes = Object.keys(result.variationAxes ?? {}).filter((tag) => tag !== 'wght');
  if (extraAxes.length) {
    throw new Error(`${font.out}: axes ${extraAxes.join(', ')} should have been pinned.`);
  }

  const outPath = path.join(OUT_DIR, font.out);
  const unchanged = existsSync(outPath) && (await readFile(outPath)).equals(output);
  if (!unchanged) await writeFile(outPath, output);

  const has = (ch) => result.hasGlyphForCodePoint(ch.codePointAt(0));
  const capitals = TRANSLITERATION.map((ch) => ch.toUpperCase()).filter((ch) => ch.length === 1);

  console.log(`\n${font.label}`);
  console.log(`  ${path.relative(ROOT, outPath)}  ${kb(output.length)} (${output.length} bytes) · ${unchanged ? 'unchanged' : 'written'}`);
  console.log(`  weight axis ${font.weight} · pinned ${Object.entries(font.axes).filter(([, v]) => typeof v === 'number').map(([k, v]) => `${k} ${v}`).join(', ')} · ${keep.length} characters · ${result.numGlyphs} glyphs`);
  console.log(`  features: ${keepFeatures.join(' ')}`);
  console.log(`  combining marks: ${font.ranges ? 'left out (compact set: precomposed letters only)' : positionsMarks ? 'kept' : 'left out (font cannot position them)'}`);
  console.log(`  pinyin / Sanskrit missing: ${describe(TRANSLITERATION.filter((ch) => !has(ch)))}`);
  console.log(`  …their capitals missing:   ${describe(capitals.filter((ch) => !has(ch)))}`);
  console.log(`  symbols missing:           ${describe(SYMBOLS.filter((ch) => !has(ch)))}`);
}

const missing = FONTS.filter((font) => !existsSync(path.join(SOURCE_DIR, font.source)));
if (missing.length) {
  reportMissingSources(missing);
  process.exit(1);
}

await mkdir(OUT_DIR, { recursive: true });
for (const font of FONTS) await build(font);
console.log('\nCharacters reported missing fall back to the next font in the CSS stack.');
