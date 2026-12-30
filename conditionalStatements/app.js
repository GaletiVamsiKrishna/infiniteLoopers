
/*
=========================================================
       JAVASCRIPT - CONDITIONAL STATEMENTS & LOOPS
=========================================================

Topics:
1. if, else if and else
2. switch and case
3. Truthy and Falsy Values
4. for and while loops
5. do...while and for...of
6. break and continue
7. Nested loops
8. Practice Problems

Run:
node app.js
*/


// =======================================================
// 1. CONDITIONAL STATEMENTS
// =======================================================

/*
WHAT?
Conditional statements are used to execute different
blocks of code based on a condition.

WHY?
In real-world applications, we need to make decisions.

Examples:
- If age is above 18, allow voting.
- If marks are above 35, show Pass.
- If password is correct, allow login.

USE CASE:
Login systems, eligibility checks, validations.
*/


// -------------------------------------------------------
// 1.1 IF STATEMENT
// -------------------------------------------------------

/*
SYNTAX:

if (condition) {
    // Code executes if condition is true
}
*/

console.log("\n========== IF STATEMENT ==========");

let age = 22;

if (age >= 18) {
    console.log("You are eligible to vote");
}


// -------------------------------------------------------
// 1.2 IF ELSE STATEMENT
// -------------------------------------------------------

/*
WHAT?
if executes when the condition is true.
else executes when the condition is false.

SYNTAX:

if (condition) {
    // True block
} else {
    // False block
}
*/

console.log("\n========== IF ELSE ==========");

let userAge = 16;

if (userAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}


// -------------------------------------------------------
// 1.3 IF ELSE IF ELSE
// -------------------------------------------------------

/*
WHAT?
Used when we have multiple conditions to check.

WHY?
When we need to select one result from multiple
possible conditions.

SYNTAX:

if (condition1) {

} else if (condition2) {

} else if (condition3) {

} else {

}
*/

console.log("\n========== IF ELSE IF ==========");

let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}

/*
IMPORTANT:
JavaScript checks conditions from top to bottom.
Once a condition becomes true, the remaining
else-if conditions are skipped.
*/


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: LOGIN VALIDATION
// -------------------------------------------------------

console.log("\n========== LOGIN VALIDATION ==========");

let username = "admin";
let password = "admin123";

if (username === "admin" && password === "admin123") {
    console.log("Login successful");
} else {
    console.log("Invalid username or password");
}


// =======================================================
// 2. SWITCH AND CASE
// =======================================================

/*
WHAT?
switch is a conditional statement used to execute
different code blocks based on a single expression.

WHY?
Useful when we have multiple possible values.

SYNTAX:

switch (expression) {
    case value1:
        // Code
        break;

    case value2:
        // Code
        break;

    default:
        // Default code
}

IMPORTANT:
break stops execution from moving into the next case.
default executes when no case matches.
*/

console.log("\n========== SWITCH CASE ==========");

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid day");
}


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: SIMPLE CALCULATOR
// -------------------------------------------------------

console.log("\n========== CALCULATOR ==========");

let num1 = 20;
let num2 = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", num1 + num2);
        break;

    case "-":
        console.log("Subtraction:", num1 - num2);
        break;

    case "*":
        console.log("Multiplication:", num1 * num2);
        break;

    case "/":
        if (num2 !== 0) {
            console.log("Division:", num1 / num2);
        } else {
            console.log("Cannot divide by zero");
        }
        break;

    default:
        console.log("Invalid operator");
}


// =======================================================
// 3. TRUTHY AND FALSY VALUES
// =======================================================

/*
WHAT?
JavaScript converts values into Boolean values
when they are evaluated in a condition.

TRUTHY:
Values that behave like true.

FALSY:
Values that behave like false.

7 FALSY VALUES IN JAVASCRIPT:

1. false
2. 0
3. -0
4. 0n
5. ""
6. null
7. undefined
8. NaN

NOTE:
There are 8 entries above, including both +0 and -0
as one category in the common explanation.

Everything else is generally TRUTHY.

IMPORTANT:
"0" is truthy.
"false" is truthy.
[] is truthy.
{} is truthy.
*/

console.log("\n========== TRUTHY AND FALSY ==========");

let value1 = 0;
let value2 = "Hello";
let value3 = "";
let value4 = [];
let value5 = null;

if (value1) {
    console.log("Value 1 is Truthy");
} else {
    console.log("Value 1 is Falsy");
}

if (value2) {
    console.log("Value 2 is Truthy");
}

if (value3) {
    console.log("Value 3 is Truthy");
} else {
    console.log("Value 3 is Falsy");
}

if (value4) {
    console.log("Empty array is Truthy");
}

if (value5) {
    console.log("Value 5 is Truthy");
} else {
    console.log("Value 5 is Falsy");
}


// -------------------------------------------------------
// BOOLEAN CONVERSION
// -------------------------------------------------------

console.log("\n========== BOOLEAN CONVERSION ==========");

console.log(Boolean(100));       // true
console.log(Boolean(0));         // false
console.log(Boolean("Hello"));   // true
console.log(Boolean(""));        // false
console.log(Boolean([]));        // true
console.log(Boolean({}));        // true
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: FORM VALIDATION
// -------------------------------------------------------

console.log("\n========== FORM VALIDATION ==========");

let email = "student@gmail.com";

if (email) {
    console.log("Email is provided");
} else {
    console.log("Please enter your email");
}


