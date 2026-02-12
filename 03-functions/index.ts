/* 
========================================
Day 3 - Functions in TypeScript
========================================
*/

// 1️⃣ Basic Function with Return Type
function add(a: number, b: number): number {
  return a + b;
}

console.log("Addition:", add(5, 3));


// 2️⃣ Void Return Type
function greet(name: string): void {
  console.log("Hello " + name);
}

greet("Rahul");


// 3️⃣ Optional Parameter
function greetUser(name: string, age?: number): void {
  console.log("Name:", name);
  console.log("Age:", age);
}

greetUser("Rahul");
greetUser("Rahul", 21);


// 4️⃣ Default Parameter
function greetCountry(country: string = "India"): void {
  console.log("Country:", country);
}

greetCountry();
greetCountry("USA");


// 5️⃣ Arrow Function
const multiply = (a: number, b: number): number => {
  return a * b;
};

console.log("Multiplication:", multiply(4, 5));


// 6️⃣ Function Type Definition
let subtract: (a: number, b: number) => number;

subtract = (x, y) => {
  return x - y;
};

console.log("Subtraction:", subtract(10, 4));


// 7️⃣ Type Alias for Function
type MathOperation = (a: number, b: number) => number;

const divide: MathOperation = (x, y) => {
  return x / y;
};

console.log("Division:", divide(10, 2));


// 🏆 Practice Task Implementation
const studentInfo = (name: string, isStudent: boolean): string => {
  return isStudent 
    ? `${name} is a student.` 
    : `${name} is not a student.`;
};

console.log(studentInfo("Rahul", true));
