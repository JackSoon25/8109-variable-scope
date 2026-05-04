// all lines of code not in a curly braces are in the global scope
let i=3;
let j=100;

{
    // a variable belongsto the scope that it is create with let
    let i=4;
    console.log(i);
    {
        // if a scope refres to a variable thatdoesn't exists 
        // it will look for it the parent's scope
        console.log(i);
        console.log(j);
    }
}