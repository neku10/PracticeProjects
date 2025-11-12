const input = document.getElementById("input")
function checkPalindrome(){
    let backwardsText = input.value.split("").reverse().join("")
    if(input.value===backwardsText){
        alert("It is a palindrome")
    }else{
        alert("It is not a palindrome")
    }
    input.value = ""
}