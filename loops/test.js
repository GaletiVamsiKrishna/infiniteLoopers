const user = {
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com"
}

console.log(user.name);
console.log(user["name"]);

for (let key in user){
    console.log(user[key]);
}