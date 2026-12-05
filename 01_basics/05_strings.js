const name = "Joy"
const githubrepo = 34 

console.log(name + githubrepo + "are done by me.")   // outdated

console.log(`My name is ${name} and I have a total of ${githubrepo} repositories on my GitHib account.`);  // modern by using backticks

// other way to declare string 
const game = new String('new-Update-Launch')

console.log(game[2]);
console.log(game.__proto__); // this has any func described inside it which can be used to access .

console.log(game.toUpperCase());
console.log(game.charAt(3));
console.log(game.indexOf('u'));

const subpart = game.substring(3,8)
console.log(subpart)

const slicing = game.slice(-5)
console.log(slicing)

const useless = "    hello      "
console.log(useless);
console.log(useless.trim());

const url = "https://narendramodi/GitHub.in"
console.log(url.replace('in' , 'com'));
console.log((url.includes('modi')));

const divider = "hello-ramu-ji-I-am-coming."
console.log(divider.split('-'));









