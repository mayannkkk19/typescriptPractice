// we can add types to the function parameters, 
// also we can define the return type of the functions
// before hand so that we are less prone to the errors...

function makeChai(type: string, cups: number): void {
    console.log(`Making ${type} chai ${cups} cups.`);
}

// makeChai("masala", 3);

function createSandwich (order: {
    type: string,
    pieces: number, 
    breadSize: "small" | "large"
}): void {
    console.log("Creating sandwich...");
}

// createSandwich({type: "tandoori", pieces: 2, breadSize:"small"});


// optional and default parameters
//
// here, we have given an optional parameter in getInfoOptional
// named type, it requires using a conditional statement to
// get desired result
function getInfoOptional (type?: string) {
    if (type) {
        console.log(`Getting info of type: ${type}`);    
    } else {
        console.log("Getting info of type: Tech");
    }
}

getInfoOptional("Car"); // Getting info of type: Car
getInfoOptional();  // Getting info of type Tech


// here, we have given a default parameter to getInfo
// if no argument is passed into function calling,
// it will simply fallback to "Tea", not much used in production.
function getInfo (type: string = "Tea") {
    console.log(`Getting info of type: ${type}`);
}

getInfo(); // Getting info of type: Tea
getInfo("Coffee"); // Getting info of type: Coffee