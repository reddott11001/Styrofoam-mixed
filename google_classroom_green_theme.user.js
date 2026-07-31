// ==UserScript==
// @name         Styrofoam mixed v1.0
// @namespace    http://tampermonkey.net/
// @version      A1.0
// @description  Video background, text color changer, and other features
// @author       Reddott11001
// @license      MIT
// @match        https://classroom.google.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAADeUlEQVR4nM2ZPWgUQRTHf7Obj1OiAb+/SCGC2oggKljZ2gpaq61oIREsLOwFEcXWXquAYG3lV6ONhU0EwULMnYkxubvc7Y7Mf2/iJsHcXmbPyzAc+2bfzPz3zXv/eTNnXrK5SlTOMEZ1swAyWOtqKZhCAZmYxLLjkquJdWJgGSo6Mdi1jRFJwvZz7LzqxKVvzL8mjrBpoe5BFmpJ1eRrRJJSOca+SdK6q3snnZik7lVeM1L3gsV0jbIUtsI7eALDEtXP/Yxt4ekjdu6l1XDicIXqd67d5HddOrJJhuY6nIXFAgbovmQR1OE07IKPy63ZArSYb7M77eCLUid+aq1enpPqXi+2HIWWzOr3NoxBrGpgSN/++QujI6TW1dERJ9Jyr4zXHFPH5UHKARTp+ybgCiTLo8sqn6aJ407Yx5ETXTGd6RN1mShsnh6cOoY5uAgnNI3BmSQD1FzqWKjZ6gBKrRs3kfJFdYz7xEMp3IBxdYs06/RX0oTd464miROzV0ZqN5aDoHQeQlZpwHG4ANOa1UJU5dE9KqNOodHkUJUDYKzDcVjKsz0SePewz0rmE9sU/M9zLf8qGYjLCvj5XEs5FrLS2wIPYErPeTSRYipTS3MrZOAZNOGWnLpdDFN3QFYe04B78EYt7ZUKybpuMgXf4Q6MyJ9MKRaKoQZn4HzvThqJoGtwsFjf7oCMuP8gHClMbmtHqGuQcpYMj6nJxku2MZecfsT/eJU3W3iK1gMPrROAQ94/loIxhWaMkbaIh3BXHLiKEf43oBQqcB9eKGG6LUYI/MQofL3G/aptg9HeeaFMQEbTn5Jh2krEKsGAiu5l6/Pee+E4AXsK801fosx6inollpqA/b3k8/3yoRl4Cx/gi9+wBslDsRLC7LjzM3CscEBWFq7qwcpUm+AozV8cVZ9uDxKQXQkoMMTK4aGqF+eUxw2SqY1205oXf8GCRrSDAhTJJHMe3KIwBV7IbByQ1dwLuUOF1YYfD8pC1pNQdtWR+XJtgIDQ3LN+A8nKzACjzHpWzI8Szo2hUTazsqVa7PDVL0DkSCjzm1owN24ckNFGMeOJJ/Ok2V6ugvoCqKY1clcwwlTzBw87kCVr6yLhqB4SXULeVWYdssUGpbBWVyIteAw/YFIp7O8wHwrNqVOlVMPejRrBW8dQKQfFxIvB/ywEAyrlPJ8vfwBaWRxNKEKKSwAAAABJRU5ErkJggg==
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

/* eslint-disable */
/* jshint esversion: 6 */

