import { readFileSync } from 'node:fs';
import { loadForbiddenWords } from './forbiddenWords.ts';
import { commitMessageProblems, containsForbiddenWord } from './rules.ts';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/checkCommitMessage.ts <message-file>');

const message = readFileSync(file, 'utf8')
  .split('\n')
  .filter((line) => !line.startsWith('#'))
  .join('\n')
  .trim();

const problems = commitMessageProblems(message);
if (containsForbiddenWord(message, loadForbiddenWords())) {
  problems.push('The message contains a private word');
}

if (problems.length > 0) {
  console.error(`Commit message rejected:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
