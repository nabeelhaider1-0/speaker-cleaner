// Navbar
document.addEventListener("DOMContentLoaded", function () {
  const menuIcon = document.querySelector(".menu-icon");
  const menuIconSpan = menuIcon.querySelector("span");
  const navLinks = document.querySelector(".nav-links");

  menuIcon.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    // Toggle between hamburger and close icons
    if (menuIconSpan.classList.contains("fa-bars")) {
      menuIconSpan.classList.remove("fa-bars");
      menuIconSpan.classList.add("fa-times");
    } else {
      menuIconSpan.classList.remove("fa-times");
      menuIconSpan.classList.add("fa-bars");
    }
  });
});

// Newsletter form submission
document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("emailInput");

  if (newsletterForm && emailInput) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Create a new element for the message
    const messageElement = document.createElement("p");
    messageElement.style.marginTop = "0.7vw";
    messageElement.style.fontSize = "0.8vw";
    messageElement.style.transition = "opacity 0.3s ease-in-out";
    messageElement.style.opacity = "0";
    messageElement.style.height = "0";
    messageElement.style.overflow = "hidden";

    // Add media query handling
    function updateMessageStyles() {
      if (window.innerWidth <= 768) {
        // Mobile breakpoint
        messageElement.style.marginTop = "0.7vh";
        messageElement.style.fontSize = "1.3vh";
      } else {
        // Desktop
        messageElement.style.marginTop = "0.7vw";
        messageElement.style.fontSize = "0.8vw";
      }
    }

    // Initial call
    updateMessageStyles();

    // Update on window resize
    window.addEventListener("resize", updateMessageStyles);

    newsletterForm.insertAdjacentElement("afterend", messageElement);

    function showMessage(text, color) {
      messageElement.textContent = text;
      messageElement.style.color = color;
      messageElement.style.opacity = "1";
      messageElement.style.height = "auto";
      let height = messageElement.clientHeight + "px";
      messageElement.style.height = "0px";
      setTimeout(() => {
        messageElement.style.height = height;
      }, 0);

      // Hide the message after 6 seconds
      setTimeout(hideMessage, 6000);
    }

    function hideMessage() {
      messageElement.style.opacity = "0";
      messageElement.style.height = "0px";
    }

    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent the default form submission
      const email = emailInput.value.trim();

      if (email && emailRegex.test(email)) {
        console.log("Submitted email:", email);
        // Here you can add code to send the email to your server or perform other actions
        emailInput.value = ""; // Clear the input field after submission
        emailInput.style.color = "";
        emailInput.style.borderColor = "";
        showMessage("Thanks for subscribing to our newsletter!", "#2Bff55");
      } else {
        console.log("Please enter a valid email address");
        emailInput.style.color = "red";
        emailInput.style.borderColor = "red";
        emailInput.placeholder = "Please enter a valid email";
        showMessage("Please enter a valid email address.", "red");
      }
    });

    // Reset styles when user starts typing
    emailInput.addEventListener("input", function () {
      emailInput.style.color = "";
      emailInput.style.borderColor = "";
      if (emailInput.placeholder === "Please enter a valid email") {
        emailInput.placeholder = "Enter email address";
      }
      hideMessage(); // Hide the message when user starts typing
    });
  } else {
    console.error("Newsletter form or email input not found in the DOM");
  }
});
