function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function register() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  if (name && email && password) {
    alert("Registered successfully!\nName: " + name + "\nEmail: " + email);
  } else {
    alert("Please fill all fields.");
  }
}

function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (email && password) {
    alert("Login successful for " + email);
  } else {
    alert("Please enter email and password.");
  }
}