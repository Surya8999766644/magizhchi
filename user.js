let user = {
    first name : "surya",
    last name : "vighnesh",
    email : " surya@gmail.com"

};
let fullName = user.firstName + " " + user.lastName;
let upperName = fullName.toUpperCase();



let domain = user.email.split("@")[1];
let profile = "Name: " + upperName + "\nEmail Domain: " + domain;

console.log(profile);


  
