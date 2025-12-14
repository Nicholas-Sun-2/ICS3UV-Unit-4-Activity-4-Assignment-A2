/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-12-13
 * @fileoverview Calculator program.
 */

console.log("Welcome to my calculator program!");
console.log("Which operation would you like to perform today? (Select by typing the letter in front of the operation.)");
console.log("a: add");
console.log("b: subtract");
console.log("c: multiply");
console.log("d: divide");
console.log("e: absolute value");
console.log("f: round");
console.log("g: raise to an exponent");
console.log("h: square root");

const operation: string = prompt("What operation do you want to choose:") || "";

// First operand
let a: number;

// Second operand
let b: number;

// Answer
let result: number = 0;

if (operation == "a") {
  a = parseFloat(prompt("Enter the first addend:") || "0");
  b = parseFloat(prompt("Enter the second addend:") || "0");
  result = a + b;
} else if (operation == "b") {
  a = parseFloat(prompt("Enter the first term:") || "0");
  b = parseFloat(prompt("Enter the second term:") || "0");
  result = a - b;
} else if (operation == "c") {
  a = parseFloat(prompt("Enter the first factor:") || "1");
  b = parseFloat(prompt("Enter the second factor:") || "1");
  result = a * b;
} else if (operation == "d") {
  a = parseFloat(prompt("Enter the dividend:") || "0");
  b = parseFloat(prompt("Enter the divisor (cannot be 0):") || "1");
  result = a / b;
} else if (operation == "e") {
  a = parseFloat(prompt("Enter the parameter:") || "0");
  result = Math.abs(a);
} else if (operation == "f") {
  a = parseFloat(prompt("Enter the parameter:") || "0");
  result = Math.round(a);
} else if (operation == "g") {
  a = parseFloat(prompt("Enter the base:") || "0");
  b = parseFloat(prompt("Enter the power:") || "0");
  result = Math.pow(a, b);
} else if (operation == "h") {
  a = parseFloat(prompt("Enter the parameter (must not be negative):") || "0");
  result = Math.sqrt(a);
}

// Printing
console.log(
  `The answer is ${result.toFixed(2)}.`,
);
