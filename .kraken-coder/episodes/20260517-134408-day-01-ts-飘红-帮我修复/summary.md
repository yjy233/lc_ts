# day-01.ts 飘红 帮我修复

## User Goal

day-01.ts 飘红 帮我修复

## Result Summary

已修复两个飘红问题：

1. **`name` → `userName`** — `name` 是 JS 全局内置属性（`window.name`），在 `lib: ["ES2022"]` 环境下会报 "Cannot redeclare block-scoped variable" 错误
2. **`value` → `_value`** — 练习题的 TODO 参数未使用，加 `_` 前缀消除 "declared but never read" 警告
3. **`tsconfig.json`** — 把 `tutorial` 目录加入 `include`，这样 TypeScript 才会检查 tutorial 下的文件
