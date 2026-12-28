"use strict";
// we can add types to the function parameters, 
// also we can define the return type of the functions
// before hand so that we are less prone to the errors...
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(type, cups) {
    console.log(`Making ${type} chai ${cups} cups.`);
}
makeChai("masala", 3);
function createSandwich(order) {
    console.log("Creating sandwich...");
}
createSandwich({ type: "tandoori", pieces: 2, breadSize: "small" });
//# sourceMappingURL=functionTs.js.map