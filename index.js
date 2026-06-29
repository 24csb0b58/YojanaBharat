//for butttons to go to diff page
const schbtn = document.querySelector(".primary");
const elibtn = document.querySelector(".secondary");
//even to happen
schbtn.addEventListener("click",function(){
    location.href="schemes.html"; //note this
});
elibtn.addEventListener("click",function(){
    location.href="eligibility.html";
});
// want to add the api of govt scekmes in popular schemes sesction