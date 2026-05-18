// ============================================================
// Day 3: Objects, Interfaces & Type Aliases
// ============================================================
// Concepts: Object types, interfaces, type aliases, optional/readonly properties
// Run: npx tsx tutorial/day-03.ts
// ============================================================

// --- 1. Type Alias ---

type User = {
  id: number;
  name: string;
  email: string;
  role?: "admin" | "user" | "guest"; // Optional property
  readonly createdAt: Date;          // Readonly — can't reassign
};

const user1: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  createdAt: new Date(),
};

// user1.createdAt = new Date(); // Error: Cannot assign to 'createdAt'

// --- 2. Interface ---

interface Product {
  id: number;
  name: string;
  price: number;
}

// Interfaces can be extended (declaration merging)
interface Book extends Product {
  author: string;
  pages: number;
  isbn?: string;
}

const book: Book = {
  id: 1,
  name: "TypeScript Handbook",
  price: 29.99,
  author: "Microsoft",
  pages: 200,
};

// --- 3. Interface vs Type Alias ---

// Both can describe object shapes:
type PointType = { x: number; y: number };
interface PointInterface { x: number; y: number }

const pointFromType: PointType = { x: 10, y: 20 };
const pointFromInterface: PointInterface = { x: 30, y: 40 };

// Key differences:
// - Interfaces can be extended with `extends` and support declaration merging
// - Type aliases can describe unions, tuples, primitives, and more complex shapes
// - Type aliases support computed property names

// Rule of thumb: use `interface` for object shapes you might extend,
// use `type` for everything else (unions, tuples, mapped types, etc.)

// --- 4. Index Signatures ---

type StringMap = {
  [key: string]: number;
};

const scores: StringMap = {
  math: 95,
  english: 88,
  science: 92,
};

// --- 5. Intersection Types ---

type AdminUser = User & {
  permissions: string[];
  canDelete: boolean;
};

const admin: AdminUser = {
  id: 2,
  name: "Bob",
  email: "bob@example.com",
  role: "admin",
  createdAt: new Date(),
  permissions: ["read", "write", "delete"],
  canDelete: true,
};

// --- 6. Nested Object Types ---

interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

interface Company {
  name: string;
  address: Address;
  employees: User[];
}

const company: Company = {
  name: "TS Academy",
  address: {
    street: "123 Main St",
    city: "Shanghai",
    state: "SH",
    zip: "200000",
  },
  employees: [user1, admin],
};

// --- 7. Practical Example: API Response Types ---

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

type UserResponse = ApiResponse<User>;
type UsersResponse = ApiResponse<User[]>;

const singleUserResponse: UserResponse = {
  success: true,
  data: user1,
};

const usersResponse: UsersResponse = {
  success: true,
  data: [user1, admin],
  message: "Fetched users successfully",
};

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create an interface `Employee` and extend it to `Manager`
// Employee: id, name, department, salary
// Manager: extends Employee + team: Employee[], budget: number

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

interface Manager extends Employee {
  team: Employee[];
  budget: number;
}

const employee1: Employee = {
  id: 1,
  name: "Carol",
  department: "Engineering",
  salary: 18000,
};

const manager1: Manager = {
  id: 2,
  name: "David",
  department: "Engineering",
  salary: 30000,
  team: [employee1],
  budget: 100000,
};

// Exercise 2: Write a function that takes a `User` and returns a formatted string
// Format: "Name (email) — Role"

function formatUser(user: User): string {
  return `${user.name} (${user.email}) — ${user.role ?? "user"}`;
}

// Test:
// formatUser(user1) => "Alice (alice@example.com) — user"

// Exercise 3: Create a type for a configuration object with optional nested properties
// Config should have:
//   - database: { host, port, name } (all optional)
//   - logging: { level, file } (all optional)
//   - features: string[] (optional)

type AppConfig = {
  database?: {
    host?: string;
    port?: number;
    name?: string;
  };
  logging?: {
    level?: string;
    file?: string;
  };
  features?: string[];
};

const config: AppConfig = {
  database: {
    host: "localhost",
    port: 5432,
  },
  logging: {
    level: "info",
  },
  features: ["search", "notifications"],
};

// Exercise 4: Create an intersection type for a `SortableItem`
// It should combine { id: number } and { name: string } and { createdAt: Date }
// Then write a function that sorts an array of SortableItem by any field

type SortableItem = {
  id: number;
} & {
  name: string;
} & {
  createdAt: Date;
};

function sortItems(
  items: SortableItem[],
  field: keyof SortableItem,
): SortableItem[] {
  return [...items].sort((a, b) => {
    const left = a[field];
    const right = b[field];

    if (left instanceof Date && right instanceof Date) {
      return left.getTime() - right.getTime();
    }

    if (typeof left === "number" && typeof right === "number") {
      return left - right;
    }

    return String(left).localeCompare(String(right));
  });
}

const sortableItems: SortableItem[] = [
  { id: 2, name: "Beta", createdAt: new Date("2024-03-01") },
  { id: 1, name: "Alpha", createdAt: new Date("2024-01-01") },
  { id: 3, name: "Gamma", createdAt: new Date("2024-02-01") },
];

console.log(
  user1,
  book,
  pointFromType,
  pointFromInterface,
  scores,
  admin,
  company,
  singleUserResponse,
  usersResponse,
  employee1,
  manager1,
  formatUser(user1),
  config,
  sortItems(sortableItems, "name"),
  sortItems(sortableItems, "createdAt"),
);

console.log("Day 3 complete!");
