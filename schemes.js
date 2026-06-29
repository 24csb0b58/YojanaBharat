//whenever we search need to know if that scheme exits or not
const allschemes =[...womenSchemes,...farmerSchemes,...studentSchemes];

const searchInput= document.getElementById("searchinput");

const searchResult = document.getElementById("search-result");


function searchScheme(){
    const text=searchInput.value.toLowerCase();

    searchResult.innerHTML="";
    if(text===""){
        return;
    }
    const matchedscheme=allschemes.filter(function(scheme){
        return scheme.name.toLowerCase().includes(text);
    
});

if(matchedscheme.length===0){
    searchResult.innerHTML="<h3> No scheme found</h3>";

    return ;
}
matchedscheme.forEach(function(scheme){
    searchResult.innerHTML += ` <div class="result-card">
        <h3>${scheme.name}</h3>

        <p>${scheme.category}</p>
    </div>`;
    
});
}

searchInput.addEventListener("input", searchScheme);

