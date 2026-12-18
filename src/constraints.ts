// use constraints to add rules or limitations to generics
// use case of generics functions or interfaces any type can be passed as a parameter to the function or interface, but we can use constraints to limit the types that can be passed
function printLength <T extends {length: number}>(data: T) {
    console.log("checking length" ,data.length);
}
printLength("Hello Developers");
printLength([1, 2, 3, 4, 5]);


// using constraints with interfaces
interface Lengthwise {
    length: number;
}
function logLength<T extends Lengthwise>(item: T) {
    return item.length;
}
const result = logLength({length: 101, name: "John Doe", age: 40}); // valid because the object has a length property
console.log("Length of the item is: ", result);