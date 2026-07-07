const contactBtn = document.getElementById("contact-btn");

contactBtn.addEventListener("click", function () {

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });

});
const resumeBtn = document.getElementById("resume-btn");

resumeBtn.addEventListener("click", function () {

    window.open("Asmiya_resume.pdf");

});
const form = document.getElementById("contact-form");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const messageInput = document.getElementById("message");
form.addEventListener("submit", function(event){

    event.preventDefault();

    if(nameInput.value.trim() === ""){
        alert("Please enter your name.");
        return;
    }

    if(emailInput.value .trim()=== ""){
        alert("Please enter your email.");
        return;
    }

    if(messageInput.value.trim() === ""){
        alert("Please enter your message.");
        return;
    }

    alert("Message Sent Successfully!");
});