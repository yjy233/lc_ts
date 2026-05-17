// ============================================================
// Day 8: Generics Deep Dive
// ============================================================
// Concepts: Generic functions, constraints, defaults, multiple type parameters
// Run: npx tsx tutorial/day-08.ts
// ============================================================

// --- 1. Generic Functions ---

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(first([1, 2, 3]));       // 1 (number)
console.log(first(["a", "b", "c"])); // "a" (string)

// TS infers T from the argument, but you can also specify it:
first<number>([1, 2, 3]);

// --- 2. Generic with Constraints ---

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Alice", email: "alice@example.com" };
console.log(getProperty(user, "name"));  // "Alice"
// getProperty(user, "age"); // Error: "age" is not a key of user

// --- 3. Generic Classes ---

class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  get length(): number {
    return this.items.length;
  }

  peek(): T | undefined {
    return this.items[0];
  }
}

const numQueue = new Queue<number>();
numQueue.enqueue(1);
numQueue.enqueue(2);
console.log(numQueue.dequeue()); // 1

// --- 4. Generic Defaults ---

type ApiResponse<T = unknown> = {
  data: T;
  status: number;
  message: string;
};

// With default:
const genericResponse: ApiResponse = {
  data: "anything",
  status: 200,
  message: "OK",
};

// With specific type:
const userResponse: ApiResponse<{ id: number; name: string }> = {
  data: { id: 1, name: "Alice" },
  status: 200,
  message: "OK",
};

// --- 5. Multiple Type Parameters ---

function zip<T, U>(arr1: T[], arr2: U[]): [T, U][] {
  const result: [T, U][] = [];
  const len = Math.min(arr1.length, arr2.length);
  for (let i = 0; i < len; i++) {
    result.push([arr1[i], arr2[i]]);
  }
  return result;
}

console.log(zip([1, 2, 3], ["a", "b", "c"]));
// [[1, "a"], [2, "b"], [3, "c"]]

// --- 6. Generic Constraints with Interfaces ---

interface HasId {
  id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

interface Product extends HasId {
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
];

console.log(findById(products, 1)); // { id: 1, name: "Laptop", price: 999 }

// --- 7. Generic Type Aliases ---

type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) return { ok: false, error: "Division by zero" };
  return { ok: true, value: a / b };
}

// --- 8. Generic Utility Pattern ---

// A common pattern: generic factory function
function createRepository<T extends HasId>(tableName: string) {
  return {
    tableName,
    findById(id: number): T | undefined {
      console.log(`SELECT * FROM ${tableName} WHERE id = ${id}`);
      return undefined;
    },
    findAll(): T[] {
      console.log(`SELECT * FROM ${tableName}`);
      return [];
    },
  };
}

const userRepo = createRepository<Product>("products");

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a generic `Pair<A, B>` type
// With `first` and `second` accessor functions

type Pair<A, B> = [A, B];

function firstOf<A, B>(pair: Pair<A, B>): A {
  // TODO: Implement
  return pair[0];
}

function secondOf<A, B>(pair: Pair<A, B>): B {
  // TODO: Implement
  return pair[1];
}

// Exercise 2: Write a generic `merge` function
// Deep merge two objects — properties from `source` override `target`

function merge<T extends object, U extends object>(target: T, source: U): T & U {
  // TODO: Implement (for shallow merge, Object.assign works)
  return { ...target, ...source } as T & U;
}

// Test:
// merge({ a: 1 }, { b: 2 }) => { a: 1, b: 2 }

// Exercise 3: Build a generic `EventEmitter<T>`
// Where T is a map of event names to payload types

class TypedEventEmitter<TEvents extends Record<string, any>> {
  private listeners = new Map<keyof TEvents, Array<(payload: any) => void>>();

  on<K extends keyof TEvents>(event: K, handler: (payload: TEvents[K]) => void): void {
    // TODO: Implement
  }

  emit<K extends keyof TEvents>(event: K, payload: TEvents[K]): void {
    // TODO: Implement
  }
}

// Usage:
// type AppEvents = { login: { userId: number }, logout: void, error: string }
// const emitter = new TypedEventEmitter<AppEvents>();
// emitter.on("login", (payload) => { /* payload is { userId: number } */ });
// emitter.emit("login", { userId: 42 });

// Exercise 4: Write a generic `groupBy` function
// groupBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, T[]>

function groupBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, T[]> {
  // TODO: Implement
  return {};
}

// Test:
// groupBy([
//   { name: "Alice", dept: "eng" },
//   { name: "Bob", dept: "eng" },
//   { name: "Carol", dept: "design" },
// ], (x) => x.dept)
// => { eng: [...], design: [...] }

console.log("Day 8 complete!");
