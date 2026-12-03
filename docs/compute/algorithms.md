---
sidebar_position: 2
---

# Algorithms

An algorithm has a namespace, a name, parameters, a language, and a code body. Flows can reference an algorithm for conditions or callbacks where supported.

## Define and verify an algorithm

1. In **Compute → Algorithms**, create an algorithm with a name such as `to_units`.
2. Add a parameter named `quantity` and select **JavaScript**.
3. Enter the code below and run the algorithm with a numeric input.
4. Check the result with input `2`, then validate the caller's behavior with missing or invalid input.

```javascript
return Number(quantity);
```

Parameters can have defaults. Optional output storage uses a configured output data type. Verify the destination schema and check the execution when storing results.

Language support includes JavaScript and Ruby. On the development branch Ruby runs through the [isolated Ruby worker](./isolated_ruby.md). Test existing code and linked algorithms on the target deployment before migrating them.
