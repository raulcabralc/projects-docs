---
sidebar_position: 2
title: Investment Calculator
---

# Investment Calculator

The `InvestmentCalc` class simulates earnings for several Brazilian investment types.

Supported:

- Poupança
- Tesouro Selic
- CDB (% of CDI)
- Monthly contributions
- Automatic tax rules (IR and IOF)

### Poupança

Automatically applies all Brazilian savings rules.

```ts
calc.investmentPoupanca(10000, 12);
```

### CDB (% CDI)

```ts
calc.investmentCDB(10000, 12, 110);
```

### Tesouro Selic

Simulates real net profit after taxes.

```ts
calc.investmentTesouroSelic(10000, 12);
```

### Compare Investments

Automatically compares various options:

```ts
calc.compareInvestments(10000, 12);
```

### Monthly Contributions

Ideal for long-term investing:

```ts
calc.simulateMonthlyContributions(10000, 1000, 24, 12);
```

---
