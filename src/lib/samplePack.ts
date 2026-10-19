/**
 * The bundled sample pack for the landing screen's one-tap load-sample
 * affordance.
 *
 * The fixture pack ships in every build, the dev server and PR previews
 * included, since juggling JSON files on a phone makes the file picker a
 * toll-gate. Importing the raw text with Bun's text loader—rather than importing
 * the JSON module directly—sends the sample through {@link loadPackFromText}
 * exactly as a picked or dropped file would be, so it hashes identically to the
 * same file loaded by hand.
 */

import ozymandiasRaw from "../../packs/ozymandias.json" with { type: "text" };

/**
 * The raw text of `packs/ozymandias.json`, as bundled at build time.
 *
 * TypeScript 7.0 types an import from its file extension and ignores the
 * `type` attribute, so it sees the parsed JSON; the text loader makes it a
 * string.
 */
export const SAMPLE_PACK_TEXT = ozymandiasRaw as unknown as string;
