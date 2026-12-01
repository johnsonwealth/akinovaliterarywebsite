(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#enquiry-form");
  const note = document.querySelector("#form-note");
  if (form && note) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const enquiry = [
        "AKINOVA LITERARY — Project enquiry",
        "",
        "Name: " + data.get("name"),
        "Email: " + data.get("email"),
        "Service: " + data.get("service"),
        "",
        "Project details:",
        data.get("message")
      ].join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(enquiry).then(() => {
          note.textContent = "Your enquiry has been prepared and copied. Please send it to AKINOVA LITERARY using your preferred contact channel. A direct submission address will be added when supplied.";
        }).catch(() => {
          note.textContent = "Your enquiry is ready. Please contact AKINOVA LITERARY directly to submit these details.";
        });
      } else {
        note.textContent = "Your enquiry is ready. Please contact AKINOVA LITERARY directly to submit these details.";
      }
    });
  }
})();