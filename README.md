# Data Query

Your objective is to create a function that lets users run simple queries against the provided dataset.

```
> // Empty query returns the dataset
> printResult("")

Name            | Country         | Capital         | Continent       | Population
=======================================================================================
Tokyo           | Japan           | primary         | Asia            | 37785000
Jakarta         | Indonesia       | primary         | Asia            | 33756000
Delhi           | India           | admin           | Asia            | 32226000
Guangzhou       | China           | admin           | Asia            | 26940000
Mumbai          | India           | admin           | Asia            | 24973000
Manila          | Philippines     | primary         | Asia            | 24922000
Shanghai        | China           | admin           | Asia            | 24073000


> printResult("LIMIT 1")

Name            | Country         | Capital         | Continent       | Population
=======================================================================================
Tokyo           | Japan           | primary         | Asia            | 37785000


> printResult("ORDER_BY Country LIMIT 5 ORDER_BY Population SELECT Name,Population")

Name          | Population
==============================
Buenos Aires  | 16710000
Cordoba       | 2106734
Algiers       | 2364230
Kabul         | 4273156
Luanda        | 9051000
```

### What We're Looking For

- ✅ Working code
- ✅ A delightful UX (e.g. clear error messages)
- 🚫 Optimized performance
- 🚫 Handling malformed JSON files

&nbsp;

## Interview Parts

### Part 1: Implement Commands

Build the functionality shown above.

- `SELECT` – Chooses columns to return
- `LIMIT` – Caps the number of rows
- `ORDER_BY` – Orders by a single column

&nbsp;

### Part 2: User Ergonomics

Imagine you were using this query language in the real world. Talk with your interviewer about ways to improve the UX.
Implement the **highest ROI improvements** within time remaining.

&nbsp;
