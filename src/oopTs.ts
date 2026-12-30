// class IceCream {
//     flavor: string
//     coneSize: "small" | "medium" | "large" = "medium"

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
    public flavor: string = "masala"

    private secretIngredients = "Cardamom"

    reveal() {
        console.log(this.secretIngredients);
    }
}

const c = new Chai();
console.log(c);


// protected means staffdoor entry, similar to private
// but slight loose
// it means any class extending ChaiShop can access
// shopName using methods
class ChaiShop {
    protected shopName = "Chai corner"
}

class Shop extends ChaiShop {
    getName() {
        console.log(this.shopName);
    }
}

const p = new ChaiShop();
// p.shopName = "Hello" not ok

const k = new Shop();
k.getName(); // OK
