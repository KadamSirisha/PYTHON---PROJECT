
function registerUser()
{
    var name = document.getElementById("regUsername").value;
    var email = document.getElementById("regEmail").value;
    var password = document.getElementById("regPassword").value;

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "login.html";

    return false;
}


function loginUser()
{
    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;

    var storedEmail = localStorage.getItem("email");
    var storedPassword = localStorage.getItem("password");

    if(email === storedEmail && password === storedPassword)
    {
        alert("Login Successful");
        window.location.href = "index.html";
    }
    else
    {
        alert("Invalid Email or Password");
    }

    return false;
}