/*
========================================
Day 5 - Union Types, Literal Types,
Type Narrowing in TypeScript
========================================
*/


// 1. Union Types

// Variable that can hold multiple types
let userId: string | number;

userId = 101;
console.log("User ID (number):", userId);

userId = "A101";
console.log("User ID (string):", userId);


// Union in function parameters
function printId(id: string | number): void {
  console.log("ID:", id);
}

printId(123);
printId("ABC123");


// 2. Literal Types

// Only specific values allowed
let direction: "left" | "right" | "up" | "down";

direction = "left";
// direction = "forward"; // Error

console.log("Direction:", direction);


// Literal types in function
function setRole(role: "admin" | "user" | "guest"): string {
  return `Role assigned: ${role}`;
}

console.log(setRole("admin"));
// console.log(setRole("manager")); // Error


// 3. Type Narrowing (Very Important)

// Example 1: typeof narrowing
function formatValue(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else {
    return value.toFixed(2);
  }
}

console.log(formatValue("rahul"));
console.log(formatValue(99.456));


// Example 2: Narrowing with boolean check
function isAdmin(user: { name: string; role: "admin" | "user" }) {
  if (user.role === "admin") {
    console.log(user.name + " has full access");
  } else {
    console.log(user.name + " has limited access");
  }
}

isAdmin({ name: "Rahul", role: "admin" });
isAdmin({ name: "Amit", role: "user" });


// 4. Combining Union + Narrowing (Realistic Example)

function calculateDiscount(price: number | string): number {
  if (typeof price === "string") {
    const numericPrice = parseFloat(price);
    return numericPrice * 0.9;
  }

  return price * 0.9;
}

console.log("Discounted Price:", calculateDiscount(1000));
console.log("Discounted Price:", calculateDiscount("2000"));


// 5. Discriminated Union (Advanced Concept)

type SuccessResponse = {
  status: "success";
  data: string;
};

type ErrorResponse = {
  status: "error";
  message: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: ApiResponse): void {
  if (response.status === "success") {
    console.log("Data:", response.data);
  } else {
    console.log("Error:", response.message);
  }
}

handleResponse({ status: "success", data: "User created" });
handleResponse({ status: "error", message: "Invalid input" });

