// ============================================================
// Day 5: Union Types, Type Guards & Narrowing
// ============================================================
// Concepts: Union types, type guards, discriminated unions, assertion functions
// Run: npx tsx tutorial/day-05.ts
// ============================================================

// --- 1. Union Types ---

type ID = string | number;

function printId(id: ID) {
  // Narrowing with typeof
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

printId("abc-123"); // "ABC-123"
printId(42);        // "42.00"

// --- 2. Narrowing Techniques ---

// typeof narrowing
function pad(value: string | number, width: number): string {
  if (typeof value === "number") {
    return value.toString().padStart(width, "0");
  }
  return value.padStart(width);
}

// Equality narrowing
function move(direction: "up" | "down" | "left" | "right", distance: number) {
  if (direction === "up" || direction === "down") {
    // direction is "up" | "down" here
    console.log(`Moving ${distance}px vertically`);
  } else {
    // direction is "left" | "right" here
    console.log(`Moving ${distance}px horizontally`);
  }
}

// Truthiness narrowing
function printLength(str: string | null | undefined) {
  if (str) {
    // str is string here
    console.log(str.length);
  }
}

// --- 3. Discriminated Unions ---

interface Circle {
  kind: "circle";
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
  }
}

console.log(area({ kind: "circle", radius: 5 })); // ~78.54
console.log(area({ kind: "rectangle", width: 4, height: 6 })); // 24

// --- 4. Exhaustiveness Checking ---

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${value}`);
}

function describeShape(shape: Shape): string {
  switch (shape.kind) {
    case "circle":
      return `Circle with radius ${shape.radius}`;
    case "rectangle":
      return `Rectangle ${shape.width}x${shape.height}`;
    case "triangle":
      return `Triangle base=${shape.base}, height=${shape.height}`;
    default:
      return assertNever(shape); // Compile error if a case is missing!
  }
}

// --- 5. Custom Type Guards ---

function isCircle(shape: Shape): shape is Circle {
  return shape.kind === "circle";
}

function hasRadius(shape: Shape): shape is Circle {
  return "radius" in shape;
}

// --- 6. Assertion Functions ---

function assertIsNumber(val: unknown): asserts val is number {
  if (typeof val !== "number") {
    throw new Error("Not a number");
  }
}

function validateUser(user: unknown): asserts user is { name: string; age: number } {
  if (
    typeof user !== "object" ||
    user === null ||
    !("name" in user) ||
    !("age" in user)
  ) {
    throw new Error("Invalid user");
  }
}

// --- 7. The `in` Operator Narrowing ---

interface Fish {
  swim: () => void;
  name: string;
}

interface Bird {
  fly: () => void;
  name: string;
}

function getPet(): Fish | Bird {
  return { swim: () => {}, name: "Nemo" };
}

function movePet(pet: Fish | Bird) {
  if ("swim" in pet) {
    pet.swim(); // pet is Fish
  } else {
    pet.fly(); // pet is Bird
  }
}

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a `Result<T, E>` type (like Rust's Result)
// interface Ok<T> { ok: true; value: T }
// interface Err<E> { ok: false; error: E }
// type Result<T, E> = Ok<T> | Err<E>
// Write functions: unwrap<T, E>(result: Result<T, E>): T
//                  unwrapOr<T, E>(result: Result<T, E>, fallback: T): T

// TODO: Your code here

// Exercise 2: Write type guards for different HTTP response types
// interface SuccessResponse { status: 200 | 201; data: any }
// interface ErrorResponse { status: 400 | 404 | 500; message: string }
// type HttpResponse = SuccessResponse | ErrorResponse
// Write: isSuccessResponse(response: HttpResponse): response is SuccessResponse

// TODO: Your code here

// Exercise 3: Build a state machine with discriminated unions
// type LoadingState =
//   | { status: "idle" }
//   | { status: "loading" }
//   | { status: "success"; data: string }
//   | { status: "error"; message: string }
// Write a function that renders the appropriate UI for each state

// TODO: Your code here

// Exercise 4: Write a type guard that checks if a value is a plain object
// function isPlainObject(val: unknown): val is Record<string, unknown>

// TODO: Your code here

console.log("Day 5 complete!");
