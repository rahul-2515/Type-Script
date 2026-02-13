/*
========================================
Day 4 - Arrays & Tuples in TypeScript
========================================
*/
// 1. Basic Array Types
// Array of numbers
var numbers = [1, 2, 3, 4, 5];
console.log("Numbers:", numbers);
// Array of strings
var names = ["Rahul", "Amit", "Ravi"];
console.log("Names:", names);
// Alternative array syntax
var marks = [85, 90, 78];
console.log("Marks:", marks);
// 2. Mixed Type Array (Union Types)
var mixedData = ["Rahul", 21, "Engineer"];
console.log("Mixed Data:", mixedData);
// 3. Readonly Array
var readonlyNumbers = [10, 20, 30];
// readonlyNumbers.push(40); // Error (cannot modify)
console.log("Readonly Array:", readonlyNumbers);
var students = [
    { id: 1, name: "Rahul", isActive: true },
    { id: 2, name: "Amit", isActive: false },
];
console.log("Students:", students);
// 5. Multi-Dimensional Array
var matrix = [
    [1, 2],
    [3, 4],
];
console.log("Matrix:", matrix);
// ----------------------------------------
// Tuples
// ----------------------------------------
// 6. Basic Tuple
var person;
person = ["Rahul", 21];
console.log("Tuple Person:", person);
// 7. Tuple with Boolean
var user;
user = [1, "Admin", true];
console.log("User Tuple:", user);
// 8. Readonly Tuple
var rgb = [255, 0, 0];
// rgb[0] = 200; // Error (readonly)
console.log("RGB Tuple:", rgb);
var response = [200, "Success"];
console.log("API Response:", response);
