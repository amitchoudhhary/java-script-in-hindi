const coding = ["java", "cpp", "rb", "py"]

// coding.forEach( function (item) { // item ki jaghe kuch bhi likh sakte h 
//   console.log(item);
// })

// or

// coding.forEach((item) => {
//   console.log(item);
  
// })

// or

// function printMe(item){
//   console.log(item);
// }
// coding.forEach(printMe)

// coding.forEach((item, index, arr)=>{
//   console.log(item, index, arr);
  
// })

const myCoding = [
  {
    languageName: "javascript",
    languageFileName: "js"
  },
  {
    languageName: "java",
    languageFileName: "java"
  },
  {
    languageName: "python",
    languageFileName: "py"
  }
]

myCoding.forEach((item) => {
  console.log(item.languageFileName);
  
})