let response: any = "42";

let numericLength: number = (response as string).length; //forceful type assertion

type Book = {
    name: string;
};

let bookString = '{"name": "Premchand Stories"}';

let bookObject = (JSON.parse(bookString)) as Book;  //forceful type assertion

console.log(bookObject.name);

let username = document.getElementById('username') as HTMLInputElement; //forceful type assertion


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
    console.log(1,2);
} catch (error) {
    if(error instanceof Error) {
        console.log(error.message);
    }
    console.log("Error:", error);
}