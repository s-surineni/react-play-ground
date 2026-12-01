# TableRows — Code Review (living document)

> **Purpose:** keep a running review of `TableRows.tsx`. Update the checklist and the
> changelog at the bottom as fixes land; do not delete resolved items, tick them.

| Field | Value |
|-------|-------|
| Status | 🟡 Reviewed — fixes pending |
| Last updated | 2026-11-12 |
| Reviewed commit | `9951c50` — *Reuse shared User type and derive sort order type from constants* |
| File | `src/components/TempPlayground/TableRows.tsx` |
| Verified with | `npx tsc --noEmit` (clean), `npx eslint src/components/TempPlayground/TableRows.tsx` (clean) |

## Verdict

The core idea is right: sorting is **derived** with `useMemo` instead of duplicated into
state, the input array is copied before `sort`, keys use `id`, `scope="col"` and `<caption>`
are present. That is a good baseline.

What is missing is **user-facing sort feedback and accessibility** (the headers only respond
to mouse clicks and the active sort is invisible), plus a handful of naming/structure problems
that will bite as soon as a fourth column is added. One finding is a hard lint failure.

## Terms

**Derived value / "derive with `useMemo`"** — a value computed during render from existing
state and props instead of being stored in its own `useState`. Here `rows` is derived from
`data` + `sortCol` + `sortOrder`, so there is only one source of truth and nothing can go stale.
`useMemo` adds caching, not correctness: the value would still be right without it, it would
just re-sort on every render.

## Severity legend

| Tag | Meaning |
|-----|---------|
| 🔴 | Must fix — broken, inaccessible, or fails a project check |
| 🟠 | Should fix — bug risk, confusing behavior, or maintainability debt |
| 🟡 | Nice to have — polish and consistency |

## Findings

| ID | Sev | Area | Finding |
|----|-----|------|---------|
| A1 | 🔴 | A11y | Sortable `<th>` uses `onClick` only — not keyboard reachable, no `aria-sort` |
| A2 | 🔴 | A11y | Active sort has no visual indicator (▲/▼) and no `cursor: pointer` affordance |
| L1 | ✅ | Lint | ~~`NAME` is declared but never used~~ — resolved 2026-11-12, `sortBy(NAME)` now used |
| B1 | 🟠 | Behavior | Switching columns keeps the previous direction instead of resetting to ascending |
| B2 | 🟠 | Behavior | No third-click state to return to the original (unsorted) order |
| B3 | 🟠 | Behavior | Descending is implemented with `.reverse()`, which also reverses tie order |
| S1 | 🟠 | Typing | `sortCol` and `sortOrder` are two states that can contradict each other |
| S2 | 🟠 | Typing | `sortCol` is `keyof User \| null`, which includes `id` even though `sortBy` forbids it |
| N1 | 🟠 | Naming | `setSordOrder` typo (`Sord` → `Sort`) |
| N2 | 🟠 | Naming | `NAME`, `OCCUPATION`, `AGE` look like module constants but are recreated every render |
| N3 | ✅ | Consistency | ~~`sortBy('name')` uses a literal while the other two use constants~~ — all three now use the constants |
| R1 | 🟠 | Structure | Header markup is duplicated 3×; `colSpan={3}` is hardcoded and will drift |
| R2 | 🟠 | Structure | Column list is not derived from the `User` type, so adding a field is a 3-place edit |
| Q1 | 🟡 | Data | Empty state checks `data.length` but renders `rows` |
| Q2 | 🟡 | Performance | `localeCompare` is called per comparison with no shared `Intl.Collator` |
| Q3 | 🟡 | Correctness | Option-less `localeCompare` sorts `"Item 2"` after `"Item 10"` and is case/locale naive |
| Q4 | 🟡 | Style | `sortOrder == DESC` uses loose equality; file formatting is inconsistent |
| T1 | 🟡 | Tests | No tests cover sorting, toggle order, or the empty state |
| D1 | 🟡 | Docs | `sortCol` is tracked but never rendered, so it is invisible to the user |

---

## Details

### A1 🔴 Sortable headers are mouse-only

```tsx
<th scope="col" onClick={() => sortBy('name')}>Name</th>
```

A `<th>` with `onClick` is not focusable, has no role, and does not fire on Enter/Space, so
keyboard and screen-reader users cannot sort at all. It also exposes no sort state.

**Fix:** put a real `<button>` inside the `<th>` and set `aria-sort` on the `<th>`:

```tsx
<th
  scope="col"
  aria-sort={
    order === 'asc' ? 'ascending' : order === 'desc' ? 'descending' : 'none'
  }
>
  <button type="button" onClick={() => sortBy(key)}>
    {label} {order === 'asc' ? '▲' : order === 'desc' ? '▼' : ''}
  </button>
</th>
```

