var popup=document.querySelector(".popup")
var addnew=document.getElementById("add-new")
var smallcontainer=document.querySelector(".small-container")
addnew.addEventListener("click",function()
{
    popup.style.display="block"
    smallcontainer.style.display="block"
})


var cancelbutton=document.getElementById("cancel-button")


cancelbutton.addEventListener("click",function(){
    popup.style.display="none"
    smallcontainer.style.display="none"

})
var allcontainer=document.querySelector(".container")
var addbutton=document.getElementById("add-button")
var inputtitle=document.getElementById("input-title")
var inputauthor=document.getElementById("input-author")
var textarea=document.getElementById("text-area")

addbutton.addEventListener("click",function(){
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=` <h5>${inputtitle.value}</h5>
    <h4>${inputauthor.value}</h4>
    <p>${textarea.value}</p>
    <button onclick="deletee(event)">Delete</button>`


    allcontainer.append(div)
        popup.style.display="none"
    smallcontainer.style.display="none"
    
    inputauthor.value=""
    inputtitle.value=""
    textarea.value=""


})


function deletee(event){
    event.target.parentElement.remove()

}

var con = document.querySelectorAll(".book-container")
var doll=document.querySelector("#alldelete")


doll.addEventListener("click", function(event){
    con.forEach(function(element){
        element.remove();
    });

});
