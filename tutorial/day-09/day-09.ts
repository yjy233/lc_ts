// ============================================================
// Day 9: Utility Types & Mapped Types
// ============================================================
// Concepts: Built-in utility types, custom mapped types, conditional types
// Run: npx tsx tutorial/day-09.ts
// ============================================================

// --- 1. Built-in Utility Types ---

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

// Partial<T> — makes all properties optional
type UpdateUserInput = Partial<User>;
// Equivalent to: { id?: number; name?: string; ... }

// Required<T> — makes all properties required
type StrictUser = Required<Partial<User>>;

// Readonly<T> — makes all properties readonly
type ImmutableUser = Readonly<User>;

// Record<K, V> — creates an object type with keys K and values V
type UserById = Record<number, User>;
type StringToNumber = Record<string, number>;

// Pick<T, K> — selects specific properties
type UserCredentials = Pick<User, "email" | "password">;

// Omit<T, K> — removes specific properties
type PublicUser = Omit<User, "password">;

// Exclude<T, U> — removes types from a union
type Weekday = Exclude<"mon" | "tue" | "sat" | "sun", "sat" | "sun">;
// "mon" | "tue"

// Extract<T, U> — keeps only types that extend U
type StringTypes = Extract<string | number | boolean, string>;
// string

// NonNullable<T> — removes null and undefined
type NoNull = NonNullable<string | null | undefined>;
// string

// ReturnType<T> — gets the return type of a function
type Fn = () => { id: number };
type FnReturn = ReturnType<Fn>;
// { id: number }

// Parameters<T> — gets parameter types as a tuple
type GreetFn = (name: string, age: number) => void;
type GreetParams = Parameters<GreetFn>;
// [string, number]

// --- 2. Custom Mapped Types ---

// Make all properties nullable
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

// Make all properties optional (like Partial, but custom)
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

// Make all properties required (like Required, but custom)
type MyRequired<T> = {
  [K in keyof T]-?: T[K];
};

// Remove readonly from all properties
type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

// --- 3. Conditional Types ---

// Basic conditional
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">;  // true
type B = IsString<42>;       // false

// Extract primitive types
type Primitive<T> = T extends string | number | boolean | symbol | bigint
  ? T
  : never;

// Flatten nested arrays
type Flatten<T> = T extends (infer U)[] ? U : T;

type C = Flatten<number[]>;  // number
type D = Flatten<string>;    // string

// --- 4. Template Literal Types ---

type EventName = `on${Capitalize<string>}`;
// "onClick" | "onSubmit" | "onFocus" | ...

type CSSProperty = `--${string}`;
// "--primary-color" | "--font-size" | ...

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type ApiRoute = `/api/${string}`;

// Combining template literals
type EventHandlers = {
  [K in EventName]?: () => void;
};

const handlers: EventHandlers = {
  onClick: () => console.log("clicked"),
  onSubmit: () => console.log("submitted"),
};

// --- 5. Practical: Deep Partial ---

interface Config {
  database: {
    host: string;
    port: number;
    credentials: {
      username: string;
      password: string;
    };
  };
  logging: {
    level: string;
    file: string;
  };
}

// Partial only goes one level deep:
type ShallowPartial = Partial<Config>;
// { database?: {...}; logging?: {...} }

// We need DeepPartial for nested optionality:
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

type DeepConfig = DeepPartial<Config>;
// All nested properties are now optional too!

// --- 6. Practical: Deep Readonly ---

type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a `DeepPartial<T>` utility type (see above)
// Then use it to create a partial config and verify it works

const partialConfig: DeepPartial<Config> = {
  database: {
    host: "localhost",
    // port and credentials are optional
  },
};

// Exercise 2: Write a `Mutable<T>` type that removes readonly
// Then demonstrate it by making a readonly object mutable

type ReadonlyConfig = DeepReadonly<Config>;
type WritableConfig = Mutable<Config>;

const writableConfig: WritableConfig = {
  database: {
    host: "localhost",
    port: 5432,
    credentials: {
      username: "admin",
      password: "secret",
    },
  },
  logging: {
    level: "debug",
    file: "app.log",
  },
};

writableConfig.logging.level = "info";

// Exercise 3: Build template literal types for API routes
// type Route = `/api/${"users" | "posts" | "comments"}/${string}`
// Create a type that represents all valid API routes

type Route = `/api/${"users" | "posts" | "comments"}/${string}`;

const userRoute: Route = "/api/users/123";

// Exercise 4: Create a `PickByType<T, V>` utility type
// Picks only properties of type V from T
// Example: PickByType<User, string> => { name: string; email: string }

type PickByType<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

type UserStrings = PickByType<User, string>;

// Exercise 5: Create a `TupleToUnion<T>` type
// Converts a tuple type to a union of its elements
// Example: TupleToUnion<[string, number, boolean]> => string | number | boolean

type TupleToUnion<T extends readonly unknown[]> = T[number];

// Verify:
type Test = TupleToUnion<[string, number, boolean]>;
// Should be: string | number | boolean

const sampleUser: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  password: "password123",
  createdAt: new Date(),
};

const updateInput: UpdateUserInput = { name: "Updated Alice" };
const strictUser: StrictUser = sampleUser;
const immutableUser: ImmutableUser = sampleUser;
const userById: UserById = { 1: sampleUser };
const stringToNumber: StringToNumber = { one: 1, two: 2 };
const credentials: UserCredentials = { email: sampleUser.email, password: sampleUser.password };
const publicUser: PublicUser = {
  id: sampleUser.id,
  name: sampleUser.name,
  email: sampleUser.email,
  createdAt: sampleUser.createdAt,
};
const nullableUser: Nullable<User> = {
  id: sampleUser.id,
  name: sampleUser.name,
  email: sampleUser.email,
  password: null,
  createdAt: sampleUser.createdAt,
};
const customPartial: MyPartial<User> = { email: "partial@example.com" };
const customRequired: MyRequired<Partial<User>> = sampleUser;
const mutableUser: Mutable<ImmutableUser> = { ...sampleUser };
const shallowPartial: ShallowPartial = { logging: { level: "warn", file: "warn.log" } };
const deepConfig: DeepConfig = { database: { credentials: { username: "nested" } } };
const readonlyConfig: ReadonlyConfig = writableConfig;
const exampleApiRoute: ApiRoute = "/api/health";
const cssVariable: CSSProperty = "--primary-color";
const httpMethod: HttpMethod = "GET";
const isAString: A = true;
const isBString: B = false;
const primitiveValue: Primitive<string | Date | number> = 123;
const flattenedNumber: C = 10;
const flattenedString: D = "hello";
const fnReturn: FnReturn = { id: 1 };
const greetParams: GreetParams = ["Alice", 30];
const userStrings: UserStrings = {
  name: sampleUser.name,
  email: sampleUser.email,
  password: sampleUser.password,
};
const weekday: Weekday = "mon";
const stringType: StringTypes = "text";
const noNullValue: NoNull = "safe";

console.log(
  handlers,
  partialConfig,
  writableConfig,
  userRoute,
  updateInput,
  strictUser,
  immutableUser,
  userById,
  stringToNumber,
  credentials,
  publicUser,
  nullableUser,
  customPartial,
  customRequired,
  mutableUser,
  shallowPartial,
  deepConfig,
  readonlyConfig,
  exampleApiRoute,
  cssVariable,
  httpMethod,
  isAString,
  isBString,
  primitiveValue,
  flattenedNumber,
  flattenedString,
  fnReturn,
  greetParams,
  userStrings,
  weekday,
  stringType,
  noNullValue,
);

console.log("Day 9 complete!");
