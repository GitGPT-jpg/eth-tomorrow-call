// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry
// (u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
// One short forecast: a price call, the thesis behind it, and the level at
// which the idea is wrong. Anchored to Dec 6, 2026: ETH ~$1,336 (Dec 5 close
// $1,413, Dec 4 close $1,414, Dec 3 close $1,614), 24h low $1,243, $600M of
// liquidations, $70M of ETF outflows, BTC down with it ($52,853 to ~$43,100).
// Writes the call to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Cap: 1-600 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const CALL =
  "ETH $1,290 by tomorrow's close. ETH fell $1,614 to $1,336 in three days on $600M of liquidations and $70M of ETF outflows, and every bounce dies under $1,424; with BTC still hunting below $45K, ETH grinds down to retest the $1,276–$1,290 shelf where dip buyers last stepped in. Wrong if ETH reclaims $1,424 — that means the flush is over and shorts are trapped.";

// Call + mechanism + falsifiable invalidation, nothing else.
if (CALL.length > 600) throw new Error(`call is ${CALL.length} chars, over the 600-char cap`);
if (CALL.length < 1) throw new Error("call is empty");
if (!CALL.includes("$1,290")) throw new Error("call must name its price");
if (!CALL.includes("$1,424")) throw new Error("call must name its invalidation level");
if (!CALL.includes("$1,276")) throw new Error("call must name the shelf it retests");
if (!CALL.includes("Wrong if")) throw new Error("call must state where it is wrong");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, CALL, "utf8");
console.log(`wrote ${CALL.length} chars from ${SCRIPT_DIR} to ${OUT_PATH}`);
