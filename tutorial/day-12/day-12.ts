// ============================================================
// Day 12: Async TypeScript & Promises
// ============================================================
// Concepts: Typed promises, async/await, error handling, generators
// Run: npx tsx tutorial/day-12.ts
// ============================================================

// --- 1. Typed Promises ---

interface User {
  id: number;
  name: string;
  email: string;
}

// Explicit Promise type annotation
async function fetchUser(id: number): Promise<User> {
  // Simulated async operation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: `User ${id}`, email: `user${id}@example.com` });
    }, 100);
  });
}

// --- 2. Async/Await ---

async function getUserProfile(id: number): Promise<string> {
  const user = await fetchUser(id);
  return `${user.name} <${user.email}>`;
}

getUserProfile(1).then(console.log); // "User 1 <user1@example.com>"

// --- 3. Safe Async Pattern (Result Type) ---

type AsyncResult<T> =
  | { success: true; data: T }
  | { success: false; error: Error };

async function safeFetch<T>(promise: Promise<T>): Promise<AsyncResult<T>> {
  try {
    const data = await promise;
    return { success: true, data };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e : new Error(String(e)),
    };
  }
}

// Usage:
async function demo() {
  const result = await safeFetch(fetchUser(1));
  if (result.success) {
    console.log("Got user:", result.data.name);
  } else {
    console.error("Failed:", result.error.message);
  }
}

// --- 4. Promise.all with Typed Results ---

interface Post {
  id: number;
  title: string;
  userId: number;
}

interface Stats {
  postCount: number;
  followerCount: number;
}

async function fetchPosts(userId: number): Promise<Post[]> {
  return [{ id: 1, title: "Hello", userId }];
}

async function fetchStats(userId: number): Promise<Stats> {
  return { postCount: 1, followerCount: 100 };
}

async function loadDashboard(userId: number) {
  const [user, posts, stats] = await Promise.all([
    fetchUser(userId),
    fetchPosts(userId),
    fetchStats(userId),
  ]);

  // user: User, posts: Post[], stats: Stats
  console.log(`${user.name} has ${posts.length} posts and ${stats.followerCount} followers`);
}

// --- 5. Promise.race & Promise.allSettled ---

async function raceExample() {
  const result = await Promise.race([
    fetchUser(1),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), 50),
    ),
  ]);
}

async function allSettledExample() {
  const results = await Promise.allSettled([
    fetchUser(1),
    Promise.reject(new Error("Failed")),
    fetchUser(3),
  ]);

  for (const result of results) {
    if (result.status === "fulfilled") {
      console.log("Success:", result.value);
    } else {
      console.log("Error:", result.reason);
    }
  }
}

// --- 6. Async Generators ---

async function* fetchPages(baseUrl: string, pages: number): AsyncIterableIterator<string> {
  for (let i = 1; i <= pages; i++) {
    // Simulate fetching a page
    await new Promise((resolve) => setTimeout(resolve, 100));
    yield `Page ${i} from ${baseUrl}`;
  }
}

async function consumePages() {
  for await (const page of fetchPages("https://api.example.com", 3)) {
    console.log(page);
  }
}

// --- 7. Typed Event Emitter with Async Handlers ---

type AsyncHandler<T> = (data: T) => Promise<void> | void;

class AsyncEventEmitter<TEvents extends Record<string, any>> {
  private handlers = new Map<keyof TEvents, AsyncHandler<any>[]>();

  on<K extends keyof TEvents>(event: K, handler: AsyncHandler<TEvents[K]>): void {
    const list = this.handlers.get(event) || [];
    list.push(handler);
    this.handlers.set(event, list);
  }

  async emit<K extends keyof TEvents>(event: K, data: TEvents[K]): Promise<void> {
    const handlers = this.handlers.get(event) || [];
    await Promise.all(handlers.map((h) => h(data)));
  }
}

// --- 8. Retry Pattern ---

async function retry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000,
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === maxRetries - 1) throw e;
      await new Promise((resolve) => setTimeout(resolve, delayMs * (i + 1)));
    }
  }
  throw new Error("Should never reach here");
}

// ============================================================
// Exercises
// ============================================================

// Exercise 1: Create a typed retry wrapper
// Enhance the retry function above to:
// - Accept a custom delay function
// - Log each retry attempt
// - Support a "shouldRetry" predicate

// TODO: Enhance the retry function

// Exercise 2: Build a rate-limited async queue
// class RateLimitedQueue<T> {
//   constructor(concurrency: number, delayMs: number)
//   add(fn: () => Promise<T>): Promise<T>
// }
// Only run `concurrency` tasks at a time, with `delayMs` between each

// TODO: Implement

// Exercise 3: Write an async generator that paginates through an API
// async function* paginate<T>(fetchPage: (page: number) => Promise<T[]>): AsyncIterableIterator<T>

// TODO: Implement

// Exercise 4: Create a timeout wrapper for promises
// function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T>
// Rejects with a TimeoutError if the promise doesn't resolve in time

class TimeoutError extends Error {
  constructor(ms: number) {
    super(`Operation timed out after ${ms}ms`);
    this.name = "TimeoutError";
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  // TODO: Implement
  return promise;
}

// Test:
// withTimeout(fetchUser(1), 50) => resolves with user
// withTimeout(fetchUser(1), 10) => throws TimeoutError

console.log("Day 12 complete!");
