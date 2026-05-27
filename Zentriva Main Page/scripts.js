const form = document.querySelector("#moduleRequestForm");
const statusNode = document.querySelector("#formStatus");
const yearNode = document.querySelector("#year");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

document.querySelectorAll("[data-module]").forEach((link) => {
  link.addEventListener("click", () => {
    window.setTimeout(() => {
      const moduleField = document.querySelector('input[name="module"]');
      if (moduleField) {
        moduleField.value = link.dataset.module;
        moduleField.focus();
      }
    }, 80);
  });
});

if (form && statusNode) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusNode.classList.remove("error");

    if (!form.reportValidity()) {
      statusNode.textContent = "Please complete the required fields before submitting.";
      statusNode.classList.add("error");
      return;
    }

    const payload = Object.fromEntries(new FormData(form).entries());
    payload.consent = form.elements.consent.checked;
    statusNode.textContent = "Submitting your request...";

    try {
      const response = await fetch("/api/request-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Request could not be submitted.");
      }

      form.reset();
      statusNode.textContent = result.message;
    } catch (error) {
      statusNode.textContent =
        "The form is ready, but the request endpoint is unavailable in this preview. Please try again after deployment.";
      statusNode.classList.add("error");
    }
  });
}
