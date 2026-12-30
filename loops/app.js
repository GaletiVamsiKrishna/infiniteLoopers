// =======================================================
// 4. LOOPS IN JAVASCRIPT
// =======================================================

/*
WHAT?
Loops are used to execute a block of code repeatedly.

WHY?
Instead of writing the same code multiple times,
we can use loops.

REAL-WORLD EXAMPLES:
- Displaying product lists.
- Showing student names.
- Processing employee records.
- Displaying notifications.
- Repeating API data operations.
*/


// -------------------------------------------------------
// 4.1 FOR LOOP
// -------------------------------------------------------

/*
WHAT?
A for loop executes code repeatedly until a condition
becomes false.

SYNTAX:

for (initialization; condition; increment/decrement) {
    // Code to execute
}

EXECUTION:
1. Initialization executes once.
2. Condition is checked.
3. If true, loop body executes.
4. Increment/decrement executes.
5. Condition is checked again.
6. Repeats until condition becomes false.
*/

console.log("\n========== FOR LOOP ==========");

for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}


// -------------------------------------------------------
// PRINT EVEN NUMBERS
// -------------------------------------------------------

console.log("\n========== EVEN NUMBERS ==========");

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {
        console.log(i);
    }

}


// -------------------------------------------------------
// PRINT ODD NUMBERS
// -------------------------------------------------------

console.log("\n========== ODD NUMBERS ==========");

for (let i = 1; i <= 10; i++) {

    if (i % 2 !== 0) {
        console.log(i);
    }

}


// -------------------------------------------------------
// MULTIPLICATION TABLE
// -------------------------------------------------------

console.log("\n========== MULTIPLICATION TABLE ==========");

let tableNumber = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}


// =======================================================
// 4.2 WHILE LOOP
// =======================================================

/*
WHAT?
A while loop executes as long as the condition is true.

WHY?
Useful when we don't know exactly how many times
the loop needs to execute.

SYNTAX:

while (condition) {
    // Code
    // Update condition variable
}

IMPORTANT:
Always update the condition variable.
Otherwise, an infinite loop may occur.
*/

console.log("\n========== WHILE LOOP ==========");

let count = 1;

while (count <= 5) {
    console.log("Count:", count);
    count++;
}


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: COUNTDOWN
// -------------------------------------------------------

console.log("\n========== COUNTDOWN ==========");

let countdown = 5;

while (countdown >= 1) {
    console.log(countdown);
    countdown--;
}

console.log("Time's up!");


// =======================================================
// 4.3 DO WHILE LOOP
// =======================================================

/*
WHAT?
do...while executes the code first and checks the
condition afterward.

WHY?
When we want the code to execute at least once,
even if the condition is false.

SYNTAX:

do {
    // Code
} while (condition);

IMPORTANT DIFFERENCE:

while:
Condition is checked first.

do...while:
Code executes first, condition is checked afterward.
*/

console.log("\n========== DO WHILE LOOP ==========");

let number = 1;

do {
    console.log("Number:", number);
    number++;
} while (number <= 5);


// -------------------------------------------------------
// IMPORTANT EXAMPLE
// -------------------------------------------------------

console.log("\n========== DO WHILE SPECIAL CASE ==========");

let testNumber = 10;

do {
    console.log("This executes at least once");
} while (testNumber < 5);


// =======================================================
// 4.4 FOR...OF LOOP
// =======================================================

/*
WHAT?
for...of is used to iterate over iterable values.

Examples:
- Arrays
- Strings
- Maps
- Sets

SYNTAX:

for (let item of iterable) {
    // Code
}

WHY?
It provides a simple way to access each value
without managing an index manually.
*/

console.log("\n========== FOR OF LOOP ==========");

let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let fruit of fruits) {
    console.log(fruit);
}


// -------------------------------------------------------
// ITERATING OVER A STRING
// -------------------------------------------------------

console.log("\n========== STRING ITERATION ==========");

let name = "Vamsi";

for (let character of name) {
    console.log(character);
}


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: PRODUCT LIST
// -------------------------------------------------------

console.log("\n========== PRODUCT LIST ==========");

let products = [
    "Laptop",
    "Mobile",
    "Headphones",
    "Keyboard"
];

for (let product of products) {
    console.log("Product:", product);
}


// =======================================================
// 5. BREAK AND CONTINUE
// =======================================================


// -------------------------------------------------------
// 5.1 BREAK
// -------------------------------------------------------

/*
WHAT?
break immediately terminates the loop.

WHY?
When we want to stop execution after a specific condition.
*/

console.log("\n========== BREAK ==========");

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        break;
    }

    console.log(i);
}

/*
OUTPUT:
1
2
3
4

When i becomes 5, the loop stops completely.
*/


// -------------------------------------------------------
// 5.2 CONTINUE
// -------------------------------------------------------

/*
WHAT?
continue skips the current iteration and moves
to the next iteration.

WHY?
When we want to skip specific values but continue
executing the loop.
*/

console.log("\n========== CONTINUE ==========");

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        continue;
    }

    console.log(i);
}

/*
OUTPUT:
1 2 3 4 6 7 8 9 10

Only 5 is skipped.
The loop continues.
*/


// -------------------------------------------------------
// REAL-WORLD EXAMPLE: SKIP OUT OF STOCK PRODUCTS
// -------------------------------------------------------

console.log("\n========== PRODUCT STOCK ==========");

let stock = [10, 0, 5, 0, 8];

for (let quantity of stock) {

    if (quantity === 0) {
        continue;
    }

    console.log("Available stock:", quantity);
}


