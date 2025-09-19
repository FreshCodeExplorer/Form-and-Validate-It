document.getElementById('jobForm').addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  // Name
  const name = document.getElementById('name');
  if (name.value.trim() === "") {
    name.classList.add('is-invalid');
    valid = false;
  } else {
    name.classList.remove('is-invalid');
  }

  // Email
  const email = document.getElementById('email');
  const emailRegex = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add('is-invalid');
    valid = false;
  } else {
    email.classList.remove('is-invalid');
  }

  // Phone (10 digits)
  const phone = document.getElementById('phone');
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone.value.trim())) {
    phone.classList.add('is-invalid');
    valid = false;
  } else {
    phone.classList.remove('is-invalid');
  }

  // Message
  const message = document.getElementById('message');
  if (message.value.trim() === "") {
    message.classList.add('is-invalid');
    valid = false;
  } else {
    message.classList.remove('is-invalid');
  }

  // Final check
  if (valid) {
    alert("Form submitted successfully!");
    this.reset();
  }
});
