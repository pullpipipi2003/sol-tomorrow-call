import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entry =
  "Capped below broken $58.00 support at $56.40 while unflushed perp longs still pay +11% APR funding, Solana (SOL) closes tomorrow at $53.60-$54.30 as thin Sunday spot depth gives way to stop-loss clusters beneath Friday's $54.60 low. Invalidated on a 4-hour spot close above $58.20.";
writeFileSync(`${out}/entry.txt`, entry);
