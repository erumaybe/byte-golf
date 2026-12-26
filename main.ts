

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name))
    writeFileSync(path.split('in').join('out'), Array.from (readFileSync(path, 'utf8')).reduce((a, b) => b + a, "").split('\n')
    .filter((a, b) => b + a.length > 0)
    .map((line) => line + '\n').reduce((a, b) => b + a, ""));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path'