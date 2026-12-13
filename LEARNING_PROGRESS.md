# LEARNING_PROGRESS.md

Single source of truth for Kelvin's full-stack learning. Read this first whenever the user types **"Continue"**.

## Rules
1. Follow the 11-part lesson structure: goal, complete code, pseudocode, line by line, symbols, execution order, value trace, expected output, common mistakes, practice exercise, LIVIAPRO application (when natural).
2. Teach one section at a time. Rotate example domains; LIVIAPRO is one of many.
3. A lesson is **Completed** only when the user has attempted the practice exercise and shown sufficient understanding. Otherwise re-teach or add practice. Do not advance before that.
4. After every lesson or exercise, update this file (status, mistakes, strengths, weaknesses, practice needed) and commit it.
5. On "Continue": read this file, resume the item marked **CURRENT**, and do not repeat completed lessons.

## Status key
`[x]` completed and understood, `[~]` taught, awaiting or needs more practice, `[ ]` not started

## Current position
**CURRENT:** Lesson 3 - sort and slice - taught; waiting on exercise answers (Lessons 1-2 completed)

## Curriculum (beginner to professional)

### Stage 1 - JavaScript arrays and data
- [x] array.map() levels 1-3 (done before tracking; files in `array.map()javascript/`)
- [x] array.filter() and map+filter chaining (done before tracking)
- [x] Lesson 1: array.reduce() (banking) - `lessons/lesson-01-reduce.js`
- [x] Lesson 2: find, some, every, includes (library/books) - `lessons/lesson-02-find-some-every-includes.js`
- [~] Lesson 3: sort and slice (sports leaderboard) - `lessons/lesson-03-sort-slice.js`
- [ ] Lesson 4: objects, destructuring, spread (hospital appointments)

### Stage 2 - Functions and logic
- [ ] Lesson 5: functions, parameters, return, scope (weather)
- [ ] Lesson 6: callbacks and higher-order functions (games)
- [ ] Lesson 7: error handling with try/catch (travel booking)

### Stage 3 - Browser (DOM)
- [ ] Lesson 8: DOM selection and changing content (movies)
- [ ] Lesson 9: events and click handlers (restaurant menu)
- [ ] Lesson 10: forms and validation (school sign-up, LIVIAPRO checkout)

### Stage 4 - Async and APIs
- [ ] Lesson 11: promises and async/await (social media feed)
- [ ] Lesson 12: fetch and JSON (weather API)
- [ ] Lesson 13: localStorage (LIVIAPRO cart)

### Stage 5 - Backend
- [ ] Lesson 14: Node.js basics and modules (employees)
- [ ] Lesson 15: Express and REST routes (hotel booking)
- [ ] Lesson 16: databases and SQL basics (school records)
- [ ] Lesson 17: validation, auth, password hashing (banking login)

### Stage 6 - Professional practice
- [ ] Lesson 18: Git branching and pull requests
- [ ] Lesson 19: testing with Jest (fitness tracker)
- [ ] Lesson 20: environment variables, security, deployment (LIVIAPRO launch)

## Lesson log

### Lesson 1 - array.reduce() (2026-12-12)
- Domain: banking balance; LIVIAPRO cart total shown as the applied example
- Status: taught; submission 1 was the example code itself, not the practice, so understanding not yet verified
- Practice assigned: (A) total points, (B) highest score with Math.max, (C) build an object of player -> points
- Submission 1 (2026-12-12): pasted the lesson example with output 1350 (correct). This shows the code runs, not that the user can write or trace reduce independently. Practice A/B/C not attempted.
- Mistakes: none yet; the user may have taken the example as the exercise (my lesson should have labeled the practice more clearly)
- Strengths: can run code and read the output
- Weaknesses / needs more practice: unverified - writing reduce from scratch, tracing runningTotal
- Follow-up assigned: Practice A (total points) as a smaller step, plus a trace question
- Submission 2 (2026-12-12): COMPLETED. Trace with start value 100 fully correct (final 1450). Wrote scores total from scratch: `scores.reduce((acc, score) => acc + score.points, 0)` = 39, using the short implicit-return arrow form. Explained the 0 as "where the counting begins" (correct, the starting/initial value).
- Mistakes: in the trace table, the transaction.amount column held expressions like "100 + 2000" instead of just the amount (2000). Values were right; column meaning was blurred.
- Strengths: accurate tracing, wrote reduce independently, picked shorter arrow form on their own
- Needs more practice: Practice B (Math.max) and C (build an object) were skipped; optional stretch. Revisit reduce-to-object when teaching grouping later.

### Lesson 2 - find, some, every, includes (2026-12-12)
- Domain: books and libraries
- Status: COMPLETED 2026-12-14
- Submission: A-D all correct on first try (find, some, every, undefined guard with `=== undefined`). Wrote expected result as a comment before each, as asked.
- Mistakes: none in code. Conceptual gap: said find and filter differ "when more than one item matches". True but incomplete - they also differ in return type even with ONE match (find gives the object, filter gives an array containing it) and with NO match (find gives undefined, filter gives []).
- Strengths: uses === correctly, predicts output before running, guards against undefined
- Needs more practice: return types of find vs filter; revisit when using results in later lessons

## Overall notes
- Strengths: completed map and filter exercises on products, todos and people; comfortable with arrow functions and method chaining (from the level 3 files).
- Weaknesses: none identified yet.
- Needs extra practice: to be filled in as exercises are reviewed.

### Lesson 3 - sort and slice (2026-12-14)
- Domain: sports leaderboard
- Status: taught, awaiting exercise answers
- Mistakes / strengths / weaknesses: none recorded yet
