// String & Number Operations :

    // Strings are nothing but a sequence of characters, written inside single quotes, double quotes or backticks.
    // Numbers are used to store both integers and decimals.

    // The data from forms, URLs and files mostly comes as strings. So, we need to clean it, check it and convert it.





// Object : Order Information

const order = {

    orderId: "ORD-2026-00145",
    customerName: "  Vamsee Krishna  ",
    email: "vamsee@gmail.com",
    mobileNumber: "9876543210",
    productName: "Apple iPhone 16",
    tags: "mobile,apple,electronics",
    invoice: "invoice-145.pdf",
    price: "74999.50",
    quantity: "2",
    deliveryCharge: "Free"

};


// 1. String Indexing & Length

    // Indexing : Every character has a position, which starts from 0.

    const productName = order.productName;      // Apple iPhone 16

    console.log(productName[0]);        // A
    console.log(productName[6]);        // i
    console.log(productName[50]);       // undefined


    // length : Returns the number of characters, including the spaces.

    console.log(productName.length);    // 15


    // Accessing the Last Character

    console.log(productName[productName.length - 1]);   // 6
    console.log(productName.at(-1));                    // 6


    // Strings are immutable : The characters of a string cannot be changed. String methods always return a new string.

    let brand = "apple";

    brand[0] = "A";

    console.log(brand);                 // apple, the string is not changed

    brand.toUpperCase();

    console.log(brand);                 // apple, the result is not stored

    brand = brand.toUpperCase();

    console.log(brand);                 // APPLE


// 2. slice, substring & replace

    // slice(start, end) : Returns a portion of a string. The end index is not included.

    const orderId = order.orderId;      // ORD-2026-00145

    console.log(orderId.slice(0, 3));   // ORD
    console.log(orderId.slice(4, 8));   // 2026
    console.log(orderId.slice(9));      // 00145
    console.log(orderId.slice(-3));     // 145, negative index counts from the end


    // substring(start, end) : Same as slice(), but it does not support negative indexes.

    console.log(orderId.substring(4, 8));   // 2026
    console.log(orderId.substring(-3));     // ORD-2026-00145, negative index is treated as 0


    // Masking a Mobile Number

    const maskedNumber = "******" + order.mobileNumber.slice(-4);

    console.log(maskedNumber);          // ******3210


    // replace() : Replaces only the first match.

    console.log(orderId.replace("-", "/"));     // ORD/2026-00145


    // replaceAll() : Replaces all the matches.

    console.log(orderId.replaceAll("-", "/"));  // ORD/2026/00145
    console.log(orderId);                       // ORD-2026-00145, the original is not changed


// 3. split, join & trim

    // trim() : Removes the spaces from both the ends of a string.

    const customerName = order.customerName.trim();

    console.log(order.customerName.length);     // 18
    console.log(customerName.length);           // 14
    console.log(customerName);                  // Vamsee Krishna

    customerName.split(" ")  ["Vamsee", "Krishna"]


    // split() : Converts a string into an array.

    const tagList = order.tags.split(",");

    console.log(tagList);                       // ['mobile', 'apple', 'electronics']

    const [firstName, lastName] = customerName.split(" ");

    console.log(firstName);                     // Vamsee
    console.log(lastName);                      // Krishna


    // join() : Converts an array into a string. It is an array method.

    console.log(tagList.join(" | "));           // mobile | apple | electronics


    // Creating a URL Slug

    const productSlug = productName.toLowerCase().split(" ").join("-");

    console.log(productSlug);                   // apple-iphone-16

    https://spycoders.com/products/apple-iphone-16


// 4. includes, startsWith & endsWith

    // These methods return true or false, and they are case-sensitive.

    // includes() : Checks whether a string contains the given text.

    console.log(order.email.includes("@"));         // true
    console.log(productName.includes("iphone"));    // false, because of the small p


    // Case-Insensitive Search

    const searchText = "IPHONE";

    const isProductFound = productName.toLowerCase().includes(searchText.toLowerCase());

    console.log(isProductFound);                    // true


    // startsWith() : Checks whether a string starts with the given text.

    console.log(orderId.startsWith("ORD"));         // true


    // endsWith() : Checks whether a string ends with the given text.

    console.log(order.invoice.endsWith(".pdf"));    // true
    console.log(order.invoice.endsWith(".jpg"));    // false


