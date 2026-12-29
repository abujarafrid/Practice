
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value;
    const gender = document.getElementById("gender").value;

    const message = document.getElementById("message");
    const studentInfo = document.getElementById("studentInfo");

    // Check empty fields
    if (name === "" || email === "" || phone === "" ||
        department === "" || gender === "") {

        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        studentInfo.innerHTML = "";
    }

    // Name validation
    else if (name.length < 3) {

        message.textContent = "Name must be at least 3 characters!";
        message.style.color = "red";
        studentInfo.innerHTML = "";
    }

    else {

        message.textContent = "Registration Successful!";
        message.style.color = "green";

        // Display student information
        studentInfo.innerHTML =
            "<h3>Student Information</h3>" +
            "<p><b>Name:</b> " + name + "</p>" +
            "<p><b>Department:</b> " + department + "</p>";

        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);
        console.log("Department:", department);
        console.log("Gender:", gender);

    }

});

// Reset form
form.addEventListener("reset", function() {

    document.getElementById("message").textContent = "";
    document.getElementById("studentInfo").innerHTML = "";

});
