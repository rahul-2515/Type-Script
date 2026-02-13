// ------------------------------------
// DAY 2: Objects & Interfaces
// ------------------------------------
// Basic object typing (inline)
var user1 = {
    id: 1,
    name: "Rahul",
    isActive: true,
};
// Object using interface
var user2 = {
    id: 2,
    name: "Amit",
    email: "amit@gmail.com",
    isActive: false,
};
var student1 = {
    id: 101,
    name: "Rahul",
};
var student2 = {
    id: 102,
    name: "Ravi",
    course: "Computer Science",
};
var product1 = {
    id: 1,
    name: "Laptop",
    price: 50000,
};
function login(user) {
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
console.log(login({
    email: "admin@gmail.com",
    password: "1234",
}));
