/* FONTS */
@font-face {
    font-family: 'Capture it';
    src: url('../fonts/capture_it.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

/* BRAND COLORS */

:root {
    --charcoal: #111014;
    --smoky-purple: #272433;
    --crimson: #8B101C;
    --silver: #D0CDD0;
    --burgundy: #713A55;
    --neon-red: #E60012;
}

/* GENERAL PAGE SETTINGS */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: var(--charcoal);
    background-image: url("../img/corn_field_background.png");
    background-size: cover;
    background-position: center top;
    background-attachment: scroll;
    background-repeat: no-repeat;
    color: var(--silver);
    font-family: 'Montserrat', sans-serif;
}

h1,
h2,
h3 {
    font-family: 'Capture it', Arial, sans-serif;
}

/* TOP INFORMATION BAR */
.top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    padding: 12px 5%;
    background-color: var(--smoky-purple);
    color: var(--silver);
}

.top-bar-services span {
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.top-bar-services a {
    color: var(--silver);
    font-size: 15px;
    letter-spacing: 1px;
    text-decoration: none;
    font-weight: bold;
}

.top-bar-social {
    display: flex;
    gap: 15px;
}

/* MAIN NAVIGATION */
.main-nav {
    padding: 20px 5%;
    background-color: var(--charcoal);
    position: relative;
}

.main-nav .nav-logo a {
    color: var(--silver);
    font-family: 'Capture it', Arial, sans-serif;
    font-size: 30px;
    font-weight: bold;
    letter-spacing: 2px;
    text-decoration: none;
    text-transform: uppercase;
}

.nav-logo img {
    width: 100px;
    height: auto;
    display: block;
}

.nav-menu {
    gap: 16px;
    position: relative;
    left: 0;
}

.nav-menu a {
    color: var(--silver);
    font-size: 16px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    text-transform: uppercase;
    white-space: nowrap;
    transition: color 0.3s ease,
            background-color 0.3s ease,
            text-shadow 0.3s ease;
}

.nav-menu a:hover {
    color: var(--crimson);
    text-shadow:
        0 0 5px rgba(139, 16, 28, 0.7),
        0 0 12px rgba(139, 16, 28, 0.5);
}

.nav-menu .booking-link {
    padding: 10px 16px;
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
}

.nav-menu .booking-link:hover {
    background-color: var(--burgundy);
    color: var(--silver);
}

/* HOMEPAGE HERO BANNER */
.hero-section {
    position: relative;
    overflow: hidden;
    padding: 0;
}

.hero-banner-image {
    display: block;
    width: calc(100% + 60px);
    height: auto;
    position: relative;
    left: -60px;
}

/* QUICK-LINK CARDS */
.quick-links-section {
    padding: 0;
}

.quick-link-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 100px;
    padding: 12px 12px 4px;
    border: none;
    border-radius: 4px;
    background-color: rgba(17, 16, 20, 0.62);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    color: var(--silver);
    text-align: center;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.quick-link-card:hover,
.quick-link-card:focus-visible {
    background-color: rgba(17, 16, 20, 0.78);
}

.quick-link-card:hover h2,
.quick-link-card:focus-visible h2 {
    color: var(--neon-red);
}

.quick-link-card:hover p,
.quick-link-card:focus-visible p {
    color: var(--silver);
}

.quick-link-card:hover h2,
.quick-link-card:hover p,
.quick-link-card:focus-visible h2,
.quick-link-card:focus-visible p {
    color: var(--silver);
}

/* HOMEPAGE MAIN PANELS */
.homepage-main-panels > section {
    padding: 25px;
    border: none;
    border-radius: 4px;
    background-color: rgba(17, 16, 20, 0.62);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
}

.homepage-main-panels h2 {
    margin-bottom: 15px;
    font-size: 24px;
    letter-spacing: 1px;
}

.homepage-main-panels h2::after {
    content: "";
    display: block;
    width: 65px;
    height: 3px;
    margin-top: 12px;
    background-color: var(--crimson);
}

.homepage-main-panels p {
    max-width: 850px;
    margin-bottom: 20px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.7;
}

.homepage-main-panels a {
    color: var(--silver);
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    transition: color 0.3s1 ease;
}

.homepage-main-panels a:hover {
    color: var(--crimson);
}

/* HOMEPAGE PHOTO PLACEHOLDERS */
.homepage-main-panels .photo-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 180px;
    margin-bottom: 20px;
    padding: 20px;
    border: 1px dashed var(--silver);
    background-color: rgba(39, 36, 51, 0.55);
    color: var(--silver);
    font-size: 14px;
    letter-spacing: 2px;
    text-align: center;
}



/* CREEPING FOG ANIMATION */
.hero-section::after,
.events-header::after {
    position: absolute;
    inset: 0;
    z-index: 2;
    content: "";
    pointer-events: none;
    background:
        radial-gradient(ellipse at 20% 80%, rgba(208, 205, 208, 0.18), transparent 55%),
        radial-gradient(ellipse at 75% 65%, rgba(113, 58, 85, 0.20), transparent 60%),
        radial-gradient(ellipse at 50% 100%, rgba(208, 205, 208, 0.15), transparent 50%);
    background-size: 200% 200%;
    animation: creeping-fog 4s ease-in-out infinite alternate;
}

.events-header h1,
.events-header p {
    position: relative;
    z-index: 2;
}

@keyframes creeping-fog {
    0% {
        background-position: 0% 50%;
    }

    100% {
        background-position: 100% 50%;
    }
}

/* EXPERIENCE PAGE HERO */
.experience-page .page-hero {
    background-color: rgba(17, 16, 20, 0.82);
    padding: 60px 5%;
    text-align: center;
    border-bottom: 2px solid var(--crimson);
}

.experience-page .page-hero h1 {
    font-size: 48px;
    letter-spacing: 4px;
    text-shadow: 0 0 15px rgba(139, 16, 28, 0.7);
    margin-bottom: 15px;
}

.experience-page .page-hero p {
    margin: 0 auto 35px;
    font-size: 15px;
    letter-spacing: 3px;
}

.experience-video {
    width: 100%;
    max-width: 1100px;
    aspect-ratio: 16 / 9;
    margin: 0 auto;
    border: 2px solid var(--burgundy);
    box-shadow: 0 0 25px rgba(139, 16, 28, 0.35);
    overflow: hidden;
}

.experience-video .hero-video {
    width: 100%;
    height: 100%;
    display: block;
    border: 0;
}

.section-photo {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
}

/* FLYING RAVEN */
.flying-raven {
    position: absolute;
    top: 50%;
    left: -150px;
    width: 140px;
    height: auto;
    z-index: 10;
    transform: translateY(-50%);
    animation: raven-fly 12s linear infinite;
}

@keyframes raven-fly {
    from {
        left: -150px;
    }

    to {
        left: calc(100% + 150px);
    }
}

/* EVENT PAGE STYLES */
.events-header {
    text-align: center;
    padding: 60px 20px;
    position: relative;
    isolation: isolate;
    min-height: 100vh;
}

.events-header h1 {
    letter-spacing: 3px;
    font-weight: bold;
}

.events-header p {
    color: var(--silver);
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 1.6;
    margin-top: 15px;
}

/* RAVENSVILLE WELCOME BANNER */
.ravensville-banner {
    width: 100%;
    padding: 40px 0;
    text-align: center;
}

.ravensville-banner img {
    width: 100%;
    max-width: 1200px;
    height: auto;
    display: block;
    margin: 0 auto;
    border: 2px solid var(--burgundy);
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.5);
}

/* RAVENSVILLE INTRODUCTION */
.ravensville-intro {
    padding: 50px 20px;
    background: rgba(17, 16, 20, 0.85);
    border-top: 1px solid var(--burgundy);
}

.ravensville-intro h1 {
    letter-spacing: 3px;
    margin-bottom: 25px;
}

.ravensville-intro p {
    color: var(--silver);
    font-size: 18px;
    line-height: 1.8;
    max-width: 850px;
    margin: 15px auto;
}

/* FEATURED EVENT POP-UP */
#featuredEventModal .modal-content {
    background: var(--charcoal);
    color: var(--silver);
    border: 2px solid var(--burgundy);
    box-shadow: 0 0 25px rgba(139, 16, 28, 0.7);
}

#featuredEventModal .modal-header {
    border-bottom: 1px solid var(--burgundy);
}

#featuredEventModal .modal-title {
    color: var(--silver);
    font-family: 'Capture it', serif;
    letter-spacing: 2px;
}

#featuredEventModal .btn-close {
    filter: invert(1);
}

.featured-event-image {
    width: 100%;
    max-height: 400px;
    object-fit: contain;
    margin-bottom: 25px;
}

#featuredEventModal h3 {
    margin-bottom: 15px;
}

#featuredEventModal .btn-danger {
    background-color: var(--crimson);
    border-color: var(--crimson);
    padding: 12px 30px;
    letter-spacing: 2px;
}

#featuredEventModal .btn-danger:hover {
    background-color: var(--burgundy);
    border-color: var(--burgundy);
}

#featuredEventModal a:not(.btn) {
    color: var(--silver);
    text-decoration: none;
}

#featuredEventModal a:not(.btn):hover {
    color: var(--crimson);
}

/* THE STORY OF RAVENSVILLE */
.ravensville-story {
    padding: 60px 20px;
    background: rgba(17, 16, 20, 0.88);
    border-top: 1px solid var(--burgundy);
}

.ravensville-story h2 {
    letter-spacing: 3px;
    margin-bottom: 35px;
}

.ravensville-story p {
    color: var(--silver);
    font-size: 18px;
    line-height: 1.9;
    max-width: 1200px;
    margin: 30px auto;
    text-align: center;
}

/* =========================================
   NEW HOMEPAGE DESIGN
   DESKTOP / TABLET / MOBILE
========================================= */

/* UPCOMING EVENTS */
.upcoming-events-section {
    width: min(1200px, 90%);
    margin: 55px auto;
    padding: 35px;
    background-color: rgba(17, 16, 20, 0.68);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.upcoming-events-section h2,
.feature-links-section h2,
.about-home-section h2 {
    margin-bottom: 25px;
    font-size: clamp(26px, 3vw, 38px);
    letter-spacing: 2px;
    text-align: center;
}

.upcoming-events-section > p {
    max-width: 850px;
    margin: 0 auto 30px;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.8;
    text-align: center;
}

.event-card {
    height: 100%;
    overflow: hidden;
    background-color: rgba(17, 16, 20, 0.82);
    color: var(--silver);
    text-align: center;
}

.event-card img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
}

.event-card .event-image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 16 / 9;
    padding: 15px;
    background-color: rgba(39, 36, 51, 0.8);
    color: var(--silver);
    font-size: 13px;
    letter-spacing: 2px;
}

.event-card-content {
    padding: 22px 18px;
}

.event-card h3 {
    margin-bottom: 12px;
    color: var(--silver);
    font-size: 22px;
    letter-spacing: 1px;
}

.event-card p {
    margin-bottom: 18px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.7;
}

.event-card h3 {
    margin-bottom: 12px;
    font-size: 22px;
    letter-spacing: 1px;
}

.event-card a:hover,
.event-card a:focus-visible {
    background-color: var(--smoky-purple);
    color: var(--silver);
}

/* FOUR FEATURE LINKS */
.feature-links-section {
    width: min(1200px, 90%);
    margin: 55px auto;
}

.feature-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    min-height: 180px;
    padding: 28px 20px;
    background-color: rgba(17, 16, 20, 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    color: var(--silver);
    text-align: center;
    text-decoration: none;
    transition: background-color 0.3s ease, transform 0.3s ease;
}

.feature-card:hover,
.feature-card:focus-visible {
    background-color: rgba(39, 36, 51, 0.92);
    color: var(--silver);
    transform: translateY(-4px);
}

.feature-card h3 {
    margin-bottom: 12px;
    font-size: 23px;
    letter-spacing: 1px;
}

.feature-card p {
    margin: 0;
    color: var(--silver);
    font-size: 13px;
    line-height: 1.7;
}

/* ABOUT SCARECROW PRODUCTIONS */
.about-home-section {
    width: min(1200px, 90%);
    margin: 55px auto;
    padding: 38px;
    background-color: rgba(17, 16, 20, 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    text-align: center;
}

.about-home-section p {
    max-width: 900px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.9;
}

/* COMPACT HOMEPAGE FOOTER */
.home-footer {
    padding: 22px 5% 12px;
    background-color: rgba(17, 16, 20, 0.88);
    text-align: left;
}

.footer-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
    width: min(1200px, 100%);
    margin: 0 auto;
}

.footer-brand h2 {
    margin: 0 0 5px;
    font-size: 23px;
    letter-spacing: 1px;
}

.footer-brand p {
    margin: 0;
    color: var(--silver);
    font-size: 12px;
}

.home-footer .footer-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 18px;
    margin: 0;
}

.home-footer .footer-links a {
    color: var(--silver);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-decoration: none;
    text-transform: uppercase;
}

.home-footer .footer-links a:hover,
.home-footer .footer-links a:focus-visible {
    color: var(--crimson);
}


.footer-social {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
    flex-shrink: 0;
}

.site-footer .footer-social a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    color: var(--silver);
    font-size: 18px;
    font-weight: bold;
    text-decoration: none;
    transition: all 0.3s ease;
}

.home-footer .footer-social a:hover {
    border-color: var(--crimson);
    background-color: var(--crimson);
    color: var(--silver);
}


.footer-bottom {
    width: min(1200px, 100%);
    margin: 15px auto 0;
    padding-top: 10px;
    border-top: 1px solid rgba(208, 205, 208, 0.18);
    text-align: center;
}

.footer-bottom p {
    margin: 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 10px;
}

/* TABLET LAYOUT */
@media (max-width: 991px) {
    .upcoming-events-section,
    .feature-links-section,
    .about-home-section {
        width: 92%;
    }

    .upcoming-events-section,
    .about-home-section {
        padding: 28px;
    }

    .feature-card {
        min-height: 160px;
    }

    .footer-main {
        align-items: flex-start;
    }
}

/* MOBILE LAYOUT */
@media (max-width: 767px) {
    .upcoming-events-section,
    .about-home-section {
        width: 94%;
        margin: 35px auto;
        padding: 22px 16px;
    }

    .feature-links-section {
        width: 94%;
        margin: 35px auto;
    }

    .upcoming-events-section h2,
    .feature-links-section h2,
    .about-home-section h2 {
        margin-bottom: 18px;
        font-size: 26px;
    }

    .event-card-content {
        padding: 18px 14px;
    }

    .feature-card {
        min-height: 135px;
        padding: 22px 15px;
    }

    .home-footer .footer-main {
        flex-direction: column;
        align-items: center;
        gap: 15px;
        text-align: center;
    }

    .site-footer .footer-links {
        justify-content: center;
        gap: 12px 18px;
    }
}

.footer-brand h2 {
        font-size: 20px;
    }

/* =========================================
   NEW SCARECROW PRODUCTIONS HOMEPAGE
   DESKTOP / TABLET / MOBILE
========================================= */


/* =========================================
   MAIN NAVIGATION LOGO
========================================= */

.nav-logo {
    display: flex;
    flex-direction: column;
    color: var(--silver);
    font-family: 'Capture it', Arial, sans-serif;
    font-size: 25px;
    line-height: 1;
    letter-spacing: 2px;
    text-decoration: none;
}

.nav-logo:hover {
    color: var(--silver);
}


/* =========================================
   MOBILE HAUNTED EXPERIENCE
========================================= */

.upcoming-events-section {
    width: min(1200px, 92%);
    margin: 55px auto;
    padding: 35px;
    background-color: rgba(17, 16, 20, 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.upcoming-events-section h2,
.feature-links-section h2,
.about-home-section h2 {
    margin-bottom: 22px;
    font-size: clamp(25px, 3vw, 36px);
    letter-spacing: 2px;
    text-align: center;
}

.upcoming-events-section > .container-fluid > .text-center > p {
    max-width: 850px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.8;
}


/* =========================================
   HAUNT THEME CARDS
========================================= */

.event-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background-color: rgba(17, 16, 20, 0.88);
    color: var(--silver);
    text-align: center;
}

.event-card img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
}

.event-card-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    padding: 22px 18px;
}

.event-card h3 {
    margin-bottom: 14px;
    font-size: 23px;
    letter-spacing: 1px;
}

.event-card p {
    flex: 1;
    margin-bottom: 20px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.8;
}

.event-card a:not(:has(img)) {
    display: inline-block;
    padding: 10px 17px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.event-card a:hover {
    background-color: var(--smoky-purple);
    color: var(--silver);
}


/* =========================================
   IMAGE PLACEHOLDERS
========================================= */

.event-image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 190px;
    padding: 20px;
    background-color: rgba(39, 36, 51, 0.85);
    color: var(--silver);
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 2px;
    text-align: center;
}


/* =========================================
   MORE FROM SCARECROW PRODUCTIONS
========================================= */

.feature-links-section {
    width: min(1200px, 92%);
    margin: 55px auto;
}

.feature-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    padding-bottom: 22px;
    background-color: rgba(17, 16, 20, 0.78);
    color: var(--silver);
    text-align: center;
    text-decoration: none;
    transition: background-color 0.3s ease,
                transform 0.3s ease;
}

.feature-card:hover {
    background-color: rgba(39, 36, 51, 0.95);
    color: var(--silver);
    transform: translateY(-4px);
}

.feature-card img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
}

.feature-card .event-image-placeholder {
    aspect-ratio: 16 / 10;
}

.feature-card h3 {
    margin: 20px 12px 10px;
    font-size: 21px;
    letter-spacing: 1px;
}

.feature-card p {
    flex: 1;
    margin: 0 18px 18px;
    color: var(--silver);
    font-size: 13px;
    line-height: 1.7;
}

.feature-card span {
    align-self: center;
    padding: 9px 16px;
    border: 1px solid var(--silver);
    color: var(--silver);
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1px;
}


/* =========================================
   ABOUT SCARECROW PRODUCTIONS
========================================= */

