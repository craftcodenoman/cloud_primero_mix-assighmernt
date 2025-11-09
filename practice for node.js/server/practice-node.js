
// Node it self
// NodeJs is a javescript run time Environment compiler


//  How to run this code
// node app.js

// What is Node js
// 

// what is Objects
// Objects is a key value pairs.

// .env
// // env.js
// console.log('Environment:', process.env.NODE_ENV || 'development');
// console.log('Custom variable:', process.env.MY_VARIABLE);
// console.log('Database URL:', process.env.DATABASE_URL || 'Not set');

console.log('Environment:', process.env.NODE_ENV || 'development' );     //development Variable,
console.log("Custom Variable:", process.env.MY_VARIABLE );              //for custon varibla
console.log("Database url:", process.env.DATABASE_URL || 'Not set');    




//# Start with inspector (listens on default port 9229)
// node --inspect app.js

// # Break on first line of application
// node --inspect-brk app.js

// # Specify a custom port
// node --inspect=9222 app.js

// # Enable remote debugging (be careful with this in production)
// node --inspect=0.0.0.0:9229 app.js


// Command line Basic FLags
// node -v            // show for node version
// node --v8-option   // show for v8 version
// node --help        // show for command-line help

// Show the V8 engine version used by your Node.js installation
// console.log(`V8 version: ${process.versions.v8}`);
// console.log(`V8 engine: ${process.versions.v8}`);



//  When to Use Node.js
// I/O-bound applications --> File operations, database queries, network requests /input /output
// Real-time applications --> Chat apps, live notifications, collaboration tools
// APIs                   --> /users, /todos, /login routes handle karne wali API
// Microservices          --> micro service means login/logout page -- payment integrations -- notifications


// Event Loops in node js
// event Loops phasis



// what is sockets
// sockets clients/server par real time data transfer karne k lia user hota hai,
 //Loop phasis like, Timer,I/O callbacks, polls,
