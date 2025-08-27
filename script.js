function validateForm() {
  let valid = true;

  // Full Name
  let name = document.getElementById("fullname").value.trim();
  if (!/^[A-Za-z ]{4,}$/.test(name)) {
    document.getElementById("nameError").innerText = "Enter valid name (min 4 letters)";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email
  let email = document.getElementById("email").value.trim();
  if (!/^[A-Za-z0-9._%+-]+@kpriet\.ac\.in$/.test(email)) {
    document.getElementById("emailError").innerText = "Only kpriet.ac.in mail allowed";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Phone
  let phone = document.getElementById("phone").value.trim();
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Invalid phone number";
    valid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // PIN
  let pin = document.getElementById("pincode").value.trim();
  if (!/^\d{6}$/.test(pin)) {
    document.getElementById("pinError").innerText = "PIN must be 6 digits";
    valid = false;
  } else {
    document.getElementById("pinError").innerText = "";
  }

  // DOB
  let dob = document.getElementById("dob").value;
  if (dob === "") {
    document.getElementById("dobError").innerText = "Enter valid DOB";
    valid = false;
  } else {
    let birthDate = new Date(dob);
    let age = new Date().getFullYear() - birthDate.getFullYear();
    if (age < 18) {
      document.getElementById("dobError").innerText = "You must be at least 18 years old";
      valid = false;
    } else {
      document.getElementById("dobError").innerText = "";
    }
  }

  // Password
  let pass = document.getElementById("password").value;
  let passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
  if (!passwordRegex.test(pass)) {
    document.getElementById("passError").innerText = "Password must be 6+ chars, include letters & numbers";
    valid = false;
  } else {
    document.getElementById("passError").innerText = "";
  }

  // Confirm Password
  let confirmPass = document.getElementById("confirmPassword").value;
  if (confirmPass !== pass) {
    document.getElementById("confirmError").innerText = "Passwords do not match";
    valid = false;
  } else {
    document.getElementById("confirmError").innerText = "";
  }

  // Gender
  let gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById("genderError").innerText = "Select gender";
    valid = false;
  } else {
    document.getElementById("genderError").innerText = "";
  }

  // Terms
  let terms = document.getElementById("terms").checked;
  if (!terms) {
    document.getElementById("termsError").innerText = "Accept terms & conditions";
    valid = false;
  } else {
    document.getElementById("termsError").innerText = "";
  }

  // ✅ Success popup
  if (valid) {
    alert("Form submitted successfully!");
  }

  return valid;
}
