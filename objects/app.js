// Objects :

    // Objects are nothing but a collection of key-value pairs, stored in a single variable. Each key-value pair is called a property.

    // Array  : Values are accessed using the index.
    // Object : Values are accessed using the key.

    const productArray = [101, "iPhone 16", 75000];

    const productObject = { id: 101, name: "iPhone 16", price: 75000 };

    console.log(productArray[2]);       // 75000
    console.log(productObject.price);   // 75000





// Object : Product Information

const product = {

    id: 101,
    name: "iPhone 16",
    category: "Electronics",
    brand: "Apple",
    price: 75000,
    quantity: 10,
    rating: 4.8,
    inStock: true,
    colors: ["Black", "White", "Blue"],
    "delivery time": "2 Days",

    specifications: {
        storage: "128GB",
        display: "6.1 inch",
        camera: { front: "12MP", back: "48MP" }
    },

    seller: {
        name: "Vamsee Electronics",
        city: "Hyderabad"
    }

};


// 1. Object Literals & Properties

    // Object Literal : Creating an object using curly braces {}.

    const customer = { id: 1, name: "Gayathri", email: "gayathri@gmail.com" };

    console.log(customer);
    // { id: 1, name: 'Gayathri', email: 'gayathri@gmail.com' }


    // Object Constructor : Creating an object using new Object().

    const guestCustomer = new Object();

    guestCustomer.name = "Guest";
    guestCustomer.age = 53;

    console.log(guestCustomer);     // { name: 'Guest', age : 53 }


    // Shorthand Property : When the key and the variable name are the same, we can write it only once.

    const couponCode = "SAVE10";
    const discount = 10;

    const coupon = { couponCode, discount };    // { couponCode: couponCode, discount: discount }

    console.log(coupon);            // { couponCode: 'SAVE10', discount: 10 }


// 2. Dot & Bracket Notation

    // Dot Notation : Used when the key name is already known.

    console.log(product.name);      // iPhone 16
    console.log(product.price);     // 75000
    console.log(product.colors[0]); // Black


    // Bracket Notation : Used when the key has spaces, or when the key is stored in a variable.

    console.log(product["brand"]);          // Apple
    console.log(product["delivery time"]);  // 2 Days

    const selectedKey = "rating";

    console.log(product[selectedKey]);      // 4.8
    console.log(product.selectedKey);       // undefined, because there is no key called "selectedKey"


// 3. Adding, Updating & Deleting Properties

    // Adding : If the key does not exist, a new property is created.

    product.warranty = "1 Year";
    product["returnPolicy"] = "7 Days";

    console.log(product.warranty);      // 1 Year
    console.log(product.returnPolicy);  // 7 Days


    // Updating : If the key already exists, the value is replaced.

    product.price = 70000;
    product.quantity -= 1;

    console.log(product.price);         // 70000
    console.log(product.quantity);      // 9


    // Deleting : Removes the property from the object.

    delete product.returnPolicy;

    console.log(product.returnPolicy);  // undefined


    // in : Checks whether a key exists in the object.

    console.log("warranty" in product);      // true
    console.log("returnPolicy" in product);  // false


    // Note : const does not allow re-assigning the object, but its properties can be changed.

    // product = {};    // TypeError: Assignment to constant variable.


// 4. Object.keys, Object.values & Object.entries

    const cartPrices = { iPhone: 70000, headphones: 15000, watch: 5500 };

    // Object.keys() : Returns an array of all the keys.

    const cartItems = Object.keys(cartPrices);

    console.log(cartItems);         // ['iPhone', 'headphones', 'watch']
    console.log(cartItems.length);  // 3


    // Object.values() : Returns an array of all the values.

    const prices = Object.values(cartPrices);

    console.log(prices);            // [70000, 15000, 5500]

    const cartTotal = prices.reduce((total, price) => {
        return total + price;
    }, 0);

    console.log(cartTotal);         // 90500


    // Object.entries() : Returns an array of [key, value] pairs.

    const cartEntries = Object.entries(cartPrices);

    console.log(cartEntries);
    // [['iPhone', 70000], ['headphones', 15000], ['watch', 5500]]

    const expensiveItems = cartEntries.filter((entry) => {
        return entry[1] > 10000;
    });

    console.log(expensiveItems);
    // [['iPhone', 70000], ['headphones', 15000]]


