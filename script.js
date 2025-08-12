function changeBackground() {
  const colors = [
    'linear-gradient(135deg, #fff0f0, #ffeaea)',
    'linear-gradient(135deg, #ffe5e5, #ffdada)',
    'linear-gradient(135deg, #ffe0e0, #ffc7c7)',
    'linear-gradient(135deg, #fff5f5, #ffebeb)'
  ];
  document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
}

// Form validation and thank-you message
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const thankYou = document.getElementById("thankYouMessage");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll("input, select, textarea").forEach(input => {
        if (input.hasAttribute("required") && !input.value.trim()) {
          input.style.border = "2px solid red";
          valid = false;
        } else {
          input.style.border = "1px solid #ddd";
        }
      });

      if (valid) {
        form.style.display = "none";
        thankYou.style.display = "block";
      }
    });
  }
});
