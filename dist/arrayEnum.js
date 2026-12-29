"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Popularly used syntax
const flavors = ["vanilla", "chocolate", "butter scotch"];
const price = [10.5, 30, 30.5];
const menu = [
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
const eatables = ["pizza", "samosa", "jalebi"];
//2d array declaration
const table = [
    [1, 3, 4],
    [2, 6, 8]
];
//tuples
let chaiTuple;
chaiTuple = ["Masala", 20]; // order matters
// chaiTuple = [20, "Masala"]  not allowed
//readonly tuples
const location = [24.63, 32.43];
//named tuples
const chaiItems = ["Masala", 22];
//enums
var CupSize;
(function (CupSize) {
    CupSize[CupSize["SMALL"] = 0] = "SMALL";
    CupSize[CupSize["MEDIUM"] = 1] = "MEDIUM";
    CupSize[CupSize["LARGE"] = 2] = "LARGE";
})(CupSize || (CupSize = {}));
;
const size = CupSize.LARGE; // restricts user choices in an application
// assiging value to one enum and leaving others is unreliable
// left ones automatically get incremental value assignment
var Status;
(function (Status) {
    Status[Status["PENDING"] = 100] = "PENDING";
    Status[Status["SERVED"] = 101] = "SERVED";
    Status[Status["CANCELLED"] = 102] = "CANCELLED"; //102
})(Status || (Status = {}));
//# sourceMappingURL=arrayEnum.js.map