// ================= GET HTML ELEMENTS =================

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const subjectInput = document.getElementById("subject");

const messageInput = document.getElementById("message");

const feedbackInput = document.getElementById("feedback");

const successMessage = document.getElementById("successMessage");

const charCount = document.getElementById("charCount");


// ================= CHARACTER COUNTER =================

feedbackInput.addEventListener("input", function(){

    charCount.innerHTML =
    feedbackInput.value.length + " / 300";

});


// ================= FORM SUBMIT =================

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    // Empty fields check

    if(

        nameInput.value.trim()==="" ||

        emailInput.value.trim()==="" ||

        subjectInput.value.trim()==="" ||

        messageInput.value.trim()==="" ||

        feedbackInput.value.trim()===""

    ){

        successMessage.innerHTML =
        " Please fill all the fields.";

        successMessage.style.color = "red";

        return;

    }


    // Email Validation

    if(!emailInput.value.includes("@")){

        successMessage.innerHTML =
        " Please enter a valid email address.";

        successMessage.style.color = "red";

        return;

    }


    // Success Message

    successMessage.innerHTML =
    " Thank you! Your query has been submitted successfully.";

    successMessage.style.color = "green";


    // Reset Form

    contactForm.reset();

    charCount.innerHTML = "0 / 300";

});