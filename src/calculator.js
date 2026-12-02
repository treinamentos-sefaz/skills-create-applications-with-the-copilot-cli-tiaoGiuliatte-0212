#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition        (add, +)  : soma dois números
 *   - subtraction     (subtract, -) : subtrai o segundo do primeiro
 *   - multiplication  (multiply, x, *) : multiplica dois números
 *   - division        (divide, /) : divide o primeiro pelo segundo
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3
 */

// Soma: a + b
function add(a, b) {
  return a + b;
}

// Subtração: a - b
function subtract(a, b) {
  return a - b;
}

// Multiplicação: a * b
function multiply(a, b) {
  return a * b;
}

// Divisão: a / b (erro se b for zero)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo: resto da divisão de a por b (erro se b for zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potência: base elevada a exponent
function power(base, exponent) {
  return base ** exponent;
}

// Raiz quadrada: erro para números negativos
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, addition: add, '+': add,
  subtract, subtraction: subtract, '-': subtract,
  multiply, multiplication: multiply, x: multiply, '*': multiply,
  divide, division: divide, '/': divide,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    throw new Error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>');
  }

  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação inválida: "${op}". Use add, subtract, multiply ou divide.`);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Entrada inválida: informe dois números válidos.');
  }

  return fn(a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
