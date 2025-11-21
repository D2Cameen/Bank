
function login() {

  // Get user input values
  let acc = document.getElementById("acc").value.trim();
  let pass = document.getElementById("pass").value;

  // Get stored values from localStorage (set during registration)
  let storedAcc = localStorage.getItem("ACCOUNT");
  let storedPass = localStorage.getItem("PASSWORD");

  //Validate empty fields
  if (acc === "" || pass === "") {
    alert("Please fill all fields");
    return;
  }

  // If no registered user found
  if (storedAcc === null || storedPass === null) {
    alert("No user found. Please register first.");
    window.location = "./register.html";
    return;
  }


  if (acc === storedAcc && pass === storedPass) {
    alert("Login successful ✅");

    // Save logged-in username for displaying in main.html
    // Use stored USERNAME (set at registration) rather than account number
    const username = localStorage.getItem("USERNAME") || acc;
    localStorage.setItem("loggedUser", username);

    // Also save currently active account (useful for balance key)
    localStorage.setItem("activeAccount", acc);

    //  Navigate to main page
    window.location = "./main.html";

  } else {
    alert("Invalid Account Number or Password ❌");
  }
}
