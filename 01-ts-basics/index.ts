// -----------------------------
// DAY 1: TypeScript Basics
// -----------------------------

// Explicit number type
let age: number = 21;

// Explicit string type
let username: string = "Rahul";

// Explicit boolean type
let isActive: boolean = true;

// This will cause a TypeScript error because 'twenty' is not a number
// age = "twenty";


// -----------------------------
// any vs unknown
// -----------------------------

// any: no type safety (avoid)
let randomValue: any = 10;
randomValue = "hello";
randomValue = true;

// unknown: type-safe alternative
let safeValue: unknown = "TypeScript";

// Error: Object is of type 'unknown'
// console.log(safeValue.toUpperCase());

// Type check before use
if (typeof safeValue === "string") {
  console.log(safeValue.toUpperCase());
}


// -----------------------------
// Arrays
// -----------------------------

// Number array
let scores: number[] = [80, 90, 100];

// String array
let technologies: string[] = ["JS", "TS", "Node"];

// Union type array
let mixedArray: (number | string)[] = [1, "two", 3];


// -----------------------------
// Tuple (fixed order & type)
// -----------------------------

let userData: [number, string, boolean] = [1, "Rahul", true];


// -----------------------------
// Functions with types
// -----------------------------

// Function with typed parameters & return type
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function with types
const multiply = (x: number, y: number): number => {
  return x * y;
};


// -----------------------------
// Function calls
// -----------------------------

console.log("Age:", age);
console.log("Username:", username);
console.log("Scores:", scores);
console.log("Add:", add(10, 20));
console.log("Multiply:", multiply(5, 4));
