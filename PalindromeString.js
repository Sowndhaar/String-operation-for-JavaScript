function Palindrome(str) {
  str = str.toLowerCase();
  let reverse = str.split("").reverse().join("");
  if (str === reverse) {
    return true;
  } else {
    return false;
  }
}
console.log(Palindrome("mam"));
console.log(Palindrome("hello"));