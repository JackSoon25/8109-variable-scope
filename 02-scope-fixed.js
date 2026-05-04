const prompt = require("prompt-sync")();

let likesweek = prompt("Enter y if you like sweet stuff");
let total = 0;

//1. curly braces create a scope
if  (likeSweet == "y") {
    let iceCream = parseInt(prompt("How many ice cream do you want?"));
    // a scope can access variable wrpping around it)
    total = iceCream * 3;
} else {
    let lemon = parseInt(prompt("How many lemons do you want"));
    total = lemon * 1.5;
}
//3. a variable not in any curly braces in the Global 
console.log("The total is", total);