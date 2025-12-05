---
sidebar_position: 2
title: Using in TypeScript
---

# Plain TypeScript Usage

Rebound works without any framework:

```ts
class Worker {
  @Rebound({ attempts: 4 })
  async runTask() {
    // task logic...
  }
}
```

Useful for:

- Scripts
- Workers
- CLI tools
- Microservices

---
