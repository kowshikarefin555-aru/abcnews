document.addEventListener("DOMContentLoaded", () => {
    // 1. Real-time Live Date and Time Updater
    function renderDateTime() {
        const dateTimeElement = document.getElementById("current-datetime");
        if (dateTimeElement) {
            const now = new Date();
            dateTimeElement.textContent = now.toLocaleString();
        }
    }
    renderDateTime();
    setInterval(renderDateTime, 1000);

    // 2. Client-side Form Validation and Submission Popup
    const validatedForms = document.querySelectorAll(".needs-validation");

    validatedForms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (form.checkValidity()) {
                alert("Submission confirmed! Your form has been processed.");
                form.reset();
                form.classList.remove("was-validated");
            } else {
                form.classList.add("was-validated");
            }
        });
    });
});