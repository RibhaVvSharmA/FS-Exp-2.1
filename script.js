const textarea = document.getElementById("message");
const countDisplay = document.getElementById("count");
const themeBtn = document.getElementById("themeToggle");

// Default theme
document.body.classList.add("dark");

textarea.addEventListener("input", () => {
  countDisplay.textContent = textarea.value.length;
});

// Theme switch/toggle
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "🌙 Dark Mode";
  } else {
    themeBtn.textContent = "☀️ Light Mode";
  }
});
