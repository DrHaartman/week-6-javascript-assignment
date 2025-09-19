//selection of elements
const header = document.getElementById("header")
const footer = document.getElementById("footer")
const btn = document.getElementById("btn")
const body = document.getElementById("body")
const link = document.getElementById("a")
const h4 = document.getElementById("h4")
const  passError= document.getElementById("error2")
const form = document.getElementById("form")
const pass = document.getElementById("password")


//manipulation
header.style.backgroundColor ='darkgreen'
header.style.margin = '50px'
body.style.backgroundColor = 'white'
body.style.margin = '50px'
btn.onclick= function (){
    alert ('Welcome back!');
};
//Events attributes.
link.onmouseover = function () {
    link.style.color= "red";
    link.style.fontWeight = "bold";
};

link.onmouseout = function () {
    link.style.color= "blue";
    link.style.fontWeight = "normal";
};

pass.oninput = function() {
    if(pass.length > 8) {
        pass.setCustonValidity ("Password must be at least 8 characters long")
    } else {
        pass.setCustonValidity ("");
    }
};
form.onsubmit = function(e) {
    if (!pass.value) {
        e.preventDefault();
        passError.textContent = "Password is required!"
    }
}

link.onclick = function () {
    h4.textContent = "Sign Up"
    h4.style.color = "blue"
    body.style.backgroundColor ="lightgreen"
    header.style.backgroundColor ="green"
    header.style.margin ="70px auto"
    footer.style.backgroundColor ="green"
}

