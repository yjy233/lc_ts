// ============================================================
// Day 14: Week 2 Capstone — Full Project
// ============================================================
// Project: Build a Type-Safe API Client Library
// Run: npx tsx tutorial/day-14.ts
// ============================================================

// --- Project Overview ---
// Build a fully type-safe HTTP client that demonstrates everything
// learned over the past 2 weeks. The client should:
//
// 1. Define typed API routes with template literal types
// 2. Use generics for request/response types
// 3. Implement proper error handling with discriminated unions
// 4. Use utility types for request/response transformations
// 5. Include retry logic with typed backoff strategies
// 6. Support middleware with typed context
// 7. Be fully documented with JSDoc

// --- Step 1: Define API Types ---

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type ApiRoute =
  | `/api/users/${number}`
  | `/api/users`
  | `/api/posts/${number}`
  | `/api/posts`
  | `/api/posts/${number}/comments`;

// --- Step 2: Request/Response Types ---

interface ApiRequest<TBody = unknown> {
  method: HttpMethod;
  url: string;
  headers: Record<string, string>;
  body?: TBody;
  timeout?: number;
}

interface ApiResponse<TData> {
  status: number;
  data: TData;
  headers: Record<string, string>;
}

interface ApiError {
  status: number;
  message: string;
  code: string;
  details?: unknown;
}

// Result type for safe API calls
type ApiResult<T> =
  | { ok: true; response: ApiResponse<T> }
  | { ok: false; error: ApiError };

// --- Step 3: Typed API Client ---

class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;
  private middlewares: Array<
    (req: ApiRequest, next: () => Promise<ApiResponse<unknown>>) => Promise<ApiResponse<unknown>>
  > = [];

  constructor(baseUrl: string, defaultHeaders: Record<string, string> = {}) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      "Content-Type": "application/json",
      ...defaultHeaders,
    };
  }

  // Middleware support
  use(
    middleware: (
      req: ApiRequest,
      next: () => Promise<ApiResponse<unknown>>,
    ) => Promise<ApiResponse<unknown>>,
  ): void {
    this.middlewares.push(middleware);
  }

  // Core request method
  async request<TResponse, TBody = unknown>(
    request: ApiRequest<TBody>,
  ): Promise<ApiResult<TResponse>> {
    const url = `${this.baseUrl}${request.url}`;

    try {
      const response = await fetch(url, {
        method: request.method,
        headers: { ...this.defaultHeaders, ...request.headers },
        body: request.body ? JSON.stringify(request.body) : undefined,
        signal: request.timeout
          ? AbortSignal.timeout(request.timeout)
          : undefined,
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        return {
          ok: false,
          error: {
            status: response.status,
            message: `HTTP ${response.status}`,
            code: `HTTP_${response.status}`,
            details: errorBody,
          },
        };
      }

      const data = (await response.json()) as TResponse;
      return {
        ok: true,
        response: {
          status: response.status,
          data,
          headers: Object.fromEntries(response.headers.entries()),
        },
      };
    } catch (e) {
      return {
        ok: false,
        error: {
          status: 0,
          message: e instanceof Error ? e.message : "Unknown error",
          code: "NETWORK_ERROR",
        },
      };
    }
  }

  // Convenience methods
  async get<T>(url: string, headers?: Record<string, string>): Promise<ApiResult<T>> {
    return this.request<T>({ method: "GET", url, headers: headers ?? {} });
  }

  async post<T, TBody = unknown>(
    url: string,
    body: TBody,
    headers?: Record<string, string>,
  ): Promise<ApiResult<T>> {
    return this.request<T, TBody>({
      method: "POST",
      url,
      body,
      headers: headers ?? {},
    });
  }

  async put<T, TBody = unknown>(
    url: string,
    body: TBody,
    headers?: Record<string, string>,
  ): Promise<ApiResult<T>> {
    return this.request<T, TBody>({
      method: "PUT",
      url,
      body,
      headers: headers ?? {},
    });
  }

  async delete<T>(url: string, headers?: Record<string, string>): Promise<ApiResult<T>> {
    return this.request<T>({ method: "DELETE", url, headers: headers ?? {} });
  }
}

// --- Step 4: Retry Logic ---