.about-home-section {
    width: min(1200px, 92%);
    margin: 55px auto;
    padding: 38px;
    background-color: rgba(17, 16, 20, 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    text-align: center;
}

.about-home-section p {
    max-width: 900px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.9;
}

/* =========================================
   TABLET LAYOUT
========================================= */

@media (max-width: 991px) {

    .upcoming-events-section,
    .feature-links-section,
    .about-home-section {
        width: 94%;
    }

    .upcoming-events-section,
    .about-home-section {
        padding: 25px;
    }

    .footer-main {
        gap: 15px;
    }

    .footer-brand h2 {
        font-size: 19px;
    }

    .home-footer .footer-links {
        gap: 8px;
    }

}


/* =========================================
   MOBILE LAYOUT
========================================= */

@media (max-width: 767px) {

    .upcoming-events-section,
    .feature-links-section,
    .about-home-section {
        width: 94%;
        margin: 35px auto;
    }

    .upcoming-events-section,
    .about-home-section {
        padding: 22px 16px;
    }

    .feature-links-section h2,
    .upcoming-events-section h2,
    .about-home-section h2 {
        font-size: 25px;
    }

    .event-card-content {
        padding: 20px 15px;
    }

    .feature-card {
        min-height: 0;
    }

    .home-footer .footer-main {
        flex-direction: column;
        gap: 18px;
    }

    .footer-divider {
        width: 80%;
        min-height: 1px;
        height: 1px;
    }

    .home-footer .footer-brand,
.home-footer .footer-center {
    width: 100%;
}

    .home-footer .footer-social {
        flex: none;
    }

}


/* =========================================
   SMALL PHONE LAYOUT
========================================= */

@media (max-width: 576px) {

    .event-card h3 {
        font-size: 21px;
    }

    .about-home-section p {
        font-size: 14px;
    }

    .home-footer .footer-brand h2 {
        font-size: 19px;
    }

}


/* =========================================
   THE EXPERIENCE PAGE
========================================= */

/* EXPERIENCE HERO */

.experience-page-hero {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 190px;
    padding: 32px 20px;
    background:
        linear-gradient(rgba(17, 16, 20, 0.48), rgba(17, 16, 20, 0.75)),
        url("../img/corn_field_background.png") center 45% / cover no-repeat;
    border-bottom: 2px solid var(--crimson);
    text-align: center;
}

.experience-hero-content h1 {
    margin-bottom: 12px;
    color: #F04452;
    font-size: clamp(34px, 5vw, 58px);
    letter-spacing: 3px;
    animation: experience-hero-flicker 7.1s infinite !important;
}

@keyframes experience-hero-flicker {
    0%, 17%, 18%, 19%, 46%, 47%, 100% {
        opacity: 1;
        text-shadow:
            0 0 5px #F04452,
            0 0 14px #DC0019,
            0 0 28px #B40014;
    }

    17.5%, 18.5%, 46.5% {
        opacity: 0.2;
        text-shadow: none;
    }

    63% {
        opacity: 0.75;
        text-shadow:
            0 0 9px #FF6875,
            0 0 22px #DC0019;
    }

    64%, 65% {
        opacity: 0.4;
        text-shadow: none;
    }
}

.experience-hero-content p {
    margin: 0;
    color: var(--silver);
    font-size: clamp(13px, 2vw, 19px);
    font-weight: 600;
    letter-spacing: 2px;
}


/* EXPERIENCE INTRODUCTION */

.experience-intro {
    padding: 45px 20px 30px;
    background-color: rgba(17, 16, 20, 0.78);
    text-align: center;
}

.experience-intro h2 {
    margin-bottom: 18px;
    font-size: clamp(25px, 3vw, 36px);
    letter-spacing: 2px;
}

.experience-intro p {
    max-width: 850px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.9;
}


/* HAUNT THEME SECTION */

.haunt-themes-section {
    width: 100%;
    padding: 35px 5%;
    background-color: rgba(17, 16, 20, 0.72);
}

.haunt-themes-section > .container-fluid > h2 {
    margin-bottom: 30px;
    font-size: clamp(25px, 3vw, 36px);
    letter-spacing: 2px;
    text-align: center;
}


/* HAUNT THEME CARDS */

.haunt-theme-card {
    height: 100%;
    overflow: hidden;
    background-color: rgba(17, 16, 20, 0.92);
    border: 1px solid var(--burgundy);
    border-radius: 5px;
    box-shadow: 0 0 12px rgba(139, 16, 28, 0.25);
    text-align: center;
    transition: transform 0.3s ease,
                box-shadow 0.3s ease;
}

.haunt-theme-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.55);
}

.haunt-theme-card > a:first-child {
    display: block;
}

.haunt-theme-card img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
}

.haunt-theme-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 190px;
    padding: 20px 15px;
}

.haunt-theme-content h3 {
    margin-bottom: 12px;
    font-size: 23px;
    letter-spacing: 1px;
}

.haunt-theme-content p {
    flex: 1;
    margin-bottom: 18px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.6;
}


/* THEME BUTTONS */

.theme-button {
    display: inline-block;
    padding: 10px 18px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.theme-button:hover {
    background-color: var(--smoky-purple);
    color: var(--silver);
}


/* THEME IMAGE PLACEHOLDERS */

.theme-image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    padding: 15px;
    background-color: rgba(39, 36, 51, 0.9);
    color: var(--silver);
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 2px;
}


/* PACKAGE AND AVAILABILITY FINE PRINT */

.theme-fine-print {
    max-width: 1050px;
    margin: 25px auto 0;
    padding: 12px 18px;
    border: 1px solid rgba(139, 16, 28, 0.7);
    border-radius: 4px;
    background-color: rgba(17, 16, 20, 0.85);
}

.theme-fine-print p {
    margin: 0;
    color: rgba(208, 205, 208, 0.8);
    font-size: 11px;
    line-height: 1.7;
    text-align: center;
}


/* GALLERY AND BOOKING CALLOUT */

.experience-callout {
    padding: 40px 20px;
    background:
        linear-gradient(rgba(17, 16, 20, 0.75), rgba(17, 16, 20, 0.85)),
        url("../img/corn_field_background.png") center / cover no-repeat;
    border-top: 1px solid var(--crimson);
    border-bottom: 1px solid var(--crimson);
}

.experience-callout h2 {
    margin-bottom: 25px;
    font-size: clamp(24px, 3vw, 36px);
    letter-spacing: 2px;
}


.experience-action-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
}

.experience-action-button {
    display: inline-flex;
		align-items: center;
		justify-content: center;
		text-align: center;
    min-width: 210px;
    padding: 14px 22px;
    border: 2px solid var(--silver);
    border-radius: 4px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.experience-action-button:hover {
    border-color: var(--crimson);
    background-color: var(--smoky-purple);
    color: var(--silver);
}


/* EXPERIENCE HIGHLIGHTS */

.experience-highlights {
    padding: 30px 5%;
    background-color: rgba(17, 16, 20, 0.9);
    border-bottom: 1px solid var(--burgundy);
}

.highlight-item {
    height: 100%;
    padding: 15px 8px;
    text-align: center;
}

.highlight-item h3 {
    margin-bottom: 8px;
    font-size: 15px;
    letter-spacing: 1px;
}

.highlight-item p {
    margin: 0;
    color: rgba(208, 205, 208, 0.8);
    font-size: 11px;
    letter-spacing: 1px;
}


/* EXPERIENCE PAGE MOBILE LAYOUT */

@media (max-width: 767px) {

    .experience-page-hero {
        min-height: 150px;
        padding: 30px 15px;
    }

    .experience-intro {
        padding: 32px 18px 25px;
    }

    .experience-intro p {
        font-size: 14px;
    }

    .haunt-themes-section {
        padding: 30px 4%;
    }

    .haunt-themes-section > .container-fluid > h2 {
        margin-bottom: 22px;
    }

    .haunt-theme-content {
        min-height: 170px;
    }

    .theme-fine-print {
        margin-top: 20px;
        padding: 12px;
    }

    .experience-callout {
        padding: 32px 15px;
    }

    .experience-action-buttons {
        flex-direction: column;
        align-items: center;
    }

    .experience-action-button {
        width: 100%;
        max-width: 300px;
    }

    .highlight-item h3 {
        font-size: 12px;
    }

    .highlight-item p {
        font-size: 10px;
    }

}


/* =========================================
   RAVENSVILLE PAGE
========================================= */

/* RAVENSVILLE INTRODUCTION */

.ravensville-hero {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.82);
}

.ravensville-main-image {
    display: block;
    width: 100%;
    max-height: 340px;
    object-fit: cover;
    border: 1px solid var(--burgundy);
}

.ravensville-heading h1 {
    margin-bottom: 8px;
    font-size: clamp(32px, 4vw, 48px);
    letter-spacing: 2px;
}

.ravensville-heading p {
    margin-bottom: 18px;
    color: var(--silver);
    font-size: 19px;
    font-weight: 600;
}

.ravensville-heading-line {
    width: 100%;
    height: 2px;
    background-color: var(--crimson);
}


/* THE STORY */

.ravensville-story {
    padding: 35px 5%;
    background-color: rgba(17, 16, 20, 0.88);
}

.ravensville-story h2,
.ravensville-video-section h2,
.ravensville-gallery h2 {
    margin-bottom: 20px;
    font-size: clamp(25px, 3vw, 34px);
    letter-spacing: 2px;
}

.ravensville-story p {
    max-width: 1100px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 16px;
    line-height: 1.9;
}


/* YOUTUBE VIDEO */

.ravensville-video-section {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.75);
    text-align: center;
}

.ravensville-video-section > .container > p {
    color: var(--silver);
    font-size: 14px;
}

.ravensville-video {
    width: 100%;
    max-width: 950px;
    aspect-ratio: 16 / 9;
    margin: 25px auto 12px;
    overflow: hidden;
    border: 2px solid var(--burgundy);
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.35);
}

.ravensville-video iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
}

.video-fallback a {
    color: var(--silver);
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: underline;
}

.video-fallback a:hover {
    color: var(--crimson);
}


/* THREE-PHOTO GALLERY */

.ravensville-gallery {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.88);
    text-align: center;
}

.ravensville-gallery-image {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border: 1px solid var(--burgundy);
    transition: transform 0.3s ease,
                box-shadow 0.3s ease;
}

.ravensville-gallery-image:hover {
    transform: scale(1.02);
    box-shadow: 0 0 16px rgba(139, 16, 28, 0.5);
}


/* BOOK RAVENSVILLE */

.ravensville-booking {
    padding: 45px 20px;
    background-color: rgba(17, 16, 20, 0.92);
    border-top: 1px solid var(--burgundy);
    text-align: center;
}

.ravensville-booking h2 {
    margin-bottom: 12px;
    font-size: clamp(25px, 3vw, 35px);
    letter-spacing: 2px;
}

.ravensville-booking > .container > p {
    color: var(--silver);
    font-size: 14px;
}

.ravensville-book-button {
    display: inline-block;
    margin: 15px 0;
    padding: 13px 30px;
    border: 2px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 14px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.ravensville-book-button:hover {
    border-color: var(--crimson);
    background-color: var(--smoky-purple);
    color: var(--silver);
}

.ravensville-booking .ravensville-booking-note {
    margin: 12px auto 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 11px;
}


/* RAVENSVILLE MOBILE LAYOUT */

@media (max-width: 767px) {

    .ravensville-hero {
        padding: 25px 5%;
        text-align: center;
    }

    .ravensville-main-image {
        max-height: 260px;
    }

    .ravensville-heading {
        padding-top: 10px;
    }

    .ravensville-heading-line {
        max-width: 400px;
        margin: 0 auto;
    }

    .ravensville-story,
    .ravensville-video-section,
    .ravensville-gallery {
        padding: 30px 5%;
    }

    .ravensville-story p {
        font-size: 14px;
    }

    .ravensville-gallery-image {
        aspect-ratio: 16 / 9;
    }

    .ravensville-booking {
        padding: 35px 18px;
    }

}


/* =========================================
   DARK CARNAVAL PAGE
========================================= */

/* DARK CARNAVAL INTRODUCTION */

.dark-carnaval-hero {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.82);
}

.dark-carnaval-main-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 280px;
    padding: 20px;
    background-color: rgba(39, 36, 51, 0.9);
    border: 1px solid var(--burgundy);
    color: var(--silver);
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 2px;
    text-align: center;
}

.dark-carnaval-heading h1 {
    margin-bottom: 8px;
    font-size: clamp(32px, 4vw, 48px);
    letter-spacing: 2px;
}

.dark-carnaval-heading p {
    margin-bottom: 18px;
    color: var(--silver);
    font-size: 19px;
    font-weight: 600;
}

.dark-carnaval-heading-line {
    width: 100%;
    height: 2px;
    background-color: var(--crimson);
}


/* THE STORY */

.dark-carnaval-story {
    padding: 35px 5%;
    background-color: rgba(17, 16, 20, 0.88);
}

.dark-carnaval-story h2,
.dark-carnaval-video-section h2,
.dark-carnaval-gallery h2 {
    margin-bottom: 20px;
    font-size: clamp(25px, 3vw, 34px);
    letter-spacing: 2px;
}

.dark-carnaval-story p {
    max-width: 1100px;
    margin: 0 auto;
    color: var(--silver);
    font-size: 16px;
    line-height: 1.9;
}


/* YOUTUBE VIDEO */

.dark-carnaval-video-section {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.75);
    text-align: center;
}

.dark-carnaval-video-section > .container > p {
    color: var(--silver);
    font-size: 14px;
}

.dark-carnaval-video {
    width: 100%;
    max-width: 950px;
    aspect-ratio: 16 / 9;
    margin: 25px auto 12px;
    overflow: hidden;
    border: 2px solid var(--burgundy);
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.35);
}

.dark-carnaval-video iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
}

.dark-carnaval-video-fallback a {
    color: var(--silver);
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: underline;
}

.dark-carnaval-video-fallback a:hover {
    color: var(--crimson);
}


/* THREE-PHOTO GALLERY */

.dark-carnaval-gallery {
    padding: 40px 5%;
    background-color: rgba(17, 16, 20, 0.88);
    text-align: center;
}

.dark-carnaval-gallery-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    padding: 15px;
    background-color: rgba(39, 36, 51, 0.9);
    border: 1px solid var(--burgundy);
    color: var(--silver);
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 1px;
    text-align: center;
}


/* BOOK DARK CARNAVAL */

.dark-carnaval-booking {
    padding: 45px 20px;
    background-color: rgba(17, 16, 20, 0.92);
    border-top: 1px solid var(--burgundy);
    text-align: center;
}

.dark-carnaval-booking h2 {
    margin-bottom: 12px;
    font-size: clamp(25px, 3vw, 35px);
    letter-spacing: 2px;
}

.dark-carnaval-booking > .container > p {
    color: var(--silver);
    font-size: 14px;
}

.dark-carnaval-book-button {
    display: inline-block;
    margin: 15px 0;
    padding: 13px 30px;
    border: 2px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 14px;
    font-weight: bold;
    letter-spacing: 1px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.dark-carnaval-book-button:hover {
    border-color: var(--crimson);
    background-color: var(--smoky-purple);
    color: var(--silver);
}

.dark-carnaval-booking .dark-carnaval-booking-note {
    max-width: 750px;
    margin: 12px auto 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 11px;
    line-height: 1.7;
}


/* DARK CARNAVAL MOBILE LAYOUT */

@media (max-width: 767px) {

    .dark-carnaval-hero {
        padding: 25px 5%;
        text-align: center;
    }

    .dark-carnaval-main-placeholder {
        min-height: 220px;
    }

    .dark-carnaval-heading {
        padding-top: 10px;
    }

    .dark-carnaval-heading-line {
        max-width: 400px;
        margin: 0 auto;
    }

    .dark-carnaval-story,
    .dark-carnaval-video-section,
    .dark-carnaval-gallery {
        padding: 30px 5%;
    }

    .dark-carnaval-story p {
        font-size: 14px;
    }

    .dark-carnaval-gallery-placeholder {
        aspect-ratio: 16 / 9;
    }

    .dark-carnaval-booking {
        padding: 35px 18px;
    }

}


/* ========================================
   INSANE ASYLUM PAGE
======================================== */

.insane-asylum-page {
    padding-bottom: 60px;
}

/* HERO SECTION */

.insane-asylum-hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 35px;
    padding-top: 55px;
    padding-bottom: 35px;
}

.insane-asylum-main-placeholder {
    min-height: 320px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(17, 16, 20, 0.78);
    border: 1px solid var(--silver);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    letter-spacing: 2px;
    text-align: center;
}

.insane-asylum-hero-content h1 {
    font-size: clamp(2rem, 4vw, 3.5rem);
    line-height: 1.1;
    margin-bottom: 10px;
}

.insane-asylum-hero-content h2 {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    margin-bottom: 15px;
}

.insane-asylum-hero-content p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    line-height: 1.8;
    margin-top: 15px;
}

/* COMING SOON LABEL */

.insane-asylum-coming-soon {
    display: inline-block;
    padding: 9px 20px;
    background: var(--crimson);
    color: #fff;
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 2px;
}

/* THE STORY */

.insane-asylum-story {
    padding-top: 20px;
    padding-bottom: 35px;
}

.insane-asylum-story h2 {
    font-size: 2rem;
    margin-bottom: 15px;
}

.insane-asylum-story p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    line-height: 1.9;
    white-space: pre-line;
}

/* PHOTO GALLERY */

.insane-asylum-gallery {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    padding-top: 20px;
    padding-bottom: 35px;
}

.insane-asylum-gallery-placeholder {
    min-height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(17, 16, 20, 0.78);
    border: 1px solid var(--silver);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    letter-spacing: 1px;
}

/* COMING SOON MESSAGE */

.insane-asylum-coming-section {
    max-width: 850px;
    margin: 10px auto 0;
    padding: 35px 25px;
    background: rgba(17, 16, 20, 0.78);
    text-align: center;
}

.insane-asylum-coming-section h2 {
    font-size: clamp(1.4rem, 3vw, 2rem);
    margin-bottom: 15px;
}

.insane-asylum-coming-section p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.7;
}

