function validateForm() {
let name = document.getElementById("name").value;
let cls = document.getElementById("class").value;
let msg = document.getElementById("message").value;

if (name === "" || cls === "" || msg === "") {
alert("Please fill all fields!");
return false;
}

alert("Form submitted successfully!");
return true;
}

function toggleMode() {
document.body.classList.toggle("dark");
}

window.onload = function() {
let name = document.getElementById("studentName").innerText;
alert("Welcome, " + name + "!");
};