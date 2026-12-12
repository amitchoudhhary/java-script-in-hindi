// let myName = "raman     "
// let myPlace = "indore"

// console.log(myName.trueLength);

let myHeros = ["thor", "spiderman"]

let heroPower = {
  thor: "hammer",
  spiderman: "sling",

  getSpiderPower: function(){
    console.log(`Spidy power is ${this.spiderman}`);
  }
} 

Object.prototype.amit = function(){
  console.log(`amit is present in all object`);
}

Array.prototype.heyAmit = function(){
  console.log(`Amit says hello`);
}

// heroPower.amit()
// myHeros.amit()
// myHeros.heyAmit()


// inheritamce

const User = {
  name: "ram",
  email: "ram@gmail.com"
}

const Teacher = {
  makeVideo: true
}

const TeacherSupport = {
  isAvailable: false
}

const TASupport = {
  makeAssignment: 'JS assignment',
  fullTime: true,
  __proto__: TeacherSupport 
}

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeacherSupport, Teacher)

let anotherUsername = "ChaiAurCode    "

String.prototype.trueLength = function(){
  console.log(`${this}`);
  console.log(`true length is: ${this.trim().length}`);
  
}

anotherUsername.trueLength()
"amit".trueLength()
"iceTea".trueLength()