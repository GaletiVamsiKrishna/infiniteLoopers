// Functions :

// Functions are nothing but a block of code that performs a specific task, when ever it is called or invoked.


// Function Declaration :

    // function functionName(){
        //     // functionality logic
    // }

    // functionName(); // Function Invocation

// Function Expression :

    // const functionName = function(){
        // functionality logic
    // }
    
    // functionName(); // Function Invocation


    // Types of Functions :

    // 1. Named Function : A function that has a name is called a named function.
    // 2. Anonymous Function : A function that does not have a name is called an anonymous function.


    // Function with Parameters without Return Value :

        function addNumbers(num1, num2){
 
            console.log(num1 + num2);
        }

        addNumbers(3000, 4000); // Function Invocation
        addNumbers(6000, 4000); // Function Invocation

    // Function with Parameters with Return Value :

        function multiplyNumbers(num1, num2){
            return num1 * num2;
        }

        const result = multiplyNumbers(3000, 4); // Function Invocation
        console.log(result);

        console.log( multiplyNumbers(6000, 4)); // Function Invocation


    // Function without Parameters with Return Value :

        function getCurrentDate(){
            // Just return the time
            return new Date();

        }

        const currentDate = getCurrentDate(); // Function Invocation
        console.log(currentDate);


    // Function without Parameters without Return Value :

        function sayHello(){
            console.log("Hello World");
        }

        sayHello(); // Function Invocation


        // Arrow Functions :

        // Arrow functions are a more concise way to write functions in JavaScript. They are often used for shorter functions or when working with higher-order functions.

        // Syntax of Arrow Function :

        //   const functionName = () => {
        //     // functionality logic
        //   }

        //   functionName(); // Function Invocation


            // Example of Arrow Function :

            const greet = (name) => {
                return(`Hello, ${name}!`);
            }

            const greeting = greet("Alice"); // Function Invocation
            console.log(greeting);


        // Arrow Function with Implicit Return :

            const square = (num) => num * num;
            console.log(square(5)); // Output: 25



    // Immediately Invoked Function Expression (IIFE) :

        // An IIFE is a function that is defined and immediately invoked. It is often used to create a new scope and avoid polluting the global namespace.

        ((name)=> {
            console.log(`This is an ${name} function`);
        })("IIFE"); 