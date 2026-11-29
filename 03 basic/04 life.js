// Immediately Invoked Function Expressions (iife) ====>>>> global scope k polution s problem hoti h kai bar to us global scope polution ko hata n k liye humne iife ka use kiya

// function chai(){
//   console.log(`DB CONNECTED`);
  
// }
// chai()

// ++++or++++++
// first (perantishis) y wala defention k liye or second () y wala execution
(function chai(){  // this function is called named iife
  console.log(`DB CONNECTED`); 
})(); // yaha semicolon lagana jarurui h taki next code run ho or is ko apna creteria pata ho 

// (() => {   // this function is called simple iife
//   console.log(`db connect`);
  
// }) ()

// +++++or++++++

((name) => {
  console.log(`db connect ${name}`);
  
}) ('shyam')