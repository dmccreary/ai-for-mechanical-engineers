---
title: Math Test Page
description: Verifies that KaTeX renders equations and that dollar signs in prices stay plain text.
---

# Math Test Page

This page checks that KaTeX renders equations correctly and that currency
values are left alone. If you can read this page, the math setup works.

## Currency stays text

A steel bracket costs $25.99, and a batch of 40 costs $1,039.60. A Raspberry Pi
Pico costs about $4, and a servo costs $12 to $20. None of these should render
as math.

An escaped dollar sign such as \$500 also displays as a plain dollar sign.

## Inline math

Newton's second law is \(F = ma\), where \(F\) is force in newtons, \(m\) is
mass in kilograms, and \(a\) is acceleration in \(\text{m/s}^2\).

Prices and math can share a sentence: a $30 motor that delivers torque
\(\tau = r F\) at a radius \(r = 0.05\ \text{m}\).

Inline math can hold a dollar sign too: \( \$500 \) renders a literal dollar.

## Display math

Bending stress in a beam:

$$
\sigma = \frac{M c}{I}
$$

Using the square-bracket form:

\[
\delta = \frac{P L^3}{3 E I}
\]

Propagating uncertainty in a measurement \(y = f(x_1, x_2)\):

$$
u_y = \sqrt{\left(\frac{\partial f}{\partial x_1} u_{x_1}\right)^2 + \left(\frac{\partial f}{\partial x_2} u_{x_2}\right)^2}
$$

## Code is untouched

```python
cost = 25.99 * 40   # $ inside code stays literal
```
