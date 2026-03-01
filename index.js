const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
const charactersWithoutSymbols = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const charactersWithoutNumbers = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?",
"/"];
const charactersOnly = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
let password1El=document.getElementById("password1");
let password2El=document.getElementById("password2");
let symbolsBtnEl=document.getElementById("symbolsbtn");
let numbersBtnEl=document.getElementById("numbersbtn");
let lengthInputEl=document.getElementById("length");
let symbols = true;
let numbers = true;
function toggleSymbols() {
    symbols = !symbols;
    symbolsBtnEl.textContent = symbols ? "Symbols: On" : "Symbols: Off";
    if (symbols === true){
        symbolsBtnEl.style.backgroundColor = "#09db06ff";
    }else{
        symbolsBtnEl.style.backgroundColor = "#cc0101ff";
    }
}
function toggleNumbers() {
    numbers = !numbers;
    numbersBtnEl.textContent = numbers ? "Numbers: On" : "Numbers: Off";
    if (numbers === true){
        numbersBtnEl.style.backgroundColor = "#09db06ff";
    }else{
        numbersBtnEl.style.backgroundColor = "#cc0101ff";
    }
}

function generatePassword() {
    let password1="";
    let password2="";
    if (symbols === true && numbers === true) {
        for (let i=0; i<lengthInputEl.value; i++) {
            let randomIndex1=Math.floor(Math.random()*characters.length);
            let randomIndex2=Math.floor(Math.random()*characters.length);
            password1+=characters[randomIndex1];
            password2+=characters[randomIndex2];
        }
    } else if (symbols === false && numbers === true) {
        for (let i=0; i<lengthInputEl.value; i++) {
            let randomIndex1=Math.floor(Math.random()*charactersWithoutSymbols.length);
            let randomIndex2=Math.floor(Math.random()*charactersWithoutSymbols.length);
            password1+=charactersWithoutSymbols[randomIndex1];
            password2+=charactersWithoutSymbols[randomIndex2];
        }
    } else if (symbols === true && numbers === false) {
        for (let i=0; i<lengthInputEl.value; i++) {
            let randomIndex1=Math.floor(Math.random()*charactersWithoutNumbers.length);
            let randomIndex2=Math.floor(Math.random()*charactersWithoutNumbers.length);
            password1+=charactersWithoutNumbers[randomIndex1];
            password2+=charactersWithoutNumbers[randomIndex2];
        }
    } else {
        for (let i=0; i<lengthInputEl.value; i++) {
            let randomIndex1=Math.floor(Math.random()*charactersOnly.length);
            let randomIndex2=Math.floor(Math.random()*charactersOnly.length);
            password1+=charactersOnly[randomIndex1];
            password2+=charactersOnly[randomIndex2];
        }
    }
    password1El.textContent=password1;
    password2El.textContent=password2;
}
function copyPassword(password) {
    navigator.clipboard.writeText(password).then(function() {
        alert("Password copied to clipboard!");
    }, function(err) {
        console.error("Could not copy text: ", err);
    });
}