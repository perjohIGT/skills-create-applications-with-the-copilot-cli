const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('handles negatives', () => expect(add(-2, -3)).toBe(-5));
  test('handles zero', () => expect(add(0, 7)).toBe(7));
  test('handles decimals', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('can produce negative results', () => expect(subtract(4, 10)).toBe(-6));
  test('handles zero', () => expect(subtract(5, 0)).toBe(5));
  test('handles decimals', () => expect(subtract(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplying by zero gives zero', () => expect(multiply(9, 0)).toBe(0));
  test('negative times negative is positive', () => expect(multiply(-3, -4)).toBe(12));
  test('negative times positive is negative', () => expect(multiply(-3, 4)).toBe(-12));
  test('handles decimals', () => expect(multiply(0.5, 4)).toBeCloseTo(2));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('returns fractional results', () => expect(divide(1, 4)).toBe(0.25));
  test('handles negatives', () => expect(divide(-10, 2)).toBe(-5));
  test('zero divided by a number is zero', () => expect(divide(0, 5)).toBe(0));
  test('throws on division by zero', () => {
    expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('evenly divisible gives 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividend smaller than divisor returns dividend', () => expect(modulo(2, 5)).toBe(2));
  test('keeps the sign of the dividend', () => expect(modulo(-5, 3)).toBe(-2));
  test('handles decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('throws on modulo by zero', () => {
    expect(() => modulo(5, 0)).toThrow('Cannot perform modulo by zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent of 0 gives 1', () => expect(power(5, 0)).toBe(1));
  test('exponent of 1 gives the base', () => expect(power(7, 1)).toBe(7));
  test('zero base gives 0', () => expect(power(0, 5)).toBe(0));
  test('negative exponent gives a fraction', () => expect(power(2, -2)).toBe(0.25));
  test('negative base with odd exponent is negative', () => expect(power(-2, 3)).toBe(-8));
  test('fractional exponent is a root', () => expect(power(9, 0.5)).toBe(3));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('non-perfect squares', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimals', () => expect(squareRoot(0.25)).toBe(0.5));
  test('throws on negative numbers', () => {
    expect(() => squareRoot(-4)).toThrow('Cannot calculate square root of a negative number');
  });
});

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
    [2, 'add', 3, 5],
    [10, 'subtract', 4, 6],
    [45, 'multiply', 2, 90],
    [45, 'x', 2, 90],
    [20, 'divide', 5, 4],
    [5, '%', 2, 1],
    [5, 'modulo', 2, 1],
    [2, '^', 3, 8],
    [2, 'power', 3, 8],
  ])('%d %s %d = %d', (a, op, b, expected) => {
    expect(calculate(a, op, b)).toBe(expected);
  });

  test('throws on unsupported operation', () => {
    expect(() => calculate(1, '&', 2)).toThrow('Unsupported operation: &');
  });

  test('throws on division by zero', () => {
    expect(() => calculate(1, '/', 0)).toThrow('Cannot divide by zero');
  });

  test('throws on modulo by zero', () => {
    expect(() => calculate(1, '%', 0)).toThrow('Cannot perform modulo by zero');
  });
});
