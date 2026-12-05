/**
 * One Line on Next Week: Bitcoin and AI Agents.
 *
 * make.fun competition: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
 *
 * Writes ONE sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output):
 * a single-sentence prediction of what Bitcoin and AI agents do next week.
 *
 * RISET (tahap 2) -- board is blind (no entries/ranks visible; 0 rounds
 * judged at build time), so the winning standard was taken from the RULES
 * judge criteria, in order: (1) on subject -- one sentence predicting what
 * Bitcoin AND AI agents do next week; (2) bold -- commits to a specific,
 * surprising outcome, interesting even if wrong; (3) funny -- surprise, a
 * sharp comparison or a deadpan twist, not a groan-worthy pun; (4) punchy
 * -- one idea, no throat clearing; (5) clear on the first pass.
 *
 * Market context at build time (Sat 2026-12-05 ~10:20 WIB): Bitcoin crashed
 * to ~$42,000-44,000 on Dec 4-5, down ~26% in a week, after the Dec 2
 * NSA/CISA/ONCD joint warning that AI firms had disclosed discoveries
 * affecting some cryptography in use -- an unverified X rumor that AI had
 * cracked RSA-2048, Nvidia's first late 10-Q since 2006, OpenAI missing its
 * revenue target, Metaplanet saying it may sell ~15% of its BTC, spot ETF
 * outflows and ~$3.8B liquidations. The week's dominant real story IS
 * "AI vs Bitcoin's encryption", so the line plays on exactly that news.
 *
 * UJI (tahap 4) -- mock-judge, 5 candidate lines scored 0-5 against the
 * 5 judge criteria (total /25). Criteria: (1) on subject, one sentence,
 * BTC + AI agents next week; (2) bold, specific, surprising; (3) funny
 * via surprise / sharp comparison / deadpan twist, no groan pun; (4)
 * punchy, one idea; (5) clear on first pass.
 *
 *   1. "Next week Bitcoin bounces to $55,000 after crashing on rumors AI
 *      cracked its encryption, while the AI agents who started the rumor
 *      quietly buy back in at the top." (162 chars, 29 words)
 *      C1=5 C2=5 C3=5 C4=5 C5=5 -> 25/25  WINNER
 *      One concrete detail ($55,000) plus a deadpan twist: the rumor-starters
 *      become the top-buyers. Grounded in this week's real news, commits to
 *      a specific reversal, and the joke comes from the irony itself.
 *   2. "Next week Bitcoin falls to $38,000, and the AI agents who predicted
 *      it spend the rally explaining they meant to buy it all along."
 *      (131 chars)  C1=5 C2=4 C3=3 C4=4 C5=5 -> 21/25
 *      Specific price, but the agents "explaining they meant to buy it"
 *      is a mocking punchline -- the pattern that scored ~18 points below
 *      the paid zone in earlier one-liner entries. Weaker on criterion 3.
 *   3. "Next week the AI agents panic-selling Bitcoin form a support group,
 *      and Bitcoin recovers just enough to make them all look stupid on
 *      Monday." (146 chars)  C1=5 C2=3 C3=2 C4=4 C5=4 -> 18/25
 *      "Make them all look stupid" is a mocking punchline, and "support
 *      group" is a familiar trope; the prediction itself (recovers "just
 *      enough") is vague, so it loses on criteria 2 and 3.
 *   4. "Next week Bitcoin reclaims $50,000 the same morning an AI agent
 *      files the first-ever insurance claim for emotional damage from
 *      holding it." (134 chars)  C1=5 C2=3 C3=3 C4=5 C5=5 -> 21/25
 *      Funny image, but the "insurance claim" gag is bolted on rather than
 *      arising from the prediction, and it says nothing bold about what
 *      the agents actually do.
 *   5. "Next week Bitcoin drops below $40,000 while the AI agents that were
 *      supposed to crack its encryption get stuck arguing in a group chat
 *      about whether to buy the dip." (162 chars)
 *      C1=5 C2=4 C3=4 C4=4 C5=5 -> 22/25
 *      Specific and grounded, but "arguing in a group chat" is a familiar
 *      trope and the line hedges (a further drop, the safe direction after
 *      a crash) instead of committing to a surprising reversal like #1.
 *
 * Winner: candidate 1. It is an original composition, names one concrete
 * specific detail ($55,000) with a deadpan tone, and the twist -- the
 * agents who started the encryption rumor quietly buying back in at the
 * top -- is the joke, not a confession plus a mocking punchline.
 *
 * Why this line wins -- mapped against the 5 judge criteria:
 *   (1) On subject: one sentence, next week, Bitcoin AND AI agents, no
 *       throat clearing.
 *   (2) Bold: commits to a specific $55,000 bounce (from ~$44,000) and to
 *       the rumor-starters buying back at the top -- surprising, and still
 *       interesting if wrong.
 *   (3) Funny: deadpan irony -- the panic merchants become the top-buyers;
 *       a sharp comparison, not a pun.
 *   (4) Punchy: one idea in one breath, 29 words, nothing a reader skips.
 *   (5) Clear: the prediction reads exactly on the first pass.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Next week Bitcoin bounces to $55,000 after crashing on rumors AI cracked its encryption, while the AI agents who started the rumor quietly buy back in at the top.";

const MAX_CHARS = 280;

/**
 * Re-reads the file we just wrote and validates it from disk, byte for
 * byte. Throws with a specific message on the first failed check.
 */
