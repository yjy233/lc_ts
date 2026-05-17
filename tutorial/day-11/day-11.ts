// ============================================================
// Day 11: Modules, Namespaces & Declaration Files
// ============================================================
// Concepts: ES modules, re-exports, declaration files, ambient declarations
// Run: npx tsx tutorial/day-11.ts
// ============================================================

// --- 1. Module Exports ---

// This file demonstrates module patterns. In a real project,
// these would be in separate files. Here we show the concepts inline.

// Named exports (what you'd put in a separate file):
// export interface Config { apiUrl: string; timeout: number; }
// export const defaultConfig: Config = { ... };

// Default export:
// export default class MyService { ... }

// --- 2. Re-exports ---

// Re-export from another module:
// export { Config, defaultConfig } from "./config";
// export * from "./utils";
// export { foo as bar } from "./other";

// Barrel file pattern (index.ts):
// export * from "./module-a";
// export * from "./module-b";
// export { specificThing } from "./module-c";

// --- 3. Declaration Files (.d.ts) ---

// Declaration files describe the shape of JavaScript code.
// They contain only type information, no implementation.

// Example: types.d.ts
/*
declare module "*.json" {
  const value: any;
  export default value;
}

declare global {
  interface Window {
    __APP_VERSION__: string;
  }
}
*/

// --- 4. Ambient Declarations ---

// Declare a global variable
declare const API_BASE_URL: string;

// Declare a function
declare function fetchData<T>(url: string): Promise<T>;

// Declare a namespace
declare namespace MyLib {
  interface Options {
    debug?: boolean;
    timeout?: number;
  }
  function init(options?: Options): void;
  function destroy(): void;
}

// --- 5. Module Augmentation ---

// Augment existing modules (requires the module to be installed)
// declare module "express" {
//   interface Request {
//     user?: { id: number; name: string };
//   }
// }

// --- 6. Practical Example: Third-Party Type Definitions ---

// Imagine a fictional library "analytics" with no types.
// We create analytics.d.ts:

/*
declare module "analytics" {
  export interface TrackEvent {
    name: string;
    properties?: Record<string, any>;
  }

  export class AnalyticsClient {
    constructor(apiKey: string);
    track(event: TrackEvent): void;
    identify(userId: string, traits?: Record<string, any>): void;
    page(name: string): void;
  }

  export function createClient(apiKey: string): AnalyticsClient;
}
*/

// --- 7. Dynamic Imports ---

// Type-safe dynamic import (requires ESM or bundler setup)
// async function loadModule() {
//   const mod = await import("./day-01");
//   // mod has the types of day-01.ts exports
// }

// --- 8. CommonJS vs ES Modules ---

// This project uses CommonJS (tsconfig: "module": "CommonJS")
// But you can write ES module syntax and TS compiles it:

// ES Module syntax (recommended):
// import { something } from "./module";
// export default something;

// CommonJS syntax (also works):
// const something = require("./module");
// module.exports = something;

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a declaration file for a fictional library
// Library: "payment-gateway"
// Functions: createPayment(amount: number, currency: string): Payment
//            refundPayment(paymentId: string): Promise<Refund>
// Classes: PaymentGateway (constructor takes apiKey: string)
// Interfaces: Payment, Refund, PaymentOptions

// TODO: Create payment-gateway.d.ts

// Exercise 2: Set up barrel exports
// Create a directory structure:
//   tutorial/modules/
//     auth.ts (export login, logout)
//     users.ts (export getUser, listUsers)
//     index.ts (re-export everything)

// TODO: Create the module structure

// Exercise 3: Write ambient declarations for browser APIs
// Declare `navigator.geolocation` with proper types
// Declare `localStorage` with proper types

// TODO: Your code here

// Exercise 4: Create a module augmentation for Node.js `process.env`
// Add typed environment variables:
//   process.env.DATABASE_URL: string
//   process.env.PORT: string
//   process.env.NODE_ENV: "development" | "production" | "test"

// TODO: Your code here

console.log("Day 11 complete!");