.insane-asylum-coming-section span {
    display: inline-block;
    margin-top: 12px;
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 3px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .insane-asylum-hero {
        grid-template-columns: 1fr;
        gap: 22px;
        padding-top: 30px;
    }

    .insane-asylum-main-placeholder {
        min-height: 240px;
    }

    .insane-asylum-hero-content h1 {
        font-size: 2.5rem;
    }

    .insane-asylum-story {
        padding-top: 10px;
    }

    .insane-asylum-gallery {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .insane-asylum-gallery-placeholder {
        min-height: 220px;
    }

    .insane-asylum-coming-section {
        margin-left: 12px;
        margin-right: 12px;
    }
}


/* ========================================
   EVENTS PAGE
======================================== */

.events-page {
    padding-bottom: 60px;
}

/* PAGE INTRO */

.events-hero {
    padding-top: 55px;
    padding-bottom: 35px;
    text-align: center;
}

.events-hero h1 {
    font-size: clamp(2.5rem, 5vw, 4rem);
    margin-bottom: 10px;
}

.events-hero p {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 3px;
}

/* SECTION HEADINGS */

.events-section-heading {
    text-align: center;
    margin-bottom: 25px;
}

.events-section-heading h2 {
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    margin-bottom: 10px;
}

.events-section-heading p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.7;
}

/* UPCOMING EVENTS */

.upcoming-events {
    padding-top: 20px;
    padding-bottom: 45px;
}

.no-upcoming-events {
    max-width: 850px;
    margin: 0 auto;
    padding: 40px 25px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid rgba(208, 205, 208, 0.35);
    text-align: center;
}

.no-upcoming-events h3 {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

.no-upcoming-events p {
    max-width: 600px;
    margin: 0 auto;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.8;
}

/* BEHIND THE SCENES */

.behind-scenes-section {
    padding-top: 20px;
    padding-bottom: 45px;
}

.behind-scenes-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.behind-scenes-card {
    background: rgba(17, 16, 20, 0.82);
    padding: 12px;
    text-align: center;
}

.behind-scenes-image {
    min-height: 210px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--smoky-purple);
    border: 1px solid rgba(208, 205, 208, 0.45);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    letter-spacing: 2px;
}

.behind-scenes-card h3 {
    font-size: 0.95rem;
    margin-top: 18px;
}

.behind-scenes-card p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    line-height: 1.7;
    margin-bottom: 8px;
}

/* PAST EVENTS */

.past-events-section {
    padding-top: 20px;
    padding-bottom: 45px;
}

.past-events-empty {
    padding: 35px 20px;
    background: rgba(17, 16, 20, 0.65);
    text-align: center;
}

.past-events-empty h3 {
    font-size: 1.6rem;
    margin-bottom: 12px;
}

.past-events-empty p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    line-height: 1.7;
}

/* BOOKING CALLOUT */

.events-booking-callout {
    max-width: 850px;
    padding: 40px 25px;
    background: rgba(17, 16, 20, 0.82);
    text-align: center;
}

.events-booking-callout h2 {
    font-size: clamp(1.5rem, 3vw, 2.2rem);
    margin-bottom: 15px;
}

.events-booking-callout p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.8;
    margin-bottom: 22px;
}

.events-booking-button {
    display: inline-block;
    padding: 13px 35px;
    background: var(--crimson);
    border: 1px solid var(--crimson);
    color: #fff;
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    font-weight: 800;
    text-decoration: none;
    transition: background 0.3s ease, color 0.3s ease;
}

.events-booking-button:hover {
    background: transparent;
    color: var(--silver);
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .events-hero {
        padding-top: 35px;
    }

    .events-hero p {
        font-size: 0.8rem;
        letter-spacing: 2px;
    }

    .behind-scenes-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .behind-scenes-image {
        min-height: 220px;
    }

    .no-upcoming-events {
        padding: 30px 18px;
    }

    .events-booking-callout {
        margin-left: 12px;
        margin-right: 12px;
        width: auto;
    }
}


/* ========================================
   FOOTER SOCIAL ICONS
======================================== */

.footer-social {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 22px;
}

.social-icon {
    color: var(--silver);
    font-size: 1.6rem;
    transition: color 0.3s ease;
}

.social-icon:hover {
    color: var(--crimson);
}


/* ========================================
   GALLERY PAGE
======================================== */

.gallery-page {
    padding-bottom: 60px;
}

/* PAGE HEADING */

.gallery-hero {
    padding-top: 40px;
    padding-bottom: 30px;
    text-align: center;
}

.gallery-hero h1 {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    margin-bottom: 8px;
}

.gallery-hero p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 1px;
}

/* CATEGORY GRID */

.gallery-categories {
    padding-bottom: 40px;
}

.gallery-category-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
}

.gallery-category {
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 0;
    background: transparent;
    border: none;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    font-weight: 800;
    text-align: center;
    cursor: pointer;
}

.gallery-category-image {
    min-height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid rgba(208, 205, 208, 0.65);
    color: var(--silver);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 1px;
    transition: border-color 0.3s ease,
                background 0.3s ease;
}

.gallery-category:hover .gallery-category-image,
.gallery-category.active .gallery-category-image {
    border-color: var(--crimson);
    background: rgba(113, 16, 28, 0.25);
}

.gallery-category.active > span:last-child {
    color: var(--crimson);
}

/* GALLERY CONTENT */

.gallery-content-section {
    padding-top: 25px;
    border-top: 1px solid rgba(208, 205, 208, 0.4);
}

.gallery-content-heading {
    text-align: center;
    margin-bottom: 25px;
}

.gallery-content-heading h2 {
    font-size: 2rem;
    margin-bottom: 10px;
}

.gallery-content-heading p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    line-height: 1.7;
}

/* GALLERY MEDIA GRID */

.gallery-results {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.gallery-results[hidden] {
    display: none;
}

.gallery-media-placeholder {
    min-height: 190px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid rgba(208, 205, 208, 0.5);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.75rem;
    letter-spacing: 1px;
    text-align: center;
}

/* COMING SOON */

.gallery-coming-soon {
    grid-column: 1 / -1;
    padding: 45px 25px;
    background: rgba(17, 16, 20, 0.82);
    text-align: center;
}

.gallery-coming-soon h3 {
    font-size: 1.8rem;
    margin-bottom: 15px;
}

.gallery-coming-soon p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.7;
}

.gallery-coming-soon span {
    display: inline-block;
    margin-top: 12px;
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    font-weight: 800;
    letter-spacing: 2px;
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .gallery-hero {
        padding-top: 30px;
    }

    .gallery-hero p {
        font-size: 0.8rem;
    }

    .gallery-category-grid {
        gap: 18px 12px;
    }

    .gallery-category {
        font-size: 0.75rem;
    }

    .gallery-category-image {
        min-height: 110px;
        font-size: 0.65rem;
    }

    .gallery-results {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .gallery-media-placeholder {
        min-height: 210px;
    }

    .gallery-content-heading h2 {
        font-size: 1.7rem;
    }
}


/* ========================================
   VOLUNTEER PAGE
======================================== */

.volunteer-page {
    padding-bottom: 60px;
}

/* PAGE HEADING */

.volunteer-hero {
    padding-top: 35px;
    padding-bottom: 25px;
    text-align: center;
}

.volunteer-hero h1 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(2.3rem, 5vw, 3.5rem);
    margin-bottom: 8px;
}

.volunteer-hero p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 1px;
}

/* INTRODUCTION */

.volunteer-intro {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 30px;
    padding-top: 10px;
    padding-bottom: 30px;
}

.volunteer-main-placeholder {
    min-height: 270px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid var(--silver);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    letter-spacing: 2px;
    text-align: center;
}

.volunteer-opportunities h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.7rem;
    margin-bottom: 12px;
}

.volunteer-opportunities ul {
    padding-left: 22px;
    margin-bottom: 0;
}

.volunteer-opportunities li {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.9;
}

/* REQUIREMENTS AND SIGN UP */

.volunteer-information {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 25px;
    padding-top: 15px;
    padding-bottom: 30px;
}

.volunteer-info-card {
    min-height: 190px;
    padding: 20px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid rgba(208, 205, 208, 0.6);
}

.volunteer-info-card h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.5rem;
    margin-bottom: 15px;
}

.volunteer-info-card ul {
    padding-left: 20px;
    margin-bottom: 0;
}

.volunteer-info-card li,
.volunteer-info-card p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    line-height: 1.8;
}

.volunteer-info-card p:last-child {
    margin-bottom: 0;
}

/* APPLY BUTTON */

.volunteer-apply-section {
    padding-top: 5px;
    text-align: center;
}

.volunteer-apply-button {
    display: inline-block;
    width: min(100%, 520px);
    padding: 14px 25px;
    background: var(--charcoal);
    border: 1px solid var(--silver);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    font-weight: 800;
    text-decoration: none;
    text-align: center;
    transition: background 0.3s ease, color 0.3s ease,
                border-color 0.3s ease;
}

.volunteer-apply-button:hover {
    background: var(--crimson);
    border-color: var(--crimson);
    color: #fff;
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .volunteer-hero {
        padding-top: 30px;
    }

    .volunteer-hero p {
        font-size: 0.8rem;
    }

    .volunteer-intro {
        grid-template-columns: 1fr;
        gap: 22px;
    }

    .volunteer-main-placeholder {
        min-height: 230px;
    }

    .volunteer-opportunities h2 {
        font-size: 1.6rem;
    }

    .volunteer-information {
        grid-template-columns: 1fr;
        gap: 18px;
    }

    .volunteer-info-card {
        min-height: auto;
    }

    .volunteer-apply-button {
        font-size: 0.9rem;
    }
}


/* ========================================
   MERCH PAGE
======================================== */

.merch-page {
    padding-bottom: 60px;
}

/* PAGE HEADING */

.merch-hero {
    padding-top: 45px;
    padding-bottom: 35px;
    text-align: center;
}

.merch-hero h1 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(2rem, 4vw, 3.2rem);
    margin-bottom: 10px;
}

.merch-hero p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 1px;
}

/* MERCH CATEGORY GRID */

.merch-categories {
    padding-bottom: 35px;
}

.merch-category-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.merch-category-card {
    text-align: center;
}

.merch-image-placeholder {
    min-height: 240px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
    background: rgba(17, 16, 20, 0.82);
    border: 1px solid rgba(208, 205, 208, 0.65);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    letter-spacing: 1px;
    transition: border-color 0.3s ease,
                background 0.3s ease;
}

.merch-category-card:hover .merch-image-placeholder {
    border-color: var(--crimson);
    background: rgba(39, 36, 51, 0.9);
}

.merch-category-card h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.3rem;
    margin-top: 12px;
}

/* STORE COMING SOON */

.merch-store-section {
    max-width: 850px;
    margin-top: 15px;
    padding: 35px 25px;
    background: rgba(17, 16, 20, 0.82);
    text-align: center;
}

.merch-store-section h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(1.5rem, 3vw, 2rem);
    margin-bottom: 15px;
}

.merch-store-section p {
    max-width: 650px;
    margin: 0 auto 22px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.8;
}

/* SHOP BUTTON */

.merch-shop-button {
    display: inline-block;
    min-width: 220px;
    padding: 13px 30px;
    background: var(--charcoal);
    border: 1px solid var(--silver);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    font-weight: 800;
    cursor: pointer;
    transition: background 0.3s ease,
                color 0.3s ease,
                border-color 0.3s ease;
}

.merch-shop-button:hover {
    background: var(--crimson);
    border-color: var(--crimson);
    color: #fff;
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .merch-hero {
        padding-top: 30px;
        padding-bottom: 25px;
    }

    .merch-hero p {
        font-size: 0.8rem;
        line-height: 1.7;
    }

    .merch-category-grid {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .merch-image-placeholder {
        min-height: 230px;
    }

    .merch-category-card h2 {
        font-size: 1.2rem;
    }

    .merch-store-section {
        margin-left: 12px;
        margin-right: 12px;
        width: auto;
    }

}


/* =========================================
   CONTACT / ABOUT / FAQ PAGE
========================================= */

/* CONTACT PAGE GENERAL SETTINGS */

.contact-page {
    width: 100%;
    color: var(--silver);
}

.contact-page section {
    width: min(1200px, 92%);
    margin: 55px auto;
}

.contact-page h1,
.contact-page h2,
.contact-page h3 {
    font-family: 'Capture it', Arial, sans-serif;
}


/* CONTACT PAGE HERO */

.contact-hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 240px;
    padding: 45px 20px;
    overflow: hidden;
    border-top: 1px solid var(--burgundy);
    border-bottom: 2px solid var(--crimson);
    background:
        linear-gradient(
            rgba(17, 16, 20, 0.78),
            rgba(17, 16, 20, 0.86)
        );
    text-align: center;
}

.contact-hero::before,
.contact-hero::after {
    position: absolute;
    top: 0;
    width: 22%;
    height: 100%;
    content: "";
    opacity: 0.35;
    pointer-events: none;
}

.contact-hero::before {
    left: 0;
    background:
        linear-gradient(
            90deg,
            rgba(17, 16, 20, 0.1),
            transparent
        );
}

.contact-hero::after {
    right: 0;
    background:
        linear-gradient(
            270deg,
            rgba(17, 16, 20, 0.1),
            transparent
        );
}

.contact-hero-content {
    position: relative;
    z-index: 1;
}

.contact-eyebrow {
    margin-bottom: 10px;
    color: var(--crimson);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 4px;
}

.contact-hero h1 {
    margin-bottom: 12px;
    font-size: clamp(38px, 6vw, 64px);
    letter-spacing: 3px;
}

.contact-hero-content > p:last-child {
    margin: 0;
    color: var(--silver);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 1px;
}


/* SECTION HEADINGS */

.contact-section-heading {
    margin-bottom: 28px;
    text-align: center;
}

.contact-section-label {
    margin-bottom: 8px;
    color: var(--crimson);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 3px;
}

.contact-section-heading h2 {
    margin-bottom: 0;
    font-size: clamp(25px, 4vw, 36px);
    letter-spacing: 2px;
}

/* ABOUT SECTION */

.contact-about-section {
    padding: 38px;
    border: 1px solid rgba(113, 58, 85, 0.65);
    background-color: rgba(17, 16, 20, 0.84);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.contact-about-image {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 330px;
    padding: 25px;
    border: 1px solid var(--burgundy);
    background:
        linear-gradient(
            rgba(17, 16, 20, 0.4),
            rgba(17, 16, 20, 0.8)
        ),
        var(--smoky-purple);
    color: var(--silver);
    text-align: center;
}

.contact-about-image i {
    color: var(--crimson);
    font-size: 48px;
}

.contact-about-image p {
    margin: 12px 0 4px;
    font-family: 'Capture it', Arial, sans-serif;
    font-size: 25px;
    letter-spacing: 2px;
}

.contact-about-image span {
    color: rgba(208, 205, 208, 0.75);
    font-size: 11px;
    letter-spacing: 2px;
}

.contact-about-content h3 {
    margin-bottom: 18px;
    color: var(--crimson);
    font-size: 25px;
    letter-spacing: 1px;
}

.contact-about-content > p {
    margin-bottom: 16px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.85;
}

.contact-about-list {
    margin: 20px 0;
    padding: 0;
    list-style: none;
}

.contact-about-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
    color: var(--silver);
    font-size: 13px;
    line-height: 1.6;
}

.contact-about-list i {
    margin-top: 2px;
    color: var(--crimson);
}

.contact-about-content .contact-history {
    margin-top: 22px;
    padding-top: 16px;
    border-top: 1px solid rgba(113, 58, 85, 0.65);
    color: var(--silver);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
}


/* CONTACT PANELS */

.contact-details-section {
    margin-top: 55px;
}

.contact-panel {
    height: 100%;
    padding: 32px;
    border: 1px solid rgba(113, 58, 85, 0.7);
    background-color: rgba(17, 16, 20, 0.88);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.contact-panel .contact-section-heading h2 {
    font-size: clamp(24px, 3vw, 32px);
}


/* CONTACT FORM */

.contact-form-group {
    margin-bottom: 18px;
}

.contact-form-group label {
    display: block;
    margin-bottom: 8px;
    color: var(--silver);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
}

.contact-form-group input,
.contact-form-group textarea {
    display: block;
    width: 100%;
    padding: 13px 15px;
    border: 1px solid var(--burgundy);
    border-radius: 3px;
    background-color: rgba(39, 36, 51, 0.8);
    color: var(--silver);
    font-family: 'Montserrat', sans-serif;
    font-size: 13px;
}

.contact-form-group input::placeholder,
.contact-form-group textarea::placeholder {
    color: rgba(208, 205, 208, 0.55);
}

.contact-form-group input:focus,
.contact-form-group textarea:focus {
    outline: none;
    border-color: var(--crimson);
    box-shadow: 0 0 8px rgba(139, 16, 28, 0.35);
}

.contact-form-group textarea {
    min-height: 150px;
    resize: vertical;
}

.contact-form-group input:disabled,
.contact-form-group textarea:disabled {
    opacity: 0.65;
    cursor: not-allowed;
}

.contact-submit-button {
    width: 100%;
    padding: 14px 20px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 2px;
    cursor: not-allowed;
    opacity: 0.65;
}

.contact-form-notice {
    margin: 14px 0 0;
    color: rgba(208, 205, 208, 0.7);
    font-size: 10px;
    line-height: 1.7;
    letter-spacing: 1px;
    text-align: center;
}


/* CONTACT INFORMATION */

.contact-information-list {
    padding: 10px 0 25px;
}

.contact-information-item {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 25px;
}

.contact-information-item > i {
    width: 38px;
    color: var(--crimson);
    font-size: 28px;
    text-align: center;
}

.contact-information-item h3 {
    margin-bottom: 5px;
    color: var(--silver);
    font-size: 17px;
    letter-spacing: 1px;
}

.contact-information-item p {
    margin: 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 11px;
    line-height: 1.6;
}


/* CONTACT SOCIAL ICONS */

.contact-social-section {
    padding-top: 25px;
    border-top: 1px solid rgba(208, 205, 208, 0.35);
    text-align: center;
}

.contact-social-section h3 {
    margin-bottom: 10px;
    color: var(--silver);
    font-size: 24px;
    letter-spacing: 2px;
}

.contact-social-section p {
    margin-bottom: 20px;
    color: rgba(208, 205, 208, 0.75);
    font-size: 11px;
    line-height: 1.7;
}

.contact-social-icons {
    display: flex;
    justify-content: center;
    gap: 25px;
}

.contact-social-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border: 1px solid var(--burgundy);
    border-radius: 50%;
    color: var(--silver);
    font-size: 23px;
    transition: background-color 0.3s ease, color 0.3s ease;
}

.contact-social-icon:hover {
    background-color: var(--crimson);
    color: var(--silver);
}


/* FAQ SECTION */