`aria-sort` belongs on the header cell, not the button, and `'none'` is the correct value for
"sortable but not currently sorted".

### A2 🔴 No visual sort state

`sortCol` is stored but never read in JSX. Users get no arrow, no `aria-sort`, and no pointer
cursor, so the table looks static. The indicator above fixes this; add `cursor: pointer` (or
button styling) for the affordance.

### L1 ✅ Unused binding fails lint — resolved

```
9:12  error  'NAME' is assigned a value but never used  @typescript-eslint/no-unused-vars
```

`NAME` was added with the constants refactor but the Name header still used `'name'`.
As of 2026-11-12 the header calls `sortBy(NAME)` and ESLint is clean. The tuple itself can
still be replaced by the column config in the appendix (see R1/R2).

### B1 🟠 Direction leaks across columns

```tsx
function sortBy(sortKey: Exclude<keyof User, 'id'>) {
  setSortCol(sortKey)
  if (!sortOrder || sortOrder == DESC) setSordOrder(ASC)
  else setSordOrder(DESC)
}
```

`sortOrder` is never reset when `sortKey` changes. Sort by name ascending, then click Age, and
you get ages **descending**. Most tables reset to ascending on a new column; either do that or
document the "sticky direction" choice (Excel-style). Pick one deliberately.

### B2 🟠 No way back to the original order

The cycle is `null → asc → desc → asc → …`. There is no third click to clear the sort, so the
user cannot restore the data's original order. `null → asc → desc → null` is a common pattern.

### B3 🟠 `.reverse()` for descending

```tsx
return sortOrder === DESC ? sorted.reverse() : sorted
```

Reversing a stable ascending sort also reverses the order of equal elements, and it makes the
"descending" semantics depend on `Array.prototype.sort` stability. Cleaner and cheaper to fold
direction into the comparator:

```tsx
const dir = sort.order === 'asc' ? 1 : -1
return [...data].sort((a, b) => dir * compare(a, b, sort.key))
```

### S1 🟠 Two states, four combinations, one invalid

`sortCol: keyof User | null` and `sortOrder: SortOrder | null` allow `{ col: 'name', order: null }`,
which the memo silently treats as "unsorted". Collapse them into one state so invalid states
are unrepresentable:

```tsx
const [sort, setSort] = useState<{ key: SortKey; order: SortOrder } | null>(null)
```

It also lets you update with a single functional `setSort(prev => …)`, removing the closure
read of `sortOrder` inside `sortBy`.

### S2 🟠 `sortCol` is wider than the handler

`sortBy` correctly takes `Exclude<keyof User, 'id'>`, but the state accepts `'id'`. Define once
and reuse:

```tsx
type SortKey = Exclude<keyof User, 'id'>
const [sortCol, setSortCol] = useState<SortKey | null>(null)
```

### N1 🟠 `setSordOrder`

Typo in a state setter. Rename to `setSortOrder` (and if you adopt S1, it disappears).

### N2 🟠 Constants defined inside the component

```tsx
const [NAME, OCCUPATION, AGE] = ['name', 'occupation', 'age'] as const
const ASC = 'Asc', DESC = 'Desc'
```

These are re-evaluated on every render and their SCREAMING_CASE reads as module-level config.
Move them to module scope, and use lowercase values (`'asc' | 'desc'`) for the wire/state value
while keeping display labels separate. `DESC` also appears in the `useMemo` dependency list,
which is noise — strings are stable.

### N3 ✅ Inconsistent key usage — resolved

All three headers now pass a constant (`NAME`, `AGE`, `OCCUPATION`) to `sortBy`; the `'name'`
literal is gone. They should still be driven by one `COLUMNS` source of truth (R1/R2).

### R1/R2 🟠 Duplicated header markup and hardcoded `colSpan`

Three near-identical `<th>` blocks plus `colSpan={3}` means a fourth column is a three-place
edit (header, constant tuple, `colSpan`). A single `COLUMNS` array removes the drift and lets
`colSpan={COLUMNS.length}` stay correct automatically.

### Q1 🟡 Empty check uses the wrong array

```tsx
{data.length === 0 ? … : rows.map(…)}
```

Same length today, but `rows` is what is rendered. Check `rows.length` so the guard matches
what it protects (and keeps working if filtering is added later).

### Q2/Q3 🟡 String comparison quality

`String(x).localeCompare(String(y))` constructs/negotiates collation on every comparison and
uses default options. Hoist one collator and opt into numeric ordering:

```tsx
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
```

`numeric: true` sorts `"Item 2"` before `"Item 10"`; `sensitivity: 'base'` makes
`"alice"`/`"Alice"` tie instead of interleaving unpredictably.

### Q4 🟡 Loose equality and formatting

