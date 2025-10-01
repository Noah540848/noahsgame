let numberToGues = Math.round(Math.random() * 100);
let tries = 0;

function guessTheNumber() {    
    tries = tries + 1;
    displayTries.innerHTML = 'Versuche: ' + tries;

     if(numberToGues == myNumber.value) {
        headline.innerHTML = 'Du hast gewonnen!!!';
    }

    if(numberToGues > myNumber.value) {
        headline.innerHTML = 'Die Zahl ist größer!';
    }

    if(numberToGues < myNumber.value) {
        headline.innerHTML = 'Die Zahl ist kleiner!';
    }
    myNumber.value = '';
}