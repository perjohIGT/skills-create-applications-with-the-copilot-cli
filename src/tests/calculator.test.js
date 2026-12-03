const { add, subtract, multiply, divide, calculate } = require('../calculator');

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
  ])('%d %s %d = %d', (a, op, b, expected) => {
    expect(calculate(a, op, b)).toBe(expected);
  });

  test('throws on unsupported operation', () => {
    expect(() => calculate(1, '%', 2)).toThrow('Unsupported operation: %');
  });

  test('throws on division by zero', () => {
    expect(() => calculate(1, '/', 0)).toThrow('Cannot divide by zero');
  });
});
