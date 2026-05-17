// ============================================================
// Day 4: Functions & Type Signatures
// ============================================================
// Concepts: Function types, overloads, optional/default parameters, this typing
// Run: npx tsx tutorial/day-04.ts
// ============================================================

// --- 1. Function Type Annotations ---

// Annotating parameters and return type
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function with type annotation
const multiply = (a: number, b: number): number => a * b;

// --- 2. Function Type as a Variable ---

type MathOp = (a: number, b: number) => number;

const operations: Record<string, MathOp> = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b !== 0 ? a / b : NaN),
};

console.log(operations.add(10, 5)); // 15

// --- 3. Optional and Default Parameters ---

function greet(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

console.log(greet("Alice"));              // "Hello, Alice!"
console.log(greet("Bob", "Good morning")); // "Good morning, Bob!"

// Optional parameter (must come after required ones)
function createLabel(title: string, subtitle?: string): string {
  if (subtitle) {
    return `${title}: ${subtitle}`;
  }
  return title;
}

// --- 4. Rest Parameters ---

function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(10, 20, 30, 40)); // 100

// --- 5. Function Overloads ---

// Overload signatures (what callers see)
function parse(input: string): number;
function parse(input: number): string;
function parse(input: Date): string;

// Implementation signature (not visible to callers)
function parse(input: string | number | Date): string | number {
  if (typeof input === "string") return parseInt(input, 10);
  if (typeof input === "number") return input.toString();
  return input.toISOString();
}

console.log(parse("42"));       // 42 (number)
console.log(parse(42));         // "42" (string)
console.log(parse(new Date())); // ISO string

// --- 6. Callback Types ---

function processArray<T>(
  arr: T[],
  callback: (item: T, index: number) => void,
): void {
  arr.forEach(callback);
}

processArray([1, 2, 3], (item, index) => {
  console.log(`[${index}]: ${item}`);
});

// --- 7. `this` Typing ---

interface UserContext {
  name: string;
  role: string;
}

function displayUser(this: UserContext): string {
  return `${this.name} (${this.role})`;
}

// Must be called with proper context:
const ctx: UserContext = { name: "Alice", role: "admin" };
console.log(displayUser.call(ctx)); // "Alice (admin)"

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Write overloaded functions for format()
// format(value: Date): string  — formats date to "YYYY-MM-DD"
// format(value: string): Date  — parses "YYYY-MM-DD" to Date
// format(value: number): string — formats number with commas

// TODO: Your code here

// Exercise 2: Create a higher-order function `memoize`
// It should cache function results based on arguments

function memoize<T extends (...args: any[]) => any>(fn: T): T {
  // TODO: Implement this with a cache
  return fn;
}

// Test:
// const slowFib = (n: number): number => n <= 1 ? n : slowFib(n-1) + slowFib(n-2);
// const fastFib = memoize(slowFib);
// fastFib(50) should be instant

// Exercise 3: Write a function that accepts a typed callback
// `mapWithIndex<T, U>(arr: T[], fn: (item: T, index: number) => U): U[]`

function mapWithIndex<T, U>(
  arr: T[],
  fn: (item: T, index: number) => U,
): U[] {
  // TODO: Implement this
  return [];
}

// Test:
// mapWithIndex([1, 2, 3], (n, i) => n * i) => [0, 2, 6]

// Exercise 4: Create a type-safe event handler registry
// type EventHandler = (event: { type: string; payload: any }) => void;
// Write functions: on(eventType: string, handler: EventHandler), emit(eventType: string, payload: any)

// TODO: Your code here

console.log("Day 4 complete!");
