// function declaration:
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
            return ture;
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



// function call: 1
let result = gonoVote(["ha", "na", "ha", "na"]);
console.log(result);


// function call: 2
result = gonoVote(["ha", "na", "na"]);
console.log(result);



// function call: 3
result = gonoVote(["ha", "ha", "ha", "na"]);
console.log(result);



// function call: 4
result = gonoVote("ha, na");
console.log(result);



// function call: 5
result = gonoVote(12345);
console.log(result);


// function call:6
result = gonoVote({vote: 'ha', vote: 'na'});
console.log(result);

