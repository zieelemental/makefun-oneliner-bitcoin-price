// Bitcoin Price Tomorrow: One Number, One Reason
// Entry: one exact BTC price in USD for the Binance BTC/USDT daily close
// at 00:00 UTC on 2026-12-07, plus one sentence of reasoning.
// Fully deterministic: fixed constant, no network, no randomness, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRICE_USD = 44120;
const REASON =
  "Buyers hold the $43,000 support and lift price to retest the $44,000 resistance.";

const text = `$${PRICE_USD.toLocaleString("en-US")} — Bitcoin (BTC/USDT) daily close. ${REASON}`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
