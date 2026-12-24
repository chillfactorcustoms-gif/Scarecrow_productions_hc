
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
 // UPCOMING EVENTS
 // LOAD EVENTS FROM CMS REPOSITORY
 // =============================================

 document.addEventListener("DOMContentLoaded", function () {

     const eventsGrid = document.getElementById("upcomingEventsGrid");

     if (!eventsGrid) {
         return;
     }

     // CMS CONTENT REPOSITORY

     const CONTENT_BASE_URL =
         "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main";

     const EVENTS_JSON_URL =
         CONTENT_BASE_URL + "/data/events.json";


     // =========================================
     // EMPTY EVENTS MESSAGE
     // =========================================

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


     // =========================================
     // SAFE TEXT
     // =========================================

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


     // =========================================
     // SAFE URL
     // =========================================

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


     // =========================================
     // CMS IMAGE URL
     // =========================================

     function getEventImageUrl(value) {

         const raw = String(value ?? "").trim();

         if (!raw) {
             return "";
         }

         // IMAGE PATH FROM CMS

         if (raw.startsWith("/images/")) {

             return safeUrl(
                 CONTENT_BASE_URL + raw
             );

         }

         if (raw.startsWith("images/")) {

             return safeUrl(
                 CONTENT_BASE_URL + "/" + raw
             );

         }

         // ALREADY A FULL IMAGE URL

         return safeUrl(raw);

     }


     // =========================================
     // FORMAT EVENT DATE
     // =========================================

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


     // =========================================
     // BUILD EVENT CARD
     // =========================================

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

         const imageUrl = getEventImageUrl(
             event.image
         );

         const ticketUrl = safeUrl(
             event.ticket_url
         );

         const featured = event.featured === true;

         const locationText = [venue, city]
             .filter(Boolean)
             .join(" · ");


         // EVENT IMAGE

         const imageMarkup = imageUrl
             ? `<img
                     class="upcoming-event-image"
                     src="${imageUrl}"
                     alt="${title}"
                     loading="lazy">`
             : "";


         // FEATURED LABEL

         const featuredMarkup = featured
             ? `<span class="upcoming-event-featured">
                     FEATURED EVENT
                </span>`
             : "";


         // TICKET BUTTON

         const ticketMarkup = ticketUrl

             ? `<a
                     class="upcoming-event-button"
                     href="${ticketUrl}"
                     target="_blank"
                     rel="noopener noreferrer">

                     ${safeText(event.button_text || "VIEW EVENT DETAILS")}

                </a>`

             : `<span class="upcoming-event-button is-disabled">

                     ${safeText(event.button_text || "DETAILS COMING SOON")}

                </span>`;


         // COMPLETE EVENT CARD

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


     // =========================================
     // LOAD EVENTS FROM CMS
     // =========================================

     fetch(EVENTS_JSON_URL, {

         cache: "no-store"

     })

     .then(function (response) {

         if (!response.ok) {

             throw new Error(
                 "CMS events data could not be loaded."
             );

         }

         return response.json();

     })


     // =========================================
     // DISPLAY PUBLISHED EVENTS
     // =========================================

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


     // =========================================
     // ERROR HANDLING
     // =========================================

     .catch(function (error) {

         console.error(
             "UPCOMING EVENTS ERROR:",
             error
         );

         eventsGrid.innerHTML = emptyState;

     });

 });
