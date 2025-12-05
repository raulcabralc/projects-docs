---
sidebar_position: 2
title: Getting Started
---

# Installation

### Using NPM

```bash
npm install financial-calc-br
```

### Using Yarn

```bash
yarn add financial-calc-br
```

---

# Basic Usage

### Financing Calculator

```ts
import { FinancingCalc } from "financial-calc-br";

const calc = new FinancingCalc();

const sac = calc.financingSAC(300000, 10.5, 30);
const price = calc.financingPrice(300000, 10.5, 30);
```

### Investment Calculator

```ts
import { InvestmentCalc } from "financial-calc-br";

const calc = new InvestmentCalc();
const poupanca = calc.investmentPoupanca(10000, 12);
```

### Credit Card Calculator

```ts
import { CreditCardCalc } from "financial-calc-br";

const calc = new CreditCardCalc();
const rotativo = calc.calcRotativo(1000, 300, 15);
```

---
