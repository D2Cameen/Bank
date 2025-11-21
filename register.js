// Register a new user and save to localStorage
function register() {
  const username = document.getElementById("name").value.trim();
  const account  = document.getElementById("acc").value.trim();
  const password = document.getElementById("pass").value;

  // Basic validations
  if (!username || !account || !password) {
    alert("Please fill all fields");
    return;
  }

  // Ensure account number is digits only
  if (!/^\d+$/.test(account)) {
    alert("Account Number should contain digits only.");
    return;
  }

  // Check if account already exists
  if (localStorage.getItem("ACCOUNT") === account) {
    alert("Account already registered. Please login.");
    window.location = "./login.html";
    return;
  }

  //  Save registration data
  localStorage.setItem("USERNAME", username);
  localStorage.setItem("ACCOUNT", account);
  localStorage.setItem("PASSWORD", password);

  // Initialize balance for this account (if not present)
  const balanceKey = "BALANCE_" + account;
  if (localStorage.getItem(balanceKey) === null) {
    localStorage.setItem(balanceKey, "0000"); // default starting balance
  }

  alert("Registration successful! Please login.");

  // Redirect to login page
  window.location = "./login.html";
}
