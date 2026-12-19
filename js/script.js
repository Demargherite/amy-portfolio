
/* ==========================================
   AMY'S DREAMSCAPE PORTFOLIO
   COMPLETE JAVASCRIPT
========================================== */


/* ==========================================
   1. MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}


/* ==========================================
   2. SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* ==========================================
   3. AUTOMATIC FOOTER YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* ==========================================
   4. PROJECT INFORMATION
========================================== */

const projects = {

    // --------------------------------------
    // AMYFI
    // --------------------------------------

    amyfi: {

        title: "AmyFi",

        category: "SMART FINANCIAL MANAGEMENT SYSTEM",

        image: "assets/amyfi.png",

        description:
            "A web-based Smart Financial Management System designed to support personal finance management through a responsive and user-friendly interface.",

        about:
            "AmyFi was developed to help users manage their personal finances more effectively. The system focuses on expense tracking, budget planning, financial reporting and dashboard visualisation. It also includes Software Requirements Specification (SRS) and Software Test Plan (STP) documentation to support software development and quality assurance.",

        features: [

            "Income and expense tracking",

            "Budget planning and management",

            "Financial dashboard visualisation",

            "Financial reporting and summaries",

            "Responsive and user-friendly interface",

            "Software Requirements Specification (SRS) documentation",

            "Software Test Plan (STP) documentation"

        ],

        technologies: [

            "PHP",
            "MySQL",
            "HTML",
            "CSS",
            "JavaScript"

        ],

        status: "Developed — 2026",

        github: "https://github.com/Demargherite/amypfms"

    },


    // --------------------------------------
    // LEARNIFY
    // --------------------------------------

    learnify: {

        title: "Learnify",

        category: "FULL-STACK LEARNING MANAGEMENT SYSTEM",

        image: "assets/learnify.png",

        description:
            "A database-driven learning management application designed to organise learning sessions, personal notes and track learning progress.",

        about:
            "Learnify provides a centralised platform for managing personal learning activities. The application integrates an Angular frontend with a Node.js and Express.js backend, supported by a MySQL database. It also uses JWT-based authentication to manage secure user access.",

        features: [

            "JWT-based user authentication",

            "Learning session management",

            "Personal learning notes",

            "Favourite and pinned functionalities",

            "RESTful API development",

            "Dashboard analytics and learning progress",

            "MySQL database relationships",

            "Backend API testing using Postman"

        ],

        technologies: [

            "Angular",
            "TypeScript",
            "Node.js",
            "Express.js",
            "MySQL",
            "Postman"

        ],

        status:
            "In Development — Frontend-backend integration, system testing and deployment preparation.",

        github: "https://github.com/Demargherite/learnify"

    },


    // --------------------------------------
    // TASKFLOW
    // --------------------------------------

    taskflow: {

        title: "TaskFlow",

        category: "FULL-STACK TASK MANAGEMENT SYSTEM",

        image: "assets/taskflow.png",

        description:
            "A web-based task management application designed to help users organise tasks, manage priorities and monitor task progress.",

        about:
            "TaskFlow is developed using Python and Flask, with Supabase PostgreSQL providing cloud-based data storage. The application focuses on task organisation and progress monitoring through a centralised dashboard. Flask routes handle task operations while server-side validation helps ensure data accuracy.",

        features: [

            "Create, view, update and delete tasks (CRUD)",

            "Task prioritisation",

            "Task status tracking",

            "Due date management",

            "Flask routes for task operations",

            "Supabase PostgreSQL database integration",

            "Server-side input validation",

            "Dashboard statistics for Pending, In Progress and Completed tasks"

        ],

        technologies: [

            "Python",
            "Flask",
            "Supabase",
            "PostgreSQL",
            "HTML",
            "CSS",
            "JavaScript"

        ],

        status:
            "In Development — Application testing, interface refinement and cloud deployment preparation.",

        github: "https://github.com/Demargherite/taskflow-python"

    }

};


/* ==========================================
   5. MODAL ELEMENTS
========================================== */

const projectModal = document.getElementById("projectModal");

const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");

const modalCategory = document.getElementById("modalCategory");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalAbout = document.getElementById("modalAbout");

const modalFeatures = document.getElementById("modalFeatures");

const modalTech = document.getElementById("modalTech");

const modalStatus = document.getElementById("modalStatus");

const modalGithub = document.getElementById("modalGithub");

const nextProjectButton = document.getElementById("nextProject");

const modalDetails = document.querySelector(".modal-details");


/* ==========================================
   6. PROJECT ORDER
========================================== */

const projectOrder = [

    "amyfi",
    "learnify",
    "taskflow"

];

let currentProjectIndex = 0;

let previousActiveElement = null;


/* ==========================================
   7. HELPER FUNCTION
========================================== */

function updateText(element, value) {

    if (element) {

        element.textContent = value || "";

    }

}


/* ==========================================
   8. RESET MODAL SCROLL
========================================== */

function resetModalScroll() {

    if (modalDetails) {

        modalDetails.scrollTop = 0;

    }

}


/* ==========================================
   9. DISPLAY PROJECT INFORMATION
========================================== */