// 5. Object.assign & Object Spread

    // Assigning with = does not create a copy. Both variables refer to the same object.

    const cartItem = { name: "Nike Air Max", price: 8500 };

    const sameCartItem = cartItem;

    sameCartItem.price = 8000;

    console.log(cartItem.price);    // 8000, the original is also changed


    // Object.assign() : Copies the properties of one or more objects into a target object.

    Object.assign()

    const assignedItem = Object.assign({}, cartItem, { size: 9 });

    console.log(assignedItem);      // { name: 'Nike Air Max', price: 8000, size: 9 }
    console.log(cartItem);          // { name: 'Nike Air Max', price: 8000 }


    // Object Spread (...) : Copies the properties of an object into a new object.

    const discountedItem = { ...cartItem, price: 6500 };

    console.log(discountedItem);    // { name: 'Nike Air Max', price: 6500 }
    console.log(cartItem.price);    // 8000, the original is not changed


    // Merging Objects : If the same key exists in both, the last value is taken.

    const defaultFilters = { category: "All", sortBy: "rating" };
    const selectedFilters = { category: "Footwear" };

    const appliedFilters = { ...defaultFilters, ...selectedFilters };

    console.log(appliedFilters);    // { category: 'Footwear', sortBy: 'rating' }


// 6. Nested Objects & Iteration

    // Nested Object : An object inside another object.

    console.log(product.seller.city);                   // Hyderabad
    console.log(product.specifications.storage);        // 128GB
    console.log(product.specifications.camera.back);    // 48MP


    // Updating a Nested Property

    product.specifications.storage = "256GB";

    console.log(product.specifications.storage);        // 256GB


    // Optional Chaining (?.) : Returns undefined instead of an error, when the nested object does not exist.

    // console.log(product.offer.bank);     // TypeError: Cannot read properties of undefined

    console.log(product.offer?.bank);       // undefined


    // Spread copies only the first level. Nested objects are still shared (Shallow Copy).

    const copiedProduct = { ...product };

    copiedProduct.name = "iPhone 16 Pro";
    copiedProduct.seller.city = "Vijayawada";

    console.log(product.name);              // iPhone 16
    console.log(product.seller.city);       // Vijayawada, the original is also changed


    // for...in : Iterates over the keys of an object.

    for (const key in product.seller) {
        console.log(`${key} : ${product.seller[key]}`);
    }
    // name : Vamsee Electronics
    // city : Vijayawada


    // Object.entries() with forEach() : Iterates over both the keys and the values.

    Object.entries(cartPrices).forEach(([item, price]) => {
        console.log(`${item} : Rs.${price}`);
    });
    // iPhone : Rs.70000
    // headphones : Rs.15000
    // watch : Rs.5500


// 7. Methods & this inside Objects

    // Method : A function stored inside an object.
    // this   : Refers to the object that is calling the method.

    const cart = {

        customerName: "Vamsee",
        items: [],

        addItem(name, price, quantity) {
            this.items.push({ name, price, quantity });
        },

        removeItem(name) {
            this.items = this.items.filter((item) => {
                return item.name !== name;
            });
        },

        getTotal() {
            return this.items.reduce((total, item) => {
                return total + item.price * item.quantity;
            }, 0);
        },

        checkout() {
            return `${this.customerName}, your total is Rs.${this.getTotal()}`;
        }

    };

    cart.addItem("Puma T-Shirt", 1200, 2);
    cart.addItem("Wrist Watch", 5500, 1);
    cart.addItem("Coffee Maker", 4500, 1);

    console.log(cart.items.length);     // 3
    console.log(cart.getTotal());       // 12400

    cart.removeItem("Wrist Watch");

    console.log(cart.checkout());       // Vamsee, your total is Rs.6900


    // Arrow functions do not have their own this. So, do not use them as object methods.

    const seller = {
        name: "Vamsee Electronics",

        getName() {
            return this.name;
        },

        getNameWithArrow: () => {
            return this.name;
        }
    };

    console.log(seller.getName());              // Vamsee Electronics
    console.log(seller.getNameWithArrow());     // undefined in Node, this is not the seller object



   


