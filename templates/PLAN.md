# Plan: <redesign of X>

> Local planning file. Do not commit.
> To run: open the agent in `<folder>` and ask "Follow <part> of ../<this file>". Read the handoff file first if one exists.

## 0. Session rules

- **Language:** replies to the owner in <language>; code, docs and commits in <language>.
- **Way of working:** one session, sequential work; <subagents allowed or not>.
- **Commits:** small, one per phase or section, Conventional Commits, <co-author line: yes or no>.
- **Push, merge and deploy** only on the owner's explicit order.
- **Locked copy:** reorganize freely; rewrite text only after the owner approves the before and after.
- **Real data:** screenshots only with sample data or a guest mode.
- **Skills banned for this project:** <list>.
- **Screenshots** only at the checkpoints, sliced.

## 1. Reference

<The project whose patterns to reuse, with a table: need → file to read and adapt (not copy blindly).>

## 2. Diagnosis

| # | Problem | Evidence (where, measured value) | Rule |
|---|---|---|---|
| E1 | | | |

## 3. Decisions (answer before phase 1)

| # | Question | Recommendation |
|---|---|---|
| D1 | | |

## 4. Phases

### P0. Audit
Branch; before screenshots (every page, both themes, 390 and 1440 px); measurements; complete the diagnosis.

### P1. Contract
`DESIGN.md`; tokens; token test.

### P2. Mockup — STOP
Hero and two sections (or two key screens), both themes, both widths. Wait for approval.

### P3. Roll out
Section by section or screen by screen, in order of real use; one commit each.

### P4. Motion
Only what explains or confirms; reduced motion verified.

### P5. Robustness
Long text, empty and huge data, both locales, layout shift, mobile, keyboard, axe.

### P6. Verify — STOP
After screenshots identical to P0; comparison; measurements. Wait for approval.

### P7. Clean up and hand off
Remove leftovers of the old stack; update the docs; AI working files ignored by git; release only on order.

## 5. Acceptance criteria

- [ ] Every item in the diagnosis resolved or justified in writing.
- [ ] Token test green; no pill, raw color, arbitrary value, numeric z-index or inline style.
- [ ] Every theme, every locale, 390 and 1440 px checked.
- [ ] No layout shift; axe clean; keyboard works.
- [ ] Typecheck, tests, e2e and build green.

## 6. Result

<Date, measurements before → after, what is still pending.>
