// Popularly used syntax
const flavors: string[] = ["vanilla", "chocolate", "butter scotch"];
const price: number[] = [10.5, 30, 30.5];

// Less used but still relevant
// const flavors: Array<string> = ["vanilla", "chocolate", "butterscotch"];
// const price: Array<number> = [20, 30, 40.5]; 

type Coffee = {
    name: string,
    price: number
}

const menu: Coffee[] = [
    {
        name: "Cappuchino",
        price: 100
    },
    {
        name: "Espresso",
        price: 200
    }
];


//readonly array
const eatables: readonly string[] = ["pizza", "samosa", "jalebi"];

//2d array declaration
const table: number[][] = [
    [1, 3, 4],
    [2, 6, 8]
];

//tuples
let chaiTuple: [string, number];

chaiTuple = ["Masala", 20]; // order matters

// chaiTuple = [20, "Masala"]  not allowed


//readonly tuples
const location: readonly [number, number] = [24.63, 32.43];

//named tuples
const chaiItems: [name: string, price: number] = ["Masala", 22];

//enums
enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
};

const size = CupSize.LARGE; // restricts user choices in an application

// assiging value to one enum and leaving others is unreliable
// left ones automatically get incremental value assignment
enum Status {
    PENDING = 100,
    SERVED,  //101
    CANCELLED //102
}