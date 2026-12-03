#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations:
 *   add (+)       - Addition
 *   subtract (-)  - Subtraction
 *   multiply (*)  - Multiplication (also x)
 *   divide (/)    - Division (division by zero is rejected)
 *
 * Usage: node src/calculator.js <number> <operation> <number>
 * Example: node src/calculator.js 6 multiply 7
 */

// Addition
function add(a, b) {
  return a + b;
}

// Subtraction
function subtract(a, b) {
  return a - b;
}

// Multiplication
function multiply(a, b) {
  return a * b;
}

// Division
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply, x: multiply,
  divide, '/': divide,
};

function calculate(a, op, b) {
  const fn = operations[op];
  if (!fn) {
    throw new Error(`Unsupported operation: ${op}`);
  }
  return fn(a, b);
}

function main(args) {
  if (args.length !== 3) {
    console.error('Usage: node calculator.js <number> <add|subtract|multiply|divide|+|-|*|/> <number>');
    process.exit(1);
  }
  const [x, op, y] = args;
  const a = Number(x);
  const b = Number(y);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Both operands must be numbers');
    process.exit(1);
  }
  try {
    console.log(calculate(a, op, b));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, calculate };
