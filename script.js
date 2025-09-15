// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Invalid email!");
  } else {
    alert("Form submitted successfully!");
    this.reset();
  }
});

// To-Do List
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = text;

  let btn = document.createElement("button");
  btn.textContent = "❌";
  btn.onclick = () => li.remove();

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
