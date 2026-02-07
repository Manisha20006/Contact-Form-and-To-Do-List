
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    let valid = true;

    if(name === ""){
        nameError.textContent = "Name is required";
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email === ""){
        emailError.textContent = "Email is required";
        valid = false;
    } else if(!emailPattern.test(email)){
        emailError.textContent = "Invalid email format";
        valid = false;
    }

    if(message === ""){
        messageError.textContent = "Message is required";
        valid = false;
    }

    if(valid){
        alert("Form submitted successfully!");
        document.getElementById("contactForm").reset();
    }
});



function addTask(){
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    let span = document.createElement("span");
    let btn = document.createElement("button");

    span.textContent = taskText;
    btn.textContent = "Delete";
    btn.className = "delete-btn";

    btn.onclick = function(){
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(btn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}
