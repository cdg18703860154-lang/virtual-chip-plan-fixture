# Validate a ten-chip puzzle plan

A virtual chip plan is complete when each row names a different option, each chip count is a whole number from zero to four, and the total is exactly ten. A row with zero chips still needs its own option ID. `validateChipPlan` returns the complete total or throws an error describing the invalid input.

```js
import { validateChipPlan } from './chip-plan.mjs';

validateChipPlan([
  { optionId: 'amber-badger', chips: 4 },
  { optionId: 'paper-comet', chips: 4 },
  { optionId: 'violet-cabin', chips: 2 },
]); // 10
```

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test chip-plan.test.mjs
```

## Source context

The independent Erstwhile Companion shows these constraints in its manual allocation planner. This fixture demonstrates them with independently written code and fictional picks. Its scope is input validation for a puzzle and it offers no trading or investment advice. [Erstwhile Companion allocation planner](https://erstwhile.cc/tools/#allocation-form)
