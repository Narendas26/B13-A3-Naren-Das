// function declartion:
function  analyzeText(str) {
    if(typeof(str) !== 'string' || str.length === 0){
        return 'Invalid';
    }
    else{
        // split into array:
        let splitedWords = str.split(" ");

        // search large word:
        let largeWord = splitedWords[0];
        for(let word of splitedWords){
            if(largeWord.length < word.length){
                largeWord = word;
            }
        }

        //return result:
        let fullString = splitedWords.join("");
        let tokenSize = fullString.length;

        return {longwords:largeWord, token:tokenSize};
    }
}


// function call: 1
let obj = analyzeText("I am a little honest person");
console.log(obj);

// // function call: 2
obj = analyzeText("Hello world");
console.log(obj);

// // function call: 3
obj = analyzeText("Keep coding keep shining");
console.log(obj);

// // function call: 4
obj = analyzeText(12345);
console.log(obj);

// function call: 5
obj = analyzeText("Programming is fun");
console.log(obj);

// function call: 6
obj = analyzeText("A quick brown fox");
console.log(obj);

//function call: 7
obj = analyzeText("");
console.log(obj);

// function call: 8
obj = analyzeText(50);
console.log(obj);

//function call: 9
obj = analyzeText(["A Quick Brown fox"]);
console.log(obj);

//function call: 10
obj = analyzeText(undefined);
console.log(obj);

//function call: 11
obj = analyzeText(null);
console.log(obj);

// function call: 12
obj = analyzeText(NaN);
console.log(obj);

//function call: 13
obj = analyzeText({text: 'A Quick Brown Fox'});
console.log(obj);