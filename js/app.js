const words = ['Mango', 'Poly', 'Ajax']
function logItems(array) {
    // const argArray = Array.from(arguments)
    for (let i = 0; i < array.length; i++) {
       console.log(`${i + 1} - ${array[i]}`);
    }
    return;
}

function calculateEngravingPrice(message, pricePerWord) {
    const words = message.split(" ")
    return words.length * pricePerWord;
}

function findLongestWord(string) {
    const strings = string.split(" ")
    let longestWord = "";
    for (let i = 0; i < strings.length; i++)
        if (longestWord.length < strings[i].length) {
            longestWord = strings[i]; 
        }
    console.log(longestWord)
}

function formatString(string) {
    if (string.length < 40) {
        return string;
    } else {
        return string.slice(0, 40) + "...";
    }
}

function checkForSpam(message) {
    const formatedMessege = message.toLowerCase();
    return formatedMessege.includes("spam") || formatedMessege.includes("sale")
}

let input;
const numbers = [];
let total = 0;

do {
    input = prompt("Введіть число:")
    const number = Number(input);
    
    if (number === NaN) {
        alert("Було введено не число, попробуйте ще раз");
        continue;
    }
     numbers.push(number)

    if (numbers.length > 0) {
        for (let num of numbers)
        total += num
    }
} while (input != null);
console.log(`Загальна сума чисел дорівнює ${total}`);