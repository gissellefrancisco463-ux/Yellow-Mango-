/*** Dark Mode ***/

const themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
};

themeButton.addEventListener("click", toggleDarkMode);


/*** Scroll Animation ***/

// Select the sections that should animate.
const revealableContainers = document.querySelectorAll(
    ".hero-section, #id-2, .discover-container, .recipe-container, #rsvp, .block, .footer"
);

// Give each selected section the revealable class.
for (let i = 0; i < revealableContainers.length; i++) {
    revealableContainers[i].classList.add("revealable");
}

// Observe whether each section is inside the screen.
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Fade in and move upward.
                entry.target.classList.add("active");
            } else {
                // Hide it again so the animation can repeat.
                entry.target.classList.remove("active");
            }
        });
    },
    {
        threshold: 0.15
    }
);

// Observe every revealable section.
revealableContainers.forEach((container) => {
    revealObserver.observe(container);
});


/*** RSVP Form ***/

const rsvpButton = document.getElementById("rsvp-button");
const rsvpForm = document.getElementById("rsvp-form");
const modal = document.getElementById("success-modal");
const modalText = document.getElementById("modal-text");

let count = 3;


/*** Success Modal ***/

const toggleModal = (person) => {
    // Add the user's information to the message.
    modalText.textContent =
        `Thanks for RSVPing, ${person.name}! We’re excited to have someone from ${person.state} join Yellow Mango!`;

    // Display the modal.
    modal.style.display = "flex";

    // Hide the modal automatically after five seconds.
    setTimeout(() => {
        modal.style.display = "none";
    }, 5000);
};


/*** Add Participant ***/

const addParticipant = (person) => {
    const participants = document.querySelector(".rsvp-participants");

    // Create the new RSVP message.
    const newParticipant = document.createElement("p");

    newParticipant.textContent =
        `🎟️ ${person.name} from ${person.state} has RSVP'd.`;

    participants.appendChild(newParticipant);

    // Increase and update the RSVP count.
    count = count + 1;

    const rsvpCount = document.getElementById("rsvp-count");

    rsvpCount.textContent =
        `⭐ ${count} people have RSVP'd to this event!`;

    // Display the success modal.
    toggleModal(person);

    // Clear the form after the information is saved.
    rsvpForm.reset();
};


/*** Form Validation ***/

const validateForm = (event) => {
    event.preventDefault();

    let containsErrors = false;

    const rsvpInputs = document.querySelectorAll("#rsvp-form input");

    // Create an object containing the RSVP information.
    const person = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        state: document.getElementById("state").value.trim()
    };

    for (let i = 0; i < rsvpInputs.length; i++) {
        const input = rsvpInputs[i];
        const value = input.value.trim();

        // Check for short inputs and invalid email formatting.
        if (value.length < 2 || !input.checkValidity()) {
            containsErrors = true;
            input.classList.add("error");
        } else {
            input.classList.remove("error");
        }
    }

    // Only add the participant and display the modal
    // when every field is valid.
    if (!containsErrors) {
        addParticipant(person);
    }
};


// Validate the form when submitted.
rsvpForm.addEventListener("submit", validateForm);