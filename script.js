let myString = 'javascript';
let upperString = myString.charAt(0).toUpperCase() + myString.slice(1);

console.log(upperString);

//! First Letter of all word to Uppercase

let myStr = "JavaScript is a powerful language.";

function allWordUpperCase (str){
    const words = myStr.split(' ');

    let capitalizedWords = [];

    for (let i=0; i<words.length; i++){
        const word = words[i];
        

        if (word.length>0){
            let firstLetter = word[0].toUpperCase();

            let lastPart = word.slice(1).toLowerCase();
            const newWord = firstLetter + lastPart;
            capitalizedWords.push(newWord);
        }
    }
console.log(capitalizedWords);
    const result = capitalizedWords.join(' ');
    return result
    
}
let finalWord= allWordUpperCase(myStr);
console.log(finalWord);



