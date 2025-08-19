// Génération des cercles lumineux
const container = document.querySelector(".container");
if (container) {
  for (let i = 0; i < 50; i++) {
    let span = document.createElement("span");
    span.style.setProperty("--i", i);
    container.appendChild(span);
  }
}

// Fonction afficher/masquer mot de passe
function togglePassword() {
  const passwordInput = document.getElementById("password");
  const toggleBtn = document.getElementById("togglePassword");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "🙈"; // Icône pour masquer
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "👁️"; // Icône pour afficher
  }
}