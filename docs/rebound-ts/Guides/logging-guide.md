---
sidebar_position: 4
title: Logging Guide
---

# Logging with Rebound

```ts
@Rebound({
  onRetry: (err, attempt) => {
    console.log(`[Rebound] Retry #${attempt}: ${err.message}`);
  },
})
```

Rebound works well with:

- Winston
- Pino
- Bunyan
- Sentry
- Datadog

---
