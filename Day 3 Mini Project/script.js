
const students = [];

const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const marksInput = document.getElementById("marks");

const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");

function addStudent() {

    const name = nameInput.value.trim();
    const department = departmentInput.value.trim();
    const marks = Number(marksInput.value);

    if (
        name === "" ||
        department === "" ||
        marksInput.value === "" ||
        marks < 0 ||
        marks > 100
    ) {
        alert("Please enter valid information!");
        return;
    }

    const student = {
        name: name,
        department: department,
        marks: marks,
        result: marks >= 40 ? "Pass" : "Fail"
    };

    students.push(student);

    displayStudents();

    nameInput.value = "";
    departmentInput.value = "";
    marksInput.value = "";
}

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student) {

        const div = document.createElement("div");

        div.className = "student";

        const name = document.createElement("p");
        name.textContent = "Name: " + student.name;

        const department = document.createElement("p");
        department.textContent = "Department: " + student.department;

        const marks = document.createElement("p");
        marks.textContent = "Marks: " + student.marks;

        const result = document.createElement("p");
        result.textContent = "Result: " + student.result;

        div.append(name, department, marks, result);

        studentList.appendChild(div);

    });
}

addBtn.addEventListener("click", addStudent);
