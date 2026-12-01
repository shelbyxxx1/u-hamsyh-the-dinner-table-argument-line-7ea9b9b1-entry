import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = 'Brownies should never have nuts; dessert is no place for tiny furniture to interrupt the chocolate.';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';

await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, 'entry.txt'), `${entry}\n`, 'utf8');
