const studentId = 8739870192
let stuedntEmail = "stuednt@gmail.com"
var studentPassword = "123122"
studentCity = "New York"
let accountState ;

// studentId = 133213 // throws an error bcoz const cannot be reassigned a value. 

stuedntEmail = "Stu@gmail.com"

studentPassword = "234242"

studentCity = "Mumbai" 

console.log(studentId);

console.table([studentId , stuedntEmail , studentPassword , studentCity , accountState]) // better instead of writing multiple console.log

/* 
Prefer not to use var 
bcoz issues may arise btw functional and block scoped 
*/