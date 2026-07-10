const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmError").textContent = "";
    document.getElementById("success").textContent = "";

    let valid = true;

    if(name === ""){
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    if(email === ""){
        document.getElementById("emailError").textContent = "Email is required";
        valid = false;
    }
    else{
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(!email.match(emailPattern)){
            document.getElementById("emailError").textContent = "Enter a valid email";
            valid = false;
        }
    }

    if(password === ""){
        document.getElementById("passwordError").textContent = "Password is required";
        valid = false;
    }

    if(confirmPassword === ""){
        document.getElementById("confirmError").textContent = "Confirm your password";
        valid = false;
    }
    else if(password !== confirmPassword){
        document.getElementById("confirmError").textContent = "Passwords do not match";
        valid = false;
    }

    if(valid){
        document.getElementById("success").textContent =
        "Registration Successful!";
        form.reset();
    }

});