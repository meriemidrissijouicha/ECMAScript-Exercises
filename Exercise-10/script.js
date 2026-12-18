import { students, getPassingNames } from "./data.js";

const passingStudents = getPassingNames(students);

console.log(passingStudents);

const list = document.getElementById("studentList");

passingStudents.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
});
