// =================
// CALCULATOR
// =================


let operation = "";

function selectOperation(op) {
    operation = op;
}

function calculate() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {

        document.getElementById("result").innerHTML =
        "Please enter both numbers.";

        return;
    }

    let answer;

    switch (operation) {

        case "+":
            answer = num1 + num2;
            break;

        case "-":
            answer = num1 - num2;
            break;

        case "*":
            answer = num1 * num2;
            break;

        case "/":

            if (num2 === 0) {

                document.getElementById("result").innerHTML =
                "Cannot divide by zero";

                return;
            }

            answer = num1 / num2;
            break;

        default:

            document.getElementById("result").innerHTML =
            "Choose an operation first.";

            return;
    }

    document.getElementById("result").innerHTML =
    "Result: " + answer;
}

function clearCalculator() {

    document.getElementById("num1").value = "";

    document.getElementById("num2").value = "";

    document.getElementById("result").innerHTML = "Result: 0";

    operation = "";
}

// =================
// ACADEMIC PLANNER
// =================

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">🗑</button>
    `;

    document.getElementById("taskList").appendChild(li);

    updateTaskCount();
    updateProgressBar();

    taskInput.value = "";

}

function toggleTask(task){
  task.classList.toggle("completed");

    updateTaskCount();
    updateProgressBar();

}


function deleteTask(button){

    button.parentElement.remove();

    function deleteTask(button){

    button.parentElement.remove();

    updateTaskCount();
    updateProgressBar();

}

}

function updateTaskCount(){

    let tasks = document.querySelectorAll("#taskList li");

    let completed =
    document.querySelectorAll("#taskList .completed");

    document.getElementById("totalTasks").innerHTML =
    tasks.length;

    document.getElementById("completedTasks").innerHTML =
    completed.length;

}

// ================
// QUOTE GENERATOR
// ================

let quotes = [
 "succuess is the sum of small efforts repeated every day.",

 "The Future depends on what you do today.",

 "Every bug you fix makes you a better developer.",

 "Great software begins with curiosity.",

 "Every expert programmer was once a beginner.",

 "Discipline is choosing what you want most over what you want now.",

 "Code. Learn. Improve. Repeat."
];

function newQuote(){
  let randomNumber = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").innerHTML = '"' + quotes[randomNumber] + '"';
}

// ================
// ACADEMIC PLANNER
// ================

function updateProgressBar(){

    let total =
    document.querySelectorAll("#taskList li").length;

    let completed =
    document.querySelectorAll("#taskList .completed").length;

    let percentage = 0;

    if(total > 0){

        percentage = (completed / total) * 100;

    }

    document.getElementById("progressFill").style.width =
    percentage + "%";

    document.getElementById("progressPercent").innerHTML =
    Math.round(percentage) + "%";

    if(percentage === 100){

    document.getElementById("progressText").innerHTML =
    "🎉 Amazing! All tasks completed.";

}

else if(percentage >= 50){

    document.getElementById("progressText").innerHTML =
    "🔥 Great progress! Keep going.";

}

else if(percentage > 0){

    document.getElementById("progressText").innerHTML =
    "💜 Nice start! Keep studying.";

}

else{

    document.getElementById("progressText").innerHTML =
    "Add your first task to begin.";

}
}

// =================
// CONTACT FORM
// =================

function sendMessage(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    formMessage.className = "";
    formMessage.innerHTML = "";

    if(name === ""){
        formMessage.classList.add("error");
        formMessage.innerHTML = "Please enter your name.";
        return;
    }

    if(email === "" || !email.includes("@")){
        formMessage.classList.add("error");
        formMessage.innerHTML = "Please enter a valid email address.";
        return;
    }

    if(subject === ""){
        formMessage.classList.add("error");
        formMessage.innerHTML = "Please enter a subject.";
        return;
    }

    if(message === ""){
        formMessage.classList.add("error");
        formMessage.innerHTML = "Please enter your message.";
        return;
    }

    formMessage.classList.add("success");
    formMessage.innerHTML = "✅ Your message has been sent successfully!";

    document.getElementById("contactForm").reset();
}