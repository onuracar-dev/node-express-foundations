// function sayHello(name) {
//     console.log(`Hello ` + name)
// }

// sayHello(`Onur`) // run on cmd with node app.js

// console.log(module)

// const log = require(`./logger`)

// log(`Message`)

// const path = require(`path`)

// const pathObj = path.parse(__filename);

// console.log(pathObj);

const os = require(`os`);

let totalMemory = os.totalmem();
let freeMemory = os.freemem();

console.log(`Total Memory : ${totalMemory}`);
console.log(`Free Memory ${freeMemory}`);