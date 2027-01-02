
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. SUPABASE CLIENT
  // ==========================================

  const supabaseClient = window.supabaseClient;

  // Check whether Supabase is initialized
  if (!supabaseClient) {

    console.error(
      "SUPABASE ERROR: Client not initialized."
    );

  } else {

    console.log(
      "FELM-E-LEARNING Supabase client initialized!"
    );

    // ==========================================
    // 2. TEST SUPABASE DATABASE CONNECTION
    // ==========================================

    async function testSupabaseConnection() {

      try {

        const { data, error } = await supabaseClient
          .from("platforms")
          .select("id, name, slug")
          .limit(5);

        if (error) {

          console.error(
            "Database connection error:",
            error.message
          );

          return;

        }

        console.log(
          "SUCCESS! Connected to Supabase database."
        );

        console.log(
          "Available platforms:",
          data
        );

      } catch (error) {

        console.error(
          "Connection failed:",
          error.message
        );

      }

    }

    // Run database test
    testSupabaseConnection();


    // ==========================================
    // 3. CHECK AUTHENTICATION SESSION
    // ==========================================

    async function checkUserSession() {

      try {

        const { data, error } =
          await supabaseClient.auth.getSession();

        if (error) {

          console.error(
            "Authentication error:",
            error.message
          );

          return;

        }

        if (data.session) {

          console.log(
            "Logged-in user:",
            data.session.user.email
          );

        } else {

          console.log(
            "No student is currently logged in."
          );

        }

      } catch (error) {

        console.error(
          "Session checking failed:",
          error.message
        );

      }

    }

    checkUserSession();

  }


  // ==========================================
  // 4. MOBILE NAVIGATION
  // ==========================================

  const menuToggle =
    document.getElementById("menuToggle");

  const navigation =
    document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        navigation.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.textContent =
        isOpen ? "✕" : "☰";

    });


    // Close menu after clicking navigation links

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

        menuToggle.textContent = "☰";

      });

    });

  }


  // ==========================================
  // 5. AUTOMATIC COPYRIGHT YEAR
  // ==========================================

  const currentYear =
    document.getElementById("currentYear");

  if (currentYear) {

    currentYear.textContent =
      new Date().getFullYear();

  }


  // ==========================================
  // 6. GLOBAL FELM SUPABASE ACCESS
  // ==========================================

  if (supabaseClient) {

    window.FELM = {
      supabase: supabaseClient
    };

  }

});
