let score = "33"
let code = "23dwd"

console.log(typeof(score));
console.log(typeof(code))

let valueInNumber = Number(score)
let actualCode = Number(code)

console.log(typeof(valueInNumber));

console.log(actualCode);
console.log(typeof(actualCode));

let point = null 
console.log(typeof point);

/* 
when tryting to convert into no 
33 -> easy to no as 33 
"123abc" -> NaN
1 -> true and  0 -> false
"" -> false & "name" -> true 
*/

// ************************OPERATIONS*************************

console.log(2+2);
console.log("hello" + " sir!");

console.log("1" + 2); 
console.log(1 + "2");
console.log(1 + 2 + "2");  // if str is at end , then Js first perform prev oprtn then converts to str .  
console.log("1" + 2 + 2 );  // if str is at start then , Js directly converts all to str and adds .  

console.log(+true);
console.log(+"");




