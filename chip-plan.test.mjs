import assert from 'node:assert/strict';
import test from 'node:test';

import { validateChipPlan } from './chip-plan.mjs';

const plan = [
  { optionId: 'amber-badger', chips: 4 },
  { optionId: 'paper-comet', chips: 4 },
  { optionId: 'violet-cabin', chips: 2 },
  { optionId: 'tin-lantern', chips: 0 },
];

test('accepts a ten-chip plan with both endpoint chip counts', () => {
  assert.equal(validateChipPlan(plan), 10);
  assert.equal(validateChipPlan([...plan].reverse()), 10);
});

test('a zero-chip row still cannot duplicate another option', () => {
  const duplicate = { optionId: 'amber-badger', chips: 0 };
  assert.throws(() => validateChipPlan([...plan.slice(0, 3), duplicate]), /appears more than once/);
});

test('rejects negative, above-cap, fractional, and text chip counts', () => {
  for (const chips of [-1, 5, 1.5, '4']) {
    const invalid = { ...plan[0], chips };
    assert.throws(() => validateChipPlan([invalid, ...plan.slice(1)]), /whole chip count from 0 to 4/);
  }
});

test('rejects otherwise valid rows when their total is too low or too high', () => {
  for (const chips of [1, 3]) {
    const changed = { ...plan[2], chips };
    assert.throws(() => validateChipPlan([plan[0], plan[1], changed, plan[3]]), /Expected 10 chips in total/);
  }
});

test('rejects rows with missing or blank option IDs', () => {
  assert.throws(() => validateChipPlan([{ chips: 4 }, ...plan.slice(1)]), /nonempty option ID/);
  assert.throws(() => validateChipPlan([{ optionId: ' ', chips: 4 }, ...plan.slice(1)]), /nonempty option ID/);
});
