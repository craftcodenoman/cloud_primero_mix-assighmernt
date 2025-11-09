// // ========================
// // Operators
// // ========================

// let a = 10;
// let b = 40;
// let c = 20;
// let d = 40;
// let e = 50;

// console.log(`"Hello", My First code is a + b = ${a + b}`);
// console.log(`"Hello", My First code is a - b = ${a - b}`);
// console.log(`"Hello", My First code is a / b = ${a / b}`);
// console.log(`"Hello", My First code is a * b = ${a * b}`);
// console.log(`"Hello", My First code is a % b = ${a % b}`);
// console.log(`"Hello", My First code is a ** b = ${a ** b}`);


// // ========================
// // Loops
// // ========================

// let num = 10;

// function calculator() {
//   for (let a = num; a <= 100; a++) {
//     console.log("Number:", a);
//   }
// }
// calculator();

// function Sum() {
//   for (let b = c; b <= 100; b++) {
//     console.log("Number:", b);
//   }
// }
// Sum();

// function sum() {
//   let amount = 20;
//   for (let i = 1; i <= 10; i++) {
//     console.log(`"Number" ${i}:`, amount);
//     amount = amount + 20;
//   }
// }
// sum();


// // ========================
// // Arrays
// // ========================

// let number = [1, 2, 3, 4, 5, 6];
// let numbers = [2, 4, 6, 8, 10];

// let mix = number.map((num) => num * 2);

// for (let i = 1; i <= 10; i++) {
//   console.log(`Your new number ${i} number`);
// }
// console.log(mix);


// // ========================
// // Call Stack (Synchronous Example)
// // ========================

// function First() {
//   console.log("First Code");
// }
// function Second() {
//   console.log("Second Code");
// }
// function Third() {
//   console.log("Third Code");
// }

// console.log("Start");
// First();
// Second();
// Third();
// console.log("End");


// // ========================
// // More Call Stack Practice
// // ========================

// function fourth() {
//   console.log("Hello my fourth Call stack");
// }
// function Fifth() {
//   console.log("Hello fifth");
// }
// function six() {
//   console.log("Sixth");
// }

// fourth();
// Fifth();
// six();
// Fifth();


// // ========================
// // Asynchronous Example (setTimeout)
// // ========================

// console.log("Start");

// setTimeout(() => {
//   console.log("Async task done after 2 sec");
// }, 2000);

// setTimeout(() => {
//   console.log("Async task done after 3 sec");
// }, 3000);

// setTimeout(() => {
//   console.log("Async task done after 5 sec");
// }, 5000);

// console.log("End");


// // ========================
// // Microtask vs Macrotask
// // ========================

// console.log("Start");

// setTimeout(() => console.log("Macrotask → setTimeout (5 sec)"), 5000);

// Promise.resolve().then(() => console.log("Microtask → Promise"));

// console.log("End");


// // ========================
// // Promises Example
// // ========================

// let myPromise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve(" Data mil gaya");
//   } else {
//     reject(" Error aya");
//   }
// });

// myPromise
//   .then((result) => console.log(result))   // agar resolve hua
//   .catch((error) => console.log(error));   // agar reject hua


// let myExample = new Promise((resolve, reject) => {
//  let success = false
//   if (success) {
//   resolve("ho gaya ");
//  } else {
//   reject("nahi hua");
//  }
// });

// myExample
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error));










// ========================
// Summary (Covered Concepts)
// ========================
// 1. Call Stack
// 2. Synchronous execution
// 3. Asynchronous execution
// 4. setTimeout (Macrotask)
// 5. Promise (Microtask)
// 6. Difference between Microtask & Macrotask



//  Cookies (overview)
//  Call Stack
//   Synchronous execution
//   Asynchronous execution
// setTimeout (Macrotask)
//   Promises (Microtask)
//   Difference between Microtask & Macrotask
//   SSL Certificate (overview)
//   API (overview)




// sessionStorage.setItem("name", "Noman");

// // Get data
// let user = sessionStorage.getItem("name");
// console.log(user); // "Noman"

// // Remove data
// sessionStorage.removeItem("name");

// // Clear all data
// sessionStorage.clear();



// How to Add (Set) data in localStorage
// localStorage.setItem("name", "Noman");


// 👉 "name" = key (label)
// 👉 "Noman" = value (sirf string me save hota hai)

// 🔹 How to Get (Read) data from localStorage
// let user = localStorage.getItem("name");
// console.log(user); // Output: Noman

// 🔹 How to Delete One Item from localStorage
// localStorage.removeItem("name");


// 👉 "name" wala data delete ho jayega.

// 🔹 How to Delete All Data from localStorage
// localStorage.clear();


// 👉 Sare keys aur values remove ho jayenge.

// 🔹 Example: Store Array / Object

// localStorage sirf string samajhta hai, is liye agar array ya object store karna ho to use JSON.stringify() karna padega:

// let tasks = ["Task 1", "Task 2"];

// // Save array
// localStorage.setItem("tasks", JSON.stringify(tasks));

