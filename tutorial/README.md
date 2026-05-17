# TypeScript 2-Week Learning Plan

A practical, hands-on TypeScript tutorial designed for developers who already know JavaScript.
Each day includes concepts, runnable examples, and exercises.

## Prerequisites

- Basic JavaScript knowledge (variables, functions, arrays, objects)
- Node.js installed
- This project's TypeScript setup (`npm install` already done)

## How to Use

1. Read the day's concepts in the corresponding `tutorial/day-XX/day-XX.ts` file
2. Run examples with `npx tsx tutorial/day-XX/day-XX.ts`
3. Complete the exercises (write your solutions in the same file)
4. Move to the next day

## Schedule Overview

### Week 1: TypeScript Foundations

| Day | Topic | File | Description |
|-----|-------|------|-------------|
| 1 | Basic Types & Type Annotations | `day-01/day-01.ts` | 学习 TypeScript 的核心基本类型：`string`、`number`、`boolean`、`null`、`undefined`、`any`、`unknown`、`void`、`never`。理解显式类型注解与类型推断的区别，掌握 `any` vs `unknown` 的安全用法。 |
| 2 | Arrays, Tuples & Enums | `day-02/day-02.ts` | 掌握数组的两种类型写法（`T[]` 与 `Array<T>`）、`readonly` 只读数组、元组（固定长度和位置类型）、具名元组元素、数字枚举与字符串枚举，以及 `as const` 常量断言。 |
| 3 | Objects, Interfaces & Type Aliases | `day-03/day-03.ts` | 学习对象类型定义，对比 `type` 别名与 `interface` 的异同和使用场景。掌握可选属性（`?`）、只读属性（`readonly`）、索引签名、接口继承（`extends`）与交叉类型（`&`）。 |
| 4 | Functions & Type Signatures | `day-04/day-04.ts` | 函数参数与返回值的类型注解、函数类型作为变量、可选参数与默认参数、剩余参数（rest）、函数重载（overloads）、`this` 类型注解，以及回调函数的类型安全。 |
| 5 | Union Types, Type Guards & Narrowing | `day-05/day-05.ts` | 联合类型（`|`）、类型收窄技术（`typeof`、`instanceof`、`in` 操作符）、判别联合（Discriminated Unions）、自定义类型守卫函数（`is` 断言）、断言函数（`asserts`）和 `satisfies` 操作符。 |
| 6 | Classes & Access Modifiers | `day-06/day-06.ts` | TypeScript 类的完整特性：构造函数参数属性、`public`/`protected`/`private` 访问修饰符、`readonly` 类属性、getter/setter、静态成员、抽象类（`abstract`）、`implements` 接口实现。 |
| 7 | Week 1 Review — Mini Project | `day-07/day-07.ts` | **实战项目：类型安全的任务管理器**。综合运用 Week 1 所学知识：枚举定义状态、联合类型定义优先级、判别联合区分任务类型（Bug/Feature/Chore）、类型安全的增删改查函数和事件系统。 |

### Week 2: Advanced TypeScript

| Day | Topic | File | Description |
|-----|-------|------|-------------|
| 8 | Generics Deep Dive | `day-08/day-08.ts` | 深入泛型：泛型函数与类型推断、泛型约束（`extends`）、多类型参数、泛型默认值、泛型类、泛型接口，以及 `keyof` 与索引访问类型（`T[K]`）的配合使用。 |
| 9 | Utility Types & Mapped Types | `day-09/day-09.ts` | 内置工具类型大全：`Partial`、`Required`、`Readonly`、`Record`、`Pick`、`Omit`、`Exclude`、`Extract`、`NonNullable`、`ReturnType`、`Parameters`。学习自定义映射类型、模板字面量类型和条件类型。 |
| 10 | Advanced Patterns & Type-Level Programming | `day-10/day-10.ts` | 高级类型编程：`infer` 关键字提取类型、递归类型、品牌类型（Branded/Nominal Types）、`const` 断言、模板字面量类型解析、类型体操实战（深只读、深度合并等）。 |
| 11 | Modules, Namespaces & Declaration Files | `day-11/day-11.ts` | 模块系统：ES 模块导出/导入、重新导出（re-exports）、barrel 文件模式、命名空间（`namespace`）、环境声明（`declare`）、编写 `.d.ts` 声明文件、模块增强（module augmentation）。 |
| 12 | Async TypeScript & Promises | `day-12/day-12.ts` | 异步 TypeScript：类型化的 Promise、`async/await` 类型推导、错误处理与自定义 Result 类型、`Promise.all`/`Promise.allSettled`/`Promise.race` 的类型、异步迭代器与生成器。 |
| 13 | Decorators & Metadata | `day-13/day-13.ts` | 装饰器系统（需 `experimentalDecorators`）：类装饰器、方法装饰器、属性装饰器、参数装饰器、装饰器工厂、装饰器执行顺序、元数据反射 API。适用于 NestJS 等框架的基础知识。 |
| 14 | Week 2 Capstone — Full Project | `day-14/day-14.ts` | **综合项目：类型安全的 API 客户端库**。整合两周所学：模板字面量类型定义路由、泛型请求/响应类型、判别联合错误处理、工具类型转换、重试策略、中间件模式、完整 JSDoc 文档。 |

## Tips

- Use `npm run typecheck` to verify your solutions compile cleanly
- Don't skip the exercises — they reinforce the concepts
- When stuck, try simplifying the problem first, then add complexity back
- Day 13 (Decorators) requires `npx tsx --experimental-decorators tutorial/day-13/day-13.ts` to run
