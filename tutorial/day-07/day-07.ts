// ============================================================
// Day 7: Week 1 Review — Mini Project
// ============================================================
// Project: Build a Type-Safe Task Manager
// Run: npx tsx tutorial/day-07.ts
// ============================================================

// --- Requirements ---
// 1. Task interface with: id, title, status, priority, dueDate, type
// 2. Status as enum: Todo, InProgress, Done
// 3. Priority as union: "low" | "medium" | "high"
// 4. Task types via discriminated union: Bug, Feature, Chore
// 5. Functions: addTask, completeTask, listTasks, filterByPriority
// 6. Type-safe event emitter for task changes

// --- Starter Types ---

enum TaskStatus {
  Todo = "todo",
  InProgress = "in_progress",
  Done = "done",
}

type Priority = "low" | "medium" | "high";

interface BugTask {
  type: "bug";
  severity: "minor" | "major" | "critical";
  reproductionSteps?: string;
}

interface FeatureTask {
  type: "feature";
  storyPoints: number;
  acceptanceCriteria: string[];
}

interface ChoreTask {
  type: "chore";
  estimatedMinutes: number;
}

type TaskDetails = BugTask | FeatureTask | ChoreTask;

interface Task {
  id: number;
  title: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: Date | null;
  details: TaskDetails;
  createdAt: Date;
}

// --- Task Manager Class ---

type TaskEvent =
  | { type: "task_added"; task: Task }
  | { type: "task_completed"; taskId: number }
  | { type: "task_updated"; taskId: number; changes: Partial<Task> };

class TaskManager {
  private tasks: Task[] = [];
  private nextId = 1;
  private listeners: Array<(event: TaskEvent) => void> = [];

  on(listener: (event: TaskEvent) => void): void {
    this.listeners.push(listener);
  }

  private emit(event: TaskEvent): void {
    this.listeners.forEach((fn) => fn(event));
  }

  addTask(
    title: string,
    priority: Priority,
    details: TaskDetails,
    dueDate?: Date,
  ): Task {
    const task: Task = {
      id: this.nextId++,
      title,
      status: TaskStatus.Todo,
      priority,
      dueDate: dueDate ?? null,
      details,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    this.emit({ type: "task_added", task });
    return task;
  }

  completeTask(id: number): Task | undefined {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return undefined;
    task.status = TaskStatus.Done;
    this.emit({ type: "task_completed", taskId: id });
    return task;
  }

  listTasks(status?: TaskStatus): Task[] {
    if (status) {
      return this.tasks.filter((t) => t.status === status);
    }
    return [...this.tasks];
  }

  filterByPriority(priority: Priority): Task[] {
    return this.tasks.filter((t) => t.priority === priority);
  }

  getStats(): {
    total: number;
    todo: number;
    inProgress: number;
    done: number;
  } {
    return {
      total: this.tasks.length,
      todo: this.tasks.filter((t) => t.status === TaskStatus.Todo).length,
      inProgress: this.tasks.filter((t) => t.status === TaskStatus.InProgress).length,
      done: this.tasks.filter((t) => t.status === TaskStatus.Done).length,
    };
  }
}

// --- Demo ---

const manager = new TaskManager();

manager.on((event) => {
  console.log("Event:", event.type);
});

manager.addTask("Fix login bug", "high", {
  type: "bug",
  severity: "critical",
  reproductionSteps: "1. Go to login 2. Enter wrong password 3. Crash",
});

manager.addTask("Add dark mode", "medium", {
  type: "feature",
  storyPoints: 5,
  acceptanceCriteria: ["Toggle in settings", "Persists across sessions"],
});

manager.addTask("Update dependencies", "low", {
  type: "chore",
  estimatedMinutes: 30,
});

console.log("\nAll tasks:", manager.listTasks().length);
console.log("Stats:", manager.getStats());

// ============================================================
// Your Turn: Extend the Task Manager
// ============================================================

// Exercise 1: Add `updateTask(id, changes)` method
// Only allow updating certain fields (title, priority, dueDate)

// TODO: Implement

// Exercise 2: Add `deleteTask(id)` method
// Emit a "task_deleted" event

// TODO: Implement

// Exercise 3: Add persistence — save/load tasks from a JSON file
// Use `fs.readFileSync` and `fs.writeFileSync`
// Hint: tsconfig has "resolveJsonModule": true

// TODO: Implement

// Exercise 4: Add a `getOverdueTasks()` method
// Return tasks where dueDate is in the past and status is not Done

// TODO: Implement

// Exercise 5: Add sorting — `listTasksSorted(by: "priority" | "dueDate" | "createdAt")`
// Priority order: high > medium > low

// TODO: Implement

console.log("\nDay 7 complete!");
