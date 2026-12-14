export const productObj = {
   stock: 0,
   price: 0.0,
   applyDiscount: function(discount){
    if(discount > 100){
        return "Discount cannot bemore than 100"
    }else{
    return this.price-= this.price * (discount/100)
    }
    },
   updateStockLevels : function(quantity){
    if (this.stock + quantity < 0){
        return "Not enough stock quantity";
    }else{
        this.stock+=quantity;
        return this.stock;
    }
   }
}

// console.log(productObj);
// console.log(productObj.stock);
// console.log(productObj.applyDiscount(50));
// console.log(productObj.updateStockLevels(30));
// console.log(productObj);
