// Array of Objects (like JSON data)
let users = [
  { name: "Rajneesh", age: 22, city: "Pune" },
  { name: "Aarav", age: 25, city: "Mumbai" },
  { name: "Riya", age: 21, city: "Delhi" }
];

// Print full array
console.log(users);

// Print only first user name
console.log(users[0].name);

// Loop through all users
for(let i = 0; i < users.length; i++) {
  console.log("User:", users[i].name + " from " + users[i].city);
}
// Filter Example -> find users age > 21
let adults = users.filter(function(user){
  return user.age > 21;
});
console.log("Adults:", adults);


// Map Example -> only names list
let names = users.map(function(user){
  return user.name;
});
console.log("Names:", names);


// Reduce Example -> total age
let totalAge = users.reduce(function(sum, user){
  return sum + user.age;
}, 0);
console.log("Total Age:", totalAge);
let students = [
  { name: "Raj", marks: 85 },
  { name: "Neha", marks: 72 },
  { name: "Aman", marks: 56 },
  { name: "Kiran", marks: 91 },
  { name: "Sofia", marks: 40 }
];
let topperStudents = students.filter(s => s.marks > 70);
console.log("Top Students:", topperStudents);
let marksArray = students.map(s => s.marks);
console.log("Marks List:", marksArray);
let totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
let average = totalMarks / students.length;
console.log("Average Marks:", average);
// Block 4 - Fetch API GET request
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    console.log("API Users:", data);

    // print only names
    let apiNames = data.map(user => user.name);
    console.log("API user names:", apiNames);
  })
  .catch(err => console.log("Error:", err));
