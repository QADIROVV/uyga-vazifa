// 1-masala
// Array.prototype.first = function() {
//   return this[0];
// };

// console.log([10, 20, 30].first()); 


// 2-masala
// String.prototype.reverse = function() {
//   return this.split("").reverse().join("");
// };

// console.log("salom".reverse()); 

// 3-masala
// function Person(name) {
//   this.name = name;
// }

// Person.prototype.sayHi = function() {
//   return "Salom, " + this.name;
// };

// let user = new Person("Ali");
// console.log(user.sayHi());

// 4-masala
// function Car(model) {
//   this.model = model;
// }

// Car.prototype.start = function() {
//   return this.model + " yurdi";
// };

// let c1 = new Car("cobalt");
// let c2 = new Car("NEXIA2");
// console.log(c1.start(), "|", c2.start()); 

// 5-masala
// Array.prototype.myConcat = function(arr) {
//   return [...this, ...arr];
// };

// console.log([1, 2].myConcat([3, 4])); 


// 6-masala
// Object.prototype.getKeys = function() {
//   return Object.keys(this);
// };

// let obj = { a: 1, b: 2, c: 3 };
// console.log(obj.getKeys()); 


// 7-masala
// Object.prototype.sayBye = function() {
//   return "Xayr!";
// };

// let x = {};
// console.log(x.sayBye()); 

// delete Object.prototype.sayBye; 


// 8-masala
// String.prototype.upperFirst = function() {
//   return this[0].toUpperCase() + this.slice(1);
// };

// console.log("salom".upperFirst()); 

// 9-masala
// Array.prototype.sum = function() {
//   return this.reduce((a, b) => a + b, 0);
// };

// console.log([1, 2, 3, 4].sum());


// 10-masala
// Object.prototype.valuesSum = function() {
//   let sum = 0;
//   for (let key in this) {
//     if (typeof this[key] === "number") sum += this[key];
//   }
//   return sum;
// };

// console.log({ a: 2, b: 5, c: "yoq" }.valuesSum()); 


