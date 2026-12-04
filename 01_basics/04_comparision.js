// console.log(2 > 3 );  all these work normally as expected . 
// console.log(2 !=3 );
// console.log(2 <= 3 );
// console.log(2 == 3 );
// console.log(2 >= 3 ); 

console.log("2" > 1);
console.log("01" > 0);

console.log(null > 0);
console.log(null == 0);  // here equality will not convert null into a no as 0 . 
console.log(null >= 0);  // dur to involvement of comparision operator , null is treated a 0 so true . 

/* comparision and equality work differently  .
comparisions convert null and treat it as 0 . so hence 3rd case is true and 1st is false .
*/

console.log("2" === 2);
