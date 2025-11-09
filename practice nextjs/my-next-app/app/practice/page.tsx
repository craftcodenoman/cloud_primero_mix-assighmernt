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

"use client";

import { useState } from "react";
// import { queryObjects } from "v8"; // (unused import)

// ====================
// Counter Component
// ====================
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] bg-gray-100 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Counter: <span className="text-blue-600">{count}</span>
      </h2>

      <div className="flex gap-4"> 
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
        >
          Increase
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Decrease
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;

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




//=================================================
// localStorage.getItem("tasks");
// Browser ke localStorage me check karega ke "tasks" naam ki key hai ya nahi.
// Agar hai → uski value string ke form me return karega.
// Agar nahi hai → null return karega.

//JSON.parse(savedTasks)
// LocalStorage me data string ke form me store hota hai.
// JSON.parse() us string ko phir se JavaScript array me convert karta hai:
//==================================================





// # step 02
// ========================================
// useEffect(() => {
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }, [tasks]);

// In Simple Words:

// 👉 Ye code ensure karta hai ki aapke tasks array ka latest data localStorage mai automatically save ho jaye har bar jab tasks change hota hai.
// Taake agar user page refresh kare, tasks na lost ho.

// JSON.stringify ka matlab:

// Ye JavaScript ka ek function hai jo object ya array ko string mai convert karta hai.
// Kyuki localStorage, cookies, API calls sirf string samajhti hain, is liye hamein use karna padta hai.


// 👉 JSON.stringify() = JavaScript object/array → string
// 👉 JSON.parse() = string → back to object/array
//==========================================


// Step -02
//=======================================

//if (newTatep k.trim() !== "")

// newTask state ke andar wo text hota hai jo input box mai type kiya hai.

// .trim() → leading aur trailing spaces hata deta hai (e.g. " hello " → "hello").

// ✅ To simple words mai:

// trim() = string ke dono taraf ke spaces ko hata do.

// ...tasks = purane array ko spread karke naye element ke sath jodo.

//===============================================



// Step 03
// //===========================================
// 1. deleteTask = (index: number) => { ... }

// Ye ek function hai jo task delete karta hai.

// Parameter: index → matlab kis task ka position number delete karna hai.

// Example: agar index = 2, to 3rd task delete hoga.

// ⚡ Simple Words:
// Function ko ek index milta hai (konsa task delete karna hai).
// filter use karke us task ko hata dete hain.
// Baaki tasks ek naye array me bachte hain.
// Phir state update kar dete hain.
//===========================================




// ==========================
// Tailwind css

// 🔹 min-h-screen ka matlab
// min-h = minimum height
// screen = poori screen ki height (100vh)

// ⚡ Kab use karte hain?
// Jab tum poora page cover karna chahte ho (like background color, layout).
// Hero section ya landing page banate waqt.
// Jab chahte ho ke footer hamesha neeche aaye (even agar content kam ho).

// 👉 Simple words me:
// h-screen = fixed poori screen ki height (content cut ho sakta hai).
// min-h-screen = kam se kam screen jitni height, aur zarurat ho to aur lambi.


// Related Classes

// p-4 → har taraf (top, right, bottom, left) padding 16px
// py-4 → top & bottom padding 16px
// pl-4 → sirf left padding 16px
// pr-4 → sirf right padding 16px

// Matlab:
// px-4 = "Horizontal padding" (left + right)
//===============================




//=========================
// map() JavaScript ka ek built-in function hai jo array ke har element ko loop karta hai aur ek naya array return karta hai.

// Summary
// map() → array ke har element pe loop chalata hai.
// Ek new array return karta hai.
// React mai isse UI mai lists render karne ke liye use karte hain.
//==================================




//=================================


// YOUTUBE --> LINK -->
// RESTful CRUD API with Node.js, Express, and PostgreSQL|| Schema Creation using Sequelize || PART-1

// create a  Desktop folder
// open vs code
// first time install PostgresSQL
// Create a folder name server
// open terminal
// cd server
// npm init
// npm i nodemon express
// npm install --save sequelize
// npm install --save pg pg-hstore 
// check depencies
// creata a file index.js
// Depencies changes --> "type": "module",
// Depencies changes -->  Script --> "start": "nodemon index.js",
// after The code run --> npm run satrt

// create a folder postgres and file postgres.js
// copy code Sequelize Documents for connecting DataBase
// postgres file mai say --> select database for dialect:  'postgres'

// import { Sequelize } from 'sequelize';
// open pgAdmin
// set this --> const sequelize = new Sequelize('database--> postgres', 'username' --> roort , 'password--> root'




// YOUTUBE -->
// RESTful CRUD API with Node.js, Express, and PostgreSQL|| Schema Creation using Sequelize || PART-2

// create a 3 folder 
// postgres 1 folder mai --> view 
// server 2 folder mai --> controller --> model 
// model k folder mai file create karni hai --> userSchema.js
// create a userSchema code line # 1 To 26


// YOUTUBE -->
// RESTful CRUD API with Node.js, Express, and PostgreSQL || GET-Method || PART-3

// creata a file folder-name view --> route.js
// all files checking 
// create a file controller --> userController.js
// CHECK Api for get method

// YOUTUBE -->
// RESTful CRUD API with Node.js, Express, and PostgreSQL|| POST-Method || PART-4

// codes
// npm i cors
// testing Api for thunder client
// chaeck api for post


// YOUTUBE  -->
// RESTful CRUD API with Node.js, Express, and PostgreSQL|| PUT Method || PART-5

// check api for updated


// Youtube ==>
// RESTful CRUD API with Node.js, Express, and PostgreSQL|| DELETE Method || PART-6

// check api for delete
// check all code
// Final code


// connect with frontend
// http://localhost:5000/routes name
// 



// JOINS IN DATA-BASE 
// sql joins means combine
// 1- inner join
// 2- left join
// 3- right join
// 4- full outer join

// inner join syntex
// SELECT columns 
// FROM table1
// INNER JOIN table2
// ON table1.common_column = table2.common_column;

// left join syntex
// SELECT columns
// FROM table1
// LEFT JOIN table2
// ON table1.common_column = table2.common_column;  

// right join syntex
// SELECT columns
// FROM table1
// RIGHT JOIN table2
// ON table1.common_column = table2.common_column;

// full outer join syntex
// SELECT columns
// FROM table1
// FULL OUTER JOIN table2
// ON table1.common_column = table2.common_column;









// interview question
// closures
// promises
// callback hell
// diffrence between interface and type
// trigger in sql
// unique key
// what is Caching
// 

//  can you plz explain yourself
// what are closer in javascript
// what are spoke in javascript
// what is hoisting in javascript
// what are callback hell
// what are promises in javascript
// what is the diffrence promisse and 
// what is event loop in javascript
// what are middleware in express js
// what are webhooks
// what is the diffrence between rbac and abac
// what are generics in typescript
// what are interdace
// what are abstract classes
// what is the purpose in abstract classes
// what is the super keyword
// what is the diffrence multiple inheritance and multilevel inheritance
// what is the diffrence overloading and overriding
// what is incapsulation in polymorphism
// what is the diffrence between sql and nosql
// what is the diffrence between primary key and unique key
// what are db transactions in database
// what is difference between lowlevel and highlevel language
// what is normalization and denormalization
// what are trigger in sql
// what is disadvantage of having 
// what are two major 
// what are quesue and queue
// what is git fetch and git pull

// what is so and soc
// 