const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  themeToggleBtn.textContent = "Light Mode";
}

themeToggleBtn.addEventListener("click", function () {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    themeToggleBtn.textContent = "Light Mode";
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    themeToggleBtn.textContent = "Dark Mode";
    localStorage.setItem("portfolio-theme", "light");
  }
});

const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();