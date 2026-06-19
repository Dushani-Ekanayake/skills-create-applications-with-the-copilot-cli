const { add, subtract, multiply, divide } = require('../calculator');

describe('calculator', () => {
  describe('add', () => {
    test('adds positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });
  });

  describe('subtract', () => {
    test('subtracts numbers', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('returns a negative result when the right operand is larger', () => {
      expect(subtract(4, 10)).toBe(-6);
    });
  });

  describe('multiply', () => {
    test('multiplies numbers', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('returns zero when multiplying by zero', () => {
      expect(multiply(7, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides numbers', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('returns a decimal result when needed', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    test('throws on division by zero', () => {
      expect(() => divide(10, 0)).toThrow('Division by zero is not allowed.');
    });
  });
});
