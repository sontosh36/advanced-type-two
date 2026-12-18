// generics functions and interfaces

// without generics
function printString(value: string): void {
    console.log(value);
}
function printNumber(value: number): void {
    console.log(value);
}

// with generics for better code reusability
function printValue <T>(value: T): void {
    console.log(value);
}
//printValue<Number>("Hello typescript");  argument of type "string" is not assignable to parameter of type "Number"
printValue<string>("hello typescript");
printValue<number>(100);

// interface with generics
interface ApiResponse<T> {
    success: boolean;
    data: T;
}
const responseString: ApiResponse<{name: string}> ={
    success: true,
    data: {name: "John Doe"}
}
const responseNumber: ApiResponse<number> = {
    success: false,
    data: 404
}