// 8. Inbuilt HOF – map, filter, reduce, sort

let nums = [10, 3, 7, 20, 13, 2];
// Using map, create a new array of squares.
let squares = nums.map((el, i)=>{
    return el*el;
});
console.log("squares", squares);

// Using filter, keep only prime numbers.
let primeNumbers = nums.filter(num =>{
    if(num <= 1) return false;
    for (let i = 2, sqrt = Math.sqrt(num); i <= sqrt; i++)
        if(nu  % i === 0) return false;
    return true;
});
console.log(primeNumbers);

// Using reduce, find the sum of all elements.
let sum = nums.reduce((acc, el)=>{
    return el + acc
}, 0);
console.log("sum", sum);

// Using sort, arrange the elements in descending order.

let sortArray = nums.sort((a,b)=> b-a);
console.log("sortArray", sortArray);

console.log("-----------------------------");

// 9. Callback Function Question

function displayCar(){
    console.log("Displaying car Info");
}

function displayTruck(){
    console.log("Displaying Truck Info");
}

function displayBike(){
    console.log("Displaying Bike Info");
}

function vehicleInfo(vehicleCategory, callbackFn){
    console.log(`Vehical Category: ${vehicleCategory}`);
    callbackFn();
}

vehicleInfo("Car", displayCar);
vehicleInfo("Truck", displayTruck);
vehicleInfo("Bike", displayBike);