.contact-faq-section {
    padding: 38px;
    border: 1px solid rgba(113, 58, 85, 0.7);
    background-color: rgba(17, 16, 20, 0.88);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.contact-faq-intro {
    max-width: 700px;
    margin: 15px auto 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 12px;
    line-height: 1.7;
}

.contact-faq-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.contact-faq-item {
    overflow: hidden;
    border: 1px solid rgba(113, 58, 85, 0.75);
    border-radius: 3px;
    background-color: rgba(39, 36, 51, 0.72);
}

.contact-faq-item summary {
    position: relative;
    display: block;
    padding: 17px 55px 17px 18px;
    color: var(--silver);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.6px;
    line-height: 1.6;
    list-style: none;
    cursor: pointer;
}

.contact-faq-item summary::-webkit-details-marker {
    display: none;
}

.contact-faq-item summary::after {
    position: absolute;
    top: 50%;
    right: 20px;
    color: var(--crimson);
    content: "+";
    font-size: 25px;
    font-weight: 700;
    transform: translateY(-50%);
}

.contact-faq-item[open] summary::after {
    content: "−";
}

.contact-faq-item[open] summary {
    border-bottom: 1px solid rgba(113, 58, 85, 0.6);
    color: var(--silver);
}

.contact-faq-answer {
    padding: 18px 20px;
}

.contact-faq-answer p {
    margin: 0;
    color: rgba(208, 205, 208, 0.85);
    font-size: 13px;
    line-height: 1.8;
}

.contact-faq-link {
    display: inline-block;
    margin-top: 15px;
    padding: 10px 16px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.contact-faq-link:hover {
    background-color: var(--burgundy);
    color: var(--silver);
}


/* CONTACT PAGE FOOTER LAYOUT */

.contact-page + .site-footer {
    margin-top: 55px;
}

.site-footer .footer-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
    width: min(1200px, 100%);
    margin: 0 auto;
}

.site-footer .footer-brand {
    flex: 1;
}

.site-footer .footer-brand h2 {
    margin-bottom: 8px;
    color: var(--silver);
    font-size: 23px;
    letter-spacing: 1px;
}

.site-footer .footer-brand p {
    margin: 0;
    color: var(--silver);
    font-size: 11px;
    letter-spacing: 1px;
}

.site-footer .footer-divider {
    width: 1px;
    min-height: 65px;
    background-color: rgba(208, 205, 208, 0.5);
}

.site-footer .footer-center {
    flex: 2;
    text-align: center;
}

.site-footer .footer-center .footer-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px 20px;
    margin: 0;
}

.site-footer .footer-center .footer-links a {
    color: var(--silver);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
    text-decoration: none;
}

.site-footer .footer-center .footer-links a:hover {
    color: var(--crimson);
}

.site-footer .footer-center .footer-bottom {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid rgba(208, 205, 208, 0.18);
}

.site-footer .footer-center .footer-bottom p {
    margin: 0;
    color: rgba(208, 205, 208, 0.7);
    font-size: 9px;
}

.site-footer .footer-social {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: flex-end;
    gap: 20px;
}

.site-footer .social-icon {
    color: var(--silver);
    font-size: 25px;
    transition: color 0.3s ease;
}

.site-footer .social-icon:hover {
    color: var(--crimson);
}


/* TABLET LAYOUT */

@media (max-width: 991px) {

    .contact-about-section,
    .contact-faq-section {
        padding: 28px;
    }

    .contact-about-image {
        min-height: 260px;
    }

    .site-footer .footer-main {
        flex-wrap: wrap;
        justify-content: center;
    }

    .site-footer .footer-brand,
    .site-footer .footer-center,
    .site-footer .footer-social {
        flex: 1 1 100%;
        justify-content: center;
        text-align: center;
    }

    .site-footer .footer-divider {
        display: none;
    }

}


/* MOBILE LAYOUT */

@media (max-width: 767px) {

    .contact-page section {
        width: 94%;
        margin: 35px auto;
    }

    .contact-hero {
        min-height: 190px;
        padding: 35px 15px;
    }

    .contact-hero-content > p:last-child {
        font-size: 12px;
        line-height: 1.7;
    }

    .contact-about-section,
    .contact-faq-section {
        padding: 22px 16px;
    }

    .contact-about-image {
        min-height: 220px;
    }

    .contact-about-content h3 {
        font-size: 21px;
    }

    .contact-panel {
        padding: 24px 18px;
    }

    .contact-faq-item summary {
        padding: 15px 45px 15px 13px;
        font-size: 11px;
    }

    .contact-faq-item summary::after {
        right: 14px;
    }

    .site-footer .footer-main {
        flex-direction: column;
        gap: 18px;
    }

    .site-footer .footer-brand,
    .site-footer .footer-center,
    .site-footer .footer-social {
        width: 100%;
    }

    .site-footer .footer-social {
        justify-content: center;
    }

}


/* MR. CREEPY PHOTO GALLERY */
.mr-creepy-gallery {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    max-width: 900px;
    margin: 25px auto;
}

.mr-creepy-gallery img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    border-radius: 8px;
}

/* MOBILE PHOTO GALLERY */
@media (max-width: 600px) {
    .mr-creepy-gallery {
        grid-template-columns: 1fr;
    }

    .mr-creepy-gallery img {
        height: auto;
    }
}

@media (max-width: 768px) {

    .photo-booth-gallery-placeholders {
        grid-template-columns: 1fr;
    }

    .photo-booth-gallery-placeholder {
        min-height: 210px;
    }

}


/* RAVENSVILLE PHOTO PLACEHOLDERS */

.ravensville-photo-placeholder {
    min-height: 260px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(17, 16, 20, 0.78);
    border: 1px dashed var(--silver);
    border-radius: 8px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-align: center;
}

/* =========================================
   WHOLE-PAGE CREEPING FOG
   ========================================= */

body {
    position: relative;
    isolation: isolate;
}

/* FOG OVER THE PAGE BACKGROUND */

body::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;

    background:
        radial-gradient(
            ellipse at 15% 85%,
            rgba(208, 205, 208, 0.12),
            transparent 55%
        ),
        radial-gradient(
            ellipse at 80% 70%,
            rgba(113, 58, 85, 0.14),
            transparent 60%
        ),
        radial-gradient(
            ellipse at 50% 100%,
            rgba(208, 205, 208, 0.10),
            transparent 50%
        );

    background-size: 200% 200%;

    animation: page-fog-drift 35s ease-in-out infinite alternate;
}

/* SLOW FOG MOVEMENT */

@keyframes page-fog-drift {

    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 60%;
    }

    100% {
        background-position: 20% 100%;
    }

}

/* =========================================
   GLOBAL HEADING GLOW EFFECTS
   ========================================= */

/* SUBTLE GLOW FOR WHITE AND SILVER HEADINGS */

@keyframes silver-glow {
    0%, 100% {
        text-shadow:
            0 0 2px rgba(220, 220, 220, 0.12);
    }

    50% {
        text-shadow:
            0 0 4px rgba(220, 220, 220, 0.35);
    }
}

/* MORE VISIBLE GLOW FOR RED HEADINGS */

@keyframes red-glow {
    0%, 100% {
        text-shadow:
            0 0 2px rgba(180, 20, 35, 0.35);
    }

    50% {
        text-shadow:
            0 0 5px rgba(230, 30, 45, 0.75),
            0 0 10px rgba(180, 20, 35, 0.40);
    }
}

/* RED HOME PAGE HEADINGS */

.upcoming-events-section h2,
.feature-links-section h2,
.about-home-section h2,
.feature-card h3,
.homepage-main-panels h2,
.site-footer h2 {
    animation: red-glow 12s ease-in-out infinite;
}

/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    h1,
    h2,
    h3 {
        animation: none;
    }
}

/* =========================================
   DARK CARNAVAL 18+ ADMISSION RIBBON
   ========================================= */

.dark-carnaval-card {
    position: relative;
    overflow: hidden;
}

.dark-carnaval-ribbon {
    position: absolute;
    top: 18px;
    right: -38px;
    z-index: 10;

    width: 150px;
    padding: 8px 0;

    background: #8b1020;
    color: #ffffff;

    font-family: 'Montserrat', sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    text-align: center;

    transform: rotate(45deg);

    border-top: 1px solid rgba(255, 255, 255, 0.4);
    border-bottom: 1px solid rgba(255, 255, 255, 0.4);

    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
    pointer-events: none;
}

/* =========================================
   DARK CARNAVAL 18+ PAGE NOTICE
   ========================================= */

.dark-carnaval-age-notice {
    max-width: 380px;
    margin: 25px auto 0;
    padding: 16px 20px;

    background: rgba(15, 8, 10, 0.92);
    border: 1px solid #8b1020;
    border-top: 3px solid #a7192d;

    text-align: center;

    box-shadow:
        0 0 10px rgba(139, 16, 32, 0.25),
        inset 0 0 12px rgba(139, 16, 32, 0.12);
}

.age-notice-label {
    display: block;
    color: #c9c3c3;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
    margin-bottom: 5px;
}

.dark-carnaval-age-notice strong {
    display: block;
    color: #d3263d;
    font-size: 25px;
    font-weight: 900;
    letter-spacing: 2px;
}

.age-notice-description {
    display: block;
    font-family: "Montserrat", sans-serif;
    color: var(--silver);
    font-size: 15px;
    line-height: 1.8;
    margin-top: 10px;
    text-align: center;
}


/* =========================================
   MERCH PAGE CINEMATIC EFFECTS
========================================= */

/* MERCH CATEGORY CARD HOVER */

.merch-category-card {
    position: relative;
    transition:
        transform 0.4s ease,
        filter 0.4s ease;
}

.merch-category-card:hover {
    transform: translateY(-7px);
    filter: drop-shadow(0 0 12px rgba(139, 16, 28, 0.45));
}

/* MERCH IMAGE GLOW AND ZOOM */

.merch-image-placeholder {
    position: relative;
    overflow: hidden;
    transition:
        transform 0.5s ease,
        border-color 0.4s ease,
        box-shadow 0.4s ease,
        background 0.4s ease;
}

.merch-category-card:hover .merch-image-placeholder {
    border-color: var(--crimson);
    box-shadow:
        0 0 8px rgba(139, 16, 28, 0.5),
        0 0 18px rgba(139, 16, 28, 0.25);
    background: rgba(39, 36, 51, 0.95);
}

/* MERCH CATEGORY HEADING */

.merch-category-card h2 {
    transition:
        color 0.4s ease,
        text-shadow 0.4s ease;
}

.merch-category-card:hover h2 {
    color: var(--crimson);
    text-shadow:
        0 0 5px rgba(220, 25, 45, 0.6),
        0 0 12px rgba(139, 16, 28, 0.4);
}

/* COMING SOON SECTION GLOW */

.merch-store-section {
    position: relative;
    border-top: 1px solid rgba(139, 16, 28, 0.7);
    border-bottom: 1px solid rgba(139, 16, 28, 0.7);

    box-shadow:
        0 0 12px rgba(139, 16, 28, 0.15),
        inset 0 0 18px rgba(139, 16, 28, 0.08);

    animation: merch-store-glow 8s ease-in-out infinite;
}

@keyframes merch-store-glow {

    0%, 100% {
        box-shadow:
            0 0 10px rgba(139, 16, 28, 0.15),
            inset 0 0 12px rgba(139, 16, 28, 0.05);
    }

    50% {
        box-shadow:
            0 0 20px rgba(139, 16, 28, 0.4),
            inset 0 0 20px rgba(139, 16, 28, 0.12);
    }
}

/* SHOP BUTTON HOVER */

.merch-shop-button {
    transition:
        transform 0.3s ease,
        background 0.3s ease,
        box-shadow 0.3s ease,
        border-color 0.3s ease;
}

.merch-shop-button:hover {
    transform: translateY(-3px);
    box-shadow:
        0 0 10px rgba(220, 25, 45, 0.6),
        0 0 20px rgba(139, 16, 28, 0.35);
}

/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

    .merch-store-section {
        animation: none;
    }

    .merch-category-card,
    .merch-image-placeholder,
    .merch-category-card h2,
    .merch-shop-button {
        transition: none;
    }

}


/* =========================================
   CONTACT PAGE CINEMATIC EFFECTS
========================================= */

/* ABOUT IMAGE HOVER */
.contact-about-image {
    position: relative;
    overflow: hidden;
    transition:
        transform 0.5s ease,
        border-color 0.5s ease,
        box-shadow 0.5s ease;
}

.contact-about-image:hover {
    transform: translateY(-5px);
    border-color: var(--crimson);
    box-shadow:
        0 0 10px rgba(139, 16, 28, 0.4),
        0 0 22px rgba(139, 16, 28, 0.2);
}

.contact-about-image i {
    transition:
        transform 0.5s ease,
        text-shadow 0.5s ease;
}

.contact-about-image:hover i {
    transform: scale(1.12);
    text-shadow: 0 0 16px rgba(220, 25, 45, 0.7);
}


/* ABOUT CONTENT EFFECTS */
.contact-about-list li {
    transition:
        transform 0.3s ease,
        color 0.3s ease;
}

.contact-about-list li:hover {
    transform: translateX(6px);
    color: var(--crimson);
}

.contact-about-list i {
    transition: text-shadow 0.3s ease;
}

.contact-about-list li:hover i {
    text-shadow: 0 0 10px rgba(220, 25, 45, 0.7);
}


/* CONTACT PANELS HOVER */
.contact-panel {
    transition:
        border-color 0.4s ease,
        box-shadow 0.4s ease;
}

.contact-panel:hover {
    border-color: rgba(139, 16, 28, 0.9);
    box-shadow:
        0 0 12px rgba(139, 16, 28, 0.2),
        inset 0 0 18px rgba(139, 16, 28, 0.04);
}


/* CONTACT FORM FOCUS EFFECTS */
.contact-form-group input,
.contact-form-group textarea {
    transition:
        border-color 0.3s ease,
        box-shadow 0.3s ease,
        background-color 0.3s ease;
}

.contact-form-group input:focus,
.contact-form-group textarea:focus {
    background-color: rgba(39, 36, 51, 0.98);
    box-shadow:
        0 0 8px rgba(139, 16, 28, 0.45),
        0 0 16px rgba(139, 16, 28, 0.2);
}


/* CONTACT INFORMATION ICONS */
.contact-information-item > i {
    transition:
        transform 0.4s ease,
        text-shadow 0.4s ease;
}

.contact-information-item:hover > i {
    transform: scale(1.15);
    text-shadow: 0 0 12px rgba(220, 25, 45, 0.7);
}


/* SOCIAL ICON HOVER */
.contact-social-icon {
    transition:
        transform 0.35s ease,
        background-color 0.35s ease,
        color 0.35s ease,
        box-shadow 0.35s ease;
}

.contact-social-icon:hover {
    transform: translateY(-5px);
    box-shadow:
        0 0 10px rgba(220, 25, 45, 0.55),
        0 0 18px rgba(139, 16, 28, 0.3);
}


/* FAQ HOVER EFFECTS */
.contact-faq-item {
    transition:
        border-color 0.35s ease,
        box-shadow 0.35s ease,
        background-color 0.35s ease;
}

.contact-faq-item:hover,
.contact-faq-item[open] {
    border-color: var(--crimson);
    box-shadow: 0 0 12px rgba(139, 16, 28, 0.25);
}

.contact-faq-item summary {
    transition:
        color 0.3s ease,
        background-color 0.3s ease;
}

.contact-faq-item summary:hover {
    background-color: rgba(139, 16, 28, 0.15);
    color: var(--crimson);
}

.contact-faq-item summary::after {
    transition:
        transform 0.3s ease,
        text-shadow 0.3s ease;
}

.contact-faq-item[open] summary::after {
    text-shadow: 0 0 10px rgba(220, 25, 45, 0.8);
}


/* FAQ LINK HOVER */
.contact-faq-link {
    transition:
        transform 0.3s ease,
        background-color 0.3s ease,
        box-shadow 0.3s ease;
}

.contact-faq-link:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 12px rgba(220, 25, 45, 0.5);
}


/* REDUCED MOTION ACCESSIBILITY */
@media (prefers-reduced-motion: reduce) {
    .contact-about-image,
    .contact-about-image i,
    .contact-about-list li,
    .contact-about-list i,
    .contact-panel,
    .contact-form-group input,
    .contact-form-group textarea,
    .contact-information-item > i,
    .contact-social-icon,
    .contact-faq-item,
    .contact-faq-item summary,
    .contact-faq-item summary::after,
    .contact-faq-link {
        transition: none;
    }

    .contact-about-image:hover,
    .contact-about-list li:hover,
    .contact-social-icon:hover,
    .contact-faq-link:hover {
        transform: none;
    }
}


/* =========================================
   THE FORGOTTEN WARD
========================================= */

.forgotten-ward-page {
    padding-bottom: 60px;
}

/* HERO SECTION */

.forgotten-ward-hero {
    position: relative;
    min-height: 570px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    text-align: center;
    background:
        linear-gradient(
            rgba(8, 7, 10, 0.58),
            rgba(8, 7, 10, 0.88)
        ),
        url("../img/corn_field_background.png") center/cover no-repeat;
    border-bottom: 1px solid rgba(139, 16, 28, 0.65);
}

.forgotten-ward-hero-overlay {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(
            ellipse at center,
            transparent 10%,
            rgba(0, 0, 0, 0.65) 100%
        );
    pointer-events: none;
}

.forgotten-ward-hero-content {
    position: relative;
    z-index: 2;
    max-width: 900px;
    padding: 70px 20px;
}

.forgotten-ward-eyebrow,
.forgotten-ward-section-label {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 4px;
    margin-bottom: 18px;
}

.forgotten-ward-hero h1 {
    font-size: clamp(2.8rem, 7vw, 5.5rem);
    line-height: 1.1;
    margin-bottom: 18px;
}

.forgotten-ward-divider {
    width: 130px;
    height: 2px;
    margin: 22px auto;
    background: var(--crimson);
    box-shadow: 0 0 12px rgba(220, 25, 45, 0.7);
}

.forgotten-ward-hero h2 {
    font-size: clamp(1rem, 3vw, 1.4rem);
    font-weight: 800;
    letter-spacing: 4px;
}

.forgotten-ward-hero-content > p:not(.forgotten-ward-eyebrow) {
    max-width: 650px;
    margin: 22px auto;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    line-height: 1.9;
}

