/*
========================================
Day 4 - Arrays & Tuples in TypeScript
========================================
*/

// 1. Basic Array Types

// Array of numbers
const numbers: number[] = [1, 2, 3, 4, 5];
console.log("Numbers:", numbers);

// Array of strings
const names: string[] = ["Rahul", "Amit", "Ravi"];
console.log("Names:", names);

// Alternative array syntax
const marks: Array<number> = [85, 90, 78];
console.log("Marks:", marks);


// 2. Mixed Type Array (Union Types)

const mixedData: (string | number)[] = ["Rahul", 21, "Engineer"];
console.log("Mixed Data:", mixedData);


// 3. Readonly Array

const readonlyNumbers: readonly number[] = [10, 20, 30];
// readonlyNumbers.push(40); // Error (cannot modify)

console.log("Readonly Array:", readonlyNumbers);


// 4. Array of Objects

interface Student {
  id: number;
  name: string;
  isActive: boolean;
}

const students: Student[] = [
  { id: 1, name: "Rahul", isActive: true },
  { id: 2, name: "Amit", isActive: false },
];

console.log("Students:", students);


// 5. Multi-Dimensional Array

const matrix: number[][] = [
  [1, 2],
  [3, 4],
];

console.log("Matrix:", matrix);


// ----------------------------------------
// Tuples
// ----------------------------------------


// 6. Basic Tuple

let person: [string, number];
person = ["Rahul", 21];

console.log("Tuple Person:", person);


// 7. Tuple with Boolean

let user: [number, string, boolean];
user = [1, "Admin", true];

console.log("User Tuple:", user);


// 8. Readonly Tuple

let rgb: readonly [number, number, number] = [255, 0, 0];
// rgb[0] = 200; // Error (readonly)

console.log("RGB Tuple:", rgb);


// 9. Real-world Example (API Response Style Tuple)

type ApiResponse = [number, string];

const response: ApiResponse = [200, "Success"];

console.log("API Response:", response);