// // Get array
// let saved = JSON.parse(localStorage.getItem("tasks"));
// console.log(saved); // ["Task 1", "Task 2"]





// =======================
// Session Storage

// Browser ka ek storage system hai (jaise localStorage).
// Data sirf ek tab/session ke liye save hota hai.
// Jaise hi user tab ya browser close karega, sessionStorage ka data delete ho jata hai.
// Sirf string format me data save kar sakte ho.


// What is Safe in Local Storage?
// localStorage is just like a small notebook inside your browser.
// Whatever you save here, woh tab tak safe rahega jab tak aap khud delete nahi karte (ya manually clear browser cache).
// Even if you close tab, browser, ya restart computer, data still rahta hai. 


// Operation	Meaning	Example in Real Life	Example in Code (localStorage)
// C	           CreateNaya account banana	   setItem("name","Ali")
// R               	ReadAccount details dekhna	   getItem("name")
// U	           Update Email change karna	   setItem("name","Ahmed")
// D	           Delete Account delete karna	   removeItem("name")




// Express.js (Backend Framework)
// Express ek backend framework hai jo Node.js ke upar chalti hai.
// Node.js sirf JavaScript ko server pe chalane deta hai,
// aur Express use easy aur fast banata hai.

// ✅ Summary
// Backend = wo system jo data handle karta hai (server + database).
// Express.js = Node.js ke liye ek fast, lightweight framework jo backend banana easy karta hai.






// ====================================================
// Difference between useState And useEffect
// ====================================================

// useState
// React component ke andar data ko store aur update karne ke liye use hota hai.
// Example: calculator ka result, form input values, ya button click ka count.

// useEffect
// React component ke bahar ke kaam (side effects) karne ke liye use hota hai.
// Ye kaam directly UI se related nahi hote, jaise:
// - API calls (server se data lana)
// - setTimeout / setInterval (timers)
// - Event listeners (window resize, scroll)

// ====================================================

// "use client";

// import { useState } from "react";
// // import { queryObjects } from "v8"; // (unused import)

// // ====================
// // Counter Component
// // ====================
// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="flex flex-col items-center justify-center min-h-[50vh] bg-gray-100 p-6 rounded-xl shadow-md">
//       <h2 className="text-2xl font-bold mb-4 text-gray-800">
//         Counter: <span className="text-blue-600">{count}</span>
//       </h2>

//       <div className="flex gap-4"> 
//         <button
//           onClick={() => setCount(count + 1)}
//           className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
//         >
//           Increase
//         </button>

//         <button
//           onClick={() => setCount(count - 1)}
//           className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
//         >
//           Decrease
//         </button>

//         <button
//           onClick={() => setCount(0)}
//           className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
//         >
//           Reset
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Counter;

// ====================================================
// UsersList Component (with useEffect)
// ====================================================

// "use client";

// import { useState, useEffect } from "react";

// function UsersList() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // API call
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching users:", err);
//         setLoading(false);
//       });
//   }, []); // [] = run only once (on mount)

//   if (loading) {
//     return <p className="text-gray-600">Loading users...</p>;
//   }

//   return (
//     <div className="p-6 bg-gray-100 rounded-xl shadow-md">
//       <h2 className="text-xl font-bold mb-4">Users List</h2>
//       <ul className="space-y-2">
//         {users.map((user: any) => (
//           <li
//             key={user.id}
//             className="p-3 bg-white rounded-lg shadow hover:bg-blue-50 transition"
//           >
//             <p className="font-semibold">{user.name}</p>
//             <p className="text-sm text-gray-600">{user.email}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default UsersList;

// ====================================================
// How REST API Works
// ====================================================
// GET    → Retrieve data (e.g., "get me user 123").
// POST   → Create new data (e.g., "create a new user").
// PUT    → Update existing data (e.g., "update user 123's email").
// DELETE → Remove data (e.g., "delete user 123").

// ====================================================
// PUT vs FETCH
// ====================================================
// FETCH: JavaScript fetch API (uses HTTP methods).
// PUT:   Update/replace an existing resource entirely or create one if not exists.

// ====================================================
// Browser Architecture
// ====================================================
// 1- UI = Aap jo dekhte ho
// 2- Engine = Brain + Heart
// 3- Browser Engine
// 4- Networking = Internet se baat karna
// 5- JS Engine = JavaScript chalana
// 6- Storage = Data save karna

// ====================================================
// Headers (in HTTP Request/Response)
// ====================================================
// 1- Request Headers
// 2- Response Headers

// ====================================================
// Body (in HTTP Request/Response)
// ====================================================
// Request Body:
// - Client Sends (POST, PUT, PATCH)
// - Contains data you send to server (e.g., user details, product info)
// - Format: JSON or form data
//
// Response Body:
// - Server Sends
// - Contains data server sends back (e.g., products list, user profile, error msg)
// - Format: JSON or HTML

// ====================================================
// Params (Path Parameters)
// ====================================================
// Specific resource ko identify karne ke liye use hote hain

