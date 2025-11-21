
// Ensure only logged-in users can access main.html
const loggedUser = localStorage.getItem("loggedUser");
const activeAccount = localStorage.getItem("activeAccount");

if (!loggedUser || !activeAccount) {
  // If no active session, redirect to login
  window.location = "./login.html";
} else {
  // Update welcome text with username
  const welcomeEl = document.getElementById("welcomeText");
  if (welcomeEl) welcomeEl.innerText = "Welcome " + loggedUser;
}


// BALANCE MANAGEMENT (per account)


// Use a per-account balance key in localStorage
const balanceKey = "BALANCE_" + activeAccount;
let balance = Number(localStorage.getItem(balanceKey));
if (isNaN(balance)) balance = 0; // default if missing

//  Update balance display
const balanceEl = document.getElementById('balanceDisplay');
if (balanceEl) balanceEl.textContent = balance;

// Helper to persist balance to localStorage and UI
function updateBalance() {
  localStorage.setItem(balanceKey, String(balance));
  if (balanceEl) balanceEl.textContent = balance;
}


// LOGOUT BUTTON

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener('click', function () {
    // Clear session-only keys (keep registration data)
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("activeAccount");
    // Redirect to login or home page
    window.location = "./login.html";
  });
}

// ----------------------------------------------
// DEPOSIT LOGIC
// ----------------------------------------------
const depositBtn = document.getElementById('doDeposit');
if (depositBtn) {
  depositBtn.addEventListener('click', function () {
    const amt = parseFloat(document.getElementById('depositAmount').value) || 0;
    const pwd = document.getElementById('depositPassword').value || "";

    // Basic validation
    if (!amt || amt <= 0) {
      alert('Enter valid amount');
      return;
    }
    if (!pwd) {
      alert('Enter password');
      return;
    }

    // Verify password matches registered password
    const storedPass = localStorage.getItem("PASSWORD");
    if (pwd !== storedPass) {
      alert("Incorrect password");
      return;
    }

    // Update balance and persist
    balance += amt;
    updateBalance();
    alert('Deposited ₹' + amt.toFixed(2));
    // Clear inputs
    document.getElementById('depositAmount').value = '';
    document.getElementById('depositPassword').value = '';
  });
}

// ----------------------------------------------
// WITHDRAW LOGIC
// ----------------------------------------------
const withdrawBtn = document.getElementById('doWithdraw');
if (withdrawBtn) {
  withdrawBtn.addEventListener('click', function () {
    const amt = parseFloat(document.getElementById('withdrawAmount').value) || 0;
    const pwd = document.getElementById('withdrawPassword').value || "";

    // Basic validation
    if (!amt || amt <= 0) {
      alert('Enter valid amount');
      return;
    }
    if (!pwd) {
      alert('Enter password');
      return;
    }

    // Verify password matches registered password
    const storedPass = localStorage.getItem("PASSWORD");
    if (pwd !== storedPass) {
      alert("Incorrect password");
      return;
    }

    // Check funds
    if (amt > balance) {
      alert('Insufficient funds');
      return;
    }

    // Update balance and persist
    balance -= amt;
    updateBalance();
    alert('Withdrew ₹' + amt.toFixed(2));
    // Clear inputs
    document.getElementById('withdrawAmount').value = '';
    document.getElementById('withdrawPassword').value = '';
  });
}
