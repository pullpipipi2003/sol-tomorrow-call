import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'Solana (SOL) settles at $58.80-$59.80 tomorrow, since losing the $65 shelf failed to flush $4.1B in perp open interest or positive funding, leaving crowded longs exposed to a stop-sweep under $60 in thin spot books. Invalidated on a 4-hour close above $65.40, reclaiming broken support.'
);
