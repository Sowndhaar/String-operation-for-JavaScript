function reverseString(str) {
  let letter = str.split("");
  let reversedLetter = letter.reverse();
  let finalWord = reversedLetter.join("");
  return finalWord;
}
console.log(reverseString("hello"));