.forgotten-ward-status,
.forgotten-ward-coming-label {
    display: inline-block;
    padding: 12px 28px;
    background: var(--crimson);
    color: #fff;
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 3px;
    box-shadow: 0 0 18px rgba(139, 16, 28, 0.35);
}


/* INTRODUCTION */

.forgotten-ward-intro {
    max-width: 900px;
    padding-top: 75px;
    padding-bottom: 65px;
    text-align: center;
}

.forgotten-ward-intro h2,
.forgotten-ward-story h2,
.forgotten-ward-gallery h2,
.forgotten-ward-coming h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(1.8rem, 4vw, 2.7rem);
    margin-bottom: 22px;
}

.forgotten-ward-intro > p:last-child {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    line-height: 2;
    white-space: pre-line;
}


/* STORY SECTION */

.forgotten-ward-story {
    padding: 75px 20px;
    background:
        linear-gradient(
            rgba(10, 9, 13, 0.94),
            rgba(17, 16, 20, 0.96)
        );
    border-top: 1px solid rgba(139, 16, 28, 0.45);
    border-bottom: 1px solid rgba(139, 16, 28, 0.45);
}

.forgotten-ward-story-content {
    max-width: 850px;
    margin: 0 auto;
    padding: 35px;
    background: rgba(0, 0, 0, 0.25);
    border-left: 3px solid var(--crimson);
    box-shadow: 0 0 25px rgba(0, 0, 0, 0.35);
}

.forgotten-ward-story h2 {
    margin-bottom: 28px;
}

.forgotten-ward-story-content > p:not(.forgotten-ward-section-label) {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    line-height: 2;
    margin-bottom: 22px;
}

.forgotten-ward-final-line {
    color: var(--crimson) !important;
    font-weight: 900;
    letter-spacing: 2px;
    text-align: center;
    padding-top: 15px;
}


/* GALLERY */

.forgotten-ward-gallery {
    padding-top: 75px;
    padding-bottom: 65px;
}

.forgotten-ward-gallery-heading {
    text-align: center;
    margin-bottom: 35px;
}

.forgotten-ward-gallery-heading > p:last-child {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
}

.forgotten-ward-gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.forgotten-ward-photo {
    position: relative;
    min-height: 260px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 20px;
    overflow: hidden;
    background:
        linear-gradient(
            rgba(12, 10, 14, 0.25),
            rgba(12, 10, 14, 0.9)
        );
    border: 1px solid rgba(208, 205, 208, 0.35);
    transition:
        transform 0.4s ease,
        border-color 0.4s ease,
        box-shadow 0.4s ease;
}

.forgotten-ward-photo span {
    position: relative;
    z-index: 1;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-align: center;
}

.forgotten-ward-photo:hover {
    transform: translateY(-6px);
    border-color: var(--crimson);
    box-shadow: 0 0 18px rgba(139, 16, 28, 0.35);
}


/* COMING SOON */

.forgotten-ward-coming {
    max-width: 900px;
    padding: 55px 25px;
    text-align: center;
    background: rgba(17, 16, 20, 0.85);
    border-top: 1px solid var(--crimson);
    border-bottom: 1px solid var(--crimson);
    box-shadow:
        0 0 15px rgba(139, 16, 28, 0.15),
        inset 0 0 20px rgba(139, 16, 28, 0.06);
    animation: forgotten-ward-glow 8s ease-in-out infinite;
}

.forgotten-ward-coming > p:not(.forgotten-ward-section-label) {
    max-width: 650px;
    margin: 0 auto 28px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.9;
}

@keyframes forgotten-ward-glow {
    0%, 100% {
        box-shadow: 0 0 12px rgba(139, 16, 28, 0.15);
    }

    50% {
        box-shadow: 0 0 25px rgba(139, 16, 28, 0.38);
    }
}


/* RETURN LINK */

.forgotten-ward-return {
    padding-top: 45px;
    text-align: center;
}

.forgotten-ward-return a {
    display: inline-block;
    padding: 13px 25px;
    color: var(--silver);
    border: 1px solid var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-decoration: none;
    transition:
        color 0.3s ease,
        background 0.3s ease,
        box-shadow 0.3s ease;
}

.forgotten-ward-return a:hover {
    color: #fff;
    background: var(--crimson);
    box-shadow: 0 0 15px rgba(139, 16, 28, 0.45);
}


/* MOBILE LAYOUT */

@media (max-width: 767px) {

    .forgotten-ward-hero {
        min-height: 480px;
    }

    .forgotten-ward-hero-content {
        padding: 55px 18px;
    }

    .forgotten-ward-eyebrow,
    .forgotten-ward-section-label {
        letter-spacing: 2px;
        font-size: 0.7rem;
    }

    .forgotten-ward-hero h2 {
        letter-spacing: 2px;
    }

    .forgotten-ward-intro {
        padding-top: 50px;
        padding-bottom: 45px;
    }

    .forgotten-ward-story {
        padding: 45px 15px;
    }

    .forgotten-ward-story-content {
        padding: 22px 18px;
    }

    .forgotten-ward-gallery {
        padding-top: 50px;
        padding-bottom: 45px;
    }

    .forgotten-ward-gallery-grid {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .forgotten-ward-photo {
        min-height: 220px;
    }

    .forgotten-ward-coming {
        padding: 40px 18px;
    }
}


/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {

    .forgotten-ward-coming {
        animation: none;
    }

    .forgotten-ward-photo,
    .forgotten-ward-return a {
        transition: none;
    }

    .forgotten-ward-photo:hover {
        transform: none;
    }
}



/* =========================================
   DARK CHRISTMAS
   DESKTOP / TABLET / MOBILE
========================================= */

.dark-christmas-page {
    padding-bottom: 60px;
}


/* =========================================
   HERO SECTION
========================================= */

.dark-christmas-hero {
    position: relative;
    min-height: 570px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    text-align: center;

    background:
        radial-gradient(
            ellipse at center,
            rgba(90, 110, 130, 0.18),
            transparent 65%
        ),
        linear-gradient(
            180deg,
            #111923 0%,
            #17151b 55%,
            #09090c 100%
        );

    border-bottom: 1px solid rgba(139, 16, 28, 0.65);
}

.dark-christmas-hero::before {
    content: "";
    position: absolute;
    inset: 0;

    background:
        radial-gradient(
            circle at 20% 20%,
            rgba(190, 210, 225, 0.12),
            transparent 25%
        ),
        radial-gradient(
            circle at 80% 70%,
            rgba(139, 16, 28, 0.12),
            transparent 30%
        );

    animation: dark-christmas-atmosphere 10s ease-in-out infinite alternate;
}

.dark-christmas-hero-overlay {
    position: absolute;
    inset: 0;

    background:
        linear-gradient(
            rgba(0, 0, 0, 0.12),
            rgba(0, 0, 0, 0.65)
        );

    pointer-events: none;
}

.dark-christmas-hero-content {
    position: relative;
    z-index: 2;
    max-width: 900px;
    padding: 75px 20px;
}

.dark-christmas-eyebrow,
.dark-christmas-section-label {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 4px;
    margin-bottom: 18px;
}

.dark-christmas-hero h1 {
    font-size: clamp(3.5rem, 9vw, 7rem);
    line-height: 1.1;
    margin-bottom: 15px;
}

.dark-christmas-divider {
    width: 140px;
    height: 2px;
    margin: 22px auto;
    background: var(--crimson);
    box-shadow: 0 0 12px rgba(220, 25, 45, 0.7);
}

.dark-christmas-hero h2 {
    color: #b8c8d5;
    font-family: "Montserrat", sans-serif;
    font-size: clamp(1rem, 3vw, 1.5rem);
    font-weight: 800;
    letter-spacing: 5px;
}

.dark-christmas-hero-content > p:not(.dark-christmas-eyebrow) {
    max-width: 650px;
    margin: 24px auto;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    line-height: 1.9;
}

.dark-christmas-status,
.dark-christmas-coming-label {
    display: inline-block;
    padding: 12px 28px;
    background: var(--crimson);
    color: #fff;
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 3px;
    box-shadow: 0 0 18px rgba(139, 16, 28, 0.35);
}


/* =========================================
   INTRODUCTION
========================================= */

.dark-christmas-intro {
    max-width: 900px;
    padding-top: 75px;
    padding-bottom: 65px;
    text-align: center;
}

.dark-christmas-intro h2,
.dark-christmas-story h2,
.dark-christmas-gallery h2,
.dark-christmas-coming h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(1.8rem, 4vw, 2.7rem);
    margin-bottom: 22px;
}

.dark-christmas-intro > p:last-child {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    line-height: 2;
    white-space: pre-line;
}


/* =========================================
   STORY SECTION
========================================= */

.dark-christmas-story {
    padding: 75px 20px;

    background:
        linear-gradient(
            rgba(10, 13, 18, 0.96),
            rgba(17, 16, 20, 0.96)
        );

    border-top: 1px solid rgba(139, 16, 28, 0.45);
    border-bottom: 1px solid rgba(139, 16, 28, 0.45);
}

.dark-christmas-story-content {
    max-width: 850px;
    margin: 0 auto;
    padding: 35px;

    background: rgba(0, 0, 0, 0.28);
    border-left: 3px solid var(--crimson);

    box-shadow: 0 0 25px rgba(0, 0, 0, 0.35);
}

.dark-christmas-story h2 {
    margin-bottom: 28px;
}

.dark-christmas-construction {
    padding: 35px 25px;
    text-align: center;
    background: rgba(25, 34, 44, 0.45);
    border: 1px solid rgba(170, 195, 215, 0.25);
}

.dark-christmas-warning-icon {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;

    border: 2px solid var(--crimson);
    border-radius: 50%;

    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
}

.dark-christmas-construction h3 {
    color: #b8c8d5;
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 3px;
    margin-bottom: 20px;
}

.dark-christmas-construction p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.9;
    white-space: pre-line;
}

.dark-christmas-classified {
    display: inline-block;
    margin-top: 15px;
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 2px;
}


/* =========================================
   GALLERY
========================================= */

.dark-christmas-gallery {
    padding-top: 75px;
    padding-bottom: 65px;
}

.dark-christmas-gallery-heading {
    text-align: center;
    margin-bottom: 35px;
}

.dark-christmas-gallery-heading > p:last-child {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
}

.dark-christmas-gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.dark-christmas-photo {
    position: relative;
    min-height: 260px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 20px;
    overflow: hidden;

    background:
        linear-gradient(
            145deg,
            rgba(80, 100, 120, 0.2),
            rgba(10, 12, 17, 0.95)
        );

    border: 1px solid rgba(170, 195, 215, 0.3);

    transition:
        transform 0.4s ease,
        border-color 0.4s ease,
        box-shadow 0.4s ease;
}

.dark-christmas-photo span {
    position: relative;
    z-index: 1;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-align: center;
}

.dark-christmas-photo:hover {
    transform: translateY(-6px);
    border-color: var(--crimson);
    box-shadow: 0 0 18px rgba(139, 16, 28, 0.35);
}


/* =========================================
   COMING SOON
========================================= */

.dark-christmas-coming {
    max-width: 900px;
    padding: 55px 25px;
    text-align: center;

    background: rgba(17, 20, 27, 0.9);

    border-top: 1px solid var(--crimson);
    border-bottom: 1px solid var(--crimson);

    animation: dark-christmas-glow 8s ease-in-out infinite;
}

.dark-christmas-coming > p:not(.dark-christmas-section-label) {
    max-width: 650px;
    margin: 0 auto 28px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.9;
}


/* =========================================
   ANIMATIONS
========================================= */

@keyframes dark-christmas-glow {
    0%, 100% {
        box-shadow: 0 0 12px rgba(139, 16, 28, 0.15);
    }

    50% {
        box-shadow: 0 0 25px rgba(139, 16, 28, 0.38);
    }
}

@keyframes dark-christmas-atmosphere {
    from {
        opacity: 0.45;
        transform: scale(1);
    }

    to {
        opacity: 1;
        transform: scale(1.05);
    }
}


/* =========================================
   RETURN LINK
========================================= */

.dark-christmas-return {
    padding-top: 45px;
    text-align: center;
}

.dark-christmas-return a {
    display: inline-block;
    padding: 13px 25px;

    color: var(--silver);
    border: 1px solid var(--crimson);

    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-decoration: none;

    transition:
        color 0.3s ease,
        background 0.3s ease,
        box-shadow 0.3s ease;
}

.dark-christmas-return a:hover {
    color: #fff;
    background: var(--crimson);
    box-shadow: 0 0 15px rgba(139, 16, 28, 0.45);
}


/* =========================================
   MOBILE LAYOUT
========================================= */

@media (max-width: 767px) {

    .dark-christmas-hero {
        min-height: 480px;
    }

    .dark-christmas-hero-content {
        padding: 55px 18px;
    }

    .dark-christmas-eyebrow,
    .dark-christmas-section-label {
        letter-spacing: 2px;
        font-size: 0.7rem;
    }

    .dark-christmas-hero h2 {
        letter-spacing: 2px;
    }

    .dark-christmas-intro {
        padding-top: 50px;
        padding-bottom: 45px;
    }

    .dark-christmas-story {
        padding: 45px 15px;
    }

    .dark-christmas-story-content {
        padding: 22px 18px;
    }

    .dark-christmas-construction {
        padding: 25px 15px;
    }

    .dark-christmas-gallery {
        padding-top: 50px;
        padding-bottom: 45px;
    }

    .dark-christmas-gallery-grid {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .dark-christmas-photo {
        min-height: 220px;
    }

    .dark-christmas-coming {
        padding: 40px 18px;
    }
}


/* =========================================
   REDUCED MOTION
========================================= */

@media (prefers-reduced-motion: reduce) {

    .dark-christmas-coming,
    .dark-christmas-hero::before {
        animation: none;
    }

    .dark-christmas-photo,
    .dark-christmas-return a {
        transition: none;
    }

    .dark-christmas-photo:hover {
        transform: none;
    }
}

/* ========================================= */
/* DARK CARNAVAL 18+ AGE GATE */
/* ========================================= */

body.age-gate-active {
    overflow: hidden;
}

body.age-gate-active > header,
body.age-gate-active > main,
body.age-gate-active > footer {
    visibility: hidden;
}

.age-gate[hidden] {
    display: none !important;
}

.age-gate {
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow-y: auto;
    padding: 25px;
    background:
        radial-gradient(
            circle at center,
            rgba(75, 0, 15, 0.35),
            rgba(5, 5, 8, 0.98) 70%
        ),
        #050508;
    color: #f2eeee;
    text-align: center;
}

.age-gate-content {
    width: 100%;
    max-width: 680px;
    padding: 45px 30px;
    border: 1px solid rgba(150, 25, 45, 0.75);
    background: rgba(10, 8, 12, 0.96);
    box-shadow:
        0 0 25px rgba(120, 0, 25, 0.35),
        inset 0 0 35px rgba(80, 0, 15, 0.15);
}

.age-gate-warning {
    display: block;
    margin-bottom: 15px;
    color: #c52d42;
    font-size: 0.9rem;
    font-weight: 800;
    letter-spacing: 5px;
}

.age-gate-content h1 {
    margin-bottom: 15px;
    color: #f1e9e9;
    font-size: clamp(2rem, 7vw, 3.8rem);
    font-weight: 900;
    letter-spacing: 4px;
    text-shadow: 0 0 18px rgba(170, 0, 30, 0.65);
}

.age-gate-line {
    width: 100px;
    height: 3px;
    margin: 20px auto 25px;
    background: #9d1d32;
    box-shadow: 0 0 12px rgba(190, 20, 50, 0.8);
}

.age-gate-content h2 {
    margin-bottom: 20px;
    color: #c52d42;
    font-size: 1.2rem;
    font-weight: 800;
    letter-spacing: 1px;
}

.age-gate-message {
    max-width: 540px;
    margin: 0 auto 20px;
    color: #d4caca;
    font-size: 1rem;
    line-height: 1.8;
}

.age-gate-id {
    margin-bottom: 30px;
    color: #f0dddd;
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 1px;
}

.age-gate-buttons {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
}

.age-gate-enter,
.age-gate-leave {
    display: inline-block;
    width: 100%;
    max-width: 340px;
    padding: 15px 20px;
    border: 1px solid #a8243b;
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 800;
    letter-spacing: 1px;
    text-align: center;
    text-decoration: none;
    transition: all 0.3s ease;
    cursor: pointer;
}

.age-gate-enter {
    background: #86172b;
    color: #ffffff;
}

.age-gate-enter:hover,
.age-gate-enter:focus-visible {
    background: #b32640;
    border-color: #d84a60;
    color: #ffffff;
    box-shadow: 0 0 18px rgba(190, 20, 50, 0.55);
}

.age-gate-leave {
    background: transparent;
    color: #d7caca;
}

.age-gate-leave:hover,
.age-gate-leave:focus-visible {
    background: rgba(130, 20, 40, 0.2);
    color: #ffffff;
    border-color: #d84a60;
}

.age-gate-disclaimer {
    margin: 25px 0 0;
    color: #8f8588;
    font-size: 0.75rem;
    line-height: 1.5;
}

@media (max-width: 576px) {
    .age-gate {
        padding: 15px;
    }

    .age-gate-content {
        padding: 35px 20px;
    }

    .age-gate-warning {
        letter-spacing: 3px;
    }

    .age-gate-content h2 {
        font-size: 1rem;
    }

    .age-gate-message {
        font-size: 0.9rem;
    }
}


/* DARK CARNAVAL ADMISSION RULES */

.dark-carnaval-age-notice .age-notice-description {
    text-align: center;
}

.dark-carnaval-age-notice .age-notice-description h3 {
    text-align: center;
    margin-bottom: 15px;
}

.dark-carnaval-age-notice .age-notice-description ul {
    padding-left: 22px;
    margin: 0;
}

.dark-carnaval-age-notice .age-notice-description li {
    margin-bottom: 10px;
    line-height: 1.6;
}

.dark-carnaval-age-notice .age-notice-description li:last-child {
    margin-bottom: 0;
}


/* DARK CARNAVAL RECTANGULAR AGE NOTICE */

.dark-carnaval-age-notice {
    width: 100%;
    max-width: 100%;
    padding: 18px 24px;
    margin: 20px auto;
    border: 2px solid #9e1b32;
    border-radius: 3px;
    background: rgba(10, 7, 9, 0.95);
    box-shadow: 0 0 12px rgba(158, 27, 50, 0.2);
}

.dark-carnaval-age-notice > strong {
    display: block;
    text-align: center;
    margin-bottom: 12px;
}

.dark-carnaval-age-notice .age-notice-description h3 {
    text-align: center;
    margin-bottom: 12px;
}

.dark-carnaval-age-notice .age-notice-description ul {
    padding-left: 22px;
    margin-bottom: 0;
    text-align: left;
}

.dark-carnaval-age-notice .age-notice-description li {
    margin-bottom: 6px;
    line-height: 1.4;
}

.dark-carnaval-age-notice .age-notice-description li:last-child {
    margin-bottom: 0;
}


/* DARK CARNAVAL WARNING SPACING */

.dark-carnaval-age-notice {
    height: auto;
    min-height: 0;
    padding: 16px 24px;
}

.dark-carnaval-age-notice .age-notice-description h3 {
    margin-top: 4px;
    margin-bottom: 8px;
}

.dark-carnaval-age-notice .age-notice-description ul {
    margin-top: 0;
    margin-bottom: 0;
}

.dark-carnaval-age-notice .age-notice-description li {
    margin-bottom: 5px;
    line-height: 1.45;
}

.dark-carnaval-age-notice .age-notice-description li:last-child {
    margin-bottom: 0;
}

/* MOBILE LAYOUT */

@media (max-width: 767px) {
    .dark-carnaval-age-notice {
        width: 100%;
        padding: 16px;
    }
}


/* DARK CARNAVAL 18+ HEADING */

.dark-carnaval-age-notice > strong {
    font-size: 30px;
    margin-bottom: 3px;
    line-height: 1.1;
}

.dark-carnaval-age-notice .age-notice-description h3 {
    margin-top: 3px;
    margin-bottom: 8px;
}

/* CLEAN RED FONT GLOW */

@keyframes red-glow {
    0%, 100% {
        color: #8B101C;
        text-shadow:
            0 0 3px rgba(139, 16, 28, 0.45),
            0 0 7px rgba(139, 16, 28, 0.25);
    }

    50% {
        color: #F04452;
        text-shadow:
            0 0 4px rgba(240, 68, 82, 0.55),
            0 0 9px rgba(139, 16, 28, 0.3);
    }
}


/* =========================================
   SCARECROW PRODUCTIONS FOOTER
========================================= */

.site-footer {
    padding: 22px 5% 12px;
    background-color: rgba(17, 16, 20, 0.92);
    color: var(--silver);
    text-align: left;
}

.footer-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
    width: min(1200px, 100%);
    margin: 0 auto;
}

