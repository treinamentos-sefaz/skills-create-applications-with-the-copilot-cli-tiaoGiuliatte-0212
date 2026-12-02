const path = require('path');
const { spawnSync } = require('child_process');
const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('decimais', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('elemento neutro (zero)', () => expect(add(7, 0)).toBe(7));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('números negativos', () => expect(subtract(-5, -3)).toBe(-2));
  test('decimais', () => expect(subtract(1.5, 0.5)).toBeCloseTo(1));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('número menos ele mesmo', () => expect(subtract(8, 8)).toBe(0));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiply(7, 1)).toBe(7));
  test('sinais diferentes', () => expect(multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(multiply(0.1, 0.5)).toBeCloseTo(0.05));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(7, 2)).toBe(3.5));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('dois negativos', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('dividir por um', () => expect(divide(9, 1)).toBe(9));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['+', '2', '3'], '5'],
    [['-', '10', '4'], '6'],
    [['*', '45', '2'], '90'],
    [['x', '45', '2'], '90'],
    [['/', '20', '5'], '4'],
    [['addition', '1', '1'], '2'],
    [['division', '9', '3'], '3'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Divisão por zero');
  });

  test('operação inválida', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Operação inválida');
  });

  test('número inválido', () => {
    const r = run('add', 'abc', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Entrada inválida');
  });

  test('argumentos insuficientes', () => {
    const r = run('add', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});

describe('operações estendidas', () => {
  test.each([
    [5, 2, 1],
    [10, 5, 0],
    [-5, 3, -2],
    [5.5, 2, 1.5],
  ])('modulo(%p, %p) = %p', (a, b, expected) => {
    expect(modulo(a, b)).toBe(expected);
  });

  test('modulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });

  test.each([
    [2, 3, 8],
    [5, 0, 1],
    [2, -2, 0.25],
    [0, 0, 1],
    [4, 0.5, 2],
  ])('power(%p, %p) = %p', (b, e, expected) => {
    expect(power(b, e)).toBe(expected);
  });

  test.each([
    [16, 4],
    [0, 0],
    [2.25, 1.5],
  ])('squareRoot(%p) = %p', (n, expected) => {
    expect(squareRoot(n)).toBe(expected);
  });

  test('squareRoot de número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('raiz quadrada de número negativo');
  });
});
