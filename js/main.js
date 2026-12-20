
// =============================================
// SCARECROW PRODUCTIONS
// FEATURED EVENT POP-UP SETTINGS
// =============================================

// CHANGE TO true TO TURN POP-UP ON
// CHANGE TO false TO TURN POP-UP OFF

const FEATURED_EVENT_POPUP_ENABLED = false;


// =============================================
// LOAD FEATURED EVENT WINDOW
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // STOP HERE IF POP-UP IS TURNED OFF

    if (!FEATURED_EVENT_POPUP_ENABLED) {
        return;
    }

    // =========================================
    // LOAD EVENT INFORMATION
    // =========================================

    fetch("event_popup.html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Event pop-up could not be loaded.");
            }

            return response.text();

        })

        .then(html => {

            // ADD POP-UP TO THE PAGE

            document.body.insertAdjacentHTML("beforeend", html);

            // =====================================
            // CHECK IF VISITOR HAS SEEN THE POP-UP
            // =====================================

            const eventModal = document.getElementById(
                "featuredEventModal"
            );

            if (
                eventModal &&
                !sessionStorage.getItem("featuredEventShown")
            ) {

                // OPEN FEATURED EVENT WINDOW

                const modal = new bootstrap.Modal(eventModal);

                modal.show();

                // REMEMBER THAT VISITOR HAS SEEN IT

                sessionStorage.setItem(
                    "featuredEventShown",
                    "true"
                );

            }

        })

        // =====================================
        // ERROR HANDLING
        // =====================================

        .catch(error => {

            console.error(
                "FEATURED EVENT ERROR:",
                error
            );

        });

});

// =============================================
// SCARECROW PRODUCTIONS
// FEATURED EVENT POPUP
// =============================================

const EVENT_DATA_URL =
    "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main/data/event.json";

document.addEventListener("DOMContentLoaded", async function () {

    try {

        // LOAD EVENT INFORMATION
        const response = await fetch(EVENT_DATA_URL);

        if (!response.ok) {
            throw new Error("Event information could not be loaded.");
        }

        const event = await response.json();

        // CHECK WHETHER POPUP IS ENABLED
        if (event.popup_enabled !== true) {
            return;
        }

        // LOAD POPUP HTML
        const popupResponse = await fetch("event_popup.html");

        if (!popupResponse.ok) {
            throw new Error("Event popup could not be loaded.");
        }

        const popupHTML = await popupResponse.text();

        document.body.insertAdjacentHTML("beforeend", popupHTML);

        // GET POPUP ELEMENTS
        const eventModal = document.getElementById("featuredEventModal");

        const eventTitle = document.getElementById("eventTitle");
        const eventDescription = document.getElementById("eventDescription");
        const eventDate = document.getElementById("eventDate");
        const eventLocation = document.getElementById("eventLocation");
        const eventImage = document.getElementById("eventImage");
        const ticketButton = document.getElementById("eventTicketButton");

        // UPDATE EVENT INFORMATION
        eventTitle.textContent = event.event_title || "";
        eventDescription.textContent = event.event_description || "";
        eventDate.textContent = event.event_date || "";
        eventLocation.textContent = event.event_location || "";

        // UPDATE EVENT IMAGE
        if (event.event_image) {
            eventImage.src = "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main" + event.event_image;
        }

        // UPDATE TICKET BUTTON
        ticketButton.textContent = event.button_text || "BUY TICKETS";

        if (event.ticket_url) {
            ticketButton.href = event.ticket_url;
        } else {
            ticketButton.hidden = true;
        }

        // SHOW POPUP ONCE PER BROWSER SESSION
        if (!sessionStorage.getItem("featuredEventShown")) {

            const modal = new bootstrap.Modal(eventModal);

            modal.show();

            sessionStorage.setItem("featuredEventShown", "true");
        }

    } catch (error) {

        console.error("FEATURED EVENT ERROR:", error);

    }

});
