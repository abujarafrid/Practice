const form = document.getElementById("studentForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message");

    if (name === "" || email === "") {
        message.textContent = "All fields are required!";
    } else {
        message.textContent = "Registration Successful!";
    }
});