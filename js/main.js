
// =============================================
// SCARECROW PRODUCTIONS
// FEATURED EVENT POP-UP
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // LOAD FEATURED EVENT WINDOW
    // CLIENT: EVENT INFORMATION IS EDITED IN
    // event_popup.html
    // =========================================

    fetch("event_popup.html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Event pop-up could not be loaded.");
            }

            return response.text();

        })

        .then(html => {

            // ADD POP-UP TO THE HOMEPAGE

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
