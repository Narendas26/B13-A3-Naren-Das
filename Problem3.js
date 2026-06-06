//funciton declaration:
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


// //function call:1
let score = finalScore({ right: 67, wrong: 23, skip: 10 });
console.log(score);

// //function call:2
score = finalScore({ right: 80, wrong: 25, skip: 0 });
console.log(score);

// //function call:3
score = finalScore({ right: 50, wrong: 10, skip: 40 });
console.log(score);

// //function call:4
score = finalScore({ right: 30, wrong: 30, skip: 40 });
console.log(score);

// //function call:5
score = finalScore("!@#");
console.log(score);

//function call:6
score = finalScore(["Raj"]);
console.log(score);




