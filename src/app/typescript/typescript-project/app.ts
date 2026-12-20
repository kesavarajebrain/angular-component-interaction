let username: string = "John";
let age: number = 30;

function introduce(name: string, age: number): string {
    return `My name is ${name} and I am ${age} years old.`;
}

const result = introduce(username, age);

console.log(result);