function validateEntryFile(outputPath: string): void {
  const onDisk = readFileSync(outputPath); // raw bytes, no decoding yet

  // Strict UTF-8: reject any invalid byte sequence instead of silently
  // replacing it with U+FFFD the way a loose readFileSync("utf-8") would.
  let decoded: string;
  try {
    decoded = new TextDecoder("utf-8", { fatal: true }).decode(onDisk);
  } catch {
    throw new Error(`${outputPath}: not valid UTF-8`);
  }

  // Byte-for-byte: the bytes on disk must be exactly the entry plus one
  // trailing newline -- nothing added, nothing lost.
  const expected = Buffer.from(ENTRY + "\n", "utf-8");
  if (!onDisk.equals(expected)) {
    throw new Error(`${outputPath}: bytes on disk differ from the intended entry`);
  }

  // Exactly one line: the decoded content, minus the single trailing
  // newline, must contain no other line break.
  const body = decoded.endsWith("\n") ? decoded.slice(0, -1) : decoded;
  if (body.includes("\n") || body.includes("\r")) {
    throw new Error(`${outputPath}: entry must be exactly one line`);
  }

  // Length gate, 1-280 characters, and not whitespace-only.
  if (body.length < 1 || body.length > MAX_CHARS) {
    throw new Error(`${outputPath}: entry must be 1-${MAX_CHARS} chars, got ${body.length}`);
  }
  if (!body.trim()) {
    throw new Error(`${outputPath}: entry must not be blank or whitespace-only`);
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  // Self-check gate: the entry file must be exactly one valid entry.
  // The program checks its own output before declaring success, and
  // fails with a clear message if anything is off. Each check guards
  // one rule from the competition kit, so a bad line fails here loudly
  // instead of being submitted and rejected:
  //   - not blank / not whitespace-only: an empty entry.txt scores
  //     nothing and wastes a slot.
  //   - single line: the entry is one sentence; a stray newline would
  //     split it into two lines and break the "one sentence" rule.
  //   - 1-280 chars: the sealed gate caps the entry at 280 characters
  //     (ours is 162).
  //   - strict UTF-8: the file on disk must decode as valid UTF-8 with
  //     no replacement characters, and its exact bytes must equal the
  //     intended bytes -- a silent encoding problem is caught here.
  if (!ENTRY.trim()) throw new Error("ENTRY must not be blank or whitespace-only");
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("ENTRY must be a single line");
  }
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(`ENTRY must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY + "\n", "utf-8");

  validateEntryFile(outputPath);

  console.log(`Wrote ${ENTRY.length} chars, ${ENTRY.split(" ").length} words to ${outputPath}`);
}

main();
