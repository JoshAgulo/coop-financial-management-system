const HEADER =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9-]+\))?!?: \S.*$/;

export function commitMessageProblems(message: string): string[] {
  const header = message.split('\n')[0]?.trim() ?? '';

  if (/^(Merge |Revert "|fixup! |squash! )/.test(header)) return [];

  const problems: string[] = [];
  if (!HEADER.test(header)) {
    problems.push('Use "type(scope): summary", for example "feat(api): add health route"');
  }
  if (header.length > 72) problems.push('Keep the first line to 72 characters or fewer');
  if (header.endsWith('.')) problems.push('Do not end the first line with a period');
  return problems;
}

export function isPrivatePath(file: string): boolean {
  const name = file.split('/').pop() ?? '';
  if (name === '.env.example') return false;
  return (
    name === '.env' ||
    name.startsWith('.env.') ||
    name === '.forbidden-words' ||
    file.startsWith('.private/')
  );
}

export function parseWordList(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim().toLowerCase())
    .filter((line) => line !== '' && !line.startsWith('#'));
}

export function containsForbiddenWord(text: string, words: string[]): boolean {
  const lower = text.toLowerCase();
  return words.some((word) => lower.includes(word));
}
