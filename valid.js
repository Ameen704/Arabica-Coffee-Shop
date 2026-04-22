const form = document.getElementById("form");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("cpassword");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validateInputs();
});

const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");

  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");

  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

const isValidEmail = (email) => {
  const re = /^[\w\.-]+@[a-z]+\.(com)$/;
  return re.test(String(email));
};
const isValidName = (name) => {
  const re = /^[a-zA-Z]+$/;
  return re.test(String(name));
};

const validateInputs = () => {
  const userfirstNameValue = firstName.value.trim();
  const userlastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();
  const password2Value = password2.value.trim();
  let isValid = true;

  if (userfirstNameValue === "") {
    setError(firstName, "First Name is required");
    isValid = false;
  } else if (!isValidName(userfirstNameValue)) {
    setError(firstName, "Provide a valid frist Name");
    isValid = false;
  } else {
    setSuccess(firstName);
  }
  if (userlastNameValue === "") {
    setError(lastName, "Last Name is required");
    isValid = false;
  } else if (!isValidName(userlastNameValue)) {
    setError(lastName, "Provide a valid last Name");
    isValid = false;
  } else {
    setSuccess(lastName);
  }

  if (emailValue === "") {
    setError(email, "Email is required");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    setError(email, "Provide a valid email address");
    isValid = false;
  } else {
    setSuccess(email);
  }

  if (passwordValue === "") {
    setError(password, "Password is required");
    isValid = false;
  } else if (passwordValue.length < 8) {
    setError(password, "Password must be at least 8 character.");
    isValid = false;
  } else {
    setSuccess(password);
  }

  if (password2Value === "") {
    setError(password2, "Please confirm your password");
    isValid = false;
  } else if (password2Value !== passwordValue) {
    setError(password2, "Passwords doesn't match");
    isValid = false;
  } else {
    setSuccess(password2);
  }
if(isValid){
    form.submit();

}
};
