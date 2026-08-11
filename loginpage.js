function clickToLogin() {
    let a = document.getElementById("un").value;
    let b = document.getElementById("pw").value;
    if (a === "vishal.altego" && b === "vishal123") {
        window.location.href = "http://127.0.0.1:5500/Practice%20login%20page/homepage/pics/homepage.html";
    } else {
        alert("Invalid Username or Password");
    }
}