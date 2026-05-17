// ============================================================
// Day 6: Classes & Access Modifiers
// ============================================================
// Concepts: Classes, constructors, access modifiers, abstract classes, implements
// Run: npx tsx tutorial/day-06.ts
// ============================================================

// --- 1. Basic Class ---

class Animal {
  // Parameter properties — declares and initializes in one line
  constructor(
    public name: string,
    protected _age: number,
  ) {}

  speak(): string {
    return `${this.name} makes a sound`;
  }

  // Getters
  get ageInHumanYears(): number {
    return this._age * 7;
  }

  // Accessor for age
  get age(): number {
    return this._age;
  }

  set age(value: number) {
    if (value < 0) throw new Error("Age cannot be negative");
    this._age = value;
  }
}

const dog = new Animal("Rex", 3);
console.log(dog.speak());           // "Rex makes a sound"
console.log(dog.ageInHumanYears);   // 21

// --- 2. Inheritance ---

class Dog extends Animal {
  constructor(
    name: string,
    age: number,
    private breed: string,
  ) {
    super(name, age);
  }

  // Override
  override speak(): string {
    return `${this.name} barks!`;
  }

  getInfo(): string {
    return `${this.name} (${this.breed}), age ${this.age}`;
    // Note: this.age works because age is `protected` in parent
  }
}

const myDog = new Dog("Buddy", 5, "Golden Retriever");
console.log(myDog.speak());  // "Buddy barks!"
console.log(myDog.getInfo()); // "Buddy (Golden Retriever), age 5"
// myDog.breed; // Error: 'breed' is private

// --- 3. Access Modifiers ---

// public   — accessible everywhere (default)
// protected — accessible in class and subclasses
// private  — accessible only in the class itself

class BankAccount {
  private balance: number = 0;

  constructor(public owner: string) {}

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount > this.balance) throw new Error("Insufficient funds");
    this.balance -= amount;
  }

  // Expose balance as read-only
  getBalance(): number {
    return this.balance;
  }
}

// --- 4. Abstract Classes ---

abstract class Repository<T> {
  constructor(protected tableName: string) {}

  // Abstract methods — must be implemented by subclasses
  abstract findById(id: number): T | undefined;
  abstract save(entity: T): void;

  // Concrete methods — default implementation
  findAll(): T[] {
    console.log(`SELECT * FROM ${this.tableName}`);
    return [];
  }

  count(): number {
    console.log(`SELECT COUNT(*) FROM ${this.tableName}`);
    return 0;
  }
}

class UserRepository extends Repository<{ id: number; name: string }> {
  private users: Array<{ id: number; name: string }> = [];

  findById(id: number) {
    return this.users.find((u) => u.id === id);
  }

  save(entity: { id: number; name: string }): void {
    const existing = this.users.findIndex((u) => u.id === entity.id);
    if (existing >= 0) {
      this.users[existing] = entity;
    } else {
      this.users.push(entity);
    }
  }
}

// --- 5. Implements ---

interface Printable {
  print(): string;
}

interface Serializable {
  toJSON(): string;
}

class Report implements Printable, Serializable {
  constructor(
    private title: string,
    private content: string,
  ) {}

  print(): string {
    return `=== ${this.title} ===\n${this.content}`;
  }

  toJSON(): string {
    return JSON.stringify({ title: this.title, content: this.content });
  }
}

// --- 6. Static Members ---

class MathUtils {
  static PI = Math.PI;

  static clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }

  static randomBetween(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }
}

console.log(MathUtils.PI);              // 3.14159...
console.log(MathUtils.clamp(15, 0, 10)); // 10

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a `Stack<T>` class
// Methods: push(item: T), pop(): T | undefined, peek(): T | undefined
// Property: size: number (readonly)

class Stack<T> {
  // TODO: Implement this
}

// Test:
// const stack = new Stack<number>();
// stack.push(1); stack.push(2); stack.push(3);
// stack.pop() => 3
// stack.peek() => 2
// stack.size => 2

// Exercise 2: Build an abstract `Logger` class
// abstract class Logger { abstract log(message: string): void }
// Implement: ConsoleLogger, FileLogger (mock), JsonLogger

// TODO: Your code here

// Exercise 3: Create a class hierarchy for payment methods
// abstract class PaymentMethod { abstract process(amount: number): boolean }
// Implement: CreditCard, PayPal, CryptoPayment

// TODO: Your code here

// Exercise 4: Create a `EventEmitter` class with typed events
// class EventEmitter<TEvents extends Record<string, any>> {
//   on<K extends keyof TEvents>(event: K, handler: (payload: TEvents[K]) => void): void
//   emit<K extends keyof TEvents>(event: K, payload: TEvents[K]): void
// }

// TODO: Your code here

console.log("Day 6 complete!");
