// JS Practical assignment 2
// 1. if, else if and else statements
// Weather Checker
let temperature = +prompt("Enter Temperature");
if (temperature < 10) {
  console.log("It's too cold");
} else if (temperature >= 10 && temperature <= 25) {
  console.log("Perfect weather");
} else {
  temperature > 25;
  console.log("It's too hot");
}

// 2. Student Grade system
let studMarks = +prompt("Enter your Marks");
if (studMarks >= 90 && studMarks <= 100) {
  console.log("Grade: A+");
} else if (studMarks <= 89 && studMarks >= 80) {
  console.log("Grade: A");
} else if (studMarks <= 79 && studMarks >= 70) {
  console.log("Grade: B");
} else if (studMarks <70 && studMarks >= 0) {
  console.log("Fail");
} else {
  console.log("Invalid Marks");
}

// 3. Even or odd number
let number = +prompt("Enter any number");
if (number % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}

// Part 4: logical operators (&&, ||, !)
let userAge = +prompt("Enter your age");
let userID = true;
if (userAge >= 18 && userID) {
    console.log("Access Granted");
    
} else {
    console.log("Access Denied");
}

// 5. discount eligibility
let question1 = +prompt("Are you a student? (1 for Yes, 0 for No)");
let question2 = +prompt("Are you a member? (1 for Yes, 0 for No)");
if (question1 === 1 || question2 === 1) {
    console.log("Eligible for discount");
} else {
    console.log("Not eligible for discount");
} 

// 6. Light controller
// asking user and using ! operator to decide light status
let isDaytime = +prompt("Is it daytime? (1 for Yes, 0 for No)");
if (!isDaytime) {
    console.log("Turn on the light");
} else {
    console.log("Turn off the light");
}

// Comparison Operators 
// 7. Loose vs Strict operators
let num = +prompt("Enter a number");
let str = prompt("Enter the same number as text");
console.log(num == str);
console.log(num === str);
// The difference is that '==' checks for value equality while '===' checks for both value and type equality.

// 8. Logic Validator
let savedPassword = "12345";
let enteredPassword = prompt("Enter your password");
if (savedPassword === enteredPassword) {
    console.log("Login Successful");
} else {
    console.log("Wrong Password");
}

// Part 4. Arrays
// 9. Favorite fruits
let favFruits = ["Apple", "Banana", "Mango"];
console.log(typeof favFruits);
console.log(Array.isArray(favFruits));
console.log(favFruits.length);

// 10. Add or remove colors
let colors = ["Red", "Green", "Blue"];
colors.push("Yellow");
colors.unshift("Purple");
console.log(colors);
// removing last and first colors
colors.pop();
colors.shift();
console.log(colors);

// 11. Student list Manager
let students = ["Ali", "Sara", "Bilal", "Hina"];
console.log(students);


students.splice(1, 1, "Zara");
console.log(students);

// Copy only the first two students into a new array
let newStudents = students.slice(0, 2);
console.log(newStudents);

// Final Output
console.log("Original array:", students);
console.log("Copied array:", newStudents);

// 12. Fruits Basket Game
let basket = [];

let fruit1 = prompt("Enter first fruit");
let fruit2 = prompt("Enter second fruit");
let fruit3 = prompt("Enter third fruit");
basket.push(fruit1, fruit2, fruit3);
console.log("Fruits in basket:", basket);

// Removing one fruit using pop
basket.pop();
console.log("Fruits in basket after removing one:", basket);
// lenghth of basket
console.log("Length of Basket: ", basket.length);
// Final Output
console.log("Final fruits in basket:", basket);

// Bonus Challenge
let grocceryList = [];
let item1 = prompt("Enter first grocery item");
let item2 = prompt("Enter second grocery item");
let item3 = prompt("Enter third grocery item");
grocceryList.push(item1, item2, item3);
grocceryList.pop();
if (grocceryList.length === 0) {
    console.log("Your basket is empty.");
} else if (grocceryList.length > 5) {
    console.log("Too many groceries!");
} else {
    console.log("Grocery items:", grocceryList);
} 


