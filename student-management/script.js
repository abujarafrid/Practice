
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

// Load saved data
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editId = null;

// Save data
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students
function displayStudents(data = students) {
    studentList.innerHTML = "";

    data.forEach(student => {
        const div = document.createElement("div");
        div.className = "student";

        const info = document.createElement("p");
        info.textContent =
            `${student.name} | ${student.email} | ${student.department}`;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";

        editBtn.addEventListener("click", () => {
            editId = student.id;

            nameInput.value = student.name;
            emailInput.value = student.email;
            departmentInput.value = student.department;

            submitBtn.textContent = "Update Student";
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", () => {
            students = students.filter(
                s => s.id !== student.id
            );

            saveStudents();
            displayStudents();
        });

        div.appendChild(info);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        studentList.appendChild(div);
    });
}

// Add and update student
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const department = departmentInput.value;

    if (!name || !email || !department) {
        message.textContent = "All fields are required!";
        return;
    }

    if (editId !== null) {
        students = students.map(student =>
            student.id === editId
                ? { ...student, name, email, department }
                : student
        );

        editId = null;
        submitBtn.textContent = "Add Student";

    } else {
        const newStudent = {
            id: Date.now(),
            name,
            email,
            department
        };

        students.push(newStudent);
    }

    saveStudents();
    displayStudents();

    form.reset();
    message.textContent = "Student saved successfully!";
});

// Search students
searchInput.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText) ||
        student.department.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// Initial display
displayStudents();