.footer-brand {
    flex: 1;
    text-align: left;
}

.footer-brand h2 {
    margin-bottom: 5px;
    color: var(--silver);
    font-size: 23px;
    letter-spacing: 1px;
}

.footer-brand p {
    margin: 0;
    color: var(--silver);
    font-size: 12px;
}

.site-footer .footer-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
    margin: 0;
}

.site-footer .footer-links a {
    color: var(--silver);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-decoration: none;
}

.site-footer .footer-links a:hover {
    color: var(--crimson);
}

.footer-social {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
}

.site-footer .footer-social a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    color: var(--silver);
    font-size: 18px;
    font-weight: bold;
    text-decoration: none;
    transition: all 0.3s ease;
}

.site-footer .footer-social a:hover {
    border-color: var(--crimson);
    background-color: var(--crimson);
    color: var(--silver);
}

.footer-bottom {
    width: min(1200px, 100%);
    margin: 15px auto 0;
    padding-top: 10px;
    border-top: 1px solid rgba(208, 205, 208, 0.18);
    text-align: center;
}

.footer-bottom p {
    margin: 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 10px;
}

/* MOBILE FOOTER */
@media (max-width: 767px) {

    .footer-main {
        flex-direction: column;
        align-items: center;
        gap: 18px;
        text-align: center;
    }

    .footer-brand {
        text-align: center;
    }

    .site-footer .footer-links {
        justify-content: center;
        gap: 12px 18px;
    }

    .footer-social {
        justify-content: center;
    }

}

/* =========================================
   PHOTO-OP PAGE
========================================= */

.photo-op-page {
    padding-bottom: 60px;
    position: relative;
    isolation: isolate;
}


/* PAGE HEADING */

.photo-op-heading {
    padding-top: 40px;
    padding-bottom: 25px;
    text-align: center;
}

.photo-op-heading h1 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(2rem, 4vw, 3.3rem);
    margin-bottom: 8px;
    text-shadow:
        0 0 8px rgba(139, 16, 28, 0.55),
        0 0 18px rgba(139, 16, 28, 0.25);
}

.photo-op-heading p {
    max-width: 550px;
    margin: 0 auto;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.6;
    text-transform: uppercase;
}


/* INTRODUCTION */

.photo-op-intro {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 35px;
    padding-top: 15px;
    padding-bottom: 35px;
}


/* MAIN PHOTO */

.photo-op-main-image {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--burgundy);
    background: rgba(17, 16, 20, 0.88);
    box-shadow: 0 0 22px rgba(139, 16, 28, 0.28);
}

.photo-op-main-image img {
    display: block;
    width: 100%;
    height: auto;
    transition:
        transform 0.6s ease,
        filter 0.6s ease;
}

.photo-op-main-image:hover img {
    transform: scale(1.025);
    filter: brightness(1.08);
}

.photo-op-main-image h2 {
    margin: 0;
    padding: 16px 12px;
    color: var(--silver);
    background: rgba(17, 16, 20, 0.92);
    font-family: "Capture it", sans-serif;
    font-size: 1.4rem;
    text-align: center;
    text-shadow: 0 0 10px rgba(139, 16, 28, 0.55);
}


/* ABOUT PHOTO-OP */

.photo-op-about {
    padding: 26px;
    background: rgba(17, 16, 20, 0.76);
    border-left: 2px solid var(--crimson);
    box-shadow: 0 0 18px rgba(0, 0, 0, 0.22);
}

.photo-op-about h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.8rem;
    margin-bottom: 15px;
    text-shadow: 0 0 10px rgba(139, 16, 28, 0.35);
}

.photo-op-about p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.8;
}


/* PHOTO-OP GALLERY */

.photo-op-character {
    padding-top: 25px;
    padding-bottom: 35px;
}

.photo-op-character h2 {
    margin-bottom: 22px;
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.8rem;
    text-align: center;
    text-shadow: 0 0 10px rgba(139, 16, 28, 0.35);
}

.photo-op-gallery-placeholders {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.photo-op-gallery-placeholder {
    min-height: 210px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
    border: 1px solid rgba(208, 205, 208, 0.65);
    background: rgba(17, 16, 20, 0.85);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-align: center;
    transition:
        transform 0.3s ease,
        border-color 0.3s ease,
        box-shadow 0.3s ease;
}

.photo-op-gallery-placeholder:hover {
    transform: translateY(-4px);
    border-color: var(--crimson);
    box-shadow: 0 0 18px rgba(139, 16, 28, 0.4);
}


/* FEATURES AND PACKAGES */

.photo-op-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    padding-top: 25px;
    padding-bottom: 35px;
    border-top: 1px solid rgba(208, 205, 208, 0.4);
}

.photo-op-features {
    border-right: 1px solid rgba(208, 205, 208, 0.4);
    padding-right: 25px;
}

.photo-op-features h2,
.photo-op-packages h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: 1.6rem;
    margin-bottom: 15px;
    text-shadow: 0 0 10px rgba(139, 16, 28, 0.35);
}

.photo-op-features ul {
    padding-left: 22px;
    margin-bottom: 0;
}

.photo-op-features li {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.9;
}


/* PACKAGE BUTTONS */

.photo-op-packages {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
}

.photo-op-packages h2 {
    text-align: center;
}

.photo-package-button {
    display: block;
    width: 100%;
    max-width: 260px;
    margin: 0 auto;
    padding: 11px 15px;
    border: 1px solid var(--silver);
    border-radius: 3px;
    background: var(--crimson);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    text-align: center;
    text-decoration: none;
    box-shadow: 0 0 10px rgba(139, 16, 28, 0.18);
    transition:
        background 0.3s ease,
        color 0.3s ease,
        border-color 0.3s ease,
        box-shadow 0.3s ease;
}

.photo-package-button:hover,
.photo-package-button:focus-visible {
    background: var(--smoky-purple);
    border-color: var(--crimson);
    color: var(--silver);
    box-shadow: 0 0 14px rgba(139, 16, 28, 0.4);
}


/* GUEST INFORMATION */

.photo-op-guest-info {
    max-width: 1000px;
    margin-top: 10px;
    margin-bottom: 25px;
}

.photo-op-details {
    overflow: hidden;
    border: 1px solid rgba(139, 16, 28, 0.75);
    border-radius: 4px;
    background: rgba(17, 16, 20, 0.88);
    box-shadow: 0 0 14px rgba(139, 16, 28, 0.16);
}

.photo-op-details summary {
    padding: 16px 20px;
    color: var(--silver);
    cursor: pointer;
    font-family: "Montserrat", sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.5px;
    list-style-position: inside;
    transition:
        color 0.3s ease,
        background-color 0.3s ease;
}

.photo-op-details summary:hover {
    color: #ffffff;
    background: rgba(113, 58, 85, 0.22);
}

.photo-op-details[open] summary {
    border-bottom: 1px solid rgba(139, 16, 28, 0.55);
}

.photo-op-details-content {
    padding: 20px;
}

.photo-op-details-content h3 {
    margin: 15px 0 8px;
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    letter-spacing: 1px;
}

.photo-op-details-content h3:first-child {
    margin-top: 0;
}

.photo-op-details-content p {
    margin: 0 0 14px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 13px;
    line-height: 1.8;
}

.photo-op-details-content p:last-child {
    margin-bottom: 0;
}


/* BOOKING CALLOUT */

.photo-op-booking {
    position: relative;
    overflow: hidden;
    max-width: 850px;
    margin-top: 15px;
    padding: 35px 25px;
    border-top: 1px solid var(--crimson);
    border-bottom: 1px solid var(--burgundy);
    background: rgba(17, 16, 20, 0.88);
    text-align: center;
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.18);
}

.photo-op-booking h2 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(1.5rem, 3vw, 2rem);
    margin-bottom: 12px;
}

.photo-op-booking p {
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 0.9rem;
    line-height: 1.7;
    margin-bottom: 22px;
}

.photo-op-book-button {
    display: inline-block;
    padding: 13px 26px;
    border: 2px solid var(--silver);
    border-radius: 3px;
    background: var(--crimson);
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 1px;
    text-decoration: none;
    transition:
        background-color 0.3s ease,
        color 0.3s ease,
        border-color 0.3s ease,
        box-shadow 0.3s ease;
}

.photo-op-book-button:hover,
.photo-op-book-button:focus-visible {
    border-color: var(--crimson);
    background: var(--smoky-purple);
    color: var(--silver);
    box-shadow: 0 0 15px rgba(139, 16, 28, 0.45);
}


/* FOOTER SOCIAL LINKS */

.footer-social a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--silver);
    font-size: 1.6rem;
    text-decoration: none;
    transition:
        color 0.3s ease,
        text-shadow 0.3s ease;
}

.footer-social a:hover {
    color: var(--crimson);
    text-shadow: 0 0 10px rgba(139, 16, 28, 0.65);
}


/* PHOTO-OP RESPONSIVE LAYOUT */

@media (max-width: 767px) {

    .photo-op-heading {
        padding-top: 30px;
    }

    .photo-op-intro {
        grid-template-columns: 1fr;
        gap: 22px;
    }

    .photo-op-about {
        padding: 22px 18px;
    }

    .photo-op-gallery-placeholders {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .photo-op-gallery-placeholder {
        min-height: 190px;
    }

    .photo-op-options {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .photo-op-features {
        border-right: none;
        border-bottom: 1px solid rgba(208, 205, 208, 0.4);
        padding-right: 0;
        padding-bottom: 25px;
    }

    .photo-op-packages {
        padding-top: 5px;
    }

    .photo-op-booking {
        margin-left: 12px;
        margin-right: 12px;
        width: auto;
    }

    .photo-op-details summary {
        padding: 14px;
        font-size: 11px;
    }

}


/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

    .photo-op-main-image img,
    .photo-op-gallery-placeholder,
    .photo-package-button,
    .photo-op-book-button,
    .footer-social a {
        transition: none;
    }

    .photo-op-main-image:hover img,
    .photo-op-gallery-placeholder:hover {
        transform: none;
    }

}
/* =========================================
   HOMEPAGE HERO ACTION BANNER
========================================= */

.hero-action-strip {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 38px 20px;
    overflow: hidden;

    background:
        radial-gradient(
            ellipse at 15% 50%,
            rgba(150, 15, 30, 0.55),
            transparent 48%
        ),
        radial-gradient(
            ellipse at 85% 50%,
            rgba(150, 15, 30, 0.50),
            transparent 48%
        ),
        linear-gradient(
            rgba(17, 16, 20, 0.65),
            rgba(17, 16, 20, 0.75)
        ),
        url("../img/corn_field_background.png")
        center 55% / cover no-repeat;

    border-top: 1px solid rgba(208, 205, 208, 0.25);
    border-bottom: 1px solid rgba(208, 205, 208, 0.25);
    box-shadow: 0 0 20px rgba(139, 16, 28, 0.25);
}

.hero-action-strip .hero-button {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    width: 100%;
    gap: 35px;
}

.hero-action-strip .hero-button a.btn {
    display: inline-block;
    min-width: 220px;
    padding: 15px 25px;
    border: 2px solid var(--silver);
    border-radius: 6px;
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    text-align: center;
    text-decoration: none;

    /* Glow is applied in the normal state, not only on hover. */
    box-shadow:
        0 0 6px rgba(255, 40, 55, 0.95),
        0 0 14px rgba(220, 0, 25, 0.85),
        0 0 25px rgba(180, 0, 20, 0.65),
        0 0 38px rgba(150, 0, 20, 0.35);

    transition:
        background-color 0.3s ease,
        color 0.3s ease,
        border-color 0.3s ease,
        box-shadow 0.3s ease,
        transform 0.3s ease;
}

.hero-action-strip .hero-button a.btn:hover,
.hero-action-strip .hero-button a.btn:focus-visible {
    border-color: var(--crimson);
    background-color: var(--smoky-purple);
    color: var(--silver);
    box-shadow:
        0 0 8px rgba(255, 55, 70, 1),
        0 0 18px rgba(220, 0, 25, 0.95),
        0 0 32px rgba(180, 0, 20, 0.75),
        0 0 45px rgba(150, 0, 20, 0.45);
    transform: translateY(-2px);
}

.hero-action-strip .hero-button a.btn:focus-visible {
    outline: 2px solid var(--silver);
    outline-offset: 4px;
}

/* MOBILE */

@media (max-width: 767px) {
    .hero-action-strip {
        padding: 28px 15px;
    }

    .hero-action-strip .hero-button {
        flex-direction: column;
        gap: 18px;
    }

    .hero-action-strip .hero-button a.btn {
        width: 100%;
        max-width: 320px;
    }
}

/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    .hero-action-strip .hero-button a.btn {
        transition: none;
    }

    .hero-action-strip .hero-button a.btn:hover,
    .hero-action-strip .hero-button a.btn:focus-visible {
        transform: none;
    }
}


/* =========================================
   HEADER WORDMARK FONT FIX
========================================= */

.main-nav a.nav-logo {
    display: flex;
    flex-direction: column;
    font-family: 'Capture it', Arial, sans-serif !important;
    font-size: 30px;
    font-weight: normal;
    line-height: 0.95;
    letter-spacing: 1px;
    color: var(--silver);
    text-decoration: none;
}

/* =========================================
   OLD NEON FLICKER ON HERO BUTTONS
========================================= */

.hero-action-strip .hero-button a.btn {
    animation: old-neon-flicker 3s infinite;
}

.hero-action-strip .hero-button a.btn:nth-child(2) {
    animation-delay: 1.3s;
}

@keyframes old-neon-flicker {
    0%, 18%, 22%, 25%, 53%, 57%, 100% {
        box-shadow:
            0 0 6px rgba(255, 40, 55, 0.95),
            0 0 14px rgba(220, 0, 25, 0.85),
            0 0 25px rgba(180, 0, 20, 0.65),
            0 0 38px rgba(150, 0, 20, 0.35);
    }

    20%, 24%, 55% {
        box-shadow:
            0 0 2px rgba(255, 40, 55, 0.3),
            0 0 5px rgba(220, 0, 25, 0.2);
    }

    60%, 62% {
        box-shadow:
            0 0 10px rgba(255, 40, 55, 1),
            0 0 22px rgba(220, 0, 25, 0.95),
            0 0 38px rgba(180, 0, 20, 0.75);
    }
}

/* INDEPENDENT NEON FLICKER FOR ALL HEADINGS */

h1 {
    font-family: 'Capture it', Arial, sans-serif;
    color: var(--neon-red);
    animation: h1-neon-flicker 6.3s infinite;
}

h2 {
    font-family: 'Capture it', Arial, sans-serif;
    color: var(--neon-red);
    animation: h2-neon-flicker 4.7s infinite;
}

h3 {
    font-family: 'Capture it', Arial, sans-serif;
    color: var(--neon-red);
    animation: h3-neon-flicker 3.9s infinite;
}

@keyframes h1-neon-flicker {
    0%, 18%, 19%, 44%, 45%, 100% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }

    18.5%, 44.5% {
        opacity: 0;
        text-shadow: none;
    }

    72% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }
}


@keyframes h2-neon-flicker {
    0%, 9%, 10%, 36%, 37%, 61%, 62%, 100% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }

    9.5%, 36.5%, 61.5% {
        opacity: 0;
        text-shadow: none;
    }

    83% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }
}

@keyframes h3-neon-flicker {
    0%, 14%, 15%, 28%, 29%, 73%, 74%, 100% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }

    14.5%, 28.5%, 73.5% {
        opacity: 0;
        text-shadow: none;
    }

    51% {
        opacity: 1;
        color: var(--neon-red);
        text-shadow: none;
    }
}


/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    h1,
    h2,
    h3 {
        animation: none !important;
    }
}


/* =========================================
   FEATURE CARD BUTTONS
   CRIMSON FILL + SILVER OUTLINE
========================================= */

