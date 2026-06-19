#!/usr/bin/env node

/**
 * Supported operations:
 * - addition
 * - subtraction
 * - multiplication
 * - division
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }

  return a / b;
}

function parseOperand(value) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid number: ${value}`);
  }

  return parsed;
}

function runCli(argv) {
  const [, , operation, left, right] = argv;

  if (!operation || left === undefined || right === undefined) {
    console.log('Usage: node src/calculator.js <add|subtract|multiply|divide> <left> <right>');
    process.exitCode = 1;
    return;
  }

  const a = parseOperand(left);
  const b = parseOperand(right);

  let result;

  switch (operation) {
    case 'add':
    case '+':
      result = add(a, b);
      break;
    case 'subtract':
    case '-':
      result = subtract(a, b);
      break;
    case 'multiply':
    case '*':
      result = multiply(a, b);
      break;
    case 'divide':
    case '/':
      result = divide(a, b);
      break;
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }

  console.log(result);
}

if (require.main === module) {
  try {
    runCli(process.argv);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
};
