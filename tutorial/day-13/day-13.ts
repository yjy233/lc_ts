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
    _propertyKey: string,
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

    return descriptor;
  };
}

// --- 5. Parameter Decorator ---

function required(_target: any, _propertyKey: string | symbol, _parameterIndex: number) {
  // Simplified placeholder for tutorial purposes.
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
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.warn(`Deprecated: ${propertyKey}${message ? ` - ${message}` : ""}`);
      return original.apply(this, args);
    };

    return descriptor;
  };
}

// Exercise 2: Build a `@memoize` decorator for expensive methods

function memoize() {
  return function (
    _target: any,
    _propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const original = descriptor.value;
    const cache = new Map<string, any>();

    descriptor.value = function (...args: any[]) {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }

      const result = original.apply(this, args);
      cache.set(key, result);
      return result;
    };

    return descriptor;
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
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
      for (const arg of args) {
        if (typeof arg === "string") {
          if (arg.trim().length === 0) {
            throw new Error(`${propertyKey} received an empty string`);
          }

          if (options?.minLength !== undefined && arg.length < options.minLength) {
            throw new Error(`${propertyKey} requires strings with min length ${options.minLength}`);
          }
        }
      }

      return original.apply(this, args);
    };

    return descriptor;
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
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.time(propertyKey);
      try {
        return original.apply(this, args);
      } finally {
        console.timeEnd(propertyKey);
      }
    };

    return descriptor;
  };
}

// Exercise 5: Build a higher-order function pattern as an alternative to decorators
// Create `pipe` and `compose` functions that chain transformations

function pipe<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  return (arg: T) => fns.reduce((value, fn) => fn(value), arg);
}

function compose<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  return (arg: T) => fns.reduceRight((value, fn) => fn(value), arg);
}

class ExampleService {
  @deprecated("Use getModernValue instead")
  getLegacyValue(id: number): string {
    return `legacy-${id}`;
  }

  @memoize()
  expensiveCalculation(value: number): number {
    return value * value;
  }

  @validate({ minLength: 3 })
  saveName(name: string): string {
    return `saved:${name}`;
  }

  @timing()
  fastTask(input: string): string {
    return input.toUpperCase();
  }
}

// Test:
// const transform = pipe(
//   (s: string) => s.trim(),
//   (s: string) => s.toUpperCase(),
//   (s: string) => s.replace(/\s+/g, "-"),
// );
// transform("  hello world  ") => "HELLO-WORLD"

const service = new DataService();
const exampleService = new ExampleService();

const transform = pipe(
  (s: string) => s.trim(),
  (s: string) => s.toUpperCase(),
  (s: string) => s.replace(/\s+/g, "-"),
);

const reverseTransform = compose(
  (s: string) => `[${s}]`,
  (s: string) => s.toUpperCase(),
  (s: string) => s.trim(),
);

console.log(
  service.fetchData(1),
  service.fetchData(1),
  loggedFetch(2),
  memoizedFetch(3),
  memoizedFetch(3),
  exampleService.getLegacyValue(1),
  exampleService.expensiveCalculation(5),
  exampleService.expensiveCalculation(5),
  exampleService.saveName("Alice"),
  exampleService.fastTask("hello"),
  transform("  hello world  "),
  reverseTransform("  compose demo  "),
);

service.process("sample");

console.log("Day 13 complete!");
