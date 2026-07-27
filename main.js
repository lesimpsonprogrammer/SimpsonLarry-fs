function smoothScroll() {
  // Add smooth scrolling without changing the destination stored in each link.
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const navHash = document.querySelector(link.hash);
      if (navHash) {
        navHash.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// Initialize navigation behavior after the script loads at the end of the page.
smoothScroll();
