// Data types are divided into types based on how they are accessed ( by value or reference )

// 1. Primitive Data Types 
// Number , String , Boolean , Null , Undefined , Symbol , BigInt 
let value = 102 
let name = "hello"
let isLoggedIn = true 
let score = null 
let undefinedValue = undefined; 
let id = Symbol('123')
let bigNumber = 2372387281293n



// 2. Reference ( Non-Primitive )
// Arrays , Objects , Functions 
let hero = ["ironman" , "hulk" , "wolverine"]
let details = {
    name: "she" , 
    age : 29
}
const myfunc = function(){
    console.log(" Hello World! ")
}



// Js is a dynamically types lang means we do not need to mention the datatpyes . It identifies on own . 


// Memory is also divided into 2 types 
// - Stack (Primitive)
// Copies are created of Objects when we create multiple records and no reference is given to the same data . 
let myname = "rakeshgmaildotcom"

let another_name = myname 
another_name = "urname"

console.log(myname)
console.log(another_name) 



// -Heap (Non-Primitive)
// A same object receives reference so multiple are not created . If changes are done in 
// two but one references ; then they will be visible for both . 


let useOne = {
    name: "rakesh" ,
    age: 23
}

let userTwo = useOne
userTwo.name = "shyam"
console.log(useOne.name)
console.log(userTwo.name)