"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class IceCream {
    flavor;
    coneSize = "medium";
    constructor(flavor, coneSize) {
        this.flavor = flavor;
        if (coneSize) {
            this.coneSize = coneSize;
        }
        console.log("Object created: ", this);
    }
}
const vanillaCone = new IceCream("vanilla", "small");
vanillaCone.flavor = "banana";
console.log(vanillaCone);
//# sourceMappingURL=oopTs.js.map