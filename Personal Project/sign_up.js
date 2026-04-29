class Signup {
  constructor(root) {
    this.root = root;
    this.state = {
      username: "",
      email: "",
      password: "",
      errors: {}
    };

    this.render();
    this.attachEvents();
  }

  validate() {
    const errors = {};

    if (this.state.username.length < 3) {
      errors.username = "Username must be at least 3 characters";
    }

    if (!/^\S+@\S+\.\S+$/.test(this.state.email)) {
      errors.email = "Invalid email format";
    }

    if (this.state.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    this.state.errors = errors;
    return Object.keys(errors).length === 0;
  }

  render() {
    this.root.innerHTML = `
      <div class="signup-box">
        <h2>Create Account</h2>

        <div class="field">
          <input type="text" id="username" placeholder="Username" />
          <small class="error" id="usernameError"></small>
        </div>

        <div class="field">
          <input type="email" id="email" placeholder="Email" />
          <small class="error" id="emailError"></small>
        </div>

        <div class="field">
          <input type="password" id="password" placeholder="Password" />
          <small class="error" id="passwordError"></small>
        </div>

        <button id="submitBtn" disabled>Sign Up</button>
        <p id="status"></p>
      </div>
    `;
  }

  attachEvents() {
    ["username", "email", "password"].forEach((field) => {
      document.getElementById(field).addEventListener("input", (e) => {
        this.state[field] = e.target.value;
        this.handleValidation();
      });
    });

    document.getElementById("submitBtn").addEventListener("click", () => {
      this.handleSubmit();
    });
  }

  handleValidation() {
    const isValid = this.validate();

    // Show errors
    ["username", "email", "password"].forEach((field) => {
      document.getElementById(field + "Error").textContent =
        this.state.errors[field] || "";
    });

    // Enable/disable button
    document.getElementById("submitBtn").disabled = !isValid;
  }

  async handleSubmit() {
    const status = document.getElementById("status");

    status.textContent = "Creating account...";
    status.style.color = "gray";

    try {
      await this.fakeApiCall();

      status.textContent = "Account created successfully!";
      status.style.color = "green";

      this.resetForm();
    } catch (err) {
      status.textContent = "Something went wrong!";
      status.style.color = "red";
    }
  }

  fakeApiCall() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.2 ? resolve() : reject();
      }, 1000);
    });
  }

  resetForm() {
    this.state = {
      username: "",
      email: "",
      password: "",
      errors: {}
    };

    this.render();
    this.attachEvents();
  }
}

// Initialize
new Signup(document.getElementById("app"));