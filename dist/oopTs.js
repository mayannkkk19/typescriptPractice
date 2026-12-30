"use strict";
// class IceCream {
//     flavor: string
//     coneSize: "small" | "medium" | "large" = "medium"
Object.defineProperty(exports, "__esModule", { value: true });
//     constructor(flavor: string, coneSize?:  "small" | "medium" | "large") {
//         this.flavor = flavor;
//         if(coneSize) {
//             this.coneSize = coneSize;
//         }
//         console.log("Object created: ", this);
//     }
// }
// const vanillaCone = new IceCream("vanilla", "small");
// vanillaCone.flavor = "banana";
// console.log(vanillaCone);
// it is recommended to use access modifiers while creating 
// classes in typescript (also present in vanilla js)
// here in this class, we cannot directly access secretIngredients
// using c.secretIngredients. Instead, we use the method reveal()
// in order to access secretIngredients
class Chai {
    flavor = "masala";
    secretIngredients = "Cardamom";
    reveal() {
        console.log(this.secretIngredients);
    }
}
const c = new Chai();
console.log(c);
//# sourceMappingURL=oopTs.js.map