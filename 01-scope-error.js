const prompt = require("prompt-sync")();

let likesweek = prompt("Enter y if you like sweet stuff");

//1. curly braces create a scope
if  (likeSweet == "y") {
    let iceCream = parseInt(prompt("How many ice cream do you want?"));
    // 2. a variable belongs to the scope that is created in 
    // (via let)
    let total = iceCream * 3;
} else {
    let lemon = parseInt(prompt("How many lemons do you want"));
    let total = lemon * 1.5;
}
//3. a variable not in any curly braces in the Global 
console.log("The total is", total);