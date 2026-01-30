// Question 1 Even or Odd Checker
let number = 42; 

// 2. Check if the number is even or odd
// using the modulo operator (%) which returns the remainder of a division.
if (number % 2 === 0) {
    // 3. Display the result in the console
    console.log(number + " is an even number.");
} else {
    console.log(number + " is an odd number.");
}

// Question 2 Age Eligibility Checker

let age = 20;
// Check the eligibility
if (age >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are not eligible to vote");
}

// Question 3 Grade Evaluator

let score = 65; 
// Assign grades using if...else if...else
if (score >= 70) {
    console.log("Grade: A");
} else if (score >= 60) {
    console.log("Grade: B");
} else if (score >= 50) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}

// Question 4 Login Validation

let username = "admin";
let password = "1234";

// Question 5 Product Discount Calculator

// 1. Create the product object
let product = {
    name: "Orange",
    price: 120,
    isMember: true
};

let finalPrice;

// 2. Apply rules based on membership status
if (product.isMember) {
    // Calculate 10% discount
    let discount = product.price * 0.10;
    finalPrice = product.price - discount;
    console.log("Member discount applied (10%)!");
} else {
    finalPrice = product.price;
    console.log("No discount applied.");
}

// 3. Print the final results
console.log("Product: " + product.name);
console.log("Original Price: $" + product.price);
console.log("Final Price: $" + finalPrice);