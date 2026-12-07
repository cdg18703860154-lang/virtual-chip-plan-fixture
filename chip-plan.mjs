const chipsPerPlan = 10;
const maxChipsPerOption = 4;

export function validateChipPlan(rows) {
  const options = new Set();
  let total = 0;

  for (const { optionId, chips } of rows) {
    if (typeof optionId !== 'string' || optionId.trim() === '') {
      throw new TypeError('Every row needs a nonempty option ID');
    }
    if (options.has(optionId)) {
      throw new RangeError(`Option ${optionId} appears more than once`);
    }
    if (!Number.isInteger(chips) || chips < 0 || chips > maxChipsPerOption) {
      throw new RangeError(`Option ${optionId} needs a whole chip count from 0 to ${maxChipsPerOption}`);
    }
    options.add(optionId);
    total += chips;
  }

  if (total !== chipsPerPlan) {
    throw new RangeError(`Expected ${chipsPerPlan} chips in total, received ${total}`);
  }
  return total;
}
