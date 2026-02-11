// ==UserScript==
// @name         YouTube Auto-Focus Search Bar
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Automatically focuses the search bar upon entering YouTube
// @author       You
// @match        https://www.youtube.com/
// @match        https://www.youtube.com/?*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    function focusSearch() {
        const searchInput = document.querySelector('input[name="search_query"]');

        if (searchInput) {
            searchInput.focus();
            searchInput.select(); 
            return true;
        }
        return false;
    }

    if (!focusSearch()) {
        const checkInterval = setInterval(() => {
            if (focusSearch()) {
                clearInterval(checkInterval);
            }
        }, 100);

        setTimeout(() => clearInterval(checkInterval), 5000);
    }
})();