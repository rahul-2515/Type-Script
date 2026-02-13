/*
========================================
Day 3 - Functions in TypeScript
========================================
*/
// 1️⃣ Basic Function with Return Type
function add(a, b) {
    return a + b;
}
console.log("Addition:", add(5, 3));
// 2️⃣ Void Return Type
function greet(name) {
    console.log("Hello " + name);
}
greet("Rahul");
// 3️⃣ Optional Parameter
function greetUser(name, age) {
    console.log("Name:", name);
    console.log("Age:", age);
}
greetUser("Rahul");
greetUser("Rahul", 21);
// 4️⃣ Default Parameter
function greetCountry(country) {
    if (country === void 0) { country = "India"; }
    console.log("Country:", country);
}
greetCountry();
greetCountry("USA");
// 5️⃣ Arrow Function
var multiply = function (a, b) {
    return a * b;
};
console.log("Multiplication:", multiply(4, 5));
// 6️⃣ Function Type Definition
var subtract;
subtract = function (x, y) {
    return x - y;
};
console.log("Subtraction:", subtract(10, 4));
var divide = function (x, y) {
    return x / y;
};
console.log("Division:", divide(10, 2));
// 🏆 Practice Task Implementation
var studentInfo = function (name, isStudent) {
    return isStudent
        ? "".concat(name, " is a student.")
        : "".concat(name, " is not a student.");
};
console.log(studentInfo("Rahul", true));
