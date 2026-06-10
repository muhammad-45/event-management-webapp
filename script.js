let events = [
    {
        id: "1",
        name: "Job Fair",
        date: "2026-06-15",
        description: "Finding Jobs"
    },
    {
        id: "2",
        name: "Hackathon",
        date: "2026-05-18",
        description: "Creating something new."
    }
];

const eventsContainer = document.getElementById("events-container");
const eventForm = document.getElementById("event-form");
const nameInput = document.getElementById("event-name");
const dateInput = document.getElementById("event-date");
const descInput = document.getElementById("event-desc");
const searchInput = document.getElementById("search-input");
const warningMessage = document.getElementById("warning-message");

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function isPast(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const eventDate = new Date(date);
    eventDate.setHours(0, 0, 0, 0);

    return eventDate < today;
}

function displayEvents() {
    const search = searchInput.value.toLowerCase();

    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(search) ||
        event.date.includes(search) ||
        formatDate(event.date).toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        eventsContainer.innerHTML = "<p>No events found.</p>";
        return;
    }

    eventsContainer.innerHTML = filtered.map(event => `
        <div class="event-card ${isPast(event.date) ? "past" : "upcoming"}">
            <h3>${event.name}</h3>
            <div class="event-date">${formatDate(event.date)}</div>
            <p class="event-desc">${event.description}</p>
            <button class="delete-btn" data-id="${event.id}">Delete</button>
        </div>
    `).join("");
}

eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!nameInput.value || !dateInput.value || !descInput.value) {
        warningMessage.classList.remove("hidden");
        return;
    }

    warningMessage.classList.add("hidden");

    events.push({
        id: Date.now().toString(),
        name: nameInput.value.trim(),
        date: dateInput.value,
        description: descInput.value.trim()
    });

    eventForm.reset();
    displayEvents();
});

eventsContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        events = events.filter(event => event.id !== e.target.dataset.id);
        displayEvents();
    }
});

searchInput.addEventListener("input", displayEvents);

displayEvents();
