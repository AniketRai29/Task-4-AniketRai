// ==========================================
// SMART REGISTRATION FORM
// ==========================================

// ==========================================
// DOM ELEMENTS
// ==========================================

const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");
const country = document.getElementById("country");
const terms = document.getElementById("terms");

const strengthFill = document.getElementById("strengthFill");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const successMessage = document.getElementById("successMessage");

// ==========================================
// ERROR ELEMENTS
// ==========================================

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const ageError = document.getElementById("ageError");
const genderError = document.getElementById("genderError");
const countryError = document.getElementById("countryError");
const termsError = document.getElementById("termsError");

// ==========================================
// REGULAR EXPRESSIONS
// ==========================================

const namePattern = /^[A-Za-z ]+$/;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phonePattern = /^[0-9]{10}$/;

const passwordPattern =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// ==========================================
// CLEAR ALL ERRORS
// ==========================================

function clearErrors(){

    nameError.textContent="";

    emailError.textContent="";

    phoneError.textContent="";

    passwordError.textContent="";

    confirmPasswordError.textContent="";

    ageError.textContent="";

    genderError.textContent="";

    countryError.textContent="";

    termsError.textContent="";

    successMessage.textContent="";

}

// ==========================================
// VALID INPUT
// ==========================================

function setValid(input){

    input.classList.remove("invalid");

    input.classList.add("valid");

}

// ==========================================
// INVALID INPUT
// ==========================================

function setInvalid(input){

    input.classList.remove("valid");

    input.classList.add("invalid");

}

// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePassword.addEventListener("click",function(){

    if(password.type==="password"){

        password.type="text";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    }

    else{

        password.type="password";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }

});

// ==========================================
// SHOW / HIDE CONFIRM PASSWORD
// ==========================================

toggleConfirmPassword.addEventListener("click",function(){

    if(confirmPassword.type==="password"){

        confirmPassword.type="text";

        toggleConfirmPassword.innerHTML=
        '<i class="fa-solid fa-eye-slash"></i>';

    }

    else{

        confirmPassword.type="password";

        toggleConfirmPassword.innerHTML=
        '<i class="fa-solid fa-eye"></i>';

    }

});

// ==========================================
// PASSWORD STRENGTH METER
// ==========================================

