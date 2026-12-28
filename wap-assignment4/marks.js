console.log("JS is connected");

const form = document.getElementById("marks-form");
const nameInput = document.getElementById("name-input");
const marksInput = document.getElementById("marks-input");
const message = document.getElementById("message");
const resultList = document.getElementById("result-list");
const summary = document.getElementById("summary");

let students = 0;
let passed = 0;

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page reload

  const name = nameInput.value.trim();
  const marksText = marksInput.value.trim();
  const marks = Number(marksText);

  // Part A: check the form, showing only the first problem
  if (name === "") {
    message.textContent = "Please enter the student name.";
    return;
  }
  // check for empty text first, because Number("") is 0
  if (marksText === "" || isNaN(marks) || marks < 0 || marks > 100) {
    message.textContent = "Marks must be a number from 0 to 100.";
    return;
  }

  // Part B: show the result
  const li = document.createElement("li");
  if (marks >= 40) {
    li.textContent = name + ": " + marks + " (Pass)";
    li.className = "pass";
    passed = passed + 1;
  } else {
    li.textContent = name + ": " + marks + " (Fail)";
    li.className = "fail";
  }
  resultList.appendChild(li);

  message.textContent = "";
  form.reset();

  // Part C: update the summary
  students = students + 1;
  summary.textContent = "Students: " + students + " | Passed: " + passed;
});
