import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = readdirSync(input)[0];
const bytes = readFileSync(join(input, name));

for (let i = 0; i < bytes.length; i++) {
  const folded = bytes[i] | 32;
  if (folded >= 97 && folded <= 122) {
    bytes[i] ^= 32;
  }
}

writeFileSync(join(output, name.replace(/\.in$/, '.out')), bytes);
