let name = "Arun";
const age = 20;
var city = "Vijayawada";
undefined
console.log(name);
console.log(age);
console.log(city);
VM55:1 Arun
VM55:2 20
VM55:3 Vijayawada
undefined

let a = 10;
let b = 5;
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2
console.log(a % b); // 0
console.log(a > b); // true
console.log(a == b); // false
console.log(a === b);// false
VM63:3 15
VM63:4 5
VM63:5 50
VM63:6 2
VM63:7 0
VM63:8 true
VM63:9 false
VM63:10 false
undefined
console.log(5 == "5"); // true
console.log(5 === "5"); // false


let mark = 85;
if (mark >= 90) {
 console.log("Grade A");
}
else if (mark >= 75) {
 console.log("Grade B");
}
else {
 console.log("Grade C");
}
VM99:6 Grade B




let day = 2;
switch (day) {
 case 1:
 console.log("Monday");
 break;
 case 2:
 console.log("Tuesday");
 break;
 default:
        console.log("Invalid");



}
VM232:7 Tuesday
undefined
let age = 20;
let result = age >= 18 ? "Eligible" : "Not Eligible";
console.log(result);
VM236:1 Uncaught SyntaxError: Identifier 'age' has already been declared (at VM236:1:1)
let a = 20;
let result = a >= 18 ? "Eligible" : "Not Eligible";
console.log(result);
VM245:3 Eligible
undefined
let age = 20;
let result = age >= 18 ? "Eligible" : "Not Eligible";
console.log(result);
VM249:1 Uncaught SyntaxError: Identifier 'age' has already been declared (at VM249:1:1)
let ag = 20;
let result = ag >= 18 ? "Eligible" : "Not Eligible";
console.log(result);
VM256:3 Eligible
undefined
for (let i = 1; i <= 5; i++) {
 console.log(i);
}
VM260:2 1
VM260:2 2
VM260:2 3
VM260:2 4
VM260:2 5
undefined
let i = 1;
while (i <= 5) {
 console.log(i);
 i++;
}
VM264:3 1
VM264:3 2
VM264:3 3
VM264:3 4
VM264:3 5
5
let i = 1;
do {
 console.log(i);
 i++;
} while (i <= 5);
VM268:3 1
VM268:3 2
VM268:3 3
VM268:3 4
VM268:3 5
5
let skills = ["HTML", "CSS", "JavaScript"];
for (let skill of skills) {
 console.log(skill);
}
VM272:3 HTML
VM272:3 CSS
VM272:3 JavaScript
undefined
let student = {
 name: "Arun",
 age: 20
};
for (let key in student) {
 console.log(key, student[key]);
}
VM276:6 name Arun
VM276:6 age 20
undefined
function add(a, b) {
 return a + b;
}
console.log(add(10, 20));
VM280:4 30
undefined
const multiply = function(a, b) {
 return a * b;
};
console.log(multiply(5, 4));
VM284:4 20
undefined
const subtract = (a, b) => a - b;
console.log(subtract(10, 5));

VM288:2 5
undefined
function greet(name = "Student") {
 console.log("Hello " + name);
}
greet();
greet("Arun");
VM292:2 Hello Student
VM292:2 Hello Arun
undefined
const subract = (a, b) => a-b;
undefined