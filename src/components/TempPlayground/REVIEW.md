# TempPlayground – Review & Fix Tracker

Reviewed files: `TempPlayground.tsx`, `TrafficLight.tsx`, `Lamp.tsx`, `Lamp.module.css`, `TempPlayground.test.jsx`

---

## Issues

### 1. `TempPlayground.tsx` renders the wrong component
**File:** `TempPlayground.tsx`  
**Status:** [ ] open

The playground renders `<TrafficLight />` but the test suite (`TempPlayground.test.jsx`) is written for a Connect-Four board — it expects `cell-{r}-{c}` test IDs, a `status` element, a `reset` button, and `TempPlayground.module.css` classes (`red`, `blue`, `win`). The component and the tests describe completely different things.

**Fix:** Either replace `<TrafficLight />` with the Connect-Four board component the tests expect, or delete the test file and decide which feature this playground is actually for.

---

### 2. `TempPlayground.module.css` is missing
**File:** `TempPlayground.test.jsx` line 4  
**Status:** [ ] open

The test imports `./TempPlayground.module.css` (for `.red`, `.blue`, `.win` class assertions), but no such file exists in the folder. This causes a module-not-found error at test time.

**Fix:** Create `TempPlayground.module.css` with at least `.red`, `.blue`, and `.win` class names once the board component is in place.

---

### 3. `TrafficLight` props are untyped (`onChange` is `any`)
**File:** `TrafficLight.tsx` line 3  
**Status:** [ ] open

`onChange` has no type annotation and falls through to `any`. TypeScript reports:
```
TS7031: Binding element 'onChange' implicitly has an 'any' type.
```

**Fix:** Define a props interface and type `onChange` explicitly, e.g.:
```ts
interface TrafficLightProps {
  initialLight?: 'red' | 'yellow' | 'green';
  durations?: { red: number; yellow: number; green: number };
  onChange: (light: 'red' | 'yellow' | 'green') => void;
}
```

---

### 4. `onChange` is required but `TempPlayground` passes no value
**File:** `TempPlayground.tsx` → `TrafficLight.tsx`  
**Status:** [ ] open

TypeScript reports:
```
TS2741: Property 'onChange' is missing in type '{}' but required in type '{ … onChange: any; }'.
```
`<TrafficLight />` is called with no props, yet `onChange` has no default.

**Fix:** Either give `onChange` a default value (e.g. `onChange = () => {}`) or pass a handler from `TempPlayground`.

---

### 5. `Lamp` props are untyped
**File:** `Lamp.tsx` line 2  
**Status:** [ ] open

Both `color` and `isLit` are implicitly `any`:
```
TS7031: Binding element 'color' implicitly has an 'any' type.
TS7031: Binding element 'isLit' implicitly has an 'any' type.
```

**Fix:** Add a typed props interface:
```ts
interface LampProps {
  color: 'red' | 'yellow' | 'green';
  isLit: boolean;
}
```

---

### 6. `TrafficLight` never passes props to `Lamp`
**File:** `TrafficLight.tsx` line 5  
**Status:** [ ] open

`<Lamp />` is rendered with no props even though `Lamp` expects `color` and `isLit`. TypeScript reports:
```
TS2739: Type '{}' is missing the following properties from type '{ color: any; isLit: any; }': color, isLit
```
The lamp will always render in an indeterminate state.

**Fix:** Pass the current light state down: `<Lamp color={currentLight} isLit={true} />` (once `TrafficLight` manages state).

---

### 7. `TrafficLight` has no state machine — it never changes light
**File:** `TrafficLight.tsx`  
**Status:** [ ] open

The component accepts `initialLight` and `durations` but never uses them. No `useState`/`useEffect` drives transitions, so the light never advances and `onChange` is never called.

**Fix:** Implement the timer loop with `useEffect` and `useState`, cycling through `red → green → yellow → red` using the provided durations and calling `onChange` on each transition.

---

### 8. `Lamp.module.css` uses `color: red` (text color instead of background)
**File:** `Lamp.module.css`  
**Status:** [ ] open

```css
.lamp {
    color: red;        /* sets text colour, not the lamp colour */
    background: red;   /* hardcoded red regardless of prop */
}
```
The `color` property affects text, not the lamp appearance. The background is also hardcoded rather than driven by the `color` prop.

**Fix:** Remove `color: red`. Drive the background from a CSS custom property or inline style so `Lamp` can reflect its `color` prop. For example, pass `style={{ background: color }}` from the component, or use a data attribute and CSS selectors.

---

### 9. `TrafficLight` wraps lamps in `aria-hidden="true"`
**File:** `TrafficLight.tsx` line 4  
**Status:** [ ] open

`aria-hidden="true"` hides the entire traffic light from assistive technologies, with no visible text alternative anywhere in the tree. Screen-reader users get nothing.

**Fix:** Remove `aria-hidden` and instead add an accessible label to the container (`aria-label="Traffic light"`) and an `aria-label` or visually-hidden text on each `Lamp` to announce the current state (e.g. `aria-label="Red light, stop"`).

---

### 10. `data.ts` and `types.ts` are unused
**File:** `data.ts`, `types.ts`  
**Status:** [ ] open

Neither file is imported by any component in this folder. They appear to be leftover from a previous playground exercise.

**Fix:** Delete them, or move them into a dedicated sub-folder if they belong to a future exercise.

---

## Summary

| # | File | Severity | Category |
|---|------|----------|----------|
| 1 | `TempPlayground.tsx` | 🔴 High | Wrong component rendered |
| 2 | (missing) `TempPlayground.module.css` | 🔴 High | Missing file — tests crash |
| 3 | `TrafficLight.tsx` | 🟠 Medium | Implicit `any` on `onChange` |
| 4 | `TempPlayground.tsx` | 🟠 Medium | Required prop not passed |
| 5 | `Lamp.tsx` | 🟠 Medium | Implicit `any` on props |
| 6 | `TrafficLight.tsx` | 🟠 Medium | Props never forwarded to `Lamp` |
| 7 | `TrafficLight.tsx` | 🟠 Medium | No state machine / no transitions |
| 8 | `Lamp.module.css` | 🟡 Low | Wrong CSS property + hardcoded colour |
| 9 | `TrafficLight.tsx` | 🟡 Low | Accessibility — `aria-hidden` with no alternative |
| 10 | `data.ts`, `types.ts` | 🟡 Low | Dead code / leftover files |
