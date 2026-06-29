// ===================== DATA =====================

const allSchemes = [
    ...womenSchemes,
    ...farmerSchemes,
    ...studentSchemes
];

// ===================== HTML ELEMENTS =====================

const categorySelect = document.getElementById("categorySelect");
const schemeSelect = document.getElementById("schemeSelect");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");
const step5 = document.getElementById("step5");

const next1 = document.getElementById("next1");
const next2 = document.getElementById("next2");
const prev1 = document.getElementById("prev1");
const prev2 = document.getElementById("prev2");

const checkBtn = document.getElementById("checkBtn");

const questionContainer = document.getElementById("questionContainer");

const resultHeading = document.getElementById("resultHeading");
const resultMessage = document.getElementById("resultMessage");
const documentList = document.getElementById("documentList");

const progressBar = document.getElementById("progressBar");

// ===================== VARIABLES =====================

let selectedScheme;

// ===================== STEP FUNCTIONS =====================

function showStep(step){

    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");
    step4.classList.remove("active");
    step5.classList.remove("active");

    step.classList.add("active");

}

//step2
next1.addEventListener("click",function(){

    const category = categorySelect.value;

    if(category==""){

        alert("Please select a category");

        return;

    }

    schemeSelect.innerHTML =
    "<option value=''>Select Scheme</option>";

    const filtered = allSchemes.filter(function(scheme){

        return scheme.category===category;

    });

    filtered.forEach(function(scheme){

        schemeSelect.innerHTML +=
        `<option value="${scheme.id}">
            ${scheme.name}
        </option>`;

    });

    progressBar.style.width="40%";

    showStep(step2);

});

prev1.addEventListener("click",function(){

    progressBar.style.width="20%";

    showStep(step1);

});

//step 3
next2.addEventListener("click",function(){

    const id = Number(schemeSelect.value);

    if(!id){

        alert("Please select a scheme");

        return;

    }

    selectedScheme = allSchemes.find(function(scheme){

        return scheme.id===id;

    });

    questionContainer.innerHTML="";

    selectedScheme.eligibilityQuestions.forEach(function(q,index){

        if(q.type==="boolean"){

            questionContainer.innerHTML += `

            <div>

                <p>${index+1}. ${q.question}</p>

                <label>

                    <input
                    type="radio"
                    name="${q.id}"
                    value="true">

                    Yes

                </label>

                <label>

                    <input
                    type="radio"
                    name="${q.id}"
                    value="false">

                    No

                </label>

            </div>

            <br>

            `;

        }

        else{

            questionContainer.innerHTML += `

            <div>

                <p>${index+1}. ${q.question}</p>

                <input
                type="number"
                id="${q.id}">

            </div>

            <br>

            `;

        }

    });

    progressBar.style.width="60%";

    showStep(step3);

});

prev2.addEventListener("click",function(){

    progressBar.style.width="40%";

    showStep(step2);

});

checkBtn.addEventListener("click",function(){

    let eligible = true;

    selectedScheme.eligibilityQuestions.forEach(function(q){

        if(q.type==="boolean"){

            const selected =
            document.querySelector(
                `input[name="${q.id}"]:checked`
            );

            if(!selected){

                eligible=false;

                return;

            }

            const value =
            selected.value==="true";

            if(value!==q.requiredValue){

                eligible=false;

            }

        }

        else{

            const value =
            Number(document.getElementById(q.id).value);

            if(q.operator==="<"){

                if(!(value<q.requiredValue))
                    eligible=false;

            }

            else if(q.operator===">="){

                if(!(value>=q.requiredValue))
                    eligible=false;

            }

            else if(q.operator==="<="){

                if(!(value<=q.requiredValue))
                    eligible=false;

            }

        }

    });

    progressBar.style.width="80%";

    showStep(step4);

    setTimeout(function(){

        progressBar.style.width="100%";

        showStep(step5);

        if(eligible){

            resultHeading.innerHTML =
            "🎉 Congratulations!";

            resultMessage.innerHTML =
            "You are eligible for this scheme.";

        }

        else{

            resultHeading.innerHTML =
            "❌ Sorry";

            resultMessage.innerHTML =
            "You are not eligible for this scheme.";

        }

        documentList.innerHTML="";

        selectedScheme.documents.forEach(function(doc){

            documentList.innerHTML +=
            `<li>${doc}</li>`;

        });

    },2000);

});