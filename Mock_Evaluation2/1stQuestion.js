
//1. Spread Operator
let arr1 = [10, 20, 30];
let arr2 = [40, 50];
let combined = [...arr1,...arr2];
console.log(combined);

console.log("-----------------------------");
//2.  Spread Operator (Object)

let person = { name: "Venu", age: 25 };
let extra = { city: "Bengaluru" };
let profile = {...person, ...extra};
console.log(profile);

console.log("-----------------------------");
//3.  Rest Operator (Function Parameters)

function sumAll(...num){
    let total = 0; 
    for(let n of num) 
        total += n;
    console.log(total);
}
sumAll(1,2,3,4); 

console.log("-----------------------------");
//4. Rest Operator (Array Destructuring)

let numbers = [10, 20, 30, 40, 50];
let [a, ...remaining] = numbers;

console.log(a);
console.log(remaining);

console.log("-----------------------------");
// 5. Nested Object Destructuring

let user = {
  name: "Alice",
  address: {
    city: "Bengaluru",
    pin: 560001,
    geo: { lat: 11.22, lng: 77.33 }
  }
};
let {address:{city, pin, geo:{lat, lng}}} = user;
console.log(city);
console.log(lat);
console.log(lng);

console.log("-----------------------------");
// 6.  Arrow Function
 
// function multiply(a, b) {
//   return a * b;
// }

let multiply = (a,b)=>{ 
    return a*b
};
console.log(multiply(10, 5));

console.log("-----------------------------");
//7.Optional Chaining

let emp = {
  name: "Prakash",
  details: {
    department: "IT",
    profile: { role: "Developer" }
  }
};
console.log(emp?.details?.profile?.role);

