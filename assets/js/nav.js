window.initNav = function () {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });
  }

  const dropButtons = document.querySelectorAll(".dropBtn");

  dropButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();

      const menuId = btn.getAttribute("data-dropdown");
      const currentMenu = document.getElementById(menuId);

      document.querySelectorAll(".dropMenu").forEach((menu) => {
        if (menu !== currentMenu) {
          menu.classList.remove("open");
        }
      });

      if (currentMenu) {
        currentMenu.classList.toggle("open");
      }
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".dropMenu").forEach((menu) => {
      menu.classList.remove("open");
    });
  });
};

document.addEventListener("click", (e) => {
  const card = e.target.closest(".flipCard");
  if (!card) return;

  card.classList.toggle("is-flipped");
});
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".accordionBtn");
  if (!btn) return;

  const item = btn.closest(".accordionItem");
  if (!item) return;

  item.classList.toggle("active");
});