// =======================================================
// 6. NESTED LOOPS
// =======================================================

/*
WHAT?
A loop inside another loop is called a nested loop.

WHY?
Used when we need to work with rows and columns
or multiple levels of data.

REAL-WORLD EXAMPLES:
- Seating arrangements.
- Tables and grids.
- Matrix operations.
- Multiplication tables.
- Calendar layouts.

SYNTAX:

for (initialization; condition; increment) {

    for (initialization; condition; increment) {
        // Inner loop
    }

}
*/

console.log("\n========== NESTED LOOPS ==========");

for (let i = 1; i <= 3; i++) {

    console.log("Outer Loop:", i);

    for (let j = 1; j <= 3; j++) {
        console.log("Inner Loop:", j);
    }

}


// -------------------------------------------------------
// STAR PATTERN
// -------------------------------------------------------

console.log("\n========== STAR PATTERN ==========");

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}

/*
OUTPUT:

*
* *
* * *
* * * *
* * * * *
*/


// -------------------------------------------------------
// NUMBER PATTERN
// -------------------------------------------------------

console.log("\n========== NUMBER PATTERN ==========");

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += j + " ";
    }

    console.log(pattern);
}

/*
OUTPUT:

1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
*/


// =======================================================
// 7. PRACTICE PROBLEMS
// =======================================================

/*
Ask students to solve these problems independently.

LEVEL 1 - BASIC:

1. Check whether a number is positive, negative or zero.

2. Check whether a number is even or odd.

3. Find the largest of two numbers.

4. Find the largest of three numbers.

5. Check whether a person is eligible to vote.

6. Print numbers from 1 to 100.

7. Print numbers from 100 to 1.

8. Print all even numbers between 1 and 50.

9. Print all odd numbers between 1 and 50.

10. Print the multiplication table of any number.


LEVEL 2 - INTERMEDIATE:

11. Calculate the sum of numbers from 1 to N.

12. Find the factorial of a number.

13. Reverse a number.

14. Count the number of digits in a number.

15. Check whether a number is a palindrome.

16. Find the sum of even and odd numbers separately
    between 1 and 100.

17. Check whether a number is prime.

18. Print all prime numbers between 1 and 100.

19. Print the Fibonacci series.

20. Create a simple calculator using switch.


LEVEL 3 - PATTERNS:

21. Print a square star pattern.

22. Print a right-angle triangle.

23. Print an inverted triangle.

24. Print a pyramid pattern.

25. Print the following number pattern:

    1
    12
    123
    1234
    12345

26. Print the following pattern:

    1
    22
    333
    4444
    55555

27. Print a multiplication table from 1 to 10
    using nested loops.


LEVEL 4 - REAL-WORLD LOGIC:

28. Create a login validation using if...else.

29. Create a grading system using else-if.

30. Create a menu-driven application using switch.

31. Display available products using for...of.

32. Skip out-of-stock products using continue.

33. Stop searching when a particular product is
    found using break.

34. Create a simple ATM menu using do...while.

35. Create a seat arrangement using nested loops.
*/


// =======================================================
// 8. SAMPLE PRACTICE SOLUTIONS
// =======================================================


// -------------------------------------------------------
// PROBLEM 1: EVEN OR ODD
// -------------------------------------------------------

console.log("\n========== PRACTICE 1 ==========");

let checkNumber = 15;

if (checkNumber % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// -------------------------------------------------------
// PROBLEM 2: LARGEST OF THREE NUMBERS
// -------------------------------------------------------

console.log("\n========== PRACTICE 2 ==========");

let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log("Largest:", a);
} else if (b >= a && b >= c) {
    console.log("Largest:", b);
} else {
    console.log("Largest:", c);
}


// -------------------------------------------------------
// PROBLEM 3: SUM OF NUMBERS
// -------------------------------------------------------

console.log("\n========== PRACTICE 3 ==========");

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Total Sum:", sum);


// -------------------------------------------------------
// PROBLEM 4: FACTORIAL
// -------------------------------------------------------

console.log("\n========== PRACTICE 4 ==========");

let factorialNumber = 5;
let factorial = 1;

for (let i = 1; i <= factorialNumber; i++) {
    factorial *= i;
}

console.log("Factorial:", factorial);


// -------------------------------------------------------
// PROBLEM 5: PRIME NUMBER
// -------------------------------------------------------

console.log("\n========== PRACTICE 5 ==========");

let primeNumber = 7;
let isPrime = primeNumber > 1;

for (let i = 2; i < primeNumber; i++) {

    if (primeNumber % i === 0) {
        isPrime = false;
        break;
    }

}

if (isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}


// -------------------------------------------------------
// PROBLEM 6: FIBONACCI SERIES
// -------------------------------------------------------

console.log("\n========== PRACTICE 6 ==========");

let first = 0;
let second = 1;

for (let i = 1; i <= 10; i++) {

    console.log(first);

    let next = first + second;

    first = second;
    second = next;

}


// -------------------------------------------------------
// PROBLEM 7: SEARCH A PRODUCT
// -------------------------------------------------------

console.log("\n========== PRACTICE 7 ==========");

let productList = [
    "Laptop",
    "Mobile",
    "Tablet",
    "Watch"
];

let searchProduct = "Tablet";

for (let product of productList) {

    if (product === searchProduct) {
        console.log("Product Found:", product);
        break;
    }

}


// =======================================================
// END OF CONDITIONAL STATEMENTS & LOOPS
// =======================================================

console.log("\nJavaScript Conditional Statements & Loops Completed!");



// for in





