
// Load projects from backend

async function loadProjects() {
    try {
        const response = await fetch("/projects");

        if (!response.ok) {
            throw new Error("Unable to load projects");
        }

        const projects = await response.json();

        const projectList = document.getElementById("project-list");
        projectList.innerHTML = "";

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            card.innerHTML = `
                <h2>${project.title}</h2>
                <p>${project.description || ""}</p>
                <p><b>Technologies:</b> ${project.technologies || ""}</p>
                <a href="${project.github_link || "#"}"
                   target="_blank"
                   rel="noopener noreferrer">
                   View on GitHub
                </a>
            `;

            projectList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading projects:", error);
    }
}

// Load projects when page opens
loadProjects();

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        try {
            const response = await fetch("/contact", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Something went wrong");
            }

            alert("Message sent successfully!");

            contactForm.reset();

        } catch (error) {
            console.error(error);
            alert("Unable to send message. Please try again.");
        }
    });
}
