// function declaration:
function newPrice(currentPrice , discount ) {
    if(typeof(currentPrice) !== 'number' || typeof(discount) !== 'number' || (discount < 0) || (discount > 100)){
        return 'Invalid';
    }
    else{
        let discountAmount = (currentPrice * discount) / 100;
        let discountedPrice = currentPrice - discountAmount;
        return discountedPrice.toFixed(3);
    }
}


// function call: 1
let updatePrice = newPrice(1500, 20);
console.log(updatePrice);

// function call: 2
updatePrice = newPrice(2000, 15);
console.log(updatePrice);

// function call: 3
updatePrice = newPrice(1200, 7);
console.log(updatePrice);

// function call: 4
updatePrice = newPrice("1000", 10);
console.log(updatePrice);

// function call: 5
updatePrice = newPrice(2000, 17.17);
console.log(updatePrice);

// function call: 6
updatePrice = newPrice(500, "5");
console.log(updatePrice);

// function call: 7
updatePrice = newPrice(undefined, 105);
console.log(updatePrice);

j

