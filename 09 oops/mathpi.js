const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);

// here is a example of math constant vale that we cannot override again 
// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const chai = {
  name: "ginger chai",
  price: 250,
  isAvailable: true,

  orderChai: function(){
    console.log("chai nhai bani");
  }
}

// console.log(Object.getOwnPropertyDescriptor(chai)); // is s undefined aayga q chai yaha p object h property nhi h property yaha hogi name
console.log(Object.getOwnPropertyDescriptor(chai, "name"));

Object.defineProperty(chai, "name", {
  writable: false,
  // enumerable: false,
})

// console.log(Object.getOwnPropertyDescriptor(chai, "name"));

for (let [key, value] of Object.entries(chai)) {
  if (typeof value !== 'function') {
  console.log(`${key} : ${value}`);
  }
}

