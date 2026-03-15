document.getElementById("loginForm").addEventListener("submit", function(event) {

  event.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (email === "") {
    alert("Please enter Email ID");
    return;
  }

  if (password === "") {
    alert("Please enter Password");
    return;
  }

  alert("Login Successful!");
});