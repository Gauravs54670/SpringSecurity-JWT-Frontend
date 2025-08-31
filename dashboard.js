async function loadUserDetails() {
    const jwtToken = localStorage.getItem("token");
    try {
        const backendResponse = await fetch("http://localhost:8080/api/user/get-details", {
            method : "GET",
            headers : {
                "Content-Type" : "application/json",
                "Authorization" : "Bearer " + jwtToken
            }
        });
    
        if (backendResponse.ok) {
            const result = await backendResponse.json();
            console.log("Backend Response JSON:", result); // ✅ log it to check
            const data = result.response; // userDTO object
            // now set input values
            document.querySelector("#email").value = data.email || "";
            document.querySelector("#email").disabled = true;
            document.querySelector("#name").value = data.fullName || "";
            document.querySelector("#name").disabled = true;
            document.querySelector("#contact").value = data.contact || "";
            document.querySelector("#contact").disabled = true;
            if (data.mediaUrl) 
                document.querySelector("#image").src = data.mediaUrl;
        } else {
            console.error("Unauthorized:", backendResponse.status);
            alert("Unauthorized access");
            localStorage.removeItem("token");
            window.location.href = "login.html"; // Redirect to login
        }
    } catch(error) {
        console.error("Error in fetch:", error);
        alert("Something went wrong");
    }
}
window.addEventListener("DOMContentLoaded", loadUserDetails);
