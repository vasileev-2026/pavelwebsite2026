const elements = document.querySelectorAll(".slide-up");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.style.opacity = "1";
    }
  });
});
const toggleBtn = document.getElementById("themeToggle");

// Light mode по подразбиране
document.body.classList.add("light");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.classList.remove("light", "dark");
  document.body.classList.add(savedTheme);
  toggleBtn.textContent =
    savedTheme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
}

toggleBtn.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙 Dark Mode";
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀ Light Mode";
  }
});

function sendMessage() {
  alert("Съобщението е изпратено успешно!");
}