`sortOrder == DESC` works because both sides are strings, but the project targets strict TS
and should use `===`. The `sortBy` body and the `sortBy(OCCUPATION\n)}` JSX are misindented;
run the formatter/prettier pass so the file reads cleanly.

### T1 🟡 No coverage for this component

`TempPlayground.test.jsx` tests a different playground (connect-four) and imports
`TempPlayground.module.css`, which this component does not use. Add focused RTL tests:
click a header → ascending, click again → descending, `aria-sort` updates, empty `data` renders
the "No users found" cell with the right `colSpan`.

### D1 🟡 `sortCol` never surfaced

Fine to keep once A2 is addressed, but today it is state with no observable effect beyond the
memo, which makes it easy to assume it is dead code.

---

## Appendix — suggested implementation

Keeps the original structure, fixes every 🔴/🟠 finding, and makes `colSpan` derive from the
columns:

```tsx
import { useMemo, useState } from "react"
import type { User } from './types'

type SortKey = Exclude<keyof User, 'id'>
type SortOrder = 'asc' | 'desc'

const COLUMNS: ReadonlyArray<{ key: SortKey; label: string }> = [
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age' },
  { key: 'occupation', label: 'Occupation' },
]

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

function compare(a: User, b: User, key: SortKey): number {
  const x = a[key]
  const y = b[key]
  if (typeof x === 'number' && typeof y === 'number') return x - y
  return collator.compare(String(x), String(y))
}

interface TableRowsProps {
  data: User[]
}

function TableRows({ data }: TableRowsProps) {
  const [sort, setSort] = useState<{ key: SortKey; order: SortOrder } | null>(null)

  const rows = useMemo(() => {
    if (!sort) return data
    const direction = sort.order === 'asc' ? 1 : -1
    return [...data].sort((a, b) => direction * compare(a, b, sort.key))
  }, [data, sort])

  function sortBy(key: SortKey) {
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, order: 'asc' }
      if (prev.order === 'asc') return { key, order: 'desc' }
      return null
    })
  }

  return (
    <table>
      <caption>Users</caption>
      <thead>
        <tr>
          {COLUMNS.map(({ key, label }) => {
            const order = sort && sort.key === key ? sort.order : null
            return (
              <th
                key={key}
                scope="col"
                aria-sort={
                  order === 'asc' ? 'ascending' : order === 'desc' ? 'descending' : 'none'
                }
              >
                <button type="button" onClick={() => sortBy(key)}>
                  {label}
                  {order === 'asc' ? ' ▲' : order === 'desc' ? ' ▼' : ''}
                </button>
              </th>
            )
          })}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={COLUMNS.length}>No users found</td>
          </tr>
        ) : (
          rows.map(({ id, name, age, occupation }) => (
            <tr key={id}>
              <td>{name}</td>
              <td>{age}</td>
              <td>{occupation}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default TableRows
```

Note: this changes B1/B2 behavior (new column resets to ascending; third click clears). If the
sticky-direction or two-state cycle is intentional, keep it but document it here.

---

## Fix checklist

Tick items as they are fixed in `TableRows.tsx`; add a changelog line below each time.

- [ ] A1 — header is a `<button>` inside `<th>`; `aria-sort` set
- [ ] A2 — sort indicator arrows + pointer affordance
- [x] L1 — remove unused `NAME`; `npm run lint` clean *(2026-11-12, `NAME` now used instead)*
- [ ] B1 — decide and document column-change direction
- [ ] B2 — decide whether third click clears sort
- [ ] B3 — direction multiplier instead of `.reverse()`
- [ ] S1 — single sort state object
- [ ] S2 — `SortKey` type reused for state
- [ ] N1 — `setSordOrder` renamed/removed
- [ ] N2 — constants (collator, columns) hoisted to module scope
- [x] N3 — all three headers use the key constants (literal `'name'` removed)
- [ ] R2 — all columns driven by a single `COLUMNS` config
- [ ] R1/R2 — `colSpan={COLUMNS.length}`; header rendered from config
- [ ] Q1 — empty check uses `rows.length`
- [ ] Q2/Q3 — shared `Intl.Collator` with `numeric: true`
- [ ] Q4 — strict equality + formatting pass
- [ ] T1 — RTL tests for sort cycle, `aria-sort`, empty state

## Changelog

| Date | Change |
|------|--------|
| 2026-11-12 | Initial review at `9951c50`. `tsc` clean; ESLint reports 1 error (`NAME` unused). |
| 2026-11-12 | **L1 + N3 resolved.** Name header changed to `sortBy(NAME)`, clearing the unused-var error. Intermediate edit dropped the `>` and label (`<th …}</th>`), which broke parsing — restored to `<th scope="col" onClick={() => sortBy(NAME)}>Name</th>`. Re-verified: `tsc` and ESLint both exit 0. Findings A1/A2/B*/S*/N1/N2/R*/Q*/T1 remain open. |
