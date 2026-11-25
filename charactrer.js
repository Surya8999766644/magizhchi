
let sentence = "Hello  Welcome To JavaScript";

 Total Characters
let characters = sentence.length;

 Total Words
let words = sentence.trim().split(/\s+/).length;

Lowercase
let lowercase = sentence.toLowerCase();

Create Object
let result = {
    totalCharacters: characters,
    totalWords: words,
    lowercaseSentence: lowercase
};

console.log(result);
