const promisOne = new Promise(function(resolve, reject){
  // DO an async task
  // DB calls, cryptography
  setTimeout(function(){
    console.log('Async task is complete');
    resolve()
  }, 1000)
})

promisOne.then(function(){
  console.log("Promise consumed");
})

new Promise(function(resolve, reject){
  setTimeout(function(){
    console.log("Async task 2");
    resolve()
  }, 1000)

}).then(function(){
  console.log("Async 2 resolved");
})

const promisThree = new Promise(function(resolve, reject){
  setTimeout(function(){
    resolve({username: "chai", email: "username1@gmail.com"})
  }, 1000)
})

promisThree.then(function(user){
  console.log(user);
})

const promisFour = new Promise(function(resolve, reject){
  setTimeout(function(){
    let error = true
    if (!error){
      resolve({username: "amit", password: "1234"})
    } else {
      reject('ERROR: Something went wrong')
    }
  }, 1000)
})

promisFour.then((user) => {
  console.log(user);
  return user.username
}).then((username) => {
  console.log(username);
}).catch(function(error){
  console.log(error);
}).finally(() => console.log("the promise is either resolved or rejected"))


const promisFive = new Promise(function(reject, resolve){
  setTimeout(function(){
    let error = false
    if (!error){
      resolve({username: "javascript", password: "1234"})
    } else {
      reject('ERROR: js went wrong')
    }
  }, 1000)
})

async function consumepromisFive(){
  // const response = await promisFive
  // console.log(response);
  try {
    const response = await promisFive
    console.log(response);
  } catch (error){
    console.log(error);
  }
}

consumepromisFive()

// promisFive.then(function(user){
//   console.log(user);
// }).catch(function(username){
//   console.log(username);
// })


// async function getAllUsers(){
//  try {
//    const response = await fetch('https://api.github.com/users/hiteshchoudhary') 
//    const data = await response.json()
//    console.log(data);
//   } catch (error){
//   console.log("E:", error);
//  }
// }

// getAllUsers()


// ********(or)******

fetch('https://api.github.com/users/hiteshchoudhary') 
.then((response) => {
  return response.json()
})
.then((data) => {
  console.log(data);
})
.catch((error) => console.log(error))