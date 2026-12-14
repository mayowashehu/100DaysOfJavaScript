import { productObj } from "./ProductObjectModeling.js";


const storeInventoryObj = {};
function addProduct(name){
    if (Object.keys(storeInventoryObj).includes(name.toLowerCase())){
        return "Product already Exits"
    }

    storeInventoryObj[name.toLowerCase()] = {name, ...productObj};
    return `Product: ${name.toLowerCase()} has been added to the inventory succesfully`;
}

function restockProduct(name, quantity){
    if(!Object.keys(storeInventoryObj).includes(name.toLowerCase())){
        return `${name.toLowerCase()} Product not found!`
    }

       return storeInventoryObj[name.toLowerCase()].updateStockLevels(quantity);

}

function applyDiscount(name, discount){
    if(!Object.keys(storeInventoryObj).includes(name.toLowerCase())){
        return `${name.toLowerCase()} Product not found!`
    }

    return storeInventoryObj[name.toLowerCase()].applyDiscount(discount);
}

function printAllProduct(){
   return storeInventoryObj;
}

// Add Product
addProduct("Zara")
addProduct("Gucci")
addProduct("Ferrari")
addProduct("Fendi")
addProduct("Ferragamo")
addProduct("Louis Vuitton")
addProduct("Louis Vuitton")

//Set price
storeInventoryObj["zara"].price = 230000
storeInventoryObj["gucci"].price = 4000
storeInventoryObj["fendi"].price = 350000
storeInventoryObj["ferragamo"].price = 760000
storeInventoryObj["louis vuitton"].price = 170000
storeInventoryObj["ferrari"].price = 220500

// Restock products 
console.log(restockProduct("Zara", -7))
console.log(restockProduct("Gucci", 7));
console.log(restockProduct("Ferrari", 20));
restockProduct("Fendi", 10);
restockProduct("Ferragamo", 12);
console.log(restockProduct("Loius Vuitton", 29));


// Apply Discount
console.log(applyDiscount("Zara", 50));
console.log(applyDiscount("Gucci", 105));
console.log(applyDiscount("Ferrari", 20));
console.log(applyDiscount("Fendi", 25));
console.log(applyDiscount("Louis vuitton", 90));
console.log(applyDiscount("Ferragamo", 95));

// Print All Product
console.log(printAllProduct())