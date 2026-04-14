// Screen ko pakadne ke liye variable banaya
const display = document.getElementById('display');

// Jo bhi button click hoga, wo screen pe likh jayega
function addToDisplay(value) {
    display.value += value;
}

// Clear button dabane pe sab saaf!
function clearScreen() {
    display.value = "";
}

// Ye main logic hai calculation ka
function calculate() {
    try {
        // eval() apne aap math solve kar deta hai, bahut easy hai
        display.value = eval(display.value);
    } catch (err) {
        // Agar kuch galat type kiya to Error dikhayega
        display.value = "Error";
    }
}