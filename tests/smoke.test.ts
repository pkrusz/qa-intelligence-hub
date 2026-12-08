import { expect, test } from 'vitest';
import { projectName } from '../src/index.ts';

test('loads the project module', () => {
  expect(projectName).toBe('QA Intelligence Hub');
});
