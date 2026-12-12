function setUsername(username){
  // complex DB calls
  this.username = username
}

function createUser(username, email, password){
  setUsername.call(this, username) // call referance hold krne k liye hota h ,,,,,,   y yha this dusra h 

  this.email = email
  this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);