// ====================================================
// Query Parameters
// ====================================================
// Extra information jo hum URL ke end mai dete hain:
// - Filter (category=shoes)
// - Sort (sort=price_desc)
// - Pagination (page=2)

// ====================================================
// Secure Token (Auth Token)
// ====================================================
// A piece of data used to verify a user's identity and permissions.

// ====================================================
// Summary Notes
// ====================================================
// Params                → Specific resource identify karne k liye
// REST API Methods      → GET, POST, PUT, DELETE
// Cookies               → Small data chunks stored in browser
// Headers               → Request & Response meta info
// Body                  → Request & Response data
// Query Params          → Filtering, sorting, pagination
// Browser Architecture  → UI, Engine, Networking, JS Engine, Storage
// Secure Token          → Authentication & Authorization

// ====================================================
// Todos App
// ====================================================
// Tech stack → TypeScript, Tailwind CSS, Next.js, Express





// ========================
// Java script Practice
// Operators
// ========================

// let a = 10;
// let b = 40;
// let c = 20;
// let d = 40;
// let e = 50;

// console.log(`"Hello", My First code is a + b = ${a + b}`);
// console.log(`"Hello", My First code is a - b = ${a - b}`);
// console.log(`"Hello", My First code is a / b = ${a / b}`);
// console.log(`"Hello", My First code is a * b = ${a * b}`);
// console.log(`"Hello", My First code is a % b = ${a % b}`);
// console.log(`"Hello", My First code is a ** b = ${a ** b}`);


// // ========================
// // Loops
// // ========================

// let num = 10;

// function calculator() {
//   for (let a = num; a <= 100; a++) {
//     console.log("Number:", a);
//   }
// }
// calculator();

// function Sum() {
//   for (let b = c; b <= 100; b++) {
//     console.log("Number:", b);
//   }
// }
// Sum();

// function sum() {
//   let amount = 20;
//   for (let i = 1; i <= 10; i++) {
//     console.log(`"Number" ${i}:`, amount);
//     amount = amount + 20;
//   }
// }
// sum();


// // ========================
// // Arrays
// // ========================

// let number = [1, 2, 3, 4, 5, 6];
// let numbers = [2, 4, 6, 8, 10];

// let mix = number.map((num) => num * 2);

// for (let i = 1; i <= 10; i++) {
//   console.log(`Your new number ${i} number`);
// }
// console.log(mix);


// // ========================
// // Call Stack (Synchronous Example)
// // ========================

// function First() {
//   console.log("First Code");
// }
// function Second() {
//   console.log("Second Code");
// }
// function Third() {
//   console.log("Third Code");
// }

// console.log("Start");
// First();
// Second();
// Third();
// console.log("End");


// // ========================
// // More Call Stack Practice
// // ========================

// function fourth() {
//   console.log("Hello my fourth Call stack");
// }
// function Fifth() {
//   console.log("Hello fifth");
// }
// function six() {
//   console.log("Sixth");
// }

// fourth();
// Fifth();
// six();
// Fifth();


// // ========================
// // Asynchronous Example (setTimeout)
// // ========================

// console.log("Start");

// setTimeout(() => {
//   console.log("Async task done after 2 sec");
// }, 2000);

// setTimeout(() => {
//   console.log("Async task done after 3 sec");
// }, 3000);

// setTimeout(() => {
//   console.log("Async task done after 5 sec");
// }, 5000);

// console.log("End");


// // ========================
// // Microtask vs Macrotask
// // ========================

// console.log("Start");

// setTimeout(() => console.log("Macrotask → setTimeout (5 sec)"), 5000);

// Promise.resolve().then(() => console.log("Microtask → Promise"));

// console.log("End");


// // ========================
// // Promises Example
// // ========================

// let myPromise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve(" Data mil gaya");
//   } else {
//     reject(" Error aya");
//   }
// });

// myPromise
//   .then((result) => console.log(result))   // agar resolve hua
//   .catch((error) => console.log(error));   // agar reject hua


// let myExample = new Promise((resolve, reject) => {
//  let success = false
//   if (success) {
//   resolve("ho gaya ");
//  } else {
//   reject("nahi hua");
//  }
// });

// myExample
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error));










// ========================
// Summary (Covered Concepts)
// ========================
// 1. Call Stack
// 2. Synchronous execution
// 3. Asynchronous execution
// 4. setTimeout (Macrotask)
// 5. Promise (Microtask)
// 6. Difference between Microtask & Macrotask



//  Cookies (overview)
//  Call Stack
//   Synchronous execution
//   Asynchronous execution
// setTimeout (Macrotask)
//   Promises (Microtask)
//   Difference between Microtask & Macrotask
//   SSL Certificate (overview)
//   API (overview)



// API --> Applcation Programming Face
//

// useEffect(() => {
//   const saved = localStorage.getItem("tasks");
//   if (saved) {
//     setTask(JSON.parse(saved));
//   }
// }, [] );


// useEffect(() => {
//   const saved =localStorage.getItem("tasks");
//   if (saved) {
//     setTask(JSON.parse)(saved));
//   }
// }, [] )