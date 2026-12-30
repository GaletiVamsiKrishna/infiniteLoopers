// Operators : 

// Arithematic Operators :
    const num1 = "100"; const num2 = 10; const num3 = 100

    console.log(
        `
            num1 + num2 : ${ num1 + (num2 + num3)}
            num1 - num2 : ${ num1 - num2}
            num1 * num2 : ${ num1 * num2}
            num1 / num2 : ${ num1 / num2}
            num1 % num2 : ${ num1 % num2}
            num1 ** num2 : ${ num1 ** num2}
        
        `
    );


// Assignment Operators :

let num4 = 4000;
const num5 = 400;

console.log(
    `
        num4 = num4 + num5 : ${num4 += num5}
        num4 = num4 - num5 : ${num4 -= num5}
        num4 = num4 * num5 : ${num4 *= num5}
        num4 = num4 / num5 : ${num4 /= num5}
        num4 = num4 % num5 : ${num4 %= num5}
        num4 = num4 ** num5 : ${num4 **= num5}
    `
);

// Comparision Operators : 


let num6 = 4000;
const num7 = "4000";

console.log(
    `
        num6 == num7  : ${num6 == num7}
        num6 === num7 : ${num6 === num7}
        num6 != num7  : ${num6 != num7}
        num6 !== num7 : ${num6 !== num7}
        num6 > num7   : ${num6 > num7}
        num6 < num7   : ${num6 < num7}
        num6 >= num7  : ${num6 >= num7}
        num6 <= num7  : ${num6 <= num7}
    `
);

// Logical Operators : && || !

// Comparison & Logical Operators

let num8 = 4000;
const num9 = 300;

console.log(
    `

        // Logical Operators

        (num8 > num9) && (num8 !== num9) : ${(num8 > num9) && (num8 !== num9) && false}
        (num8 < num9) && (num8 !== num9) : ${(num8 < num9) && (num8 !== num9)}
        (num8 > num9) || (num8 === num9) : ${(num8 > num9) || (num8 === num9)}
        (num8 < num9) || (num8 === num9) : ${(num8 < num9) || (num8 === num9)}
        !(num8 > num9)                   : ${!(num8 > num9)}
        !(num8 < num9)                   : ${!(num8 < num9)}
    `
);

// Type of Operator :

    const num10 = null;
    const num11 = [];
    let num12;

    console.log(typeof num8);
    console.log(typeof num7);
    console.log(num10, num11, num12);


// Terinary Operator :


// Increment & Decrement :


let x = 100;
let y = 10;

x = ++y;

console.log(` x : ${x} and y : ${y}`);