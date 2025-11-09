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
sessionStorage.setItem("name", "Noman");
// Get data
var user = sessionStorage.getItem("name");
console.log(user); // "Noman"
// Remove data
sessionStorage.removeItem("name");
// Clear all data
sessionStorage.clear();
