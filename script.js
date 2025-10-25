// ========== REGEX VALIDATION ==========
var regex = {
  signupName: {
    value: /^[A-Z][a-z]{2,}$/, // Starts with capital + at least 3 letters
    isValid: false
  },
  signupEmail: {
    value: /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/, // Standard email
    isValid: false
  },
  signupPassword: {
    value: /^.{3,}$/, // At least 3 characters
    isValid: false
  }
};

var signupBtn = document.getElementById("signupBtn");

function validateInput(element) {
  let field = element.id;
  let pattern = regex[field].value;

  if (pattern.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    regex[field].isValid = true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    regex[field].isValid = false;
  }

  if (element.value === "") {
    element.classList.remove("is-valid");
    element.classList.remove("is-invalid");
    regex[field].isValid = false;
  }

  toggleBtn();
}

function toggleBtn() {
  if (regex.signupName.isValid && regex.signupEmail.isValid && regex.signupPassword.isValid) {
    signupBtn.disabled = false;
  } else {
    signupBtn.disabled = true;
  }
}

// ========== SIGN UP LOGIC ==========
var signupForm = document.getElementById("signupForm");
if (signupForm) {
  var nameInput = document.getElementById("signupName");
  var emailInput = document.getElementById("signupEmail");
  var passwordInput = document.getElementById("signupPassword");
  var signupMsg = document.getElementById("signupMsg");

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameValue = nameInput.value;
    var emailValue = emailInput.value;
    var passwordValue = passwordInput.value;

    if (nameValue === "" || emailValue === "" || passwordValue === "") {
      signupMsg.innerHTML = `<span class="text-danger">Please fill in all fields.</span>`;
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var existingUser = users.find(user => user.email === emailValue);

    if (existingUser) {
      signupMsg.innerHTML = `<span class="text-warning">Email already exists. Try another one.</span>`;
      return;
    }

    var newUser = {
      name: nameValue,
      email: emailValue,
      password: passwordValue
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "index.html";
  });
}

// ========== SIGN IN LOGIC ==========
var signinForm = document.getElementById("signinForm");
if (signinForm) {
  var loginEmail = document.getElementById("signinEmail");
  var loginPassword = document.getElementById("signinPassword");
  var signinMsg = document.getElementById("signinMsg");

  signinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var emailValue = loginEmail.value;
    var passwordValue = loginPassword.value;

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var matchedUser = users.find(
      user => user.email === emailValue && user.password === passwordValue
    );

    if (matchedUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
      window.location.href = "welcome.html";
    } else {
      signinMsg.innerHTML = `<span class="text-danger">Invalid email or password.</span>`;
    }
  });
}

// ========== LOGOUT LOGIC ==========
var logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });
}

// ========== SHOW USERNAME ON HOME PAGE ==========
var welcomeBox = document.getElementById("welcomeBox");
if (welcomeBox) {
  var loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  var boxHTML = "";

  if (loggedInUser) {
    boxHTML += `
      <h1 class="text-info fw-bold mb-3">Welcome, ${loggedInUser.name}!</h1>
    `;
  }

  welcomeBox.innerHTML = boxHTML;
}