type RetryStrategy =
  | { type: "fixed"; delayMs: number }
  | { type: "exponential"; baseDelayMs: number; maxDelayMs: number }
  | { type: "custom"; delays: number[] };

async function withRetry<T>(
  fn: () => Promise<T>,
  strategy: RetryStrategy,
  maxRetries: number = 3,
): Promise<T> {
  const getDelay = (attempt: number): number => {
    switch (strategy.type) {
      case "fixed":
        return strategy.delayMs;
      case "exponential":
        return Math.min(
          strategy.baseDelayMs * Math.pow(2, attempt),
          strategy.maxDelayMs,
        );
      case "custom":
        return strategy.delays[attempt] ?? strategy.delays[strategy.delays.length - 1];
    }
  };

  let lastError: Error | null = null;
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e instanceof Error ? e : new Error(String(e));
      if (i < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, getDelay(i)));
      }
    }
  }
  throw lastError;
}

// --- Step 5: Domain Types ---

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "guest";
  createdAt: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  createdAt: string;
}

interface Comment {
  id: number;
  postId: number;
  content: string;
  authorId: number;
  createdAt: string;
}

// --- Step 6: Typed Service Layer ---

class UserService {
  constructor(private client: ApiClient) {}

  async list(): Promise<ApiResult<User[]>> {
    return this.client.get<User[]>("/api/users");
  }

  async get(id: number): Promise<ApiResult<User>> {
    return this.client.get<User>(`/api/users/${id}`);
  }

  async create(data: Omit<User, "id" | "createdAt">): Promise<ApiResult<User>> {
    return this.client.post<User, Omit<User, "id" | "createdAt">>("/api/users", data);
  }

  async update(id: number, data: Partial<Omit<User, "id" | "createdAt">>): Promise<ApiResult<User>> {
    return this.client.put<User, Partial<Omit<User, "id" | "createdAt">>>(
      `/api/users/${id}`,
      data,
    );
  }

  async remove(id: number): Promise<ApiResult<void>> {
    return this.client.delete<void>(`/api/users/${id}`);
  }
}

// --- Step 7: Demo ---

async function demo() {
  const client = new ApiClient("https://api.example.com", {
    Authorization: "Bearer token",
  });

  // Add logging middleware
  client.use(async (req, next) => {
    console.log(`→ ${req.method} ${req.url}`);
    const start = Date.now();
    const result = await next();
    console.log(`← ${result.status ? "OK" : "Error"} (${Date.now() - start}ms)`);
    return result;
  });

  const users = new UserService(client);

  // In a real app, these would hit a real API:
  // const result = await users.list();
  // if (result.ok) {
  //   console.log("Users:", result.response.data);
  // } else {
  //   console.error("Error:", result.error.message);
  // }

  console.log("API Client demo complete!");
}

// ============================================================
// Your Turn: Extend the Project
// ============================================================

// Exercise 1: Add pagination support
// Create a PaginatedResponse<T> type and update list methods
// to accept { page: number; limit: number } parameters

// TODO: Implement

// Exercise 2: Add request caching
// Create a cache middleware that caches GET responses
// Use a TTL-based cache with configurable invalidation

// TODO: Implement

// Exercise 3: Add request validation
// Create a validate middleware that checks request bodies
// against a schema before sending

// TODO: Implement

// Exercise 4: Add rate limiting
// Create a rate limiter that tracks requests per second
// and queues excess requests

// TODO: Implement

// Exercise 5: Add OpenAPI integration
// Generate TypeScript types from an OpenAPI spec
// (Hint: look into openapi-typescript)

// TODO: Research and implement

// ============================================================
// Congratulations! 🎉
// ============================================================
// You've completed the 2-week TypeScript learning plan!
//
// Next steps:
// 1. Review any days that felt challenging
// 2. Apply these concepts to your LeetCode solutions
// 3. Explore advanced topics:
//    - Conditional types at scale
//    - Template literal type programming
//    - TypeScript plugin development
//    - Monorepo type sharing
// 4. Read the official TypeScript Handbook:
//    https://www.typescriptlang.org/docs/
// 5. Practice with real projects!

console.log("Day 14 — Full TypeScript course complete! 🎉");
