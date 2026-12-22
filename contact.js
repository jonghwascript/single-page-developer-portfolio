const form = document.querySelector(".c-contact-form");
const fields = Array.from(form.querySelectorAll("[required]"));
const summary = form.querySelector(".form-errors");
const errors = summary.querySelector("ul");
const requiredMessages = {
  name: "Enter your name.",
  email: "Enter your email address.",
  message: "Enter your message.",
};
let submitted = false;

function getErrorMessage(field) {
  if (field.validity.valueMissing) return requiredMessages[field.name];
  if (field.validity.typeMismatch) return "Enter an email address such as name@example.com.";
  return field.validationMessage;
}

function validate(field) {
  const error = document.getElementById(field.id + "-error");
  const message = getErrorMessage(field);
  error.textContent = message;
  error.hidden = !message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
  } else {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
}

function updateSummary() {
  errors.replaceChildren();
  for (const field of fields.filter(field => !field.validity.valid)) {
    const link = document.createElement("a");
    link.href = "#" + field.id;
    link.textContent = getErrorMessage(field);
    const item = document.createElement("li");
    item.append(link);
    errors.append(item);
  }
  summary.hidden = !errors.childElementCount;
}

form.noValidate = true;
for (const field of fields) {
  field.addEventListener("blur", () => validate(field));
  field.addEventListener("input", () => {
    if (submitted || field.hasAttribute("aria-invalid")) validate(field);
    if (submitted) updateSummary();
  });
}
form.addEventListener("submit", event => {
  submitted = true;
  fields.forEach(validate);
  updateSummary();
  if (!summary.hidden) {
    event.preventDefault();
    summary.focus();
  }
});
