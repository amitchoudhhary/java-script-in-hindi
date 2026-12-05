const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]

// const newNums = myNumbers.map( (num) => num + 10)
// yek method k saath or bhi khai method ko hi chaning bolte h 

const newNums = myNumbers  // chaing array me niche wale map ki value m num ki value jo just us k upper wale value m bani h use saath hi us k value s aayga
              .map((num) => num * 10)
              .map( (num) => num + 1 )
              .filter((num) => num >= 40)
console.log(newNums);


