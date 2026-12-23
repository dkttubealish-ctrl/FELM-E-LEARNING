
/* =========================================
   FELM-E-LEARNING
   Main JavaScript File
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. GET HTML ELEMENTS

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");
    const currentYear = document.getElementById("currentYear");


    // 2. MOBILE NAVIGATION

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        // CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

        const navigationLinks = navigation.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                menuToggle.textContent = "☰";

            });

        });


        // CLOSE MENU WHEN CLICKING OUTSIDE IT

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navigation.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                menuToggle.textContent = "☰";

            }

        });

    }


    // 3. AUTOMATIC COPYRIGHT YEAR

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // 4. WEBSITE START MESSAGE

    console.log("FELM-E-LEARNING website loaded successfully.");

});
