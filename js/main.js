
/* =============================================
   SCARECROW PRODUCTIONS
   MAIN JAVASCRIPT
============================================= */


/* =============================================
   CONTENT REPOSITORY
============================================= */

const CONTENT_BASE_URL =
    "https://raw.githubusercontent.com/chillfactorcustoms-gif/scarecrow_event_content/main";

const EVENT_DATA_URL =
    CONTENT_BASE_URL + "/data/event.json";

const UPCOMING_EVENTS_URL =
    CONTENT_BASE_URL + "/data/events.json";

const WEATHER_SETTINGS_URL =
    CONTENT_BASE_URL + "/data/weather.json";


/* =============================================
   SHARED HELPERS
============================================= */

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


function resolveContentImage(value) {

    const raw = String(value ?? "").trim();

    if (!raw) {
        return "";
    }

    if (/^https?:\/\//i.test(raw)) {
        return safeUrl(raw);
    }

    return safeUrl(
        CONTENT_BASE_URL + "/" + raw.replace(/^\/+/, "")
    );

}


async function loadJson(url) {

    const response = await fetch(url, {
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error("Could not load: " + url);
    }

    return response.json();

}


/* =============================================
   FEATURED EVENT POPUP
   MASTER TICKET BUTTON
============================================= */

document.addEventListener("DOMContentLoaded", async function () {

    try {

        const event = await loadJson(EVENT_DATA_URL);


        // =============================================
        // MASTER TICKET BUTTON
        // =============================================

        const masterTicketUrl = safeUrl(
            event.master_ticket_url || ""
        );

        const masterButtonText = String(
            event.master_button_text || "BUY TICKETS"
        ).trim();

        const masterTicketButtons = document.querySelectorAll(
            "[data-master-ticket-button], [data-ticket-link='master']"
        );

        masterTicketButtons.forEach(function (button) {

            if (masterTicketUrl) {

                button.href = masterTicketUrl;
                button.target = "_blank";
                button.rel = "noopener noreferrer";

                button.removeAttribute("aria-disabled");
                button.classList.remove("is-disabled");

            } else {

                button.removeAttribute("href");
                button.setAttribute("aria-disabled", "true");
                button.classList.add("is-disabled");

            }

            if (button.tagName === "A" && masterButtonText) {
                button.textContent = masterButtonText;
            }

        });


        // =============================================
        // CHECK WHETHER POPUP IS ENABLED
        // =============================================

        if (event.popup_enabled !== true) {
            return;
        }


        if (sessionStorage.getItem("featuredEventShown")) {
            return;
        }


        // LOAD POPUP HTML

        const popupResponse = await fetch("event_popup.html", {
            cache: "no-store"
        });

        if (!popupResponse.ok) {
            throw new Error("Event popup could not be loaded.");
        }

        const popupHTML = await popupResponse.text();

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

            eventImage.src =
                resolveContentImage(event.event_image);

        } else {

            eventImage.hidden = true;

        }


        // POPUP TICKET OVERRIDE, THEN MASTER LINK

        const popupTicketUrl = safeUrl(
            event.ticket_url || event.master_ticket_url || ""
        );

        ticketButton.textContent =
            event.button_text || "BUY TICKETS";

        if (popupTicketUrl) {

            ticketButton.href = popupTicketUrl;
            ticketButton.hidden = false;
            ticketButton.target = "_blank";
            ticketButton.rel = "noopener noreferrer";

        } else {

            ticketButton.hidden = true;

        }


        // CHECK BOOTSTRAP

        if (
            typeof bootstrap === "undefined" ||
            !bootstrap.Modal
        ) {
            throw new Error(
                "Bootstrap modal JavaScript is not loaded."
            );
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
   LOAD EVENTS FROM CMS REPOSITORY
============================================= */

document.addEventListener("DOMContentLoaded", async function () {

    const eventsGrid =
        document.getElementById("upcomingEventsGrid");

    if (!eventsGrid) {
        return;
    }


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

        const title = safeText(event.title || "EVENT");

        const description = safeText(event.description || "");

        const venue = safeText(event.venue || "");

        const city = safeText(event.city || "");

        const date = formatEventDate(
            event.date,
            event.time
        );

        const imageUrl =
            resolveContentImage(event.image);

        const ticketUrl =
            safeUrl(event.ticket_url);

        const featured =
            event.featured === true;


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


        // EACH EVENT KEEPS ITS OWN TICKET URL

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

    try {

        const data = await loadJson(UPCOMING_EVENTS_URL);

        const events = Array.isArray(data)
            ? data
            : Array.isArray(data.events)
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


    } catch (error) {

        console.error(
            "UPCOMING EVENTS ERROR:",
            error
        );

        eventsGrid.innerHTML = emptyState;

    }

});


/* =============================================
   LIVE WEATHER
   NATIONAL WEATHER SERVICE
============================================= */

document.addEventListener("DOMContentLoaded", function () {

    const primaryCard = document.querySelector(
        ".events-weather-primary"
    );

    const secondaryCard = document.querySelector(
        ".events-weather-secondary"
    );

    if (!primaryCard && !secondaryCard) {
        return;
    }


    const NWS_BASE_URL = "https://api.weather.gov";


    // =============================================
    // WEATHER DISPLAY HELPERS
    // =============================================

    function weatherMessage(card, message) {

        if (!card) {
            return;
        }

        const pending =
            card.querySelector(".weather-pending");

        if (pending) {
            pending.textContent = message;
            return;
        }

        const content =
            card.querySelector(".weather-live-content");

        if (content) {
            content.textContent = message;
        }

    }


    function createWeatherContent(card) {

        if (!card) {
            return null;
        }

        let content = card.querySelector(
            ".weather-live-content"
        );

        if (!content) {

            content = document.createElement("div");

            content.className = "weather-live-content";

            const pending =
                card.querySelector(".weather-pending");

            if (pending) {
                pending.remove();
            }

            card.appendChild(content);

        }

        return content;

    }


    async function fetchJson(url) {

        const response = await fetch(url, {
            cache: "no-store",
            headers: {
                "Accept": "application/geo+json, application/json"
            }
        });

        if (!response.ok) {

            throw new Error(
                "Request failed with status " + response.status
            );

        }

        return response.json();

    }


    // =============================================
    // BUILD LOCATION FROM CMS COORDINATES
    // =============================================

    function getCoordinates(name, latitude, longitude) {

        const normalizedName = String(name || "").trim();

        const lat = Number(latitude);
        const lon = Number(longitude);

        if (!normalizedName) {
            throw new Error("Weather location name is missing.");
        }

        if (
            latitude === null ||
            latitude === undefined ||
            longitude === null ||
            longitude === undefined ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lon) ||
            lat < -90 ||
            lat > 90 ||
            lon < -180 ||
            lon > 180
        ) {
            throw new Error(
                "Valid latitude and longitude are required for " +
                normalizedName + "."
            );
        }

        return {
            name: normalizedName,
            latitude: lat,
            longitude: lon
        };

    }


    // =============================================
    // GET NWS FORECAST AND CURRENT OBSERVATION
    // =============================================

    async function getWeather(coordinates) {

        const pointUrl =
            NWS_BASE_URL +
            "/points/" +
            coordinates.latitude +
            "," +
            coordinates.longitude;


        const pointData = await fetchJson(pointUrl);

        const properties = pointData.properties || {};

        const forecastUrl = properties.forecast;
        const hourlyUrl = properties.forecastHourly;
        const stationsUrl = properties.observationStations;


        if (!forecastUrl || !hourlyUrl) {

            throw new Error(
                "NWS forecast links were not available."
            );

        }


        const results = await Promise.allSettled([

            fetchJson(forecastUrl),

            fetchJson(hourlyUrl),

            stationsUrl
                ? fetchJson(stationsUrl)
                : Promise.reject(
                    new Error("Observation stations unavailable.")
                )

        ]);


        const forecastData =
            results[0].status === "fulfilled"
                ? results[0].value
                : null;

        const hourlyData =
            results[1].status === "fulfilled"
                ? results[1].value
                : null;

        const stationsData =
            results[2].status === "fulfilled"
                ? results[2].value
                : null;


        let observation = null;

        const station = stationsData?.features?.[0];

        const stationId =
            station?.properties?.stationIdentifier;


        if (stationId) {

            try {

                const observationData = await fetchJson(
                    NWS_BASE_URL +
                    "/stations/" +
                    encodeURIComponent(stationId) +
                    "/observations/latest"
                );

                observation =
                    observationData.properties || null;

            } catch (error) {

                console.warn(
                    "CURRENT OBSERVATION UNAVAILABLE:",
                    error
                );

            }

        }


        return {
            location: coordinates.name,
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            forecast: forecastData?.properties?.periods || [],
            hourly: hourlyData?.properties?.periods || [],
            observation: observation
        };

    }


    // =============================================
    // TEMPERATURE FORMAT
    // =============================================

    function formatTemperature(value) {

        if (
            value === null ||
            value === undefined ||
            Number.isNaN(Number(value))
        ) {
            return "N/A";
        }

        return Math.round(Number(value)) + "°F";

    }


    // =============================================
    // DISPLAY WEATHER CARD
    // =============================================

    function renderWeather(card, weather) {

        if (!card) {
            return;
        }

        const heading = card.querySelector("h3");

        if (heading) {
            heading.textContent = weather.location.toUpperCase();
        }


        const content = createWeatherContent(card);

        if (!content) {
            return;
        }


        const observation = weather.observation;

        const currentTemperature =
            observation?.temperature?.value !== null &&
            observation?.temperature?.value !== undefined
                ? Math.round(
                    observation.temperature.value * 9 / 5 + 32
                )
                : null;


        const currentCondition =
            observation?.textDescription ||
            weather.hourly[0]?.shortForecast ||
            "Conditions unavailable";


        const windSpeed =
            observation?.windSpeed?.value !== null &&
            observation?.windSpeed?.value !== undefined
                ? Math.round(
                    observation.windSpeed.value * 0.621371
                ) + " mph"
                : "Unavailable";


        const humidity =
            observation?.relativeHumidity?.value !== null &&
            observation?.relativeHumidity?.value !== undefined
                ? Math.round(observation.relativeHumidity.value) + "%"
                : "Unavailable";


        const forecast = weather.forecast.slice(0, 4);


        const forecastMarkup = forecast.map(function (period) {

            return `
                <div class="weather-forecast-period">

                    <strong>${safeText(period.name)}</strong>

                    <span>${safeText(period.shortForecast)}</span>

                    <b>${formatTemperature(period.temperature)}</b>

                </div>
            `;

        }).join("");


        const currentTemperatureText =
            currentTemperature !== null
                ? currentTemperature + "°F"
                : "Unavailable";


        content.innerHTML = `

            <div class="weather-current">

                <span class="weather-current-label">
                    CURRENT CONDITIONS
                </span>

                <strong class="weather-temperature">
                    ${currentTemperatureText}
                </strong>

                <p class="weather-condition">
                    ${safeText(currentCondition)}
                </p>

            </div>

            <div class="weather-details">

                <span>WIND: ${safeText(windSpeed)}</span>

                <span>HUMIDITY: ${safeText(humidity)}</span>

            </div>

            <div class="weather-forecast">

                <h4>UPCOMING FORECAST</h4>

                ${forecastMarkup || `
                    <p>Forecast currently unavailable.</p>
                `}

            </div>

            <p class="weather-updated">
                Weather data provided by the National Weather Service.
            </p>

        `;

    }


    // =============================================
    // WEATHER ALERTS
    // =============================================

    async function showWeatherAlerts(card, coordinates) {

        if (!card) {
            return;
        }

        try {

            const url =
                NWS_BASE_URL +
                "/alerts/active?point=" +
                coordinates.latitude +
                "," +
                coordinates.longitude;


            const data = await fetchJson(url);

            const alerts = (data.features || []).map(function (feature) {

                const properties = feature.properties || {};

                return {
                    event: properties.event || "Weather Alert",
                    headline: properties.headline || "",
                    severity: properties.severity || "Unknown"
                };

            });


            let alertBox = card.querySelector(".weather-alerts");

            if (!alertBox) {

                alertBox = document.createElement("div");

                alertBox.className = "weather-alerts";

                card.appendChild(alertBox);

            }


            if (!alerts.length) {

                alertBox.innerHTML = `
                    <p class="weather-no-alerts">
                        NO ACTIVE WEATHER ALERTS
                    </p>
                `;

                return;

            }


            alertBox.innerHTML = `
                <h4>WEATHER ALERTS</h4>

                ${alerts.map(function (alert) {

                    return `
                        <div class="weather-alert-item">

                            <strong>${safeText(alert.event)}</strong>

                            <span>${safeText(alert.severity)}</span>

                            <p>${safeText(alert.headline)}</p>

                        </div>
                    `;

                }).join("")}
            `;


        } catch (error) {

            console.warn(
                "WEATHER ALERTS UNAVAILABLE:",
                error
            );

        }

    }


    // =============================================
    // LOAD WEATHER SETTINGS FROM CMS
    // =============================================

    let weatherRefreshInProgress = false;

    async function initializeWeather() {

        if (weatherRefreshInProgress) {
            return;
        }

        weatherRefreshInProgress = true;

        try {

            const settings =
                await loadJson(WEATHER_SETTINGS_URL);


            // WEATHER DISABLED IN CMS

            if (settings.weather_enabled !== true) {

                if (primaryCard) {
                    primaryCard.hidden = true;
                }

                if (secondaryCard) {
                    secondaryCard.hidden = true;
                }

                return;

            }


            // PRIMARY LOCATION

            const primaryLocation = getCoordinates(
                settings.primary_location || "Fresno, CA",
                settings.primary_latitude,
                settings.primary_longitude
            );


            if (primaryCard) {

                primaryCard.hidden = false;

                weatherMessage(
                    primaryCard,
                    "LOADING LIVE WEATHER..."
                );

            }


            // SECOND LOCATION

            const secondEnabled =
                settings.secondary_weather_enabled === true;

            const secondaryLocationName =
                String(settings.secondary_location || "").trim();


            if (secondaryCard) {

                secondaryCard.hidden =
                    !(secondEnabled && secondaryLocationName);

            }


            // LOAD PRIMARY WEATHER

            if (primaryCard) {

                try {

                    const primaryWeather =
                        await getWeather(primaryLocation);

                    renderWeather(
                        primaryCard,
                        primaryWeather
                    );

                    showWeatherAlerts(
                        primaryCard,
                        primaryLocation
                    );

                } catch (error) {

                    console.error(
                        "PRIMARY WEATHER ERROR:",
                        error
                    );

                    weatherMessage(
                        primaryCard,
                        "LIVE WEATHER CURRENTLY UNAVAILABLE"
                    );

                }

            }


            // LOAD SECOND WEATHER LOCATION

            if (
                secondEnabled &&
                secondaryLocationName &&
                secondaryCard
            ) {

                weatherMessage(
                    secondaryCard,
                    "LOADING LIVE WEATHER..."
                );


                try {

                    const secondaryLocation = getCoordinates(
                        secondaryLocationName,
                        settings.secondary_latitude,
                        settings.secondary_longitude
                    );

                    const secondaryWeather =
                        await getWeather(secondaryLocation);

                    renderWeather(
                        secondaryCard,
                        secondaryWeather
                    );

                    showWeatherAlerts(
                        secondaryCard,
                        secondaryLocation
                    );

                } catch (error) {

                    console.error(
                        "SECONDARY WEATHER ERROR:",
                        error
                    );

                    weatherMessage(
                        secondaryCard,
                        "LIVE WEATHER CURRENTLY UNAVAILABLE"
                    );

                }

            }

        } catch (error) {

            console.error(
                "WEATHER SETTINGS ERROR:",
                error
            );

            if (primaryCard) {
                weatherMessage(
                    primaryCard,
                    "WEATHER SETTINGS COULD NOT BE LOADED"
                );
            }

            if (secondaryCard) {
                weatherMessage(
                    secondaryCard,
                    "WEATHER SETTINGS COULD NOT BE LOADED"
                );
            }

        } finally {

            weatherRefreshInProgress = false;

        }

    }


    // INITIAL WEATHER LOAD

    initializeWeather();


    // REFRESH WEATHER EVERY 30 MINUTES

    window.setInterval(function () {

        initializeWeather();

    }, 30 * 60 * 1000);

});


/* =============================================
   END OF MAIN JAVASCRIPT
============================================= */
