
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
