const user = {
  username: "ram",
  price: 999,

  welcomeMessage: function(){
    console.log(`${this.username}, welcome to website`);
    console.log(this);
    
  }

}

// user.welcomeMessage()
// user.username =  "shyam"
// user.welcomeMessage()
// console.log(this);

// const chai = function(){
//   let username = "raman"
//   console.log(this.username);
// }
// ++++++++++(or)+++++++++
// *******(yaha p sb undefined show karenge)**********

const chai = () => {
  let username = "raman"
  console.log(this.username);
}

// chai()


// basic arrow function++++++
// const addTwo = (num1, num2) => {
//   return num1 + num2 
// }

// or y h implecet return wala function
// const addTwo = (num1, num2) => num1 + num2 

// +++++or+++++++
// agar num1 + num2 ko agar perentichise () m agar wrape kiya to return ki likne ki jarurat nhi h or {} curlicasis m likha jo return likhne ki jarurat h 

// const addTwo = (num1, num2) => (num1 + num2) 

// y galat tarika h code likhne ka 
// const addTwo = (num1, num2) => (username: "raman")

// y wala sahi tarika h likhne ka
const addTwo = (num1, num2) => ({username: "raman"})


console.log(addTwo(3,4));

