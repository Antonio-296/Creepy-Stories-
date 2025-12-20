// js/sidebar.js
document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("toggle-btn");
  const sidebar = document.getElementById("sidebar");

  if (toggleButton && sidebar) {
    toggleButton.addEventListener("click", function (e) {
      e.preventDefault();
      console.log("Toggle button clicked!");
      sidebar.classList.toggle("close");
    });
  } else {
    console.error("Toggle button or sidebar not found!");
  }
});
