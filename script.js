const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️"; 
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙"; 
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  const newTheme = isDark ? "light" : "dark";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email.");
  } else {
    alert("Message sent!");
    this.reset();
  }
});
