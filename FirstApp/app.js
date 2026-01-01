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

// const os = require(`os`);

// let totalMemory = os.totalmem();
// let freeMemory = os.freemem();

// console.log(`Total Memory : ${totalMemory}`);
// console.log(`Free Memory ${freeMemory}`);

// const fs = require(`fs`)

// fs.readdir(`./`, function(err, files){          // Its read the -- ./ -- section if you write there something wrong you`ll get err
//     if (err) console.log(`Error : ${err}`)
//     else console.log(`Files : ${files}`)
// })

// const EventEmitter = require(`events`);
// const emitter = new EventEmitter();

// //register a listener 

// emitter.on(`messageLogged`, function(){
//     console.log(`Listener called`)
// });

// //raise an event

// emitter.emit(`messageLogged`);


// -------------- ARG --------------

const EventEmitter = require(`events`);
const emitter = new EventEmitter();

//register a listener 

emitter.on(`messageLogged`, (arg)=> {
    console.log(`Listener called`, arg)
});

//raise an event

emitter.emit(`messageLogged`, {id:1, url: `http://` });