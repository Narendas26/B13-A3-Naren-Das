// fucntion declaration:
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


// function call:1
let result = validOtp("ph-10985");
console.log(result);

// function call:2
result = validOtp("ph-1234");
console.log(result);

// function call:3
result = validOtp("abc-12345");
console.log(result);

// function call:4
result = validOtp(["ph-10985"]);
console.log(result);

// function call:5
result = validOtp(12345678);
console.log(result);

// function call:6
result = validOtp({name: 'Arijit', age:50});
console.log(result);
