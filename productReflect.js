// Product Object//
let product = {
    name: "Laptop",
    price: 50000,
    quantity: 5
};

// Read Operation//
function readProperty(obj, property) {
    let value = Reflect.get(obj, property);

    console.log(`READ: ${property} = ${value}`);

    return value;
}

// Write Operation//
function writeProperty(obj, property, value) {
    console.log(`WRITE: ${property} = ${value}`);

    Reflect.set(obj, property, value);
}

// Reading Properties//
readProperty(product, "name");
readProperty(product, "price");

// Writing Properties
writeProperty(product, "price", 60000);
writeProperty(product, "quantity", 10);

// Final Product Object
console.log("Updated Product:", product);
