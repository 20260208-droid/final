document.addEventListener('DOMContentLoaded', function () {

    // --- CUSTOM CURSOR LOGIC ---
    var cursor = document.getElementById('cursor'); // Grab the cursor element
  
    // Only run this if we have a cursor and the user isn't on a touch screen
    if (cursor && !('ontouchstart' in window)) {
  
      // Starting positions for the mouse (off-screen so it doesn't pop in weird)
      var mouseX = -100, mouseY = -100;
  
      // Function to move the cursor smoothly
      function moveCursor() {
        // Calculate half the cursor size to keep it perfectly centered
        var size = cursor.offsetWidth / 2;
        // Use translate for smooth movement that doesn't lag the browser
        cursor.style.transform = 'translate(' + (mouseX - size) + 'px, ' + (mouseY - size) + 'px)';
        // Keep looping this function every time the screen repaints
        requestAnimationFrame(moveCursor);
      }
  
      // Update mouse coordinates whenever the user moves their hand
      document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX; // X position
        mouseY = e.clientY; // Y position
      });
  
      // Start the move loop
      requestAnimationFrame(moveCursor);
  
      // Check if we are hovering over something clickable
      document.addEventListener('mouseover', function (e) {
        // List of all the tags or classes that should make the cursor react
        var interactive = e.target.closest(
          'a, button, input, textarea, select, ' +
          '.concept-card, .about-feature, .contact-item, .social-btn, .view-btn'
        );
        // If it's a link/button, add the hover effect class; otherwise, remove it
        if (interactive) {
          cursor.classList.add('cursor-hover');
        } else {
          cursor.classList.remove('cursor-hover');
        }
      });
  
    } else if (cursor) {
      // If it's a phone or tablet, just hide the custom cursor to avoid glitches
      cursor.style.display = 'none';
    }
  
    // --- MOBILE MENU LOGIC ---
    var hamburger  = document.getElementById('hamburger'); // The menu button
    var mobileMenu = document.getElementById('mobileMenu'); // The actual menu drawer
  
    if (hamburger && mobileMenu) {
      // When the hamburger is clicked...
      hamburger.addEventListener('click', function () {
        // Toggle the "open" class on and off
        var isOpen = mobileMenu.classList.toggle('open');
        // Change the icon to an "X" if open, or "Bars" if closed
        hamburger.innerHTML = isOpen
          ? '<i class="fas fa-times"></i>'
          : '<i class="fas fa-bars"></i>';
      });
  
      // Close the menu if a link inside it is clicked (good for one-pagers)
      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileMenu.classList.remove('open');
          hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
      });
    }
  
    // --- NAV SHADOW ON SCROLL ---
    var navbar = document.querySelector('.navbar'); // Grab the top nav bar
    if (navbar) {
      // Watch the user scroll
      window.addEventListener('scroll', function () {
        // If they scroll down more than 20px, show a shadow; if at the top, hide it
        navbar.style.boxShadow = window.scrollY > 20
          ? '0 4px 30px rgba(0,0,0,0.5)'
          : 'none';
      }, { passive: true }); // "Passive" makes the scroll feel a bit faster/smoother
    }
  
}); /* Done! */