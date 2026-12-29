# Option Picker

A public page that picks unique random numbers from 1 through a chosen **option count**.

## Language

**Option count**:
The whole number of options to choose from. Options are numbered 1 through this count, inclusive. Allowed values are 1 through 100.
_Avoid_: max, range, n, pool size, X

**Pick count**:
The whole number of distinct options to draw. Allowed values are 1 through the current **option count**.
_Avoid_: sample size, k, how many, Y

**Option**:
One numbered choice from 1 through the **option count**.
_Avoid_: item, ticket, slot, entry

**Pick**:
One action that draws **pick count** unique **options**. Each **pick** is independent of earlier **picks**.
_Avoid_: generate, roll, draw session

**Result**:
The picked **options** from one **pick**, shown sorted low to high.
_Avoid_: output, selection, sample, answer
