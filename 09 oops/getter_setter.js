class User {
  constructor(email, password){
    this.email = email;
    this.password = password
  }

  get email(){
    return this._email.toUpperCase()
  }

  set email(value){
    this._email = value
  }

  // getter kiya h to setter bhi use krna hi hoga 
  get password(){
    return `${this._password}ram`.toUpperCase()
  }

  set password(value){
    this._password = value
  }
}

const amit = new User("amit@gmail.com", "atoz")
console.log(amit.email);
console.log(amit.password);

