// -----------------------------
// DAY 1: TypeScript Basics
// -----------------------------
// Explicit number type
var age = 21;
// Explicit string type
var username = "Rahul";
// Explicit boolean type
var isActive = true;
// This will cause a TypeScript error because 'twenty' is not a number
// age = "twenty";
// -----------------------------
// any vs unknown
// -----------------------------
// any: no type safety (avoid)
var randomValue = 10;
randomValue = "hello";
randomValue = true;
// unknown: type-safe alternative
var safeValue = "TypeScript";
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
var scores = [80, 90, 100];
// String array
var technologies = ["JS", "TS", "Node"];
// Union type array
var mixedArray = [1, "two", 3];
// -----------------------------
// Tuple (fixed order & type)
// -----------------------------
var userData = [1, "Rahul", true];
// -----------------------------
// Functions with types
// -----------------------------
// Function with typed parameters & return type
function add(a, b) {
    return a + b;
}
// Arrow function with types
var multiply = function (x, y) {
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
