// ============================================================
// Day 2: Arrays, Tuples & Enums
// ============================================================
// Concepts: Array types, readonly arrays, tuples, enums
// Run: npx tsx tutorial/day-02.ts
// ============================================================

// --- 1. Arrays ---

// Two equivalent syntaxes:
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"]; // Generic syntax

// Mixed types in arrays — use union:
let mixed: (string | number)[] = ["hello", 42, "world", 100];

// --- 2. Readonly Arrays ---

const fixed: readonly number[] = [1, 2, 3];
// fixed.push(4); // Error: Property 'push' does not exist on type 'readonly number[]'
// fixed[0] = 10; // Error: Cannot assign to '0' because it is a read-only property

// --- 3. Tuples ---

// Fixed length, specific types at each position
let point: [number, number] = [10, 20];
let labeled: [string, number] = ["x", 42];

// Named tuple elements (TS 4.0+)
type Point3D = [x: number, y: number, z: number];
const originPoint: Point3D = [0, 0, 0];

// Destructuring tuples
const [x, y, z] = originPoint;
console.log(`Point: (${x}, ${y}, ${z})`);

// --- 4. Enums ---

// String enum
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}

function move(dir: Direction): string {
  return `Moving ${dir}`;
}

console.log(move(Direction.Up)); // "Moving UP"

// Numeric enum (auto-incremented)
enum Status {
  Pending,   // 0
  Success,   // 1
  Error,     // 2
}

console.log(Status.Pending); // 0
console.log(Status[1]);      // "Success" (reverse mapping)

// Numeric enum with explicit values
enum Priority {
  Low = 1,
  Medium = 5,
  High = 10,
  Critical = 100,
}

// Const enum — inlined at compile time (no runtime object)
const enum LogLevel {
  Debug = 0,
  Info = 1,
  Warn = 2,
  Error = 3,
}

// Usage: const level: LogLevel = LogLevel.Info;
// Compiles to: const level = 1; (no object lookup)

// --- 5. Practical Example: Color System ---

enum Color {
  Red = "#FF0000",
  Green = "#00FF00",
  Blue = "#0000FF",
}

function getContrastColor(color: Color): string {
  // Simple logic: return white for dark colors, black for light
  return "#FFFFFF";
}

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a tuple type for a person record
// Type: [name: string, age: number, active: boolean]
// Then create a function that formats it as a string

// TODO: Your code here

// Exercise 2: Write a function that takes a Direction enum and returns the opposite
// Up <-> Down, Left <-> Right

function oppositeDirection(dir: Direction): Direction {
  // TODO: Implement this
  return dir;
}

// Test:
// oppositeDirection(Direction.Up)    => Direction.Down
// oppositeDirection(Direction.Left)  => Direction.Right

// Exercise 3: Create a function that processes an array of numbers
// and returns a tuple of [sum, average, min, max]

function analyzeNumbers(nums: number[]): [sum: number, avg: number, min: number, max: number] {
  // TODO: Implement this
  return [0, 0, 0, 0];
}

// Test:
// analyzeNumbers([1, 2, 3, 4, 5]) => [15, 3, 1, 5]

// Exercise 4: Create a string enum for Days of the week
// Write a function that takes a day and returns whether it's a weekday or weekend

// TODO: Your code here

console.log("Day 2 complete!");
