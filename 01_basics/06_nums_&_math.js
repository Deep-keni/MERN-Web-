const score = 400 
console.log(score);

const balance = new Number(100)
console.log(balance);
console.log(balance.toString())
console.log(balance.toFixed(2))

const num = 89292.2132
console.log(num.toPrecision(3))
console.log(num.toPrecision(7))

const zeros = 10000000000
console.log(zeros.toLocaleString())    // us std 
console.log(zeros.toLocaleString('en-In'))   // indian std


// ***************************   MATHS  *************************

console.log(Math)
console.log(Math.abs(-12))
console.log(Math.round(3221.63))
console.log(Math.ceil(1.233))
console.log(Math.floor(1.233))
console.log(Math.min(2,5,9,51))
console.log(Math.max(2,7,23,13))

console.log(Math.random())  // always returns value btw 0 and 1 

// to get specific ranges of random value we can use the below formula 
const min = 10 
const max = 20 

console.log(Math.floor(Math.random() * (max - min + 1) + min ))








