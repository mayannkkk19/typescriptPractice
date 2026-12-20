"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
let numericLength = response.length; //forceful type assertion
let bookString = '{"name": "Premchand Stories"}';
let bookObject = (JSON.parse(bookString)); //forceful type assertion
console.log(bookObject.name);
let username = document.getElementById('username'); //forceful type assertion
// try {
// } catch (error: any) {
//     console.log(error.messsage);
// }
// Here we cannot always be sure if error will have a "message" property, 
// not a good method to alwasy log errors like this.
/* Here, we are checking if the error is an instance of Error class,
   * which is a predefined class and confirms "message" property.
   * Then we log error object if it is not. */
try {
    console.log(1, 2);
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
    console.log("Error:", error);
}
//# sourceMappingURL=moreTypes.js.map