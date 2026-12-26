// we can add types to the function parameters, 
// also we can define the return type of the functions
// before hand so that we are less prone to the errors...

function makeChai(type: string, cups: number): void {
    console.log(`Making ${type} chai ${cups} cups.`);
}

makeChai("masala", 3);