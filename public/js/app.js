// @ts-check
/// <reference types="jquery"/>
/// <reference types="animejs"/>
/// <reference path="../js/globals.d.ts"/>
/// <reference path="../js/app-head-bs.js"/>

// =========================================================================
// == Marketing and Internationalization (I18n) Logic
// =========================================================================
(function () {
    'use strict';

    // --- Configuration ---
    const SITE_DOMAIN = '.notiv.io'; // The leading dot is crucial for sharing cookies across subdomains
    const SUPPORTED_LANGS = ["en", "uk", "fr", "it", "de", "pt"];
    const DEFAULT_LANG = 'en';

    const TIMEZONE_TO_LANG_MAP = {
        'Europe/Kiev': 'uk',
        'Europe/Paris': 'fr',
        'Europe/Rome': 'it',
        'Europe/Berlin': 'de',
        'Europe/Zurich': 'de',
        'Europe/Lisbon': 'pt',
        'America/Sao_Paulo': 'pt',
    };

    // --- Helper Functions ---

    /**
     * --- UPDATED ---
     * Sets a cookie that can be shared across subdomains.
     * Conditionally adds the 'Secure' flag to work on both http (localhost) and https (production).
     * @param {string} name The name of the cookie.
     * @param {string} value The value of the cookie.
     * @param {number} days The number of days until the cookie expires.
     * @param {string} domain The domain for the cookie.
     */
    function setCookie(name, value, days, domain) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        // Only add the 'Secure' flag if the page is hosted on HTTPS
        const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${name}=${value || ""}${expires}; path=/; domain=${domain}; SameSite=Lax${secureFlag}`;
    }

    /**
     * Gets a cookie by name.
     * @param {string} name The name of the cookie.
     * @returns {string|null} The cookie value or null if not found.
     */
    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }


    // --- Core Logic ---

    /**
     * 1. Cookie Script (Save UTM Tags)
     * Finds utm_* parameters in the URL and saves them to a cookie.
     * This cookie will be available on `app.mysite.com`.
     */
    function handleUtmTags() {
        const urlParams = new URLSearchParams(window.location.search);
        const utmTags = {};
        let hasUtmTags = false;

        urlParams.forEach((value, key) => {
            if (key.startsWith('utm_')) {
                utmTags[key] = value;
                hasUtmTags = true;
            }
        });

        if (hasUtmTags) {
            setCookie('utm_parameters', JSON.stringify(utmTags), 90, SITE_DOMAIN);
        }
    }

    /**
     * --- UPDATED ---
     * 2 & 3. Language Cookie and Redirect Logic
     * Handles language detection and redirection with all fixes applied.
     */
    function handleLanguageRedirect() {
        const currentPath = window.location.pathname;
        const currentUrlLang = currentPath.split('/')[1];
        const langCookie = getCookie('lang');

        // Priority 1: Explicit language in URL. This is the user's current choice.
        if (SUPPORTED_LANGS.includes(currentUrlLang)) {
            // If the user's choice is different from their saved preference, update it.
            if (currentUrlLang !== langCookie) {
                // If they switch back to the default lang, we can clear the cookie.
                const newLang = currentUrlLang === DEFAULT_LANG ? '' : currentUrlLang;
                setCookie('lang', newLang, 365, SITE_DOMAIN);
            }
            return; // Already on a correct language page, no redirect needed.
        }

        // At this point, user is on a default-language URL (e.g., / or /about)

        // Priority 2: Redirect based on a previously stored cookie.
        if (langCookie && langCookie !== DEFAULT_LANG && SUPPORTED_LANGS.includes(langCookie)) {
            const newUrl = `/${langCookie}${currentPath}${window.location.search}${window.location.hash}`;
            // No cookie is being set here, so a direct redirect is safe.
            window.location.replace(newUrl);
            return;
        }

        // Priority 3: Redirect based on timezone (for new users with no cookie).
        // if (!langCookie) {
        //     try {
        //         const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        //         let langFromTz = null;

        //         for (const tzPrefix in TIMEZONE_TO_LANG_MAP) {
        //             if (userTimezone.startsWith(tzPrefix)) {
        //                 langFromTz = TIMEZONE_TO_LANG_MAP[tzPrefix];
        //                 break;
        //             }
        //         }

        //         if (langFromTz && langFromTz !== DEFAULT_LANG) {
        //             // Set the cookie AND redirect. This requires the setTimeout fix.
        //             setCookie('lang', langFromTz, 365, SITE_DOMAIN);
        //             const newUrl = `/${langFromTz}${currentPath}${window.location.search}${window.location.hash}`;

        //             // Add a small delay to ensure the browser saves the cookie before navigating.
        //             setTimeout(() => {
        //                 window.location.replace(newUrl);
        //             }, 50);

        //             return;
        //         }
        //     } catch (e) {
        //         console.error("Could not determine timezone for language redirect.", e);
        //     }
        // }
    }


    // --- Execute on page load ---
    handleUtmTags();
    handleLanguageRedirect();

})();


// =========================================================================
// == Original app.js Content
// =========================================================================

// Scrollbar width
{
    const updateScrollWidth = () => {
        document.documentElement.style.setProperty('--body-scroll-width', `${window.innerWidth - document.documentElement.clientWidth}px`);
    };
    window.addEventListener('resize', updateScrollWidth);
    updateScrollWidth();
}

// Dark mode toggle
{
    // These functions (isDarkMode, setDarkMode) are assumed to exist elsewhere in your project scope.
    // If not, you'll need to define them. Example:
    // const isDarkMode = () => document.documentElement.classList.contains('dark-mode');
    // const setDarkMode = (isDark) => document.documentElement.classList.toggle('dark-mode', isDark);

    const handleDarkModeChange = () => {
        // Assuming setDarkMode and isDarkMode are globally available from another script.
        // @ts-ignore
        setDarkMode(!isDarkMode());
        // @ts-ignore
        const isDark = isDarkMode();
        localStorage.setItem('darkMode', isDark ? '1' : '0');
    };

    const setInitialDarkMode = darkToggle => {
        // @ts-ignore
        darkToggle.checked = isDarkMode();
    };

    const darkModeElements = document.querySelectorAll('[data-darkmode-toggle] input, [data-darkmode-switch] input');
    darkModeElements.forEach(darkToggle => {
        darkToggle.addEventListener('change', handleDarkModeChange);
        // @ts-ignore
        setInitialDarkMode(darkToggle);
    });
}

// Horizontal Scroll
document.querySelectorAll('.uc-horizontal-scroll').forEach(element => {
    element.addEventListener('wheel', e => {
        e.preventDefault();
        // @ts-ignore
        element.scrollBy({ left: e.deltaY, behavior: 'smooth' });
    });
});

// To Top
document.addEventListener('DOMContentLoaded', () => {
    const $elem = document.querySelector('[data-uc-backtotop]');
    if (!$elem) return;

    $elem.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    let scrollPos = 0;
    window.addEventListener('scroll', () => {
        const top = document.body.getBoundingClientRect().top;
        // @ts-ignore
        $elem.parentNode.classList.toggle('uc-active', top <= scrollPos);
        scrollPos = top;
    });
});

// Pretty Print
// @ts-ignore
window.prettyPrint && prettyPrint();