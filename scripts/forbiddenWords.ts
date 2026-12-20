import { existsSync, readFileSync } from 'node:fs';
import { parseWordList } from './rules.ts';

export function loadForbiddenWords(file = '.forbidden-words'): string[] {
  return existsSync(file) ? parseWordList(readFileSync(file, 'utf8')) : [];
}
