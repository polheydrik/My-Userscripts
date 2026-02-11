// ==UserScript==
// @name         Messenger Chat Switcher
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  switch between Messenger chats using Ctrl + 1-9
// @author       You
// @match        https://www.messenger.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    window.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key >= '1' && e.key <= '9') {
            e.preventDefault();

            const index = parseInt(e.key) - 1;

            const chats = document.querySelectorAll('div[role="gridcell"] a, div[role="listitem"] a, [data-testid="mwthreadlist-item"]');

            if (chats[index]) {
                chats[index].click();
            }
        }
    }, true);
})();