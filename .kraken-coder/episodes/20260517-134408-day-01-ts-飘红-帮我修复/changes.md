# Changes

No structured file changes were returned.

## Tool Activity

- replace complete: Replaced 1 occurrence(s) in tsconfig.json --- before "module": "CommonJS", "moduleResolution": "Node", - "strict": true, "esModuleInterop": true, "skipLibCheck"
- list_directory complete: f 38B .gitignore d <dir> .kraken-coder/ d <dir> .vscode/ f 1.4KB README.md f 17.2KB package-lock.json f 344B package.json d <dir> src/ f 365B tsconfig.json
- read_file complete: 1 | # LeetCode TypeScript Log 2 | 3 | A simple, local-first setup for recording LeetCode TypeScript solutions with runnable test cases. 4 | 5 | ## Quick Start 6
- read_file complete: 1 | { 2 | "name": "leetcode-typescript", 3 | "version": "0.1.0", 4 | "private": true, 5 | "description": "My LeetCode TypeScript practice log.", 6 | "scripts": 
- list_directory complete: d <dir> problems/ f 2.6KB runner.ts d <dir> utils/
- todo complete: Added [5jg3yu]: 创建 tutorial 目录结构
- shell_command complete: $ mkdir -p tutorial stdout: (empty) stderr: (empty) exitCode: 0
- write_file error: Invalid tool arguments for write_file: Tool arguments were not valid JSON. Raw arguments: {"content": "# TypeScript 2-Week Learning Plan\n\nA practical, hands-o
- write_file error: Invalid tool arguments for write_file: Tool arguments were not valid JSON. Raw arguments: {"content": "# TypeScript 2-Week Learning Plan\n\nA practical, hands-o
- write_file complete: Wrote tutorial/README.md
- write_file complete: Wrote tutorial/day-01.ts
- write_file complete: Wrote tutorial/day-02.ts
- write_file complete: Wrote tutorial/day-03.ts
- write_file complete: Wrote tutorial/day-04.ts
- write_file complete: Wrote tutorial/day-05.ts
- write_file complete: Wrote tutorial/day-06.ts
- write_file complete: Wrote tutorial/day-07.ts
- write_file complete: Wrote tutorial/day-08.ts
- write_file complete: Wrote tutorial/day-09.ts
- write_file complete: Wrote tutorial/day-10.ts
- write_file complete: Wrote tutorial/day-11.ts
- write_file complete: Wrote tutorial/day-12.ts
- write_file error: path is required
- write_file complete: Wrote tutorial/day-13.ts
- write_file complete: Wrote tutorial/day-14.ts
- todo complete: Marked [5jg3yu] as done: 创建 tutorial 目录结构
- read_file complete: 1 | // ============================================================ 2 | // Day 1: Basic Types & Type Annotations 3 | // ========================================
- read_file complete: 1 | // ============================================================ 2 | // Day 2: Arrays, Tuples & Enums 3 | // ================================================
- read_file complete: 1 | // ============================================================ 2 | // Day 3: Objects, Interfaces & Type Aliases 3 | // ====================================
- read_file complete: 1 | // ============================================================ 2 | // Day 4: Functions & Type Signatures 3 | // ===========================================
- read_file complete: 1 | // ============================================================ 2 | // Day 5: Union Types, Type Guards & Narrowing 3 | // ==================================
- read_file complete: 1 | // ============================================================ 2 | // Day 6: Classes & Access Modifiers 3 | // ============================================
- read_file complete: 1 | // ============================================================ 2 | // Day 7: Week 1 Review — Mini Project 3 | // ==========================================
- read_file complete: 1 | // ============================================================ 2 | // Day 8: Generics Deep Dive 3 | // ====================================================
- read_file complete: 1 | // ============================================================ 2 | // Day 9: Utility Types & Mapped Types 3 | // ==========================================
- read_file complete: 1 | // ============================================================ 2 | // Day 10: Advanced Patterns & Type-Level Programming 3 | // ===========================
- read_file complete: 1 | // ============================================================ 2 | // Day 11: Modules, Namespaces & Declaration Files 3 | // ==============================
- read_file complete: 1 | // ============================================================ 2 | // Day 12: Async TypeScript & Promises 3 | // ==========================================
- read_file complete: 1 | // ============================================================ 2 | // Day 13: Decorators & Metadata 3 | // ================================================
- read_file complete: 1 | // ============================================================ 2 | // Day 14: Week 2 Capstone — Full Project 3 | // =======================================
- write_file complete: Wrote tutorial/README.md
- todo complete: Added [jfbxsl]: Update tsconfig.json to include tutorial directory
- todo complete: Marked [jfbxsl] as done: Update tsconfig.json to include tutorial directory
- replace complete: Replaced 1 occurrence(s) in tutorial/day-01.ts --- before // --- 1. Explicit Type Annotations --- - let name: string = "TypeScript"; let age: number = 5; let is
- replace complete: Replaced 1 occurrence(s) in tutorial/day-01.ts --- before // Hint: use typeof, Array.isArray, and instanceof checks - function getTypeName(value: unknown): stri
- replace complete: Replaced 1 occurrence(s) in tsconfig.json --- before "types": ["node"] }, - "include": ["src"] } +++ after "types": ["node"] }, + "include": ["src", "tutorial"]
