// call()
const person = { name: "orko" };

function greet(a, b) {
  console.log(a + " " + this.name + b);
}

greet.call(person, "Hello", "!")

// apply()
greet.apply(person, ["hi", "!"])


// bind()
const greetEhasun = greet.bind(person, "Hey");
greetEhasun("?");


/* question : 2 */
let a = { value: 10 };
let b = a;
b.value = 50;

console.log(a.value);
console.log(b.value);