password.addEventListener("input",function(){

    let strength = 0;

    const value = password.value;

    if(value.length>=8){

        strength++;

    }

    if(/[A-Z]/.test(value)){

        strength++;

    }

    if(/[0-9]/.test(value)){

        strength++;

    }

    if(/[!@#$%^&*(),.?":{}|<>]/.test(value)){

        strength++;

    }

    switch(strength){

        case 0:

            strengthFill.style.width="0%";

            strengthFill.style.background="#ddd";

            break;

        case 1:

            strengthFill.style.width="25%";

            strengthFill.style.background="red";

            break;

        case 2:

            strengthFill.style.width="50%";

            strengthFill.style.background="orange";

            break;

        case 3:

            strengthFill.style.width="75%";

            strengthFill.style.background="gold";

            break;

        case 4:

            strengthFill.style.width="100%";

            strengthFill.style.background="green";

            break;

    }

});

// ==========================================
// REAL-TIME VALIDATION FUNCTIONS
// ==========================================

// ---------- NAME ----------

function validateName(){

    if(fullName.value.trim()===""){

        nameError.textContent="Full Name is required.";

        setInvalid(fullName);

        return false;

    }

    if(!namePattern.test(fullName.value.trim())){

        nameError.textContent="Only alphabets and spaces are allowed.";

        setInvalid(fullName);

        return false;

    }

    nameError.textContent="";

    setValid(fullName);

    return true;

}

// ---------- EMAIL ----------

function validateEmail(){

    if(email.value.trim()===""){

        emailError.textContent="Email is required.";

        setInvalid(email);

        return false;

    }

    if(!emailPattern.test(email.value.trim())){

        emailError.textContent="Enter a valid email address.";

        setInvalid(email);

        return false;

    }

    emailError.textContent="";

    setValid(email);

    return true;

}

// ---------- PHONE ----------

function validatePhone(){

    if(phone.value.trim()===""){

        phoneError.textContent="Phone Number is required.";

        setInvalid(phone);

        return false;

    }

    if(!phonePattern.test(phone.value.trim())){

        phoneError.textContent="Phone Number must contain exactly 10 digits.";

        setInvalid(phone);

        return false;

    }

    phoneError.textContent="";

    setValid(phone);

    return true;

}

// ---------- PASSWORD ----------

function validatePassword(){

    if(password.value===""){

        passwordError.textContent="Password is required.";

        setInvalid(password);

        return false;

    }

    if(!passwordPattern.test(password.value)){

        passwordError.textContent="Password must contain uppercase, lowercase, number, special character and be at least 8 characters.";

        setInvalid(password);

        return false;

    }

    passwordError.textContent="";

    setValid(password);

    return true;

}

// ---------- CONFIRM PASSWORD ----------

function validateConfirmPassword(){

    if(confirmPassword.value===""){

        confirmPasswordError.textContent="Please confirm your password.";

        setInvalid(confirmPassword);

        return false;

    }

    if(password.value!==confirmPassword.value){

        confirmPasswordError.textContent="Passwords do not match.";

        setInvalid(confirmPassword);

        return false;

    }

    confirmPasswordError.textContent="";

    setValid(confirmPassword);

    return true;

}

// ---------- AGE ----------

function validateAge(){

    if(age.value===""){

        ageError.textContent="Age is required.";

        setInvalid(age);

        return false;

    }

    if(age.value<18){

        ageError.textContent="Age must be at least 18.";

        setInvalid(age);

        return false;

    }

    if(age.value>100){

        ageError.textContent="Please enter a valid age.";

        setInvalid(age);

        return false;

    }

    ageError.textContent="";

    setValid(age);

    return true;

}

// ---------- COUNTRY ----------

function validateCountry(){

    if(country.value===""){

        countryError.textContent="Please select your country.";

        setInvalid(country);

        return false;

    }

    countryError.textContent="";

    setValid(country);

    return true;

}

// ---------- GENDER ----------

function validateGender(){

    const gender=document.querySelector('input[name="gender"]:checked');

    if(gender===null){

        genderError.textContent="Please select your gender.";

        return false;

    }

    genderError.textContent="";

    return true;

}

// ---------- TERMS ----------

function validateTerms(){

    if(!terms.checked){

        termsError.textContent="You must accept the Terms & Conditions.";

        return false;

    }

    termsError.textContent="";

    return true;

}

// ==========================================
// FORM SUBMIT
// ==========================================

form.addEventListener("submit", function(event){

    event.preventDefault();

    clearErrors();

    let isValid = true;

    if(!validateName()){

        isValid = false;

    }

    if(!validateEmail()){

        isValid = false;

    }

    if(!validatePhone()){

        isValid = false;

    }

    if(!validatePassword()){

        isValid = false;

    }

    if(!validateConfirmPassword()){

        isValid = false;

    }

    if(!validateAge()){

        isValid = false;

    }

    if(!validateCountry()){

        isValid = false;

    }

    if(!validateGender()){

        isValid = false;

    }

    if(!validateTerms()){

        isValid = false;

    }

    if(isValid){

        successMessage.className = "success";

        successMessage.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Registration Successful!
        `;

        form.reset();

        strengthFill.style.width = "0%";

        strengthFill.style.background = "#ddd";

        password.type = "password";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

        confirmPassword.type="password";

        toggleConfirmPassword.innerHTML=
        '<i class="fa-solid fa-eye"></i>';

        document.querySelectorAll(".valid").forEach(function(input){

            input.classList.remove("valid");

        });

    }

});

// ==========================================
// REAL-TIME VALIDATION EVENTS
// ==========================================

fullName.addEventListener("input", validateName);

email.addEventListener("input", validateEmail);

phone.addEventListener("input", validatePhone);

password.addEventListener("input", function(){

    validatePassword();

    validateConfirmPassword();

});

confirmPassword.addEventListener("input", validateConfirmPassword);

age.addEventListener("input", validateAge);

country.addEventListener("change", validateCountry);

// ==========================================
// GENDER VALIDATION
// ==========================================

const genderInputs = document.querySelectorAll('input[name="gender"]');

genderInputs.forEach(function(radio){

    radio.addEventListener("change", function(){

        validateGender();

    });

});

// ==========================================
// TERMS VALIDATION
// ==========================================

terms.addEventListener("change", function(){

    validateTerms();

});

// ==========================================
// REMOVE SUCCESS MESSAGE
// ==========================================

form.addEventListener("input", function(){

    successMessage.textContent = "";

    successMessage.classList.remove("success");

});

// ==========================================
// PAGE LOADED
// ==========================================

console.log("Smart Registration Form Loaded Successfully!");