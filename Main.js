 // Theme toggle
  function toggleTheme() {
    const body = document.body;
    const toggle = document.querySelector(".toggle");

    body.classList.toggle("dark");
    body.classList.toggle("light");

    toggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
  }

  // Like toggle
  function toggleLike(el) {
    el.classList.toggle("liked");
    el.textContent = el.classList.contains("liked") ? "❤️" : "♡";
  }

  // Fade-in animation
  window.onload = () => {
    document.querySelectorAll(".card").forEach((card, i) => {
      setTimeout(() => {
        card.classList.add("show");
      }, i * 200);
    });
  };