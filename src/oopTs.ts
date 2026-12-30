class IceCream {
    flavor: string
    coneSize: "small" | "medium" | "large" = "medium"

    constructor(flavor: string, coneSize?:  "small" | "medium" | "large") {
        this.flavor = flavor;
        if(coneSize) {
            this.coneSize = coneSize;
        }
        console.log("Object created: ", this);
    }
}

const vanillaCone = new IceCream("vanilla", "small");
vanillaCone.flavor = "banana";
console.log(vanillaCone);
