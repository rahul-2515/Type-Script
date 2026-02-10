// ------------------------------------
// DAY 2: Objects & Interfaces
// ------------------------------------

// Basic object typing (inline)
const user1: { id: number; name: string; isActive: boolean } = {
  id: 1,
  name: "Rahul",
  isActive: true,
};

// ------------------------------------
// Interface (recommended way)
// ------------------------------------

interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// Object using interface
const user2: User = {
  id: 2,
  name: "Amit",
  email: "amit@gmail.com",
  isActive: false,
};

// ------------------------------------
// Optional properties
// ------------------------------------

interface Student {
  id: number;
  name: string;
  course?: string; // optional
}

const student1: Student = {
  id: 101,
  name: "Rahul",
};

const student2: Student = {
  id: 102,
  name: "Ravi",
  course: "Computer Science",
};

// ------------------------------------
// Readonly properties
// ------------------------------------

interface Product {
  readonly id: number; // cannot be changed
  name: string;
  price: number;
}

const product1: Product = {
  id: 1,
  name: "Laptop",
  price: 50000,
};

// ❌ Error if uncommented
// product1.id = 2;

// ------------------------------------
// Interface with function
// ------------------------------------

interface LoginUser {
  email: string;
  password: string;
}

function login(user: LoginUser): string {
  if (user.email === "admin@gmail.com" && user.password === "1234") {
    return "Login successful";
  }
  return "Invalid credentials";
}

// ------------------------------------
// Function calls
// ------------------------------------

console.log(user1);
console.log(user2);
console.log(student1);
console.log(student2);
console.log(product1);

console.log(
  login({
    email: "admin@gmail.com",
    password: "1234",
  })
);
