 let btn = document.getElementById("btn")
btn.addEventListener("click", function(){
    let body = document.getElementById("body");
    if(body.style.background === "black"){
//   body.innerHTML = "darkmode"
body.style.background ="white"
    }else{
 //body.innerHTML = "lightmode"
 body.style.background ="black"
    }

})