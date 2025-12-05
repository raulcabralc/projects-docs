---
sidebar_position: 3
title: Custom Callbacks
---

# Retry Callbacks

`onRetry` executes every time a failed attempt occurs:

```ts
@Rebound({
  onRetry: (error, attempt) => {
    console.warn(`Attempt ${attempt} failed: ${error.message}`);
  },
})
```

Perfect for:

- Logging
- Metrics
- Tracing
- Debugging

---
