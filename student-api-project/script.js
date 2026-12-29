
const loadBtn = document.getElementById("loadBtn");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

async function loadStudents() {

    message.textContent = "Loading...";
    studentList.innerHTML = "";

    loadBtn.disabled = true;

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        students.forEach(student => {

            const div = document.createElement("div");
            div.className = "student";

            const name = document.createElement("h3");
            name.textContent = student.name;

            const email = document.createElement("p");
            email.textContent = student.email;

            const city = document.createElement("p");
            city.textContent = student.address.city;

            div.appendChild(name);
            div.appendChild(email);
            div.appendChild(city);

            studentList.appendChild(div);

        });

        message.textContent = "Students loaded successfully!";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        loadBtn.disabled = false;

    }
}

loadBtn.addEventListener("click", loadStudents);
