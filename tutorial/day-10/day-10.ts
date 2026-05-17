// ============================================================
// Day 10: Advanced Patterns & Type-Level Programming
// ============================================================
// Concepts: Type inference, recursive types, branded types, const assertions
// Run: npx tsx tutorial/day-10.ts
// ============================================================

// --- 1. Type Inference with `infer` ---

// Extract return type
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function greet(name: string): string {
  return `Hello, ${name}!`;
}

type GreetReturn = MyReturnType<typeof greet>; // string

// Extract parameter types
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;

type GreetParams = MyParameters<typeof greet>; // [string]

// Extract array element type
type ArrayElement<T> = T extends (infer E)[] ? E : never;

type Num = ArrayElement<number[]>; // number

// Extract Promise value type
type UnwrapPromise<T> = T extends Promise<infer V> ? V : T;

type UserFromPromise = UnwrapPromise<Promise<{ id: number }>>; // { id: number }

// --- 2. Branded / Nominal Types ---

// TypeScript uses structural typing — two types with the same shape are compatible.
// Branded types add a "tag" to make them nominally distinct.

type UserId = number & { __brand: "UserId" };
type OrderId = number & { __brand: "OrderId" };

function createUserId(id: number): UserId {
  return id as UserId;
}

function createOrderId(id: number): OrderId {
  return id as OrderId;
}

function getUser(id: UserId): string {
  return `User ${id}`;
}

const uid = createUserId(1);
const oid = createOrderId(1);

getUser(uid); // OK
// getUser(oid); // Error: OrderId is not assignable to UserId
// getUser(1);   // Error: number is not assignable to UserId

// Practical: Email type with validation
type Email = string & { __brand: "Email" };

function createEmail(email: string): Email | null {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return email as Email;
  }
  return null;
}

function sendEmail(to: Email, subject: string): void {
  console.log(`Sending to ${to}: ${subject}`);
}

const email = createEmail("alice@example.com");
if (email) {
  sendEmail(email, "Hello!"); // OK
}
// sendEmail("not-an-email", "Hi"); // Error!

// --- 3. Const Assertions ---

const config = {
  api: "https://api.example.com",
  timeout: 5000,
  retries: 3,
} as const;

// Without `as const`:
// config.api is string
// config.timeout is number

// With `as const`:
// config.api is "https://api.example.com" (literal type)
// config.timeout is 5 (literal type)
// config is readonly

// Practical: Route config
const routes = {
  home: "/",
  about: "/about",
  contact: "/contact",
} as const;

type Route = (typeof routes)[keyof typeof routes];
// "/" | "/about" | "/contact"

function navigate(route: Route): void {
  console.log(`Navigating to ${route}`);
}

navigate(routes.home); // OK
// navigate("/unknown"); // Error

// --- 4. Recursive Types ---

// JSON value type
type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonObject
  | JsonArray;

interface JsonObject {
  [key: string]: JsonValue;
}

interface JsonArray extends Array<JsonValue> {}

const data: JsonValue = {
  name: "Alice",
  age: 30,
  hobbies: ["reading", "coding"],
  address: {
    city: "NYC",
    zip: "10001",
  },
};

// Recursive linked list
type LinkedList<T> = {
  value: T;
  next: LinkedList<T> | null;
};

const list: LinkedList<number> = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: null,
    },
  },
};

// --- 5. Variadic Tuple Types ---

// Concatenate tuples
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];

type AB = Concat<[1, 2], [3, 4]>; // [1, 2, 3, 4]

// Prepend/append
type Prepend<T, Tuple extends unknown[]> = [T, ...Tuple];
type Append<Tuple extends unknown[], T> = [...Tuple, T];

type WithZero = Prepend<0, [1, 2, 3]>; // [0, 1, 2, 3]

// First and Rest
type First<T extends unknown[]> = T extends [infer F, ...unknown[]] ? F : never;
type Rest<T extends unknown[]> = T extends [unknown, ...infer R] ? R : [];

type F = First<[string, number, boolean]>; // string
type R = Rest<[string, number, boolean]>;  // [number, boolean]

// --- 6. Type-Level Programming: FizzBuzz ---

// This is a fun exercise — implement FizzBuzz at the type level
// (Not practical, but shows TS type system power)

type FizzBuzz<N extends number, T extends any[] = []> =
  T["length"] extends N
    ? []
    : T["length"] extends infer I
      ? I extends number
        ? I extends 0
          ? never
          : I extends 15
            ? ["FizzBuzz", ...FizzBuzz<N, [...T, 0]>]
            : I extends 5 | 10
              ? ["Buzz", ...FizzBuzz<N, [...T, 0]>]
              : I extends 3 | 6 | 9 | 12
                ? ["Fizz", ...FizzBuzz<N, [...T, 0]>]
                : [I, ...FizzBuzz<N, [...T, 0]>]
        : never
      : never;

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create branded types for `PhoneNumber` and `SSN`
// With validation functions

type PhoneNumber = string & { __brand: "PhoneNumber" };
type SSN = string & { __brand: "SSN" };

function createPhone(phone: string): PhoneNumber | null {
  // TODO: Validate US phone format
  return null;
}

function createSSN(ssn: string): SSN | null {
  // TODO: Validate SSN format (XXX-XX-XXXX)
  return null;
}

// Exercise 2: Build a type that extracts all string values from an object
// type StringValues<T> = T[keyof T] extends infer V ? V extends string ? V : never : never;

// TODO: Test it with an interface

// Exercise 3: Write a type that converts a union to a tuple
// (This is tricky — unions are unordered, so this is limited)
// Hint: For known unions, you can use conditional types

// TODO: Your code here

// Exercise 4: Create a type that makes specific properties required
// type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

type UserWithOptionalFields = {
  id: number;
  name?: string;
  email?: string;
  age?: number;
};

type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

type UserWithNameAndEmail = RequireFields<UserWithOptionalFields, "name" | "email">;

// Exercise 5: Build a type that picks only function properties from an object
// type FunctionProperties<T> = Pick<T, { [K in keyof T]: T[K] extends Function ? K : never }[keyof T]>;

// TODO: Test with a class or interface

console.log("Day 10 complete!");
