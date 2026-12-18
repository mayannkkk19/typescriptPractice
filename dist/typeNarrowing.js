"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet(name) {
    if (name === "string") {
        return `Hello ${name}`;
    }
    return `Hello User N`;
}
function serveChai(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default masala chai`;
}
function orderJuiceOfSize(size) {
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
function serve(chai) {
    if (chai.type === "masala") {
        return `Serving ${chai.type} chai with spice level ${chai.spiceLevel}`;
    }
    if (chai.type === "ginger") {
        return `Serving ${chai.type} chai with ginger amount ${chai.gingerAmount}`;
    }
    if (chai.type === "elaichi") {
        return `Serving ${chai.type} chai with ${chai.elaichiAmount} elaichi(s)`;
    }
    return `Serving cutting chai.`;
}
serve({ type: "masala", spiceLevel: 5 });
//# sourceMappingURL=typeNarrowing.js.map