// 5. Number Conversion & Parsing

    // The problem : + joins the values, when any one of them is a string.

    console.log(order.quantity + 1);            // 21
    console.log(Number(order.quantity) + 1);    // 3


    // Number() : Converts the complete value into a number. If it is not possible, returns NaN.

    console.log(Number("74999.50"));    // 74999.5
    console.log(Number("500px"));       // NaN
    console.log(Number(""));            // 0
    console.log(Number(true));          // 1
    console.log(Number(null));          // 0
    console.log(Number(undefined));     // NaN


    // parseInt() : Reads the number from the start of a string, and ignores the decimals.

    console.log(parseInt("500px", 10));     // 500, here 10 means decimal number system
    console.log(parseInt("99.99", 10));     // 99
    console.log(parseInt("Rs.500", 10));    // NaN, because it does not start with a number


    // parseFloat() : Reads the number from the start of a string, along with the decimals.

    console.log(parseFloat("6.1 inch"));    // 6.1


    // Number to String

    const orderNumber = 145;

    console.log(String(orderNumber));       // 145
    console.log(typeof String(orderNumber));        // string
    console.log(typeof orderNumber.toString());     // string


// 6. toFixed & toPrecision

    // toFixed() : Returns the number with the given count of digits after the decimal point.

    const averageRating = 4.56789;

    console.log(averageRating.toFixed(2));      // 4.57
    console.log(averageRating.toFixed(0));      // 5


    // toPrecision() : Returns the number with the given count of total digits.

    console.log(averageRating.toPrecision(2));  // 4.6
    console.log(averageRating.toPrecision(4));  // 4.568


    // Difference between toFixed() & toPrecision()

    const distance = 123.456;

    console.log(distance.toFixed(2));           // 123.46, 2 digits after the decimal point
    console.log(distance.toPrecision(4));       // 123.5, 4 digits in total


    // Both of them return a string, not a number.

    console.log(typeof distance.toFixed(2));    // string
    console.log(Number(distance.toFixed(2)) + 1);   // 124.46


    // Decimal Calculations

    console.log(0.1 + 0.2);                     // 0.30000000000000004
    console.log((0.1 + 0.2).toFixed(2));        // 0.30


// 7. NaN, Infinity & Number Checks

    // NaN (Not a Number) : The result of an invalid number operation.

    const deliveryCharge = Number(order.deliveryCharge);    // Number("Free")

    console.log(deliveryCharge);            // NaN
    console.log(typeof deliveryCharge);     // number
    console.log(deliveryCharge + 100);      // NaN, any calculation with NaN gives NaN


    // NaN is not equal to anything, not even to itself. So, we use Number.isNaN().

    console.log(NaN === NaN);                   // false
    console.log(Number.isNaN(deliveryCharge));  // true


    // isNaN() converts the value into a number first, but Number.isNaN() does not.

    console.log(isNaN("Free"));                 // true
    console.log(Number.isNaN("Free"));          // false, because it is a string and not NaN


    // Infinity : The result when a number is divided by zero, or when it is too large.

    console.log(100 / 0);       // Infinity
    console.log(-100 / 0);      // -Infinity
    console.log(0 / 0);         // NaN


    // Number.isFinite() : Checks whether the value is a real number, and not NaN or Infinity.

    console.log(Number.isFinite(500));          // true
    console.log(Number.isFinite(100 / 0));      // false
    console.log(Number.isFinite(NaN));          // false
    console.log(Number.isFinite("500"));        // false, because it is a string


    // Number.isInteger() : Checks whether the value is a whole number.

    console.log(Number.isInteger(2));           // true
    console.log(Number.isInteger(2.5));         // false


// Real-World Example : Order Summary

    const getOrderSummary = (orderDetails) => {

        const name = orderDetails.customerName.trim();
        const price = Number(orderDetails.price);
        const quantity = Number(orderDetails.quantity);

        if (!Number.isFinite(price) || price <= 0) {
            return "Invalid price";
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return "Invalid quantity";
        }

        const total = (price * quantity).toFixed(2);

        return `${name} ordered ${quantity} x ${orderDetails.productName}. Total : Rs.${total}`;
    };

    console.log(getOrderSummary(order));
    // Vamsee Krishna ordered 2 x Apple iPhone 16. Total : Rs.149999.00

    console.log(getOrderSummary({ ...order, quantity: "two" }));    // Invalid quantity
    console.log(getOrderSummary({ ...order, price: "Free" }));      // Invalid price