function showProject(projectId) {

    const project = projects[projectId];

    if (!project) return;


    // GET PROJECT INDEX

    currentProjectIndex = projectOrder.indexOf(projectId);


    // --------------------------------------
    // PROJECT IMAGE
    // --------------------------------------

    if (modalImage) {

        modalImage.classList.add("changing");

        modalImage.onload = () => {

            modalImage.classList.remove("changing");

        };

        modalImage.onerror = () => {

            modalImage.classList.remove("changing");

            console.error(
                "Unable to load project image:",
                project.image
            );

        };

        modalImage.src = project.image;

        modalImage.alt = project.title + " homepage screenshot";

        if (modalImage.complete && modalImage.naturalWidth > 0) {

            modalImage.classList.remove("changing");

        }

    }


    // --------------------------------------
    // PROJECT INFORMATION
    // --------------------------------------

    updateText(modalCategory, project.category);

    updateText(modalTitle, project.title);

    updateText(modalDescription, project.description);

    updateText(modalAbout, project.about);

    updateText(modalStatus, project.status);


    // --------------------------------------
    // PROJECT FEATURES
    // --------------------------------------

    if (modalFeatures) {

        modalFeatures.replaceChildren();

        project.features.forEach(feature => {

            const li = document.createElement("li");

            li.textContent = feature;

            modalFeatures.appendChild(li);

        });

    }


    // --------------------------------------
    // PROJECT TECHNOLOGIES
    // --------------------------------------

    if (modalTech) {

        modalTech.replaceChildren();

        project.technologies.forEach(technology => {

            const span = document.createElement("span");

            span.textContent = technology;

            modalTech.appendChild(span);

        });

    }


    // --------------------------------------
    // GITHUB BUTTON
    // --------------------------------------

    if (modalGithub) {

        modalGithub.href = project.github;

        modalGithub.hidden = false;

        modalGithub.target = "_blank";

        modalGithub.rel = "noopener noreferrer";

    }


    // --------------------------------------
    // NEXT PROJECT BUTTON
    // --------------------------------------

    if (nextProjectButton) {

        nextProjectButton.textContent =
            currentProjectIndex === projectOrder.length - 1
                ? "Back to First Project →"
                : "Next Project →";

    }


    // --------------------------------------
    // RESET SCROLL POSITION
    // --------------------------------------

    resetModalScroll();

    requestAnimationFrame(() => {

        resetModalScroll();

    });

}


/* ==========================================
   10. OPEN PROJECT MODAL
========================================== */

function openProject(projectId) {

    if (!projects[projectId]) return;

    if (!projectModal) return;


    previousActiveElement = document.activeElement;


    // DISPLAY PROJECT

    showProject(projectId);


    // OPEN MODAL

    projectModal.classList.add("active");

    projectModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");


    // RESET SCROLL

    resetModalScroll();


    // FOCUS CLOSE BUTTON

    if (modalClose) {

        modalClose.focus();

    }

}


/* ==========================================
   11. PROJECT CARD CLICK EVENTS
========================================== */

// Clicking anywhere on a project card opens
// the corresponding project details.

const projectsGrid = document.querySelector(".projects-grid");

if (projectsGrid) {

    projectsGrid.addEventListener("click", event => {

        const projectCard = event.target.closest(".project-card");

        if (!projectCard) return;


        // Avoid opening the modal twice.

        if (event.target.closest(".project-button")) return;


        const projectId = projectCard.dataset.project;

        if (projectId && projects[projectId]) {

            openProject(projectId);

        }

    });

}


/* ==========================================
   12. EXPLORE PROJECT BUTTON
========================================== */

// Independent click event for each button.

document.querySelectorAll(".project-button").forEach(button => {

    button.addEventListener("click", event => {

        // Prevent event bubbling to project card.

        event.stopPropagation();

        const projectId = button.dataset.project;

        openProject(projectId);

    });

});


/* ==========================================
   13. NEXT PROJECT NAVIGATION
========================================== */

if (nextProjectButton) {

    nextProjectButton.addEventListener("click", () => {

        const nextIndex =
            (currentProjectIndex + 1) % projectOrder.length;

        const nextProjectId = projectOrder[nextIndex];


        // DISPLAY NEXT PROJECT

        showProject(nextProjectId);


        // KEEP DETAILS AT THE TOP

        resetModalScroll();

    });

}


/* ==========================================
   14. CLOSE PROJECT MODAL
========================================== */

function closeProjectModal() {

    if (!projectModal) return;


    projectModal.classList.remove("active");

    projectModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");


    // RESTORE PREVIOUS FOCUS

    if (
        previousActiveElement &&
        typeof previousActiveElement.focus === "function"
    ) {

        previousActiveElement.focus();

    }

}


/* ==========================================
   15. CLOSE BUTTON
========================================== */

if (modalClose) {

    modalClose.addEventListener("click", closeProjectModal);

}


/* ==========================================
   16. CLICK OUTSIDE TO CLOSE
========================================== */

if (projectModal) {

    projectModal.addEventListener("click", event => {

        if (event.target === projectModal) {

            closeProjectModal();

        }

    });

}


/* ==========================================
   17. ESCAPE KEY TO CLOSE
========================================== */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        projectModal &&
        projectModal.classList.contains("active")
    ) {

        closeProjectModal();

    }

});


/* ==========================================
   18. END OF AMY'S DREAMSCAPE PORTFOLIO
========================================== */