(function () {
    'use strict';

    if (window.__styrofoamMixedA1Loaded) return;
    window.__styrofoamMixedA1Loaded = true;

    // ============================================================
    // 1. TRANSPARENT THEME + BASE BLACK LAYER
    // ============================================================
    var globalCss = [
        'html { background-color: #000000 !important; background: #000000 !important; }',
        ':root {',
        '  --gm-theme-background: transparent !important;',
        '  --gm-theme-surface: transparent !important;',
        '  --mdc-theme-background: transparent !important;',
        '  --mdc-theme-surface: transparent !important;',
        '  --gm3-sys-color-background: transparent !important;',
        '  --gm3-sys-color-surface: transparent !important;',
        '  --gm3-sys-color-on-surface: #ffffff !important;',
        '  --gm3-sys-color-on-surface-variant: #ffffff !important;',
        '  --gm3-sys-color-on-background: #ffffff !important;',
        '  --gm3-sys-color-surface-container-lowest: transparent !important;',
        '  --gm3-sys-color-surface-container-low: transparent !important;',
        '  --gm3-sys-color-surface-container: transparent !important;',
        '  --gm3-sys-color-surface-container-high: transparent !important;',
        '  --gm3-sys-color-surface-container-highest: transparent !important;',
        '  --gm-theme-surface-variant: transparent !important;',
        '  --gm3-sys-color-secondary-container: rgba(0,0,0,0.3) !important;',
        '  --gm3-sys-color-on-secondary-container: #ffffff !important;',
        '  --gm3-sys-color-primary-container: rgba(0,0,0,0.3) !important;',
        '  --gm3-sys-color-on-primary-container: #ffffff !important;',
        '}',
        "header+div svg, aside svg:not([role='img']), nav svg:not([role='img']),",
        '.d4o7ye svg, .z38bWe svg, .zK3Xde svg, .j7n8Id svg, .cW478 svg { display: none !important; }',
        'body *::before, body *::after, aside::before, aside::after,',
        'nav::before, nav::after, main::before, main::after {',
        '  background-color: transparent !important; background: transparent !important;',
        '  border-color: transparent !important; box-shadow: none !important;',
        '}',
        'body *:not(#ag-vmodal-overlay):not(#ag-vmodal-box):not(#ag-top-bar-btn):not(#ag-video-bg-layer) { color: #ffffff !important; }',
        'input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.7) !important; }',
        "svg[role='img'], svg[role='img'] *, i, .google-material-icons, div[aria-hidden='true'] {",
        '  background-color: transparent !important; background: transparent !important;',
        '}',
        'body svg path[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
        'body svg circle[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
        'body svg rect[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
        'body svg polygon[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]) { fill: #ffffff !important; }',
        "html, body, #c0, main, [role='main'], aside, nav, [role='navigation'],",
        "section, article, [role='article'], div[role='tabpanel'], div[role='tablist'],",
        '.R4spA, .Gb75fe, .u73Apc, .w646bd, .zK3Xde, .A5F1X, .VnShow, .bV309e,',
        '.v2V6Ae, .L6109, .yS83Be, .qs41Bc, .YVv4zc, .asjX2b, .A4jL2e, .E11P2e,',
        '.D69xye, .Wk6c9b, .Z25Lye, .Z3N9ge, .B7eFae, .A7P14c, .X4f3ce, .p2v90e,',
        '.G10m3c, .M2Vp5d, .l4257c, .T338Wd, .Wd7zce {',
        '  background-color: transparent !important; background: transparent !important; border-color: transparent !important;',
        '}',
        "[role='treeitem'][aria-selected='true'] {",
        '  background-color: rgba(255,255,255,0.18) !important; border: 1px solid rgba(255,255,255,0.4) !important;',
        '}',
        '#ag-video-bg-layer {',
        '  position: fixed !important; inset: 0 !important; z-index: -9999 !important; pointer-events: none !important; overflow: hidden !important; background: #000000 !important;',
        '}',
        '#ag-video-bg-layer video {',
        '  width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important;',
        '}'
    ].join('\n');

    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(globalCss);
    } else {
        var styleEl = document.createElement('style');
        styleEl.textContent = globalCss;
        (document.head || document.documentElement).appendChild(styleEl);
    }

    // ============================================================
    // 1.5 INDEXEDDB MANAGER (PERSISTENT VIDEO FILE STORAGE)
    // ============================================================
    var DB_NAME = 'AG_Classroom_Theme_DB';
    var DB_VERSION = 1;
    var STORE_NAME = 'theme_data';

    function getDB(callback) {
        if (!window.indexedDB) return callback('IndexedDB is not supported by browser');
        var req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function (e) {
            var db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        req.onsuccess = function (e) {
            callback(null, e.target.result);
        };
        req.onerror = function (e) {
            callback(e);
        };
    }

    function saveStoredVideo(file, callback) {
        getDB(function (err, db) {
            if (err) return callback && callback(err);
            var tx = db.transaction(STORE_NAME, 'readwrite');
            var store = tx.objectStore(STORE_NAME);
            store.put(file, 'bg_video_file');
            store.put(file.name, 'bg_video_name');
            tx.oncomplete = function () {
                if (callback) callback(null);
            };
            tx.onerror = function (e) {
                if (callback) callback(e);
            };
        });
    }

    function loadStoredVideo(callback) {
        getDB(function (err, db) {
            if (err) return callback(err);
            var tx = db.transaction(STORE_NAME, 'readonly');
            var store = tx.objectStore(STORE_NAME);
            var reqFile = store.get('bg_video_file');
            var reqName = store.get('bg_video_name');
            tx.oncomplete = function () {
                callback(null, reqFile.result, reqName.result);
            };
            tx.onerror = function (e) {
                callback(e);
            };
        });
    }

    function clearStoredVideo(callback) {
        getDB(function (err, db) {
            if (err) return callback && callback(err);
            var tx = db.transaction(STORE_NAME, 'readwrite');
            var store = tx.objectStore(STORE_NAME);
            store.delete('bg_video_file');
            store.delete('bg_video_name');
            tx.oncomplete = function () {
                if (callback) callback(null);
            };
        });
    }

    // ============================================================
    // 2. VIDEO BACKGROUND LAYER & SETTINGS RESTORATION
    // ============================================================
    var APP_ICON_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAADeUlEQVR4nM2ZPWgUQRTHf7Obj1OiAb+/SCGC2oggKljZ2gpaq61oIREsLOwFEcXWXquAYG3lV6ONhU0EwULMnYkxubvc7Y7Mf2/iJsHcXmbPyzAc+2bfzPz3zXv/eTNnXrK5SlTOMEZ1swAyWOtqKZhCAZmYxLLjkquJdWJgGSo6Mdi1jRFJwvZz7LzqxKVvzL8mjrBpoe5BFmpJ1eRrRJJSOca+SdK6q3snnZik7lVeM1L3gsV0jbIUtsI7eALDEtXP/Yxt4ekjdu6l1XDicIXqd67d5HddOrJJhuY6nIXFAgbovmQR1OE07IKPy63ZArSYb7M77eCLUid+aq1enpPqXi+2HIWWzOr3NoxBrGpgSN/++QujI6TW1dERJ9Jyr4zXHFPH5UHKARTp+ybgCiTLo8sqn6aJ407Yx5ETXTGd6RN1mShsnh6cOoY5uAgnNI3BmSQD1FzqWKjZ6gBKrRs3kfJFdYz7xEMp3IBxdYs06/RX0oTd464miROzV0ZqN5aDoHQeQlZpwHG4ANOa1UJU5dE9KqNOodHkUJUDYKzDcVjKsz0SePewz0rmE9sU/M9zLf8qGYjLCvj5XEs5FrLS2wIPYErPeTSRYipTS3MrZOAZNOGWnLpdDFN3QFYe04B78EYt7ZUKybpuMgXf4Q6MyJ9MKRaKoQZn4HzvThqJoGtwsFjf7oCMuP8gHClMbmtHqGuQcpYMj6nJxku2MZecfsT/eJU3W3iK1gMPrROAQ94/loIxhWaMkbaIh3BXHLiKEf43oBQqcB9eKGG6LUYI/MQofL3G/aptg9HeeaFMQEbTn5Jh2krEKsGAiu5l6/Pee+E4AXsK801fosx6inollpqA/b3k8/3yoRl4Cx/gi9+wBslDsRLC7LjzM3CscEBWFq7qwcpUm+AozV8cVZ9uDxKQXQkoMMTK4aGqF+eUxw2SqY1205oXf8GCRrSDAhTJJHMe3KIwBV7IbByQ1dwLuUOF1YYfD8pC1pNQdtWR+XJtgIDQ3LN+A8nKzACjzHpWzI8Szo2hUTazsqVa7PDVL0DkSCjzm1owN24ckNFGMeOJJ/Ok2V6ugvoCqKY1clcwwlTzBw87kCVr6yLhqB4SXULeVWYdssUGpbBWVyIteAw/YFIp7O8wHwrNqVOlVMPejRrBW8dQKQfFxIvB/ywEAyrlPJ8vfwBaWRxNKEKKSwAAAABJRU5ErkJggg==";
    var currentBlobUrl = null;
    var videoLayerInitialized = false;

    function ensureVideoLayer() {
        var parent = document.body || document.documentElement;
        if (!parent) return;
        if (!document.getElementById('ag-video-bg-layer')) {
            var layer = document.createElement('div');
            layer.id = 'ag-video-bg-layer';
            var video = document.createElement('video');
            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true;
            layer.appendChild(video);
            parent.appendChild(layer);

            restoreSavedSettings();
        }
    }

    function restoreSavedSettings() {
        if (videoLayerInitialized) return;
        videoLayerInitialized = true;

        // Restore Saved Video from IndexedDB
        loadStoredVideo(function (err, file, fileName) {
            if (!err && file) {
                var layer = document.getElementById('ag-video-bg-layer');
                if (layer) {
                    var videoEl = layer.querySelector('video');
                    if (videoEl) {
                        if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
                        currentBlobUrl = URL.createObjectURL(file);
                        videoEl.src = currentBlobUrl;
                        videoEl.load();
                        videoEl.play().catch(function () {});
                        console.log('🟢 [Styrofoam A1.0] Saved video "' + fileName + '" automatically loaded!');
                    }
                }
            }
        });

        // Restore Saved Blur Value
        var savedBlur = localStorage.getItem('ag_blur_val');
        if (savedBlur !== null) {
            var val = parseInt(savedBlur, 10);
            var blurPx = (val / 100) * 20;
            var layer = document.getElementById('ag-video-bg-layer');
            if (layer) {
                var videoEl = layer.querySelector('video');
                if (videoEl) {
                    videoEl.style.setProperty('filter', 'blur(' + blurPx + 'px)', 'important');
                }
            }
        }

        // Restore Saved Text Color
        var savedColorHex = localStorage.getItem('ag_text_color_hex');
        if (savedColorHex) {
            applyTextColor(savedColorHex);
        }
    }

    // ============================================================
    // 3. DYNAMIC TEXT & ICON COLOR REPLACER (UNIVERSAL)
    // ============================================================
    var colorStyleTag = null;

    function applyTextColor(hex) {
        if (!colorStyleTag) {
            colorStyleTag = document.createElement('style');
            colorStyleTag.id = 'ag-text-color-override';
            (document.head || document.documentElement).appendChild(colorStyleTag);
        }
        colorStyleTag.textContent = [
            'body *:not(#ag-vmodal-overlay):not(#ag-vmodal-box):not(#ag-top-bar-btn):not(#ag-video-bg-layer):not(#ag-blur-slider) {',
            '  color: ' + hex + ' !important;',
            '}',
            'body svg path[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
            'body svg circle[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
            'body svg rect[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]),',
            'body svg polygon[fill]:not([fill="none"]):not([fill="transparent"]):not([fill=""]) {',
            '  fill: ' + hex + ' !important;',
            '}',
            'input::placeholder, textarea::placeholder {',
            '  color: ' + hex + ' !important; opacity: 0.6 !important;',
            '}'
        ].join('\n');
    }

    // ============================================================
    // 4. MODAL POPUP — BUILT WITHOUT innerHTML (Fix Trusted Types)
    // ============================================================
    function setStyle(el, styleStr) {
        el.setAttribute('style', styleStr);
    }

    function buildModal(parent) {
        // Overlay
        var overlay = document.createElement('div');
        overlay.id = 'ag-vmodal-overlay';
        setStyle(overlay,
            'position:fixed !important; inset:0 !important; background:rgba(0,0,0,0.85) !important;' +
            'backdrop-filter:blur(6px) !important; z-index:2147483646 !important; display:block !important;'
        );

        // Modal box
        var modal = document.createElement('div');
        modal.id = 'ag-vmodal-box';
        setStyle(modal,
            'position:fixed !important; top:50% !important; left:50% !important;' +
            'transform:translate(-50%,-50%) !important; z-index:2147483647 !important;' +
            'width:440px !important; max-width:90vw !important; background:#181818 !important;' +
            'border:2px solid #00b300 !important; border-radius:18px !important; padding:24px !important;' +
            'color:#ffffff !important; font-family:"Google Sans",Roboto,Arial,sans-serif !important;' +
            'font-size:13px !important; box-shadow:0 28px 72px rgba(0,0,0,0.95) !important;' +
            'box-sizing:border-box !important;'
        );

        // --- Header Row ---
        var headerRow = document.createElement('div');
        setStyle(headerRow, 'display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;');

        var titleContainer = document.createElement('div');
        setStyle(titleContainer, 'display:flex; align-items:center; gap:8px;');
        var titleImg = document.createElement('img');
        titleImg.src = APP_ICON_URI;
        setStyle(titleImg, 'width:24px; height:24px; border-radius:4px; object-fit:contain;');
        var titleSpan = document.createElement('span');
        titleSpan.textContent = 'Video Background Settings';
        setStyle(titleSpan, 'font-size:18px; font-weight:bold; color:#ffffff;');
        titleContainer.appendChild(titleImg);
        titleContainer.appendChild(titleSpan);
        setStyle(titleSpan, 'font-size:18px; font-weight:bold; color:#ffffff;');

        var closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        setStyle(closeBtn, 'background:#2e2e2e; color:#aaa; border:none; width:32px; height:32px; border-radius:50%; cursor:pointer; font-size:16px;');

        headerRow.appendChild(titleContainer);
        headerRow.appendChild(closeBtn);

        // --- Drop Zone ---
        var dropBox = document.createElement('div');
        setStyle(dropBox, 'border:2px dashed #333; border-radius:14px; padding:28px 16px; text-align:center; background:#222; margin-bottom:16px;');

        var icon = document.createElement('img');
        icon.src = APP_ICON_URI;
        setStyle(icon, 'width:48px; height:48px; display:block; margin:0 auto 8px auto; border-radius:6px; object-fit:contain;');

        var desc = document.createElement('div');
        desc.textContent = 'Select a video file from your computer';
        setStyle(desc, 'font-size:14px; font-weight:500; color:#eee; margin-bottom:14px;');

        var chooseBtn = document.createElement('button');
        chooseBtn.textContent = '📂 Choose Local Video File';
        setStyle(chooseBtn, 'background:#008000; color:#fff; border:none; border-radius:8px; padding:11px 22px; font-size:13px; font-weight:bold; cursor:pointer;');

        var fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'video/*';
        setStyle(fileInput, 'display:none;');

        dropBox.appendChild(icon);
        dropBox.appendChild(desc);
        dropBox.appendChild(chooseBtn);
        dropBox.appendChild(fileInput);

        // --- Status Message ---
        var msgText = document.createElement('div');
        setStyle(msgText, 'font-size:13px; min-height:20px; text-align:center; color:#00e676; margin-bottom:14px;');

        // Check if there is an existing video in IndexedDB
        loadStoredVideo(function (err, file, fileName) {
            if (!err && file) {
                msgText.textContent = '✓ Saved video: "' + fileName + '"';
                msgText.style.color = '#00e676';
            }
        });

        // --- Blur Slider Section ---
        var blurSection = document.createElement('div');
        setStyle(blurSection, 'margin-bottom:16px; padding:14px; background:#222; border-radius:12px; border:1px solid #333;');

        var blurLabelRow = document.createElement('div');
        setStyle(blurLabelRow, 'display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;');

        var blurLabel = document.createElement('span');
        blurLabel.textContent = '🌫️ Video Blur';
        setStyle(blurLabel, 'font-size:13px; font-weight:bold; color:#ffffff;');

        var savedBlurVal = localStorage.getItem('ag_blur_val') || '0';

        var blurValueLabel = document.createElement('span');
        blurValueLabel.id = 'ag-blur-value-label';
        blurValueLabel.textContent = savedBlurVal + '%';
        setStyle(blurValueLabel, 'font-size:13px; font-weight:bold; color:#00e676; min-width:38px; text-align:right;');

        blurLabelRow.appendChild(blurLabel);
        blurLabelRow.appendChild(blurValueLabel);

        var blurSlider = document.createElement('input');
        blurSlider.type = 'range';
        blurSlider.id = 'ag-blur-slider';
        blurSlider.min = '0';
        blurSlider.max = '100';
        blurSlider.value = savedBlurVal;
        blurSlider.step = '1';
        setStyle(blurSlider,
            'width:100%; cursor:pointer; accent-color:#00b300;' +
            'background:transparent; height:6px; border-radius:3px; margin:0;'
        );

        var blurHint = document.createElement('div');
        blurHint.textContent = '0% = No blur  |  100% = Max blur';
        setStyle(blurHint, 'font-size:11px; color:#666; margin-top:6px; text-align:center;');

        blurSection.appendChild(blurLabelRow);
        blurSection.appendChild(blurSlider);
        blurSection.appendChild(blurHint);

        // --- Color Picker Section ---
        var colorSection = document.createElement('div');
        setStyle(colorSection, 'margin-bottom:16px; padding:14px; background:#222; border-radius:12px; border:1px solid #333;');

        var colorHeaderRow = document.createElement('div');
        setStyle(colorHeaderRow, 'display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;');

        var colorLabel = document.createElement('span');
        colorLabel.textContent = '🎨 Text & Icon Color';
        setStyle(colorLabel, 'font-size:13px; font-weight:bold; color:#ffffff;');

        var savedColorName = localStorage.getItem('ag_text_color_name') || 'White';
        var savedColorHex = localStorage.getItem('ag_text_color_hex') || '#ffffff';

        var colorActiveLabel = document.createElement('span');
        colorActiveLabel.id = 'ag-color-active-label';
        colorActiveLabel.textContent = savedColorName;
        setStyle(colorActiveLabel, 'font-size:12px; font-weight:bold; color:#00e676;');

        colorHeaderRow.appendChild(colorLabel);
        colorHeaderRow.appendChild(colorActiveLabel);

        var colorGrid = document.createElement('div');
        setStyle(colorGrid, 'display:grid; grid-template-columns:repeat(6,1fr); gap:8px;');

        var colorOptions = [
            { name: 'White',  hex: '#ffffff' },
            { name: 'Black',  hex: '#000000' },
            { name: 'Red',    hex: '#ff3b3b' },
            { name: 'Yellow', hex: '#FFD700' },
            { name: 'Green',  hex: '#00e676' },
            { name: 'Blue',   hex: '#4fc3f7' },
            { name: 'Purple', hex: '#ce93d8' },
            { name: 'Brown',  hex: '#a1887f' },
            { name: 'Cream',  hex: '#fff8dc' },
            { name: 'Orange', hex: '#ff9800' },
            { name: 'Pink',   hex: '#f48fb1' },
            { name: 'Grey',   hex: '#b0bec5' }
        ];

        var activeColorSwatch = null;

        colorOptions.forEach(function (opt) {
            var swatch = document.createElement('button');
            swatch.title = opt.name;
            setStyle(swatch,
                'width:100%; aspect-ratio:1; border-radius:8px; border:2px solid #444;' +
                'background:' + opt.hex + '; cursor:pointer; transition:transform 0.1s, border-color 0.1s;'
            );

            if (opt.hex.toLowerCase() === savedColorHex.toLowerCase()) {
                swatch.style.setProperty('border-color', '#00e676', 'important');
                swatch.style.setProperty('transform', 'scale(1.15)', 'important');
                activeColorSwatch = swatch;
            }

            swatch.onclick = function (e) {
                e.preventDefault();
                e.stopPropagation();

                if (activeColorSwatch) {
                    activeColorSwatch.style.removeProperty('border-color');
                    activeColorSwatch.style.removeProperty('transform');
                    activeColorSwatch.setAttribute('style',
                        activeColorSwatch.getAttribute('style')
                            .replace(/border-color:[^;]+;?/g, '')
                            .replace(/transform:[^;]+;?/g, '')
                    );
                }

                swatch.style.setProperty('border-color', '#00e676', 'important');
                swatch.style.setProperty('transform', 'scale(1.15)', 'important');
                activeColorSwatch = swatch;
                colorActiveLabel.textContent = opt.name;

                localStorage.setItem('ag_text_color_hex', opt.hex);
                localStorage.setItem('ag_text_color_name', opt.name);
                applyTextColor(opt.hex);
            };

            colorGrid.appendChild(swatch);
        });

        colorSection.appendChild(colorHeaderRow);
        colorSection.appendChild(colorGrid);

        // --- Clear Button ---
        var clearBtn = document.createElement('button');
        clearBtn.textContent = '✕ Remove Video (Reset to Black)';
        setStyle(clearBtn, 'width:100%; background:#2a2a2a; color:#ff5252; border:1px solid #383838; border-radius:8px; padding:11px; font-size:13px; font-weight:bold; cursor:pointer;');

        // Assemble modal
        modal.appendChild(headerRow);
        modal.appendChild(dropBox);
        modal.appendChild(msgText);
        modal.appendChild(blurSection);
        modal.appendChild(colorSection);
        modal.appendChild(clearBtn);

        parent.appendChild(overlay);
        parent.appendChild(modal);

        // --- Events ---
        function closeModal() {
            overlay.style.display = 'none';
            modal.style.display = 'none';
        }

        overlay.onclick = closeModal;
        closeBtn.onclick = closeModal;

        chooseBtn.onclick = function () {
            fileInput.click();
        };

        fileInput.onchange = function (e) {
            var file = e.target.files[0];
            if (!file) return;

            msgText.textContent = '⏳ Saving video to browser...';
            msgText.style.color = '#FFD700';

            saveStoredVideo(file, function (err) {
                if (err) {
                    msgText.textContent = '❌ Failed to save video!';
                    msgText.style.color = '#ff5252';
                    return;
                }
                var layer = document.getElementById('ag-video-bg-layer');
                if (!layer) return;
                var videoEl = layer.querySelector('video');
                if (!videoEl) return;

                if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
                currentBlobUrl = URL.createObjectURL(file);
                videoEl.src = currentBlobUrl;
                videoEl.load();
                videoEl.play().catch(function () {});
                msgText.textContent = '✓ Video "' + file.name + '" saved & applied!';
                msgText.style.color = '#00e676';
                setTimeout(closeModal, 1200);
            });
        };

        // --- Blur Slider Event ---
        blurSlider.oninput = function () {
            var val = parseInt(blurSlider.value, 10);
            blurValueLabel.textContent = val + '%';
            localStorage.setItem('ag_blur_val', val);

            var blurPx = (val / 100) * 20; // 0% = 0px, 100% = 20px
            var layer = document.getElementById('ag-video-bg-layer');
            if (layer) {
                var videoEl = layer.querySelector('video');
                if (videoEl) {
                    videoEl.style.setProperty('filter', 'blur(' + blurPx + 'px)', 'important');
                }
            }
        };

        clearBtn.onclick = function () {
            clearStoredVideo(function () {
                var layer = document.getElementById('ag-video-bg-layer');
                if (layer) {
                    var videoEl = layer.querySelector('video');
                    if (videoEl) {
                        videoEl.pause();
                        videoEl.src = '';
                        videoEl.style.setProperty('filter', 'blur(0px)', 'important');
                    }
                }
                if (currentBlobUrl) { URL.revokeObjectURL(currentBlobUrl); currentBlobUrl = null; }
                fileInput.value = '';
                blurSlider.value = '0';
                blurValueLabel.textContent = '0%';
                localStorage.removeItem('ag_blur_val');
                msgText.textContent = 'Video removed from storage. Layer reset to black.';
                msgText.style.color = '#ff5252';
            });
        };
    }

    function openVideoModal() {
        var parent = document.body || document.documentElement;
        if (!parent) return;

        var overlay = document.getElementById('ag-vmodal-overlay');
        var modal = document.getElementById('ag-vmodal-box');

        if (!overlay || !modal) {
            buildModal(parent);
        } else {
            overlay.style.display = 'block';
            modal.style.display = 'block';
        }
    }

    // ============================================================
    // 5. HEADER BUTTON (FIXED POSITION - WITHOUT innerHTML)
    // ============================================================
    function injectTopBarButton() {
        ensureVideoLayer();

        if (document.getElementById('ag-top-bar-btn')) return;

        var parent = document.body || document.documentElement;
        if (!parent) return;

        var btn = document.createElement('button');
        btn.id = 'ag-top-bar-btn';
        var btnImg = document.createElement('img');
        btnImg.src = APP_ICON_URI;
        setStyle(btnImg, 'width:18px; height:18px; border-radius:3px; object-fit:contain;');
        var btnTxt = document.createElement('span');
        btnTxt.textContent = 'Video Background';
        btn.appendChild(btnImg);
        btn.appendChild(btnTxt);
        btn.title = 'Click to open Video Background settings';
        btn.setAttribute('style', [
            'position: fixed !important',
            'bottom: 20px !important',
            'right: 70px !important',
            'z-index: 2147483647 !important',
            'background: linear-gradient(135deg, #00b300 0%, #005000 100%) !important',
            'color: #ffffff !important',
            'border: 2px solid #ffffff !important',
            'border-radius: 20px !important',
            'padding: 7px 16px !important',
            'font-size: 13px !important',
            'font-weight: bold !important',
            'font-family: "Google Sans", Roboto, Arial, sans-serif !important',
            'cursor: pointer !important',
            'box-shadow: 0 4px 14px rgba(0,255,0,0.4) !important',
            'display: inline-flex !important',
            'align-items: center !important',
            'gap: 6px !important',
            'line-height: 1 !important',
            'visibility: visible !important',
            'opacity: 1 !important'
        ].join(';'));

        btn.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();
            openVideoModal();
        };

        parent.appendChild(btn);
        console.log('🟢 [Styrofoam A1.0] Video Background button attached!');
    }

    // ============================================================
    // 6. PERSISTENT MONITORING
    // ============================================================
    function loopWatcher() {
        injectTopBarButton();
    }

    loopWatcher();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loopWatcher);
    } else {
        loopWatcher();
    }
    window.addEventListener('load', loopWatcher);
    setInterval(loopWatcher, 800);

    console.log('🟢 Styrofoam mixed v1.0 (Ver A1.0) Activated!');
})();
