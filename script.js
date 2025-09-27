var a = prompt("write word to check a palindrome word" )
var b = ""
for (let i = a.length - 1; i >= 0 ;i--) {
   b += a[i];
}
 


if (a === b) {
    alert(a + " is a palindrome word")
}else{
    alert(a + " is not a palindrome word")
}

