//  Closures
// 10. Simple Closures
//Create a function counter() that returns another function. Every call should increment and return the next number:

function counter(){
    let count = 0;
    return () => ++count;
};

const c = counter();
console.log(c());c
console.log(c());
console.log(c());

console.log("-----------------------------");
// 11.  Medium Closure

function createWallet(){
    let balance = 0;
    return {
        addMoney: (amount) =>{
            balance += amount;
        },
        checkBalance: ()=> {
            console.log(balance);
        }
    };
}

let myWallet = createWallet();
myWallet.addMoney(500);
myWallet.addMoney(200);
myWallet.checkBalance();  // should show 700
