const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const phoneInput = document.getElementById("phone");
const agree = document.getElementById("agree");
const btn = document.getElementById("btn");

const nameError = document.getElementById("name-error");
const ageError = document.getElementById("age-error");
const phoneError = document.getElementById("phone-error");

const formArea = document.getElementById("form-area");
const success = document.getElementById("success");

function showError(input, errorElement) {
    input.classList.add("invalid");
    errorElement.style.display = "block";
}
function hideError(input, errorElement) {
    input.classList.remove("invalid");
    errorElement.style.display = "none";
}
function checkName() {
    const name= nameInput.value.trim();
    if (name.length >=3) {
        hideError(nameInput, nameError);
        return true;
    }
    showError(nameInput, nameError);
    return false;
}
function checkAge() {
    const age = parseInt(ageInput.value);
    if (!isNaN(age) && age >= 2 && age <=6) {
        hideError(ageInput, ageError);
        return true;
    }
    showError(ageInput, ageError);
    return false;
}
function checkPhone() {
  const phone = phoneInput.value;
  const digits = "0123456789";
  let onlyDigits = true;
   for (let i = 0; i < phone.length; i++) {
    if (!digits.includes(phone[i])) {
      onlyDigits = false;
    }
  }
  if (phone.length === 9 && onlyDigits) {
    hideError(phoneInput, phoneError);
    return true;
  }
  showError(phoneInput, phoneError);
  return false;
}
agree.addEventListener("change", function () {
  if (agree.checked) {
    btn.classList.remove("disabled");
  } else {
    btn.classList.add("disabled");
  }
});
btn.addEventListener("click", function () {
  // РќРµС‚ РіР°Р»РѕС‡РєРё: РЅРёС‡РµРіРѕ РЅРµ РґРµР»Р°РµРј
  if (!agree.checked) {
    return;
  }
const nameOk = checkName();
  const ageOk = checkAge();
  const phoneOk = checkPhone();
   if (nameOk && ageOk && phoneOk) {
    formArea.style.display = "none";
    success.textContent =
      "MulИ›umim! Te aИ™teptДѓm cu " + nameInput.value.trim() + " la o zi de probДѓ.";
    success.style.display = "block";
  }
});
nameInput.addEventListener("input", checkName);
ageInput.addEventListener("input", checkAge);
phoneInput.addEventListener("input", checkPhone);
