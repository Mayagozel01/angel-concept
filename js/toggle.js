document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu__button");
    const menu = document.querySelector(".menu");
  
    menuButton.addEventListener("click", () => {
      menu.classList.toggle("active");
    });
  });