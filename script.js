const form = document.getElementById("donorForm");
const result = document.getElementById("result");
const fields = {
  name: document.getElementById("name"),
  age: document.getElementById("age"),
  contact: document.getElementById("contact"),
  city: document.getElementById("city"),
};
const errorBoxes = { name: "nameErr", age: "ageErr", blood: "bloodErr", contact: "contactErr", city: "cityErr" };

function setError(key, message) {
  document.getElementById(errorBoxes[key]).textContent = message;
  if (fields[key]) fields[key].classList.toggle("invalid", Boolean(message));
  return !message;
}

function selectedGroup() {
  const picked = form.querySelector('input[name="bg"]:checked');
  return picked ? picked.value : "";
}

function validate() {
  const name = fields.name.value.trim();
  const age = Number(fields.age.value);
  const contact = fields.contact.value.trim();
  const city = fields.city.value.trim();
  return [
    setError("name", name.length < 2 ? "Enter your full name." : ""),
    setError("age", !fields.age.value || age < 18 || age > 65 ? "Donors must be between 18 and 65 years old." : ""),
    setError("blood", selectedGroup() ? "" : "Tap your blood group."),
    setError("contact", /^[6-9]\d{9}$/.test(contact) ? "" : "Enter a valid 10-digit mobile number."),
    setError("city", city.length < 2 ? "Enter your city." : ""),
  ].every(Boolean);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validate()) return;

  document.getElementById("outName").textContent = fields.name.value.trim();
  document.getElementById("outAge").textContent = fields.age.value + " years";
  document.getElementById("outContact").textContent = fields.contact.value.trim();
  document.getElementById("outCity").textContent = fields.city.value.trim();
  document.getElementById("outGroup").textContent = selectedGroup();
  document.getElementById("outId").textContent = "BD-" + (1000 + Math.floor(Math.random() * 9000));

  form.hidden = true;
  result.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

Object.keys(fields).forEach((key) => fields[key].addEventListener("input", () => setError(key, "")));
form.querySelectorAll('input[name="bg"]').forEach((r) => r.addEventListener("change", () => setError("blood", "")));
fields.contact.addEventListener("input", () => { fields.contact.value = fields.contact.value.replace(/\D/g, ""); });

document.getElementById("again").addEventListener("click", () => {
  form.reset();
  result.hidden = true;
  form.hidden = false;
  fields.name.focus();
});
