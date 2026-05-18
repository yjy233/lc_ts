// ============================================================
// Day 1: Basic Types & Type Annotations
// ============================================================
// Concepts: string, number, boolean, null, undefined, any, unknown, void, never
// Run: npx tsx tutorial/day-01.ts
// ============================================================

// --- 1. Explicit Type Annotations ---
let userName: string = "TypeScript";
let age: number = 5;
let isActive: boolean = true;

// --- 2. Type Inference (TS figures it out) ---

let inferred = "auto-detected"; // inferred: string
inferred = "still works";
// inferred = 42; // Error: Type 'number' is not assignable to type 'string'

// --- 3. Special Types ---

let nothing: void = undefined;
// void means "no meaningful return value" — used for function returns

let nullable: null = null;
let undef: undefined = undefined;

// --- 4. never — a value that never exists ---

function throwError(msg: string): never {
  throw new Error(msg);
}

function infiniteLoop(): never {
  while (true) {}
}

// --- 5. any vs unknown ---

// ⚠️ any — disables type checking (use sparingly)
let anyVal: any = "anything goes";
anyVal.toFixed(2); // No error at compile time (dangerous!)
anyVal.nonexistentMethod(); // Also no error!

// ✅ unknown — type-safe alternative to any
let unknownVal: unknown = "could be anything";
// unknownVal.toFixed(2); // Error: Object is of type 'unknown'

// Must narrow first:
if (typeof unknownVal === "number") {
  unknownVal.toFixed(2); // OK — TS now knows it's a number
}

// --- 6. Type Assertions ---

let someValue: unknown = "hello";
let strLength: number = (someValue as string).length;
let strLength2: number = (<string>someValue).length; // alternate syntax

// --- 7. Literal Types ---

let direction: "left" | "right" | "up" | "down";
direction = "left"; // OK
// direction = "diagonal"; // Error

let statusCode: 200 | 404 | 500;
statusCode = 200; // OK

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create variables of each basic type
// Create: a string, number, boolean, null, undefined, void, and never variable

const exerciseString: string = "hello typescript";
const exerciseNumber: number = 42;
const exerciseBoolean: boolean = false;
const exerciseNull: null = null;
const exerciseUndefined: undefined = undefined;
const exerciseVoid: void = undefined;
const neverExample: (message: string) => never = throwError;

// Exercise 2: Write a function that takes `unknown` and returns its type as a string
// Hint: use typeof, Array.isArray, and instanceof checks

function getTypeName(value: unknown): string {
  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {
    return "array";
  }

  if (value instanceof Date) {
    return "date";
  }

  return typeof value;
}

// Test cases:
// getTypeName("hello")     => "string"
// getTypeName(42)          => "number"
// getTypeName(true)        => "boolean"
// getTypeName([1, 2, 3])   => "array"
// getTypeName(null)        => "null"
// getTypeName(undefined)   => "undefined"

// Exercise 3: Try to break the type system with `any`
// Create an `any` variable, assign different types to it,
// and call methods that don't exist. Observe that TS doesn't catch these errors.

let dangerousValue: any = "start as string";
dangerousValue = 123;
dangerousValue = { nested: true };
// dangerousValue.thisMethodDoesNotExist();

// Exercise 4: Create a literal type for HTTP methods
// Create a type that only allows: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

const method: HttpMethod = "GET";

console.log(
  userName,
  age,
  isActive,
  nothing,
  nullable,
  undef,
  strLength,
  strLength2,
  direction,
  statusCode,
  exerciseString,
  exerciseNumber,
  exerciseBoolean,
  exerciseNull,
  exerciseUndefined,
  exerciseVoid,
  typeof neverExample,
  getTypeName([1, 2, 3]),
  method,
);

console.log("Day 1 complete!");
