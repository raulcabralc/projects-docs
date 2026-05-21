---
sidebar_position: 9
title: Publishing
---

# Publishing

This page is mainly for maintainers of the package.

## Pre-Publish Checklist

Run tests:

```bash
npm test
```

Build the bundled frontend:

```bash
npm run build
```

Check the package contents:

```bash
npm pack --dry-run
```

Or run the combined check:

```bash
npm run pack:check
```

## Smoke Test

Create a separate Express project and install the local tarball:

```bash
npm pack
mkdir ../pg-dashboard-smoke-test
cd ../pg-dashboard-smoke-test
npm init -y
npm install express dotenv pg
npm install ../pg-dashboard/pg-dashboard-0.1.0.tgz
```

Create `server.js`:

```js
require("dotenv").config();

const express = require("express");
const { pgDashboard } = require("pg-dashboard");

const app = express();

app.use(
  "/admin/db",
  pgDashboard({
    connectionString: process.env.DATABASE_URL,
    schemaName: process.env.PG_DASHBOARD_SCHEMA || "public",
  }),
);

app.listen(3010, () => {
  console.log("Smoke test running at http://localhost:3010/admin/db");
});
```

Then run:

```bash
node server.js
```

## Publish

```bash
npm login
npm publish
```

