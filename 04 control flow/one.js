// if statement

// if (true){
//   console.log("code is running")
// }

// // +++++(or)++++++
// const balance = 1000
// if (balance > 500) console.log("test"); // implecit scope

// //++++++(or)++++++++

// if (false){
//   console.log("code is running")
// }

// execute
// <, >, <=, >=, ==, !=, ===, !==

// // else 
// const isLogin = false
// if (isLogin) {
//   console.log("login");
// } else {
//   console.log("not loin");
// }

// // else if conditon
// const temperature = 39
// if (temperature === 41){
//   console.log("normal");
// } else if (temperature < 41){
//   console.log("low")
// } 
// else{
//   console.log("high");
// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard){
  console.log("allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail){
  console.log("user logged in");
}

