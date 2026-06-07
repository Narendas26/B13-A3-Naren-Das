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


function validOtp(otp) {
    if(typeof(otp) !== 'string'){
        return 'Invalid';
    }
    else{
        if(otp.startsWith("ph-") && otp.length == 8){
            return true;
        }
        else{
            return false;
        }
    }
}


function finalScore (omr) {
    let total = omr.right + omr.wrong + omr.skip;
    if(typeof(omr) !== 'object' || total > 100 || Array.isArray(omr)){
        return 'Invalid';
    }
    else{
        let number = (omr.right*1) - (omr.wrong*0.5);
        number = Math.round(number);
        return number;
    }
}


function gonoVote(array) {
    if(typeof(array) === 'object' && Array.isArray(array)){
        let y = 0, n = 0;
        for(let element of array){
            if(element === 'ha'){
                y++;
            }
            else{
                n++;
            }
        }
        if(y > n){
            return true;
        }
        else if(n > y){
            return false;
        }
        else{
            return 'equal';
        }
    }
    else{
        return 'Invalid';
    }
}


function  analyzeText(str) {
    if(typeof(str) !== 'string' || str.length === 0){
        return 'Invalid';
    }
    else{
        
        let splitedWords = str.split(" ");

        
        let largeWord = splitedWords[0];
        for(let word of splitedWords){
            if(largeWord.length < word.length){
                largeWord = word;
            }
        }

        
        let fullString = splitedWords.join("");
        let tokenSize = fullString.length;

        return {longwords:largeWord, token:tokenSize};
    }
}