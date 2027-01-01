function greet(name: string) {
    if (name === "string") {
        return `Hello ${name}`;
    }
    return `Hello User N`;
}

function serveChai(msg?: string) {
    if (msg) {
        return `Serving ${msg}`;
    }

    return `Serving default masala chai`;
}

function orderJuiceOfSize(size: "small" | "medium" | "large" | number) {
    // it is mandatory to conditional check for types
    // when using user defined type checking
    // of variables

    if (size === "small") {
        return `Juice will be served in 100ml glass`;
    }
    if (size === "medium") {
        return `Juice will be served in 500ml glass`;
    }
    if (size === "large") {
        return `Juice will be served in 1L glass`;
    }

    return `Serving juice in ${size} glasses of 100ml size`;
}

// type keyword
// defines alias for type checking, 

type MasalaChai = { type: "masala", spiceLevel: number };
type GingerChai = { type: "ginger", gingerAmount: number };
type ElaichiChai = { type: "elaichi", elaichiAmount: number };

type Chai = MasalaChai | GingerChai | ElaichiChai;

// function serve(chai: Chai)  {
//     if(chai.type === "masala") {
//         return `Serving ${chai.type} chai with spice level ${chai.spiceLevel}`;
//     }
//     if(chai.type === "ginger") {
//         return `Serving ${chai.type} chai with ginger amount ${chai.gingerAmount}`;
//     }
//     if(chai.type === "elaichi") {
//         return `Serving ${chai.type} chai with ${chai.elaichiAmount} elaichi(s)`;
//     }

//     return `Serving cutting chai.`;
// }

// console.log(serve({type: "masala", spiceLevel: 5}))

/* This typechecking is very specific 
    * and is often used in production codebases,
    * the function below is similar to function above in terms of type checking */
function brew(item: Chai) {
    if ("spiceLevel" in item) return `Serving ${item.type} chai with spice level ${item.spiceLevel}`;
    if ("elaichiAmount" in item) return `Serving ${item.type} chai with ${item.elaichiAmount} elaichi(s)`;
    if ("gingerAmount" in item) return `Serving ${item.type} chai with ginger amount ${item.gingerAmount}`;
}

console.log(brew({ type: "ginger", gingerAmount: 5 }));