.feature-card span {
    display: inline-block;
    padding: 10px 20px;

    background: var(--crimson);
    color: var(--silver);

    border: 1px solid rgba(208, 205, 208, 0.75);
    border-radius: 3px;

    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;

    text-decoration: none;
    box-shadow: none;

    transition:
        background-color 0.3s ease,
        border-color 0.3s ease,
        color 0.3s ease;
}

/* BUTTON HOVER */

.feature-card:hover span {
    background: #A91525;
    border-color: var(--silver);
    color: #FFFFFF;
}

/* =========================================
   FOOTER HEADINGS: REDUCED MOTION
========================================= */

@media (prefers-reduced-motion: reduce) {
    .feature-card h3,
    .site-footer h2 {
        animation: none !important;
    }
}
/* KEEP HERO TICKET BUTTON CRIMSON */

.hero-action-strip .hero-button a.hero-ticket-button,
.hero-action-strip .hero-button a.hero-ticket-button:visited {
    background-color: var(--crimson) !important;
    color: var(--silver) !important;
    border: 2px solid var(--silver) !important;
}

.hero-action-strip .hero-button a.hero-ticket-button:hover,
.hero-action-strip .hero-button a.hero-ticket-button:focus {
    background-color: var(--smoky-purple) !important;
    color: var(--silver) !important;
}

/* EXPERIENCE PAGE WAIVER HEADING */

.waiver-details summary {
    padding: 16px 20px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 1px;
    line-height: 1.6;
    text-align: center;
    list-style-position: inside;
    cursor: pointer;
}

/*
====================================================================
FINAL SHARED HEADING STANDARD
APPLIES TO EVERY PAGE: H1 / H2 / H3
====================================================================
COLOR: --neon-red (#E60012)
FONT: Capture it
EFFECT: Independent neon flicker, no text shadow or haze
NOTE: Existing font sizes, spacing, alignment and layout are preserved.
====================================================================
*/

body h1 {
    color: var(--neon-red) !important;
    font-family: 'Capture it', Arial, sans-serif !important;
    text-shadow: none !important;
    animation: h1-neon-flicker 6.3s infinite !important;
}

body h2 {
    color: var(--neon-red) !important;
    font-family: 'Capture it', Arial, sans-serif !important;
    text-shadow: none !important;
    animation: h2-neon-flicker 4.7s infinite !important;
}

body h3 {
    color: var(--neon-red) !important;
    font-family: 'Capture it', Arial, sans-serif !important;
    text-shadow: none !important;
    animation: h3-neon-flicker 3.9s infinite !important;
}

/* Heading hover/focus stays neon red with no shadow. */
body h1:hover,
body h1:focus,
body h2:hover,
body h2:focus,
body h3:hover,
body h3:focus {
    color: var(--neon-red) !important;
    text-shadow: none !important;
}

/* Respect the visitor's reduced-motion preference. */
@media (prefers-reduced-motion: reduce) {
    body h1,
    body h2,
    body h3 {
        animation: none !important;
    }
}


/*
========================================
THE EXPERIENCE PAGE BUTTONS
MATCH INDEX PAGE HERO BUTTONS
========================================
*/

.experience-callout .experience-action-buttons {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    width: 100%;
    gap: 35px;
    margin: 28px auto 0;
}

.experience-callout .experience-action-button {
    display: inline-block;
    min-width: 220px;
    padding: 15px 25px;
    border: 2px solid var(--silver);
    border-radius: 6px;
    background-color: var(--crimson);
    color: var(--silver);
    font-family: 'Montserrat', sans-serif;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    text-align: center;
    text-decoration: none;

    box-shadow:
        0 0 6px rgba(255, 40, 55, 0.95),
        0 0 14px rgba(220, 0, 25, 0.85),
        0 0 25px rgba(180, 0, 20, 0.65),
        0 0 38px rgba(150, 0, 20, 0.35);

    transition:
        background-color 0.3s ease,
        color 0.3s ease,
        border-color 0.3s ease,
        box-shadow 0.3s ease,
        transform 0.3s ease;
}

.experience-callout .experience-action-button:hover,
.experience-callout .experience-action-button:focus-visible {
    border-color: var(--crimson);
    background-color: var(--smoky-purple);
    color: var(--silver);

    box-shadow:
        0 0 8px rgba(255, 55, 70, 1),
        0 0 18px rgba(220, 0, 25, 0.95),
        0 0 32px rgba(180, 0, 20, 0.75),
        0 0 45px rgba(150, 0, 20, 0.45);

    transform: translateY(-2px);
}

.experience-callout .experience-action-button:focus-visible {
    outline: 2px solid var(--silver);
    outline-offset: 4px;
}

/* MOBILE BUTTONS */

@media (max-width: 767px) {

    .experience-callout .experience-action-buttons {
        flex-direction: column;
        gap: 18px;
    }

    .experience-callout .experience-action-button {
        width: 100%;
        max-width: 320px;
    }
}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {

    .experience-callout .experience-action-button {
        transition: none;
    }

    .experience-callout .experience-action-button:hover,
    .experience-callout .experience-action-button:focus-visible {
        transform: none;
    }
}

@keyframes experienceButtonFlicker {
    0%, 100% {
        opacity: 1;
    }

    5% {
        opacity: 0.55;
    }

    7% {
        opacity: 1;
    }

    12% {
        opacity: 0.7;
    }

    14% {
        opacity: 1;
    }

    31% {
        opacity: 0.45;
    }

    33% {
        opacity: 1;
    }

    35% {
        opacity: 0.75;
    }

    37% {
        opacity: 1;
    }

    68% {
        opacity: 0.5;
    }

    70% {
        opacity: 1;
    }

    82% {
        opacity: 0.7;
    }

    84% {
        opacity: 1;
    }
}

/* OFFSET BUTTON FLICKER TIMING */

/* EXPERIENCE BUTTON NEON FLICKER */
/* MATCH HOMEPAGE BUTTON EFFECT */

.experience-callout .experience-action-button {
    animation: experience-neon-flicker 3s infinite;
}

/* SECOND BUTTON OFFSET */
.experience-callout .experience-action-button:nth-child(2) {
    animation-delay: 1.3s;
}

@keyframes experience-neon-flicker {
    0%, 18%, 22%, 25%, 53%, 57%, 100% {
        box-shadow:
            0 0 6px rgba(255, 40, 55, 0.95),
            0 0 14px rgba(220, 0, 25, 0.85),
            0 0 25px rgba(180, 0, 20, 0.65),
            0 0 38px rgba(150, 0, 20, 0.35);
    }

    20%, 24%, 55% {
        box-shadow:
            0 0 2px rgba(255, 40, 55, 0.3),
            0 0 5px rgba(220, 0, 25, 0.2);
    }

    60%, 62% {
        box-shadow:
            0 0 10px rgba(255, 40, 55, 1),
            0 0 22px rgba(220, 0, 25, 0.95),
            0 0 38px rgba(180, 0, 20, 0.75);
    }
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
    .experience-callout .experience-action-button {
        animation: none;
    }
}

.footer-social a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border: 1px solid var(--silver);
    border-radius: 4px;
    color: var(--silver);
    text-decoration: none;
    transition: all 0.3s ease;
}

.footer-social a svg {
    width: 21px;
    height: 21px;
    display: block;
}

.footer-social a:hover {
    background-color: var(--crimson);
    border-color: var(--crimson);
    color: var(--silver);
}

/* =========================================
   EVENTS PAGE BUTTON NEON FLICKER
========================================= */

.events-booking-button {
    animation: old-neon-flicker 3s infinite;
}

/* Stagger the second button */
.events-booking-button:nth-of-type(2) {
    animation-delay: 1.3s;
}

/* ========================================= */
/* BOOKING HERO */
/* ========================================= */

.booking-hero {
    width: 100%;
    min-height: 280px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    position: relative;
    overflow: hidden;

    background:
        linear-gradient(
            rgba(10, 8, 14, 0.45),
            rgba(10, 8, 14, 0.65)
        ),
        url("../img/booking_hero_banner.png") center/cover no-repeat;

    border-bottom: 1px solid #8f1727;
}

.booking-hero-content {
    position: relative;
    z-index: 1;
    padding: 35px 20px;
}

.booking-hero h1 {
    color: #f2eeee;
    font-size: clamp(2rem, 5vw, 4rem);
    font-weight: 800;
    letter-spacing: 3px;
    text-shadow: 0 0 12px rgba(180, 0, 20, 0.8);
}

.booking-hero p {
    color: #ffffff;
    font-size: clamp(0.8rem, 2vw, 1.2rem);
    letter-spacing: 3px;
    margin-top: 12px;
}

/* =========================================
   BOOKING PAGE HERO EFFECTS
========================================= */

.booking-hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    width: 100%;
    max-width: 100%;
    min-height: 260px;
    padding: 55px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
}

/* DARK CINEMATIC OVERLAY */

.booking-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;

    background:
        linear-gradient(
            180deg,
            rgba(10, 8, 14, 0.30),
            rgba(10, 8, 14, 0.65)
        ),
        radial-gradient(
            ellipse at center,
            rgba(115, 35, 55, 0.20),
            transparent 70%
        );

    pointer-events: none;
}

/* HERO CONTENT */

.booking-hero-content {
    position: relative;
    z-index: 1;
    width: 100%;
}

/* MAIN HEADING */

.booking-hero h1 {
    color: var(--silver);
    font-family: "Capture it", sans-serif;
    font-size: clamp(2.4rem, 6vw, 4.5rem);
    letter-spacing: 2px;
    margin-bottom: 15px;

    animation: silver-glow 12s ease-in-out infinite;
}

/* RED DIVIDER */

.booking-hero-divider {
    width: min(75%, 520px);
    height: 2px;
    margin: 0 auto 15px;

    background: linear-gradient(
        90deg,
        transparent,
        var(--crimson),
        #ff3549,
        var(--crimson),
        transparent
    );

    box-shadow:
        0 0 6px rgba(220, 25, 45, 0.65),
        0 0 14px rgba(220, 25, 45, 0.25);
}

/* SUBTITLE */

.booking-hero p {
    color: var(--crimson);
    font-family: "Montserrat", sans-serif;
    font-size: clamp(0.8rem, 2vw, 1.1rem);
    font-weight: 800;
    letter-spacing: 3px;
    margin: 0;

    animation: red-glow 12s ease-in-out infinite;
}

/* MOBILE RESPONSIVE */

@media (max-width: 767px) {

    .booking-hero {
        min-height: 190px;
        padding: 40px 15px;
    }

    .booking-hero h1 {
        font-size: clamp(2rem, 8vw, 3rem);
        letter-spacing: 1px;
    }

    .booking-hero p {
        font-size: 0.75rem;
        letter-spacing: 2px;
    }

}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {

    .booking-hero h1,
    .booking-hero p {
        animation: none;
    }

}

/* =========================================
   BOOKING PAGE - INQUIRY SECTION
========================================= */

.booking-inquiry-section {
    position: relative;
    overflow: hidden;
    padding: 65px 4%;
    background:
        radial-gradient(
            ellipse at 20% 50%,
            rgba(95, 24, 45, 0.20),
            transparent 55%
        ),
        linear-gradient(
            135deg,
            rgba(12, 10, 17, 0.98),
            rgba(28, 15, 25, 0.96),
            rgba(10, 9, 14, 0.98)
        );
    border-top: 1px solid rgba(180, 25, 45, 0.45);
    border-bottom: 1px solid rgba(180, 25, 45, 0.45);
}

/* SUBTLE RED ATMOSPHERIC GLOW */

.booking-inquiry-section::before {
    content: "";
    position: absolute;
    width: 450px;
    height: 450px;
    top: 10%;
    left: -220px;
    border-radius: 50%;
    background: rgba(130, 20, 40, 0.12);
    filter: blur(85px);
    pointer-events: none;
}

/* LEFT INTRODUCTION */

.booking-inquiry-intro {
    position: relative;
    z-index: 1;
    padding: 30px;
}

.booking-inquiry-intro h2 {
    color: #e5e0e0;
    font-family: "Capture it", sans-serif;
    font-size: clamp(2rem, 4vw, 3.2rem);
    letter-spacing: 2px;
    text-shadow:
        0 0 8px rgba(190, 20, 40, 0.65),
        0 0 20px rgba(150, 15, 35, 0.3);
    margin-bottom: 25px;
}

.booking-inquiry-intro p {
    color: #d2caca;
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    line-height: 1.9;
    max-width: 480px;
}

/* FORM CONTAINER */

.booking-inquiry-form {
    position: relative;
    z-index: 1;
    padding: 30px;
    background: rgba(8, 8, 12, 0.88);
    border: 1px solid rgba(190, 30, 50, 0.75);
    border-radius: 8px;
    box-shadow:
        0 0 10px rgba(190, 20, 40, 0.25),
        0 0 25px rgba(120, 10, 30, 0.16),
        inset 0 0 18px rgba(120, 10, 30, 0.08);
}

/* FORM LABELS */

.booking-inquiry-form label {
    display: block;
    color: #e8e1e1;
    font-family: "Montserrat", sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    margin-bottom: 8px;
}

.booking-inquiry-form label span {
    color: #e5394f;
}

/* INPUTS AND SELECTS */

.booking-inquiry-form input:not([type="checkbox"]),
.booking-inquiry-form select,
.booking-inquiry-form textarea {
    display: block;
    width: 100%;
    padding: 12px 14px;
    color: #f1eeee;
    background: rgba(24, 21, 27, 0.95);
    border: 1px solid rgba(145, 45, 60, 0.65);
    border-radius: 4px;
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    transition:
        border-color 0.25s ease,
        box-shadow 0.25s ease,
        background 0.25s ease;
}

.booking-inquiry-form input::placeholder,
.booking-inquiry-form textarea::placeholder {
    color: #969097;
    opacity: 1;
}

/* INPUT FOCUS EFFECT */

.booking-inquiry-form input:focus,
.booking-inquiry-form select:focus,
.booking-inquiry-form textarea:focus {
    outline: none;
    border-color: #d52c43;
    background: #171219;
    box-shadow:
        0 0 6px rgba(210, 35, 60, 0.55),
        0 0 13px rgba(170, 20, 40, 0.2);
}

/* DROPDOWN OPTIONS */

.booking-inquiry-form select option {
    color: #ffffff;
    background: #171219;
}

/* SERVICE CHECKBOXES */

.booking-service-options {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 22px;
    padding: 14px;
    background: rgba(24, 21, 27, 0.75);
    border: 1px solid rgba(145, 45, 60, 0.5);
    border-radius: 4px;
}

.booking-service-options label {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 0.78rem;
    cursor: pointer;
}

.booking-service-options input[type="checkbox"] {
    accent-color: #c9253c;
    width: 16px;
    height: 16px;
    cursor: pointer;
}

/* SUBMIT BUTTON */

.booking-submit-button {
    display: inline-block;
    margin-top: 12px;
    padding: 14px 28px;
    color: #ffffff;
    background: linear-gradient(
        135deg,
        #741222,
        #c5253c,
        #741222
    );
    border: 1px solid #d83a50;
    border-radius: 4px;
    font-family: "Montserrat", sans-serif;
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    cursor: pointer;
    box-shadow:
        0 0 8px rgba(190, 20, 40, 0.45),
        0 0 18px rgba(150, 15, 35, 0.2);
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        background 0.25s ease;
}

.booking-submit-button:hover {
    color: #ffffff;
    background: linear-gradient(
        135deg,
        #a51b32,
        #e3344e,
        #a51b32
    );
    box-shadow:
        0 0 10px rgba(230, 40, 65, 0.75),
        0 0 24px rgba(190, 20, 45, 0.4);
    transform: translateY(-2px);
}

.booking-submit-button:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 4px;
}

/* TABLET AND MOBILE */

@media (max-width: 991px) {

    .booking-inquiry-section {
        padding: 45px 18px;
    }

    .booking-inquiry-intro {
        padding: 15px 10px;
        text-align: center;
    }

    .booking-inquiry-intro p {
        margin-left: auto;
        margin-right: auto;
    }

}

@media (max-width: 575px) {

    .booking-inquiry-section {
        padding: 35px 12px;
    }

    .booking-inquiry-form {
        padding: 20px 15px;
    }

    .booking-service-options {
        flex-direction: column;
        gap: 13px;
    }

    .booking-submit-button {
        width: 100%;
        padding: 13px 10px;
        font-size: 0.75rem;
    }

}

/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

    .booking-inquiry-form input,
    .booking-inquiry-form select,
    .booking-inquiry-form textarea,
    .booking-submit-button {
        transition: none;
    }

}


/* ==========================================
   SCARECROW PRODUCTIONS
   HOMEPAGE FOOTER ONLY
========================================== */

.home-footer {
    /* Keep homepage footer styling separate */
}


/* ==========================================
   MASTER FOOTER
   ALL OTHER WEBSITE PAGES
========================================== */

.site-footer:not(.home-footer) {
    padding: 22px 5% 12px;
    background-color: rgba(17, 16, 20, 0.92);
    color: var(--silver);
    text-align: left;
}

.site-footer:not(.home-footer) .footer-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
    width: min(1200px, 100%);
    margin: 0 auto;
}

.site-footer:not(.home-footer) .footer-brand {
    flex: 1;
    text-align: left;
}

.site-footer:not(.home-footer) .footer-brand h2 {
    margin-bottom: 5px;
    color: var(--silver);
    font-size: 23px;
    letter-spacing: 1px;
}

.site-footer:not(.home-footer) .footer-brand p {
    margin: 0;
    color: var(--silver);
    font-size: 12px;
}

.site-footer:not(.home-footer) .footer-center {
    flex: 2;
    text-align: center;
}

.site-footer:not(.home-footer) .footer-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
    margin: 0;
}

.site-footer:not(.home-footer) .footer-links a {
    color: var(--silver);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-decoration: none;
}

.site-footer:not(.home-footer) .footer-links a:hover {
    color: var(--crimson);
}

.site-footer:not(.home-footer) .footer-divider {
    width: 1px;
    min-height: 65px;
    background-color: rgba(208, 205, 208, 0.5);
}

.site-footer:not(.home-footer) .footer-bottom {
    width: 100%;
    margin: 15px auto 0;
    padding-top: 10px;
    border-top: 1px solid rgba(208, 205, 208, 0.18);
    text-align: center;
}

.site-footer:not(.home-footer) .footer-bottom p {
    margin: 0;
    color: rgba(208, 205, 208, 0.75);
    font-size: 10px;
}

.site-footer:not(.home-footer) .footer-social {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
}

