// ========== SIGNUP ==========
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;
    const error = document.getElementById("signupError");

    if (!name || !email || !password || !confirm) {
      error.textContent = "⚠️ All fields are required.";
      return;
    }

    if (password.length < 6) {
      error.textContent = "⚠️ Password must be at least 6 characters.";
      return;
    }

    if (password !== confirm) {
      error.textContent = "⚠️ Passwords do not match.";
      return;
    }

    // Save user to localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.email === email)) {
      error.textContent = "⚠️ Email already registered.";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("✅ Account created successfully! You can now login.");
    window.location.href = "login.html";
  });
}

// ========== LOGIN ==========
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const error = document.getElementById("loginError");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      error.textContent = "❌ Invalid email or password.";
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert(`Welcome back, ${user.name}!`);
    window.location.href = "dashboard.html";
  });
}
