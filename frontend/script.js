
const BACKEND_URL = "https://personal-portfolio-6-bgjo.onrender.com";

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        try {
            const response = await fetch(`${BACKEND_URL}/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Submission failed");
            }

            alert("Your message was submitted successfully!");
            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);
            alert("Unable to send your message. Please try again.");
        }
    });
}
