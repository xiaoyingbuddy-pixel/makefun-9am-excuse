// Writes one one-line excuse for missing a 9 a.m. call to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "I heard it ring, I looked right at it, and we both silently agreed to pretend it never happened.");
