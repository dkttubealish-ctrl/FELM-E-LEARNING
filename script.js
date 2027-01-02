
document.addEventListener("DOMContentLoaded", async () => {

  // ==========================================
  // 1. SUPABASE CONNECTION
  // ==========================================

  const supabaseClient = window.supabaseClient;

  if (!supabaseClient) {
    console.error(
      "Supabase connection failed. Check supabase.js and index.html."
    );
  } else {
    try {
      const { data, error } =
        await supabaseClient.auth.getSession();

      if (error) {
        console.error("Supabase error:", error.message);
      } else {
        console.log(
          "SUCCESS: FELM-E-LEARNING connected to Supabase."
        );

        console.log(
          "Current session:",
          data.session ? "User logged in" : "No user logged in"
        );
      }

    } catch (error) {
      console.error("Supabase connection error:", error);
    }
  }


  // ==========================================
  // 2. MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after clicking a navigation link

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

        menuToggle.textContent = "☰";

      });

    });

  }


  // ==========================================
  // 3. AUTOMATIC COPYRIGHT YEAR
  // ==========================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // ==========================================
  // 4. MAKE SUPABASE AVAILABLE TO OTHER SCRIPTS
  // ==========================================

  if (supabaseClient) {
    window.FELM = {
      supabase: supabaseClient
    };
  }

});
