// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
  // console.log(num);
  
}

const greeting = "hello world"
for ( const greet of greeting){
  // console.log(greeti);
}

// maps => unique values k liye

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('FR', "France")

// console.log(map);

for (const [element, value] of map) {
  // console.log(element, '=',  value);
}

const myObject = {
  'game1': 'nfs',
  'game2': 'spiderman'
}

// object p for of kam nhi karege

// for (const [element, value] of myObject) {
//   console.log(element, "=", value);
  
// }