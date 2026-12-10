const user = {
  username: "hitesh",
  loginCount: 8,
  signedIn: true,
  
  getUserDetails: function(){
    //console.log("Got user details from database");
    // console.log(`Username: ${this.username}`);
    console.log(this);
  }
  
}

//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);

// // constructor function
// const promiseOne = new Promise()
// // new keyword is a constructor function ye new keyword new constant banane m kam aata h

function User(username, loginCount, isLoggedIn){
  this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this
}

const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)
console.log(userOne.constructor);
//console.log(userTwo);