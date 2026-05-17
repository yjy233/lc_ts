// ============================================================
// Day 13: Decorators & Metadata
// ============================================================
// Concepts: Class/method/property decorators, decorator factories
// Note: Requires "experimentalDecorators": true in tsconfig
// Run: npx tsx --experimental-decorators tutorial/day-13.ts
// ============================================================

// --- 1. Class Decorator ---

function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`Class ${constructor.name} has been sealed`);
}

// --- 2. Method Decorator ---

function log(
  _target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with`, args);
    const result = original.apply(this, args);
    console.log(`${propertyKey} returned`, result);
    return result;
  };
  return descriptor;
}

// --- 3. Property Decorator ---

function min(value: number) {
  return function (_target: any, propertyKey: string) {
    let storedValue: number;
    Object.defineProperty(_target, propertyKey, {
      get() {
        return storedValue;
      },
      set(newValue: number) {
        if (newValue < value) {
          throw new Error(`${propertyKey} must be >= ${value}`);
        }
        storedValue = newValue;
      },
    });
  };
}

// --- 4. Decorator Factory ---

function cacheResult(ttlMs: number) {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const original = descriptor.value;
    const cache = new Map<string, { value: any; expires: number }>();

    descriptor.value = function (...args: any[]) {
      const key = JSON.stringify(args);
      const cached = cache.get(key);

      if (cached && cached.expires > Date.now()) {
        return cached.value;
      }

      const result = original.apply(this, args);
      cache.set(key, { value: result, expires: Date.now() + ttlMs });
      return result;
    };
  };
}

// --- 5. Parameter Decorator ---

function required(_target: any, propertyKey: string | symbol, parameterIndex: number) {
  const existing = Reflect.getMetadata("required", _target, propertyKey) || [];
  existing.push(parameterIndex);
  Reflect.defineMetadata("required", existing, _target, propertyKey);
}

// --- 6. Putting It All Together ---

// Note: To actually run decorators, you need:
// 1. "experimentalDecorators": true in tsconfig
// 2. "emitDecoratorMetadata": true (for Reflect metadata)
// 3. Run with: npx tsx --experimental-decorators tutorial/day-13.ts

@sealed
class DataService {
  @min(0)
  count: number = 0;

  @log
  @cacheResult(5000) // Cache for 5 seconds
  fetchData(id: number): object {
    console.log(`Fetching data for id=${id}...`);
    return { id, name: `Item ${id}`, timestamp: Date.now() };
  }

  process(@required data: string): void {
    console.log("Processing:", data);
  }
}

// --- 7. Manual Decorator-like Pattern (No experimentalDecorators Needed) ---

// If you can't use experimental decorators, you can achieve
// similar results with higher-order functions:

function withLogging<T extends (...args: any[]) => any>(
  fn: T,
  name: string,
): T {
  return ((...args: any[]) => {
    console.log(`[${name}] called with`, args);
    const result = fn(...args);
    console.log(`[${name}] returned`, result);
    return result;
  }) as T;
}

function withMemoization<T extends (...args: any[]) => any>(
  fn: T,
): T {
  const cache = new Map<string, any>();
  return ((...args: any[]) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  }) as T;
}

// Usage without decorators:
const loggedFetch = withLogging(
  (id: number) => ({ id, name: `Item ${id}` }),
  "fetchData",
);

const memoizedFetch = withMemoization(
  (id: number) => ({ id, name: `Item ${id}`, computed: Date.now() }),
);

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a `@deprecated` decorator
// Logs a warning when the decorated method is called

function deprecated(message?: string) {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    // TODO: Implement — wrap the method to log a deprecation warning
  };
}

// Exercise 2: Build a `@memoize` decorator for expensive methods

function memoize() {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    // TODO: Implement — cache results based on arguments
  };
}

// Exercise 3: Write a validation decorator
// @validate() checks that all string properties are non-empty
// @validate({ minLength: 3 }) checks minimum length

function validate(options?: { minLength?: number }) {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    // TODO: Implement
  };
}

// Exercise 4: Create a timing decorator
// @timing() logs how long a method takes to execute

function timing() {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    // TODO: Implement — use console.time/timeEnd
  };
}

// Exercise 5: Build a higher-order function pattern as an alternative to decorators
// Create `pipe` and `compose` functions that chain transformations

function pipe<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  // TODO: Implement — apply functions left to right
  return (arg: T) => arg;
}

function compose<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  // TODO: Implement — apply functions right to left
  return (arg: T) => arg;
}

// Test:
// const transform = pipe(
//   (s: string) => s.trim(),
//   (s: string) => s.toUpperCase(),
//   (s: string) => s.replace(/\s+/g, "-"),
// );
// transform("  hello world  ") => "HELLO-WORLD"

console.log("Day 13 complete!");
