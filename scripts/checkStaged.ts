import { execFileSync } from 'node:child_process';
import { loadForbiddenWords } from './forbiddenWords.ts';
import { containsForbiddenWord, isPrivatePath } from './rules.ts';

function git(...args: string[]): string {
  return execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  });
}

const words = loadForbiddenWords();
const files = git('diff', '--cached', '--name-only', '--diff-filter=ACMR')
  .split('\n')
  .filter(Boolean);
const problems: string[] = [];

for (const file of files) {
  if (isPrivatePath(file)) problems.push(`${file}: private file, unstage it`);

  const added = git('diff', '--cached', '--unified=0', '--', file)
    .split('\n')
    .filter((line) => line.startsWith('+') && !line.startsWith('+++'))
    .join('\n');

  if (containsForbiddenWord(`${file}\n${added}`, words)) {
    problems.push(`${file}: contains a private word`);
  }
}

if (problems.length > 0) {
  console.error(`Commit blocked:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
if (words.length === 0) {
  console.warn('Note: no .forbidden-words file, so private words are not being checked.');
}
