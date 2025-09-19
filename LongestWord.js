function longestWord(sentence) {
  let words = sentence.split(" ");
  let biggest = words[0];
  for (let word of words) {
    if (word.length > biggest.length) {
      biggest = word;
    }
  }
  return biggest;
}
console.log(longestWord("My name is Sowndhaar"));