.site-footer:not(.home-footer) .footer-social a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border: 1px solid var(--silver);
    border-radius: 4px;
    color: var(--silver);
    text-decoration: none;
    transition: all 0.3s ease;
}

.site-footer:not(.home-footer) .footer-social a svg {
    width: 21px;
    height: 21px;
    display: block;
}

.site-footer:not(.home-footer) .footer-social a:hover {
    background-color: var(--crimson);
    border-color: var(--crimson);
    color: var(--silver);
}


/* MASTER FOOTER RESPONSIVE */

@media (max-width: 991px) {

    .site-footer:not(.home-footer) .footer-main {
        flex-wrap: wrap;
        justify-content: center;
    }

    .site-footer:not(.home-footer) .footer-brand,
    .site-footer:not(.home-footer) .footer-center,
    .site-footer:not(.home-footer) .footer-social {
        flex: 1 1 100%;
        justify-content: center;
        text-align: center;
    }

    .site-footer:not(.home-footer) .footer-divider {
        display: none;
    }

}

@media (max-width: 767px) {

    .site-footer:not(.home-footer) .footer-main {
        flex-direction: column;
        align-items: center;
        gap: 18px;
        text-align: center;
    }

    .site-footer:not(.home-footer) .footer-brand,
    .site-footer:not(.home-footer) .footer-center,
    .site-footer:not(.home-footer) .footer-social {
        width: 100%;
    }

    .site-footer:not(.home-footer) .footer-links {
        justify-content: center;
        gap: 12px 18px;
    }

    .site-footer:not(.home-footer) .footer-social {
        justify-content: center;
    }

}


/* =========================================
   MASTER BOTTOM SECTION
   ALL PAGES EXCEPT HOMEPAGE
========================================= */

.master-cta,
.master-features {
    width: 100%;
    color: var(--silver);
}

/* CALL TO ACTION */

.master-cta {
    padding: 55px 5%;
    background:
        linear-gradient(rgba(17, 16, 20, 0.94), rgba(17, 16, 20, 0.96));
    border-top: 1px solid rgba(139, 16, 28, 0.65);
    text-align: center;
}

.master-cta-content {
    width: min(1100px, 100%);
    margin: 0 auto;
}

.master-cta-content h2 {
    margin-bottom: 25px;
    color: var(--silver);
    font-size: clamp(24px, 3.5vw, 38px);
    letter-spacing: 2px;
    line-height: 1.3;
}

.master-cta-buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.master-cta-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 180px;
    padding: 14px 22px;
    border: 1px solid var(--crimson);
    background-color: var(--crimson);
    color: var(--silver);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    text-decoration: none;
    text-transform: uppercase;
    transition: background-color 0.3s ease,
                color 0.3s ease,
                border-color 0.3s ease;
}

.master-cta-button:hover,
.master-cta-button:focus-visible {
    border-color: var(--silver);
    background-color: transparent;
    color: var(--silver);
}

/* FEATURE STRIP */

.master-features {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0;
    padding: 30px 5%;
    background-color: rgba(17, 16, 20, 0.98);
    border-top: 1px solid rgba(208, 205, 208, 0.18);
    border-bottom: 1px solid rgba(208, 205, 208, 0.18);
}

.master-feature {
    padding: 12px 18px;
    text-align: center;
}

.master-feature + .master-feature {
    border-left: 1px solid rgba(208, 205, 208, 0.25);
}

.master-feature h3 {
    margin-bottom: 8px;
    color: var(--silver);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 1px;
}

.master-feature p {
    margin: 0;
    color: rgba(208, 205, 208, 0.72);
    font-size: 11px;
    letter-spacing: 0.5px;
    line-height: 1.6;
}

/* TABLET */

@media (max-width: 991px) {
    .master-features {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        row-gap: 20px;
    }

    .master-feature:nth-child(3) {
        border-left: none;
    }
}

/* MOBILE */

@media (max-width: 600px) {
    .master-cta {
        padding: 42px 18px;
    }

    .master-cta-content h2 {
        margin-bottom: 22px;
        font-size: 25px;
    }

    .master-cta-buttons {
        flex-direction: column;
        gap: 12px;
    }

    .master-cta-button {
        width: min(100%, 300px);
    }

    .master-features {
        grid-template-columns: 1fr;
        padding: 20px 18px;
        row-gap: 0;
    }

    .master-feature {
        padding: 20px 10px;
    }

    .master-feature + .master-feature {
        border-top: 1px solid rgba(208, 205, 208, 0.18);
        border-left: none;
    }
}

/* =========================================
   EXPERIENCE PAGE AGE AND LIABILITY NOTICE
========================================= */

.experience-age-policy {
    padding: 34px 20px;
    background-color: rgba(17, 16, 20, 0.90);
    border-top: 1px solid var(--burgundy);
    border-bottom: 1px solid var(--burgundy);
}

.age-policy-heading {
    margin-bottom: 14px;
    color: var(--silver);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 2px;
}

.age-policy-description {
    max-width: 900px;
    margin: 0 auto 14px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.8;
}

/* DARK CARNAVAL NOTICE */

.experience-age-policy .dark-carnaval-age-notice {
    max-width: 900px;
    margin: 22px auto 0;
    padding: 18px 20px;
    border: 2px solid var(--crimson);
    background-color: rgba(139, 16, 28, 0.16);
    text-align: center;
}

.experience-age-policy .age-notice-label {
    margin-bottom: 8px;
    color: var(--silver);
    font-weight: 800;
    letter-spacing: 1.5px;
}

.experience-age-policy .age-notice-description {
    margin: 0;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.7;
}

/* GUEST SAFETY AND LIABILITY */

.experience-waiver {
    padding: 28px 20px 34px;
    background-color: rgba(17, 16, 20, 0.82);
}

.waiver-details {
    max-width: 1000px;
    margin: 0 auto;
    border: 1px solid var(--burgundy);
    background-color: rgba(39, 36, 51, 0.55);
}

.waiver-details summary {
    padding: 16px 20px;
    color: var(--silver);
    font-family: "Montserrat", sans-serif;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.6;
    text-align: center;
    cursor: pointer;
}

.waiver-details summary:hover,
.waiver-details summary:focus-visible {
    color: var(--silver);
    background-color: rgba(139, 16, 28, 0.20);
}

.waiver-content {
    padding: 8px 24px 22px;
    border-top: 1px solid rgba(208, 205, 208, 0.20);
}

.waiver-content h3 {
    margin: 18px 0 8px;
    font-size: 18px;
    letter-spacing: 1px;
}

.waiver-content p {
    margin: 0 0 12px;
    color: var(--silver);
    font-size: 14px;
    line-height: 1.8;
}

/* MOBILE */

@media (max-width: 767px) {
    .experience-age-policy {
        padding: 28px 16px;
    }

    .age-policy-description,
    .experience-age-policy .age-notice-description,
    .waiver-content p {
        font-size: 13px;
    }

    .experience-age-policy .dark-carnaval-age-notice {
        padding: 15px 12px;
    }

    .experience-waiver {
        padding: 22px 14px 28px;
    }

    .waiver-content {
        padding: 8px 15px 18px;
    }
}

/* =========================================
   EVENTS PAGE
   MATCH EXPERIENCE PAGE AGE / LIABILITY SPACING
========================================= */

.events-page {
    padding-bottom: 0;
}

/* GUEST SAFETY IS A SEPARATE SECTION */
.events-page > .experience-waiver {
    margin-top: 55px;
}

/* MOBILE */
@media (max-width: 767px) {

    .events-page > .experience-waiver {
        margin-top: 35px;
    }

}

/* EVENTS AGE RECOMMENDATION FULL WIDTH */

.events-page > .experience-age-policy {
    width: 100%;
    max-width: none;
    margin-left: 0;
    margin-right: 0;
    box-sizing: border-box;
}

/* KEEP THE CONTENT CENTERED */

.events-page > .experience-age-policy > * {
    max-width: 1160px;
    margin-left: auto;
    margin-right: auto;
}

/* MOBILE */

@media (max-width: 767px) {
    .events-page > .experience-age-policy {
        width: 100%;
    }
}

/* =========================================
   EVENTS HERO TRANSITION
========================================= */

.events-transition {
    position: relative;
    width: 100%;
    padding: 35px 20px;
    text-align: center;
    background: rgba(17, 16, 20, 0.88);
    overflow: hidden;
}

.events-transition-line {
    width: 85%;
    max-width: 1100px;
    height: 1px;
    margin: 0 auto;
    background: linear-gradient(
        90deg,
        transparent,
        var(--crimson),
        var(--neon-red),
        var(--crimson),
        transparent
    );
    box-shadow: 0 0 8px rgba(230, 0, 18, 0.45);
}

.events-transition h2 {
    margin: 22px 0 10px;
    color: var(--neon-red);
    font-size: clamp(22px, 3vw, 34px);
    letter-spacing: 3px;
}

.events-transition p {
    margin: 0 0 22px;
    color: var(--silver);
    font-size: 12px;
    letter-spacing: 2px;
    line-height: 1.7;
}

@media (max-width: 767px) {
    .events-transition {
        padding: 28px 15px;
    }

    .events-transition p {
        font-size: 10px;
        letter-spacing: 1px;
    }
}

/* =========================================
   EVENTS PAGE REDESIGN: HERO + WEATHER
========================================= */

.events-hero {
    position: relative;
    min-height: 520px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 75px 20px 65px;

    background:
        linear-gradient(
            rgba(17,16,20,.45),
            rgba(17,16,20,.88)
        ),
        url("../img/corn_field_background.png")
        center center / cover no-repeat;
}

.events-hero-inner {
    position: relative;
    z-index: 1;
}

.events-hero-eyebrow {
    color: var(--silver);
    font: 700 .72rem 'Montserrat', sans-serif;
    letter-spacing: 4px;
    margin-bottom: 12px;
}

.events-hero h1 {
    font-size: clamp(3.2rem, 8vw, 6.2rem);
    line-height: 1;
    margin: 0 0 12px;
    letter-spacing: 4px;
}

.events-hero .events-hero-subtitle {
    color: var(--silver);
    font: 800 clamp(.78rem,1.5vw,1rem)
          'Montserrat', sans-serif;
    letter-spacing: 4px;
    margin: 0;
}

.events-hero-divider {
    width: min(390px,70%);
    height: 1px;
    margin: 30px auto 23px;

    background:
        linear-gradient(
            90deg,
            transparent,
            rgba(230,0,18,.95),
            transparent
        );

    box-shadow: 0 0 14px rgba(230,0,18,.65);
}

.events-hero h2 {
    color: #eee9ec;
    font-size: clamp(1.5rem,3.2vw,2.5rem);
    letter-spacing: 2px;
    margin-bottom: 10px;
    text-shadow: 0 0 16px rgba(139,16,28,.45);
}

.events-hero .events-hero-tagline {
    color: #c9c3c8;
    font: 700 .72rem/1.8 'Montserrat', sans-serif;
    letter-spacing: 2px;
    margin: 0 auto;
    max-width: 760px;
}


/* WEATHER */

.events-weather-section {
    padding-top: 55px;
    padding-bottom: 42px;
}

.events-weather-grid {
    display: grid;
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 20px;
}

.events-weather-card {
    min-height: 160px;
    padding: 25px 22px;
    text-align: center;

    background:
        linear-gradient(
            145deg,
            rgba(39,36,51,.94),
            rgba(17,16,20,.96)
        );

    border: 1px solid rgba(208,205,208,.28);

    box-shadow:
        inset 0 0 24px rgba(0,0,0,.22),
        0 10px 25px rgba(0,0,0,.2);
}

.events-weather-card h3 {
    color: var(--silver);
    font: 800 1.25rem 'Montserrat', sans-serif;
    letter-spacing: 1.5px;
    margin: 12px 0;
}

.events-weather-card .weather-pending {
    color: #c66a76;
    font: 700 .68rem 'Montserrat', sans-serif;
    letter-spacing: 1.4px;
    margin: 0;
}


/* MOBILE */

@media (max-width: 767px) {

    .events-hero {
        min-height: 390px;
        padding: 55px 14px 45px;
        background-position: center;
    }

    .events-hero-eyebrow {
        letter-spacing: 2.5px;
        font-size: .62rem;
    }

    .events-hero .events-hero-subtitle {
        letter-spacing: 2px;
    }

    .events-hero .events-hero-tagline {
        font-size: .62rem;
        letter-spacing: 1.2px;
    }

    .events-weather-section {
        padding-top: 38px;
    }

    .events-weather-grid {
        grid-template-columns: 1fr;
        gap: 14px;
    }

    .events-weather-card {
        min-height: 135px;
    }

}


/* ========================================
   EXPERIENCE PAGE HERO
   MATCHES THE EVENTS PAGE CINEMATIC HERO
======================================== */

.experience-page-hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    min-height: 360px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 48px 18px 42px;

    background:
        linear-gradient(
            180deg,
            rgba(12,10,16,.52),
            rgba(12,10,16,.78) 72%,
            #111014
        ),
        url('../img/corn_field_background.png')
        center 48% / cover no-repeat;

    border-bottom: 1px solid rgba(139,16,28,.55);
    box-shadow: 0 18px 38px rgba(0,0,0,.42);
}

.experience-hero-content {
    position: relative;
    z-index: 1;
}

.experience-hero-eyebrow {
    color: var(--silver);
    font: 700 .72rem 'Montserrat', sans-serif;
    letter-spacing: 4px;
    margin-bottom: 12px;
}

.experience-hero-content h1 {
    color: #F04452;
    font-size: clamp(3.2rem, 8vw, 6.2rem);
    line-height: 1;
    letter-spacing: 4px;
    margin: 0 0 12px;
    animation: none !important;

    text-shadow:
        0 0 5px #F04452,
        0 0 14px #DC0019,
        0 0 28px #B40014;
}

.experience-hero-content .experience-hero-subtitle {
    color: var(--silver);
    font: 800 clamp(.78rem, 1.5vw, 1rem)
          'Montserrat', sans-serif;
    letter-spacing: 4px;
    margin: 0;
}

.experience-hero-divider {
    width: min(390px, 70%);
    height: 1px;
    margin: 30px auto 23px;

    background:
        linear-gradient(
            90deg,
            transparent,
            rgba(230,0,18,.95),
            transparent
        );

    box-shadow: 0 0 14px rgba(230,0,18,.65);
}

.experience-hero-content h2 {
    color: #eee9ec;
    font-size: clamp(1.35rem, 3vw, 2.3rem);
    letter-spacing: 2px;
    margin-bottom: 10px;
    text-shadow: 0 0 16px rgba(139,16,28,.45);
}

.experience-hero-content .experience-hero-tagline {
    color: #c9c3c8;
    font: 700 .72rem/1.8 'Montserrat', sans-serif;
    letter-spacing: 2px;
    margin: 0 auto;
    max-width: 760px;
}


/* ========================================
   EXPERIENCE HERO MOBILE
======================================== */

@media (max-width: 767px) {

    .experience-page-hero {
        min-height: 390px;
        padding: 55px 14px 45px;
        background-position: center;
    }

    .experience-hero-eyebrow {
        letter-spacing: 2.5px;
        font-size: .62rem;
    }

    .experience-hero-content .experience-hero-subtitle {
        letter-spacing: 2px;
    }

    .experience-hero-content h2 {
        letter-spacing: 1.3px;
    }

    .experience-hero-content .experience-hero-tagline {
        font-size: .62rem;
        letter-spacing: 1.2px;
    }

}


/* =========================================
   UPCOMING EVENTS: EVENT CARDS
========================================= */

.upcoming-events-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 28px;
}

.upcoming-event-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: linear-gradient(
        145deg,
        rgba(39,36,51,.97),
        rgba(17,16,20,.98)
    );
    border: 1px solid rgba(208,205,208,.24);
    box-shadow: 0 12px 28px rgba(0,0,0,.32);
    transition: .25s ease;
}

.upcoming-event-card:hover {
    transform: translateY(-5px);
    border-color: rgba(230,0,18,.72);
    box-shadow: 0 0 18px rgba(139,16,28,.25);
}

.upcoming-event-image-wrap {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #17131b;
}

.upcoming-event-image {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transition: transform .45s ease;
}

.upcoming-event-card:hover .upcoming-event-image {
    transform: scale(1.045);
}

.upcoming-event-featured {
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 7px 11px;
    color: #fff;
    background: #8b101c;
    font: 800 .65rem 'Montserrat', sans-serif;
    letter-spacing: 1.4px;
}

.upcoming-event-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 21px 20px 22px;
}

.upcoming-event-content h3 {
    color: var(--silver);
    font-family: 'Montserrat', sans-serif;
    font-size: 1.12rem;
    font-weight: 800;
    letter-spacing: 1px;
    margin: 0 0 13px;
}

.upcoming-event-meta {
    display: grid;
    gap: 8px;
    margin-bottom: 15px;
    color: #c9c3c8;
    font: 600 .75rem/1.55 'Montserrat', sans-serif;
}

.upcoming-event-meta span {
    display: flex;
    gap: 9px;
    align-items: flex-start;
}

.upcoming-event-meta i {
    color: #e04452;
}

.upcoming-event-description {
    color: #c9c3c8;
    font: 400 .82rem/1.75 'Montserrat', sans-serif;
    margin-bottom: 20px;
}

.upcoming-event-actions {
    margin-top: auto;
}

.upcoming-event-button {
    display: flex;
    width: 100%;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 11px 15px;
    color: #fff !important;
    background: linear-gradient(135deg, #8b101c, #570b14);
    border: 1px solid rgba(230,0,18,.65);
    text-decoration: none;
    font: 800 .7rem 'Montserrat', sans-serif;
    letter-spacing: 1.5px;
    text-align: center;
}

.upcoming-event-button:hover {
    background: #b51224;
    box-shadow: 0 0 16px rgba(230,0,18,.35);
}

.upcoming-event-button.is-disabled {
    opacity: .55;
    pointer-events: none;
}

.upcoming-events-grid .no-upcoming-events {
    grid-column: 1 / -1;
    width: 100%;
}

/* TABLET */

@media (max-width: 991px) {
    .upcoming-events-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }
}

/* MOBILE */

@media (max-width: 575px) {
    .upcoming-events-grid {
        grid-template-columns: 1fr;
        gap: 18px;
    }

    .upcoming-event-content {
        padding: 18px 16px 20px;
    }
}
