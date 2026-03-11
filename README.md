# LeetCode TypeScript Log

A simple, local-first setup for recording LeetCode TypeScript solutions with runnable test cases.

## Quick Start

1. Install deps

```bash
npm install
```

2. Run a problem's cases

```bash
npm run run -- 0001-two-sum
```

3. Typecheck everything

```bash
npm run typecheck
```

## Structure

- `src/problems/` problem solutions and cases
- `src/problems/_template.ts` starter template
- `src/utils/leetcode.ts` common ListNode/TreeNode helpers
- `src/runner.ts` tiny test runner

## Add A New Problem

1. Copy the template:

```bash
cp src/problems/_template.ts src/problems/0123-some-problem.ts
```

2. Implement `solve()` and fill `cases`.
3. Run it:

```bash
npm run run -- 0123-some-problem
```

## Debug Tips

- Add targeted `console.log`/`console.table` inside `solve()` to trace state.
- Create a minimal failing case in `cases` to reproduce the bug fast.
- Use Node inspector with tsx:

```bash
node --inspect-brk ./node_modules/.bin/tsx src/runner.ts 0001-two-sum
```

Then attach VS Code (or Chrome) debugger to the Node process.
- Enable stack traces for async bugs:

```bash
node --trace-uncaught --trace-warnings ./node_modules/.bin/tsx src/runner.ts 0001-two-sum
```

- Check types when behavior seems fine but edge cases fail:

```bash
npm run typecheck
```

- Quick perf sanity checks:

```ts
console.time("solve");
solve(nums, target);
console.timeEnd("solve");
```
