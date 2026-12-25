
/* =============================================
   SCARECROW PRODUCTIONS
   MAIN JAVASCRIPT
============================================= */


/* =============================================
   FEATURED EVENT POPUP
   LOAD EVENT INFORMATION
============================================= */

const EVENT_DATA_URL =
    "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main/data/event.json";


document.addEventListener("DOMContentLoaded", async function () {

    try {

        // LOAD EVENT INFORMATION

        const response = await fetch(EVENT_DATA_URL, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Event information could not be loaded.");
        }

        const event = await response.json();


        // CHECK WHETHER POPUP IS ENABLED

        if (event.popup_enabled !== true) {
            return;
        }


        // CHECK WHETHER VISITOR HAS ALREADY SEEN POPUP

        if (sessionStorage.getItem("featuredEventShown")) {
            return;
        }


        // LOAD POPUP HTML

        const popupResponse = await fetch("event_popup.html");

        if (!popupResponse.ok) {
            throw new Error("Event popup could not be loaded.");
        }

        const popupHTML = await popupResponse.text();


        // ADD POPUP TO THE PAGE

        document.body.insertAdjacentHTML("beforeend", popupHTML);


        // FIND POPUP ELEMENTS

        const eventModal =
            document.getElementById("featuredEventModal");

        const eventTitle =
            document.getElementById("eventTitle");

        const eventDescription =
            document.getElementById("eventDescription");

        const eventDate =
            document.getElementById("eventDate");

        const eventLocation =
            document.getElementById("eventLocation");

        const eventImage =
            document.getElementById("eventImage");

        const ticketButton =
            document.getElementById("eventTicketButton");


        // VERIFY REQUIRED ELEMENTS

        if (
            !eventModal ||
            !eventTitle ||
            !eventDescription ||
            !eventDate ||
            !eventLocation ||
            !eventImage ||
            !ticketButton
        ) {
            throw new Error(
                "One or more popup HTML elements are missing."
            );
        }


        // UPDATE EVENT INFORMATION

        eventTitle.textContent =
            event.event_title || "";

        eventDescription.textContent =
            event.event_description || "";

        eventDate.textContent =
            event.event_date || "";

        eventLocation.textContent =
            event.event_location || "";


        // UPDATE EVENT IMAGE

        if (event.event_image) {

            const imagePath = event.event_image;

            eventImage.src = imagePath.startsWith("http")
                ? imagePath
                : "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main" + imagePath;

        } else {

            eventImage.hidden = true;

        }


        // UPDATE TICKET BUTTON

        ticketButton.textContent =
            event.button_text || "BUY TICKETS";

        if (event.ticket_url) {

            ticketButton.href = event.ticket_url;

        } else {

            ticketButton.hidden = true;

        }


        // CHECK BOOTSTRAP

        if (typeof bootstrap === "undefined" || !bootstrap.Modal) {
            throw new Error("Bootstrap modal JavaScript is not loaded.");
        }


        // SHOW POPUP

        const modal = new bootstrap.Modal(eventModal);

        modal.show();

        sessionStorage.setItem(
            "featuredEventShown",
            "true"
        );


    } catch (error) {

        console.error(
            "FEATURED EVENT ERROR:",
            error
        );

    }

});


/* =============================================
   UPCOMING EVENTS
   LOAD EVENTS FROM JSON
============================================= */

document.addEventListener("DOMContentLoaded", function () {

    const eventsGrid =
        document.getElementById("upcomingEventsGrid");

    if (!eventsGrid) {
        return;
    }


    // EMPTY STATE

    const emptyState = `
        <div class="no-upcoming-events">
            <h3>NO UPCOMING EVENTS SCHEDULED</h3>
            <p>
                We are currently preparing for our next appearances.
                Check back soon for event announcements, dates,
                and locations.
            </p>
        </div>
    `;


    // PROTECT TEXT

    function safeText(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];

        });

    }


    // VALIDATE URLS

    function safeUrl(value) {

        const raw = String(value ?? "").trim();

        if (!raw) {
            return "";
        }

        try {

            const url = new URL(raw, window.location.href);

            if (
                url.protocol === "http:" ||
                url.protocol === "https:"
            ) {
                return url.href;
            }

        } catch (error) {

            return "";

        }

        return "";

    }


    // FORMAT EVENT DATE

    function formatEventDate(dateValue, timeValue) {

        if (!dateValue) {
            return "DATE TO BE ANNOUNCED";
        }

        const date = new Date(dateValue + "T12:00:00");

        if (Number.isNaN(date.getTime())) {
            return safeText(dateValue);
        }

        const formatted = date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

        return timeValue
            ? formatted + " · " + safeText(timeValue)
            : formatted;

    }


    // BUILD EVENT CARD

    function renderEvent(event) {

        const title = safeText(
            event.title || "EVENT"
        );

        const description = safeText(
            event.description || ""
        );

        const venue = safeText(
            event.venue || ""
        );

        const city = safeText(
            event.city || ""
        );

        const date = formatEventDate(
            event.date,
            event.time
        );

        const imageUrl = safeUrl(event.image);

        const ticketUrl = safeUrl(event.ticket_url);

        const featured = event.featured === true;


        const locationText = [venue, city]
            .filter(Boolean)
            .join(" · ");


        const imageMarkup = imageUrl
            ? `<img class="upcoming-event-image"
                    src="${imageUrl}"
                    alt="${title}"
                    loading="lazy">`
            : "";


        const featuredMarkup = featured
            ? `<span class="upcoming-event-featured">
                    FEATURED EVENT
               </span>`
            : "";


        const ticketMarkup = ticketUrl
            ? `<a class="upcoming-event-button"
                  href="${ticketUrl}"
                  target="_blank"
                  rel="noopener noreferrer">
                    ${safeText(event.button_text || "VIEW EVENT DETAILS")}
               </a>`
            : `<span class="upcoming-event-button is-disabled">
                    ${safeText(event.button_text || "DETAILS COMING SOON")}
               </span>`;


        return `
            <article class="upcoming-event-card">

                <div class="upcoming-event-image-wrap">

                    ${imageMarkup}

                    ${featuredMarkup}

                </div>

                <div class="upcoming-event-content">

                    <h3>${title}</h3>

                    <div class="upcoming-event-meta">

                        <span>
                            <i class="bi bi-calendar-event"
                               aria-hidden="true"></i>
                            ${date}
                        </span>

                        ${locationText ? `
                            <span>
                                <i class="bi bi-geo-alt"
                                   aria-hidden="true"></i>
                                ${locationText}
                            </span>
                        ` : ""}

                    </div>

                    ${description ? `
                        <p class="upcoming-event-description">
                            ${description}
                        </p>
                    ` : ""}

                    <div class="upcoming-event-actions">
                        ${ticketMarkup}
                    </div>

                </div>

            </article>
        `;

    }


    // LOAD UPCOMING EVENTS

    fetch("data/events.json", {
        cache: "no-store"
    })

    .then(function (response) {

        if (!response.ok) {
            throw new Error("Events data could not be loaded.");
        }

        return response.json();

    })

    .then(function (data) {

        const events = Array.isArray(data.events)
            ? data.events
            : [];


        const publishedEvents = events.filter(function (event) {

            return event && event.published === true;

        });


        if (publishedEvents.length === 0) {

            eventsGrid.innerHTML = emptyState;

            return;

        }


        eventsGrid.innerHTML = publishedEvents
            .map(renderEvent)
            .join("");

    })

    .catch(function (error) {

        console.error(
            "UPCOMING EVENTS ERROR:",
            error
        );

        eventsGrid.innerHTML = emptyState;

    });

});
