// ========================================
// CONNECT — MODAL / POPUP WINDOW
// ========================================

// Get HTML elements
const openModalButtons = [
    document.getElementById("openModal"),
    document.getElementById("openModalMain")
];

const modalOverlay = document.getElementById("modalOverlay");
const contactModal = document.getElementById("contactModal");
const closeModalButton = document.getElementById("closeModal");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

let previouslyFocusedElement = null;
let closeTimer;


// 1. OPEN THE MODAL

function openModal() {
    clearTimeout(closeTimer);

    previouslyFocusedElement = document.activeElement;

    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";

    contactModal.classList.remove("closing");

    // Move keyboard focus to the first form field
    document.getElementById("name").focus();
}


// Connect both buttons to the open function
openModalButtons.forEach((button) => {
    button.addEventListener("click", openModal);
});


// 2. CLOSE THE MODAL

function closeModal() {
    if (modalOverlay.hidden) {
        return;
    }

    contactModal.classList.add("closing");

    closeTimer = setTimeout(() => {
        modalOverlay.hidden = true;
        contactModal.classList.remove("closing");

        document.body.style.overflow = "";

        // Return focus to the button that opened the popup
        if (previouslyFocusedElement) {
            previouslyFocusedElement.focus();
        }
    }, 180);
}


// Close using the X button
closeModalButton.addEventListener("click", closeModal);


// 3. CLOSE WHEN CLICKING OUTSIDE THE MODAL

modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
        closeModal();
    }
});


// 4. CLOSE USING THE ESCAPE KEY

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalOverlay.hidden) {
        closeModal();
    }
});


// 5. HANDLE CONTACT FORM SUBMISSION

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Check built-in HTML form validation
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const name = document.getElementById("name").value.trim();

    // Show a confirmation message
    formStatus.textContent =
        `Thank you, ${name}! Your message has been received in this demo.`;

    formStatus.className = "form-status success";

    // Clear the form fields
    contactForm.reset();
});


// 6. CLEAR THE PREVIOUS CONFIRMATION WHEN REOPENING

openModalButtons.forEach((button) => {
    button.addEventListener("click", () => {
        formStatus.textContent = "";
        formStatus.className = "form-status";
    });
});