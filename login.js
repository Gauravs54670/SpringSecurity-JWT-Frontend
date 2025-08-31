const loader = document.querySelector("#loader");
function showLoader() {
    loader.style.display = "flex";
}
function hideLoader() {
    loader.style.display = "none";
}
const signUpBtn = document.querySelector("#signUp-btn");
signUpBtn.addEventListener("click", function() {
    window.location.href = "index.html";
});
const registrationForm = document.querySelector(".login-body-container");
registrationForm.addEventListener("submit",async function(event) {
    event.preventDefault();
    let email = document.querySelector("#email").value.trim();
    let password = document.querySelector("#password").value.trim();
    if(!email || !password) {
        alert("All fileds must filled.");
        return;
    }
    try {
        showLoader();
        let userData = {
            email : email,
            password : password
        }
        const backendResponse = await fetch("http://localhost:8080/auth/login", {
            method : "POST",
            headers : {
                "Content-Type" : "application/json",
            },
            body : JSON.stringify(userData)
        })
        // hideLoader();
        if(backendResponse.ok) {
            const response = await backendResponse.json();
            localStorage.setItem("token", response.response);
            console.log(`message, ${response.message}`);
            let loginHeading = document.querySelector("#login-heading");
            loginHeading.textContent = "Login Successful";
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 2000);
            registrationForm.reset();
        }
        else {
            const response = await backendResponse.json();
            let loginHeading = document.querySelector("#login-heading");
            loginHeading.textContent = "Authentication Failed";
            console.log(response.message);
        }
    }
    catch(error) {
        alert("Something went wrong while login");
        console.error(error.message);
    }
});