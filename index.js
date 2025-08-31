const loginButton = document.querySelector("#login");
loginButton.addEventListener("click", function(event) {
    event.preventDefault();
    window.onbeforeunload = null;
    window.location.href = "login.html"; // direct redirect
});
// -------- FORM CODE --------
const uploadFile = document.querySelector("#photoUpload");
let file = null;

uploadFile.addEventListener("change", function(event) {
    event.preventDefault();
    file = uploadFile.files[0];
    let fileChosen = document.querySelector("#file-chosen");
    if(file)  fileChosen.textContent = file.name;
    else fileChosen.textContent = "No file chosen";    
});

const registrationForm = document.querySelector("#userform");
registrationForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    let confim = confirm("Are your sure you want to submit the form?");
    if(!confim) return;

    let email = document.querySelector("#email").value.trim();
    let contact = document.querySelector("#contact").value.trim();
    let password = document.querySelector("#password").value.trim();
    let fullName = document.querySelector("#name").value.trim();

    if(!email || !contact || !password || !fullName || !file) {
        alert("Alert!!! All fields need to be filled");
        return;
    }

    try{
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset","FormApplication");

        const cloudinaryResponse = await fetch("https://api.cloudinary.com/v1_1/duwddcbuk/image/upload", {
            method : "POST",
            body : formData
        });

        const cloudinaryData = await cloudinaryResponse.json();
        const mediaUrl = cloudinaryData.secure_url;

        let userData = {
            email : email,
            contact : contact,
            fullName : fullName,
            password : password,
            mediaUrl : mediaUrl
        };

        const backendResponse = await fetch("http://localhost:8080/api/public/register-user", {
            method : "POST",
            headers : { "Content-Type" : "application/json" },
            body : JSON.stringify(userData)
        });

        if(backendResponse.ok) {
            // disable beforeunload when registration is successful
            document.getElementById("loader").style.display = "flex";
            // disable beforeunload
            window.onbeforeunload = null;
            // delay to show loader effect then redirect
            setTimeout(() => {
                alert("User registration successful.");
                registrationForm.reset();
                window.location.href = "login.html"; // go to login after signup
            }, 1500); // show loader for 1.5s
        } else {
            const error = await backendResponse.json();
            alert("Error: " + (error.response || error.message));
            console.error(error);
        }
    }
    catch(error) {
        console.error("Error during registration:", error);
        alert("Something went wrong. Please try again.");
    }
});

// -------- GLOBAL REFRESH WARNING --------
window.addEventListener("beforeunload", function(event){
    event.preventDefault();
    event.returnValue = ""; // shows browser warning
});