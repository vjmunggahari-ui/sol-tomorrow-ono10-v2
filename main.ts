// SOL Tomorrow: The Sharpest Call Wins — entry program.
// Live anchor, fetched at build time (2026-12-05 01:16 WIB / 2026-12-04 18:16 UTC):
//   SOL $63.21 on CoinGecko (-5.86% 24h), $63.25 Coinbase spot.
//   Coinbase 24h: high $70.78, low $62.90, open $67.04. BTC $49,707 (-4.51% 24h).
// Driver: Friday's flush to the $62.90 low was a long-liquidation cascade
//   (~$50.8M longs liquidated, CoinCentral/Blockmetric) as BTC slid into the
//   Dec 9 Fed decision; US spot SOL ETF flows were flat ($0 on 4 Dec), so no
//   ETF-inflow driver — the call is a stabilization bounce off the flush low,
//   not an inflow story. Invalidation sits at the real flush low, $62.90.
// Deterministic: the entry text is a constant baked in at build time, so two
// runs produce byte-identical /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes Saturday at $64-$66 as the $50M long-liquidation flush exhausts at the $62.90 low, with BTC steadying near $49,700 and thin weekend liquidity lifting it back toward $65. Invalid below $62.90: losing the flush low breaks the stabilization and reopens the slide toward $60.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
