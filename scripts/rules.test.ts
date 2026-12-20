import { describe, expect, it } from 'vitest';
import {
  commitMessageProblems,
  containsForbiddenWord,
  isPrivatePath,
  parseWordList,
} from './rules.ts';

describe('commitMessageProblems', () => {
  it.each(['feat(api): add health route', 'chore: set up repository', 'feat!: change API'])(
    'accepts "%s"',
    (message) => {
      expect(commitMessageProblems(message)).toEqual([]);
    },
  );

  it.each(['added stuff', 'Feat: x', 'fix: ends with a period.', `feat: ${'x'.repeat(80)}`])(
    'rejects "%s"',
    (message) => {
      expect(commitMessageProblems(message)).not.toEqual([]);
    },
  );
});

describe('private content', () => {
  it('blocks secret files but allows the example', () => {
    expect(isPrivatePath('apps/api/.env')).toBe(true);
    expect(isPrivatePath('.private/register.md')).toBe(true);
    expect(isPrivatePath('apps/api/.env.example')).toBe(false);
  });

  it('finds listed words regardless of case', () => {
    const words = parseWordList('# comment\nSecretName\n\n');

    expect(words).toEqual(['secretname']);
    expect(containsForbiddenWord('the SECRETNAME office', words)).toBe(true);
    expect(containsForbiddenWord('a fictional office', words)).toBe(false);
  });
});
