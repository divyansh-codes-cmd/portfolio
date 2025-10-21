var sidemeu = document.getElementById("sidemenu");
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");
function opentab(tabname){
    for(tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}
const email = "divyansh.teh@gmail.com";
const phone = "9628723171";

//Email Button

document.getElementById("emailBtn").addEventListener("click", function() {
    window.location.href = `mailto:${email}`;
});

// Phone button

document.getElementById("phoneBtn").addEventListener("click", function() {
    window.location.href = `tel:${phone}`;
});

//Github button

function viewGithub() {
    window.open("https://github.com/divyansh-codes-cmd", "_blank");
}

//LinkedIn Button

function viewLinkedin() {
    window.open("https://www.linkedin.com/in/divyansh-13638537a", "_blank");
}

// say hello btton On my gmail

document.getElementById("helloBtn").addEventListener("click", function() {
    window.location.href = `mailto:${email}`;
});

// menu section 

function openmenu(){
    sidemeu.style.right = "0";
}

function closemenu(){
    sidemeu.style.right = "-200px";
}

function sayHello() {
    window.location.href = "mailto:divyansh.teh@gmail.com";
}

function viewGithub() {
    window.open("https://github.com/divyansh-codes-cmd", "_blank");
}

function viewResume() {
    window.open("https://drive.google.com/file/d/12XhBQBK6_iIYepyo0DBqIkJC8iHyl-7s/view?usp=drivesdk", "_blank");
}