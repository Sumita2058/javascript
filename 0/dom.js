//console.log(window.document)

//selection method
//a.getElementById

// let headinginfo = document.getElementById("heading");
// console.log(headinginfo);
// headinginfo.innerText = "<p> biodata:</p>"
// headinginfo.innerHTML = "<p> biodata:</p>";

// let headinginfos = document.getElementsByClassName("headingone");
//console.log(headinginfos[1])
// headinginfos[0].innerText = "hello headingtwo";

let headinginfo = document.getElementsByTagName("h1");
console.log(headinginfo)
headinginfo[0].innerText = "hello there"
