(() => {
  /* =========================
     SCRIPT GENERAL
     ========================= */

  // Año automático en el footer
  const footerYear = document.getElementById("year");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // Botón WhatsApp (si existe)
  const btnWhatsApp = document.getElementById("btnWhatsApp");
  if (btnWhatsApp) {
    btnWhatsApp.addEventListener("click", (e) => {
      e.preventDefault();

      const number = "50242930034";
      const text = encodeURIComponent(
        "Hola, quiero registrarme al Youth Camp 2026 (ECAD Santa Elena)."
      );

      window.open(
        `https://wa.me/${number}?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

    // Botón Google Forms (si existe)
  const btnFormulario = document.getElementById("btnFormulario");

  if (btnFormulario) {
    btnFormulario.addEventListener("click", (e) => {
      e.preventDefault();

      window.open(
        "https://forms.gle/wsULArkNL8R2BHWc9",
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  // Header baja al hacer scroll y sube al regresar
  const header = document.querySelector(".site-header");

  if (header) {
    let lastScrollY = window.scrollY;

    window.addEventListener(
      "scroll",
      () => {
        const currentY = window.scrollY;

        // Sombra al hacer scroll
        header.classList.toggle("is-scrolled", currentY > 10);

        // Arriba del todo: siempre visible
        if (currentY < 40) {
          header.classList.remove("is-hidden");
          lastScrollY = currentY;
          return;
        }

        // Bajando / subiendo
        if (currentY > lastScrollY) {
          header.classList.add("is-hidden");
        } else {
          header.classList.remove("is-hidden");
        }

        lastScrollY = currentY;
      },
      { passive: true }
    );
  }
})();
