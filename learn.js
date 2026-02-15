/**
 * ═══════════════════════════════════════════════════════════
 * LEARN.JS — Hacker's Investigation Notebook
 * Ethical Hacking Knowledge Base with Sketchnote Style
 * ═══════════════════════════════════════════════════════════
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════
     INJECT STYLES, FONTS & NOTEBOOK THEME
     ══════════════════════════════════════════════════════════ */

  function injectNotebookTheme() {
    // Google Fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Shadows+Into+Light&family=Patrick+Hand&family=Caveat:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(fontLink);

    const themeCSS = document.createElement('style');
    themeCSS.id = 'notebook-theme-inject';
    themeCSS.textContent = `

    /* ── GLOBAL NOTEBOOK OVERRIDES ── */

    body {
      background-color: #0a0e17 !important;
      background-image:
        radial-gradient(ellipse at 10% 20%, rgba(88,166,255,0.03) 0%, transparent 50%),
        radial-gradient(ellipse at 90% 80%, rgba(63,185,80,0.03) 0%, transparent 50%),
        radial-gradient(ellipse at 50% 50%, rgba(188,140,255,0.02) 0%, transparent 70%);
      background-attachment: fixed;
    }

    /* ── ETHICAL HACKING SKETCH BACKGROUND ── */

    .main-content::before {
      content: '';
      position: fixed;
      top: 0; left: var(--sidebar-width, 260px);
      right: 0; bottom: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.025;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='800'%3E%3Ctext x='50' y='80' font-family='monospace' font-size='14' fill='%2358a6ff' opacity='0.5'%3E%24 nmap -sV target%3C/text%3E%3Ctext x='400' y='150' font-family='monospace' font-size='12' fill='%233fb950' opacity='0.4'%3ETCP SYN ──▶%3C/text%3E%3Ctext x='100' y='200' font-family='monospace' font-size='11' fill='%23bc8cff' opacity='0.3'%3E%7B payload: 0xDEADBEEF %7D%3C/text%3E%3Crect x='350' y='250' width='120' height='60' rx='5' fill='none' stroke='%2358a6ff' stroke-width='0.5' opacity='0.3'/%3E%3Ctext x='370' y='285' font-family='monospace' font-size='10' fill='%2358a6ff' opacity='0.3'%3EFIREWALL%3C/text%3E%3Cline x1='470' y1='280' x2='550' y2='280' stroke='%233fb950' stroke-width='0.5' stroke-dasharray='5,5' opacity='0.3'/%3E%3Ctext x='560' y='285' font-family='monospace' font-size='10' fill='%233fb950' opacity='0.3'%3ESERVER%3C/text%3E%3Ccircle cx='150' cy='400' r='30' fill='none' stroke='%23f778ba' stroke-width='0.5' opacity='0.2'/%3E%3Ctext x='135' y='405' font-family='monospace' font-size='8' fill='%23f778ba' opacity='0.3'%3EPORT%3C/text%3E%3Ctext x='50' y='500' font-family='monospace' font-size='13' fill='%23d29922' opacity='0.3'%3E#!/bin/bash%3C/text%3E%3Ctext x='300' y='550' font-family='monospace' font-size='11' fill='%2358a6ff' opacity='0.2'%3EGET /admin HTTP/1.1%3C/text%3E%3Ctext x='500' y='450' font-family='monospace' font-size='10' fill='%233fb950' opacity='0.25'%3E%3C%%3D system('id') %%3E%3C/text%3E%3Ctext x='200' y='650' font-family='monospace' font-size='12' fill='%23bc8cff' opacity='0.2'%3ESQL injection ──▶ ' OR 1=1 --%3C/text%3E%3Ctext x='100' y='720' font-family='monospace' font-size='9' fill='%23d29922' opacity='0.2'%3Ehydra -l admin -P wordlist.txt ssh://target%3C/text%3E%3Cpath d='M600 100 Q 650 50, 700 100 T 800 100' fill='none' stroke='%23f778ba' stroke-width='0.3' opacity='0.2'/%3E%3Ctext x='600' y='600' font-family='monospace' font-size='11' fill='%2358a6ff' opacity='0.2'%3E┌──(kali㉿kali)-[~]%3C/text%3E%3Ctext x='600' y='620' font-family='monospace' font-size='11' fill='%233fb950' opacity='0.2'%3E└─%24 _%3C/text%3E%3C/svg%3E");
      background-size: 800px 800px;
    }

    .main-content > * { position: relative; z-index: 1; }

    /* ── RING NOTEBOOK STYLE ── */

    .notebook-page {
      position: relative;
      background: linear-gradient(135deg, #151b2e 0%, #131929 50%, #151b2e 100%);
      border: 1px solid rgba(88,166,255,0.1);
      border-radius: 4px 16px 16px 4px;
      padding: 32px 40px 32px 72px;
      margin-bottom: 20px;
      box-shadow:
        inset 0 0 60px rgba(0,0,0,0.3),
        0 4px 20px rgba(0,0,0,0.3),
        0 0 40px rgba(88,166,255,0.03);
      min-height: 200px;
      overflow: hidden;
    }

    /* Ring holes */
    .notebook-page::before {
      content: '';
      position: absolute;
      left: 40px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 28px,
        rgba(88,166,255,0.15) 28px,
        rgba(88,166,255,0.15) 30px
      );
    }

    .notebook-page::after {
      content: '';
      position: absolute;
      left: 24px;
      top: 20px;
      bottom: 20px;
      width: 16px;
      background: repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 44px,
        rgba(88,166,255,0.08) 44px,
        rgba(88,166,255,0.08) 46px
      );
      mask-image: repeating-linear-gradient(
        to bottom,
        transparent 0px,
        transparent 38px,
        black 38px,
        black 52px
      );
      -webkit-mask-image: repeating-linear-gradient(
        to bottom,
        transparent 0px,
        transparent 38px,
        black 38px,
        black 52px
      );
      border-radius: 50%;
    }

    /* Notebook lines */
    .notebook-lined {
      background-image: repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 31px,
        rgba(88,166,255,0.05) 31px,
        rgba(88,166,255,0.05) 32px
      );
      line-height: 32px !important;
    }

    /* ── RING BINDING VISUAL ── */

    .ring-binding {
      position: absolute;
      left: 16px;
      top: 20px;
      bottom: 20px;
      width: 24px;
      display: flex;
      flex-direction: column;
      gap: 40px;
      padding-top: 15px;
      pointer-events: none;
    }

    .ring-binding__ring {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(88,166,255,0.2);
      border-radius: 50%;
      background: radial-gradient(circle at 40% 40%, rgba(88,166,255,0.1), transparent);
      box-shadow: inset 0 1px 3px rgba(0,0,0,0.5);
    }

    /* ── TOPIC BUBBLES ── */

    .topic-bubble {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px 6px 12px;
      border-radius: 50px;
      font-family: 'Inter', sans-serif;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.4,0,0.2,1);
      position: relative;
      border: 1px solid transparent;
      white-space: nowrap;
      user-select: none;
    }

    .topic-bubble:hover {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 6px 20px var(--bubble-shadow);
    }

    .topic-bubble__icon {
      font-size: 1rem;
      line-height: 1;
    }

    .topic-bubble__label {
      line-height: 1;
    }

    .topic-bubble__count {
      font-size: 0.65rem;
      background: rgba(255,255,255,0.15);
      padding: 1px 6px;
      border-radius: 10px;
      margin-left: 4px;
    }

    /* Bubble color themes */
    .topic-bubble--http {
      background: linear-gradient(135deg, rgba(88,166,255,0.2), rgba(88,166,255,0.08));
      color: #58a6ff;
      border-color: rgba(88,166,255,0.3);
      --bubble-shadow: rgba(88,166,255,0.2);
    }
    .topic-bubble--networking {
      background: linear-gradient(135deg, rgba(63,185,80,0.2), rgba(63,185,80,0.08));
      color: #3fb950;
      border-color: rgba(63,185,80,0.3);
      --bubble-shadow: rgba(63,185,80,0.2);
    }
    .topic-bubble--linux {
      background: linear-gradient(135deg, rgba(210,153,34,0.2), rgba(210,153,34,0.08));
      color: #d29922;
      border-color: rgba(210,153,34,0.3);
      --bubble-shadow: rgba(210,153,34,0.2);
    }
    .topic-bubble--web {
      background: linear-gradient(135deg, rgba(247,120,186,0.2), rgba(247,120,186,0.08));
      color: #f778ba;
      border-color: rgba(247,120,186,0.3);
      --bubble-shadow: rgba(247,120,186,0.2);
    }
    .topic-bubble--crypto {
      background: linear-gradient(135deg, rgba(188,140,255,0.2), rgba(188,140,255,0.08));
      color: #bc8cff;
      border-color: rgba(188,140,255,0.3);
      --bubble-shadow: rgba(188,140,255,0.2);
    }
    .topic-bubble--recon {
      background: linear-gradient(135deg, rgba(57,210,192,0.2), rgba(57,210,192,0.08));
      color: #39d2c0;
      border-color: rgba(57,210,192,0.3);
      --bubble-shadow: rgba(57,210,192,0.2);
    }
    .topic-bubble--exploit {
      background: linear-gradient(135deg, rgba(248,81,73,0.2), rgba(248,81,73,0.08));
      color: #f85149;
      border-color: rgba(248,81,73,0.3);
      --bubble-shadow: rgba(248,81,73,0.2);
    }
    .topic-bubble--custom {
      background: linear-gradient(135deg, rgba(139,148,158,0.2), rgba(139,148,158,0.08));
      color: #8b949e;
      border-color: rgba(139,148,158,0.3);
      --bubble-shadow: rgba(139,148,158,0.2);
    }

    /* ── HANDWRITTEN FONT IN EDITORS ── */

    .handwritten-editor {
      font-family: 'Shadows Into Light', 'Caveat', 'Patrick Hand', cursive !important;
      font-size: 1.2rem !important;
      line-height: 2 !important;
      letter-spacing: 0.02em;
      color: #d2dce6 !important;
    }

    .handwritten-editor h1 {
      font-family: 'Caveat', 'Shadows Into Light', cursive !important;
      font-size: 2.2rem !important;
      font-weight: 700 !important;
      color: #58a6ff !important;
      border-bottom: 2px dashed rgba(88,166,255,0.3);
      padding-bottom: 8px;
      margin-bottom: 16px;
    }

    .handwritten-editor h2 {
      font-family: 'Caveat', 'Shadows Into Light', cursive !important;
      font-size: 1.7rem !important;
      font-weight: 600 !important;
      color: #3fb950 !important;
      border-bottom: 1px solid rgba(63,185,80,0.2);
      padding-bottom: 6px;
    }

    .handwritten-editor h3 {
      font-family: 'Caveat', 'Shadows Into Light', cursive !important;
      font-size: 1.4rem !important;
      font-weight: 600 !important;
      color: #bc8cff !important;
      padding-left: 14px;
      border-left: 3px solid #bc8cff;
    }

    .handwritten-editor h4 {
      font-family: 'Caveat', cursive !important;
      font-size: 1.2rem !important;
      color: #d29922 !important;
    }

    .handwritten-editor h5 {
      font-family: 'Caveat', cursive !important;
      font-size: 1.1rem !important;
      color: #f778ba !important;
    }

    .handwritten-editor h6 {
      font-family: 'Caveat', cursive !important;
      font-size: 1rem !important;
      color: #39d2c0 !important;
    }

    .handwritten-editor ul {
      list-style: none;
      padding-left: 24px;
    }

    .handwritten-editor ul li::before {
      content: '→ ';
      color: #58a6ff;
      font-weight: bold;
    }

    .handwritten-editor ol li::marker {
      color: #3fb950;
      font-weight: bold;
    }

    .handwritten-editor pre, .handwritten-editor code {
      font-family: 'JetBrains Mono', monospace !important;
      font-size: 0.85rem !important;
      background: #0a0e17 !important;
      border: 1px solid rgba(88,166,255,0.15);
      color: #39d2c0;
    }

    .handwritten-editor pre {
      padding: 16px 20px;
      border-radius: 8px;
      margin: 12px 0;
      position: relative;
      overflow-x: auto;
    }

    .handwritten-editor pre::before {
      content: '$ ';
      color: #3fb950;
      font-weight: bold;
    }

    .handwritten-editor blockquote {
      border-left: 3px solid #d29922;
      padding: 8px 16px;
      margin: 12px 0;
      background: rgba(210,153,34,0.05);
      border-radius: 0 8px 8px 0;
      font-style: italic;
      color: #c9d1d9;
    }

    .handwritten-editor hr {
      border: none;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(88,166,255,0.3), rgba(188,140,255,0.3), transparent);
      margin: 20px 0;
    }

    .handwritten-editor a {
      color: #58a6ff;
      text-decoration: underline wavy;
      text-underline-offset: 4px;
    }

    /* ── COLOR CLASSES FOR CTRL+NUMBER ── */
    .text-color-1 { color: #f85149 !important; }
    .text-color-2 { color: #f0883e !important; }
    .text-color-3 { color: #d29922 !important; }
    .text-color-4 { color: #3fb950 !important; }
    .text-color-5 { color: #58a6ff !important; }
    .text-color-6 { color: #bc8cff !important; }
    .text-color-7 { color: #f778ba !important; }
    .text-color-8 { color: #39d2c0 !important; }
    .text-color-9 { color: #e6edf3 !important; }
    .text-color-0 { color: #c9d1d9 !important; }

    .bg-color-1 { background: rgba(248,81,73,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-2 { background: rgba(240,136,62,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-3 { background: rgba(210,153,34,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-4 { background: rgba(63,185,80,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-5 { background: rgba(88,166,255,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-6 { background: rgba(188,140,255,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-7 { background: rgba(247,120,186,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-8 { background: rgba(57,210,192,0.2) !important; padding: 1px 4px; border-radius: 3px; }
    .bg-color-9 { background: rgba(230,237,243,0.1) !important; padding: 1px 4px; border-radius: 3px; }

    /* ── INVESTIGATION NOTE CARD REDESIGN ── */

    .note-card {
      position: relative;
      background: linear-gradient(135deg, #151b2e, #131929) !important;
      border: 1px solid rgba(88,166,255,0.1) !important;
      border-left: 4px solid var(--card-accent, #58a6ff) !important;
      border-radius: 4px 12px 12px 4px !important;
      overflow: visible !important;
      transition: all 0.3s cubic-bezier(0.4,0,0.2,1) !important;
    }

    .note-card:hover {
      transform: translateY(-3px) scale(1.015) !important;
      box-shadow:
        0 8px 30px rgba(0,0,0,0.4),
        0 0 30px var(--card-glow, rgba(88,166,255,0.08)) !important;
      border-color: var(--card-accent, rgba(88,166,255,0.3)) !important;
    }

    .note-card .note-card__title {
      font-family: 'Caveat', 'Shadows Into Light', cursive !important;
      font-size: 1.25rem !important;
      font-weight: 600 !important;
    }

    .note-card .note-card__preview {
      font-family: 'Shadows Into Light', cursive !important;
      font-size: 0.9rem !important;
      line-height: 1.5 !important;
    }

    /* ── INVESTIGATION BADGE ON CARDS ── */

    .investigation-badge {
      position: absolute;
      top: -8px;
      right: 16px;
      z-index: 2;
    }

    /* ── DAILY LOG INVESTIGATION STYLE ── */

    .daily-log-section {
      background: linear-gradient(135deg, #151b2e 0%, #131929 100%);
      border: 1px solid rgba(88,166,255,0.08);
      border-left: 4px solid var(--section-color, #58a6ff);
      border-radius: 4px 12px 12px 4px;
      padding: 20px 24px;
      margin-bottom: 16px;
      position: relative;
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .daily-log-section:hover {
      border-color: rgba(88,166,255,0.15);
    }

    .daily-log-section__label {
      font-family: 'Inter', sans-serif;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--section-color, #58a6ff);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .daily-log-section__prompt {
      font-family: 'Shadows Into Light', cursive;
      font-size: 0.85rem;
      color: rgba(139,148,158,0.5);
      font-style: italic;
      margin-bottom: 4px;
    }

    .daily-log-section__editor {
      font-family: 'Shadows Into Light', cursive;
      font-size: 1.15rem;
      line-height: 2;
      color: #d2dce6;
      min-height: 64px;
      padding: 8px 4px;
      outline: none;
      background-image: repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 31px,
        rgba(88,166,255,0.04) 31px,
        rgba(88,166,255,0.04) 32px
      );
    }

    .daily-log-section__editor:empty::before {
      content: attr(data-placeholder);
      color: rgba(139,148,158,0.35);
      font-style: italic;
      pointer-events: none;
    }

    .daily-log-section__editor:focus {
      background-color: rgba(88,166,255,0.02);
      border-radius: 4px;
    }

    /* ── SHORTCUTS LEGEND POPUP ── */

    .shortcuts-legend {
      position: fixed;
      bottom: 20px;
      left: calc(var(--sidebar-width, 260px) + 20px);
      background: #151b2e;
      border: 1px solid rgba(88,166,255,0.2);
      border-radius: 12px;
      padding: 20px 24px;
      z-index: 250;
      max-width: 360px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.5);
      display: none;
      animation: slideUp 0.25s ease;
      max-height: 70vh;
      overflow-y: auto;
    }

    .shortcuts-legend.visible { display: block; }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .shortcuts-legend__title {
      font-family: 'Inter', sans-serif;
      font-size: 0.85rem;
      font-weight: 700;
      color: #58a6ff;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .shortcuts-legend__group {
      margin-bottom: 14px;
    }

    .shortcuts-legend__group-title {
      font-size: 0.7rem;
      color: #8b949e;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 6px;
      font-weight: 600;
    }

    .shortcuts-legend__item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 3px 0;
      font-size: 0.78rem;
      color: #c9d1d9;
    }

    .shortcuts-legend__keys {
      display: flex;
      gap: 4px;
    }

    .key-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 24px;
      height: 22px;
      padding: 0 6px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      font-weight: 600;
      background: #0d1117;
      border: 1px solid #30363d;
      border-radius: 4px;
      color: #e6edf3;
      box-shadow: 0 1px 0 #21262d;
    }

    /* ── AUTOCORRECT INDICATOR ── */

    .autocorrect-indicator {
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 6px 14px;
      border-radius: 20px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.7rem;
      font-weight: 600;
      z-index: 200;
      transition: all 0.25s ease;
      pointer-events: none;
    }

    .autocorrect-indicator--on {
      background: rgba(63,185,80,0.15);
      color: #3fb950;
      border: 1px solid rgba(63,185,80,0.3);
    }

    .autocorrect-indicator--off {
      background: rgba(248,81,73,0.15);
      color: #f85149;
      border: 1px solid rgba(248,81,73,0.3);
    }

    .autocorrect-indicator.flash {
      animation: flashIndicator 0.5s ease;
    }

    @keyframes flashIndicator {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }

    /* ── COLOR PALETTE BAR ── */

    .color-palette-bar {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 10px;
      background: rgba(13,17,23,0.8);
      border: 1px solid #21262d;
      border-radius: 8px;
      position: fixed;
      bottom: 60px;
      right: 20px;
      z-index: 200;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.25s ease;
      pointer-events: none;
    }

    .color-palette-bar.visible {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    .color-palette-bar__swatch {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      transition: all 0.15s;
      position: relative;
    }

    .color-palette-bar__swatch:hover {
      transform: scale(1.25);
      border-color: rgba(255,255,255,0.3);
    }

    .color-palette-bar__swatch::after {
      content: attr(data-key);
      position: absolute;
      top: -18px;
      left: 50%;
      transform: translateX(-50%);
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.55rem;
      color: #6e7681;
      white-space: nowrap;
    }

    /* ── MOOD SELECTOR REDESIGN ── */

    .mood-selector {
      display: flex;
      gap: 12px;
      padding: 8px 0;
    }

    .mood-selector__btn {
      font-size: 2rem;
      padding: 12px;
      border-radius: 16px;
      border: 2px solid #21262d;
      background: #0d1117;
      transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
      cursor: pointer;
      filter: grayscale(100%) brightness(0.5);
      position: relative;
    }

    .mood-selector__btn:hover {
      filter: grayscale(0%) brightness(0.9);
      transform: scale(1.15);
      border-color: #58a6ff;
    }

    .mood-selector__btn.active {
      filter: grayscale(0%) brightness(1);
      transform: scale(1.2);
      border-color: #58a6ff;
      background: rgba(88,166,255,0.1);
      box-shadow: 0 0 25px rgba(88,166,255,0.2), 0 0 50px rgba(88,166,255,0.1);
    }

    .mood-selector__btn .mood-label {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      font-family: 'Inter', sans-serif;
      font-size: 0.55rem;
      font-weight: 600;
      color: #6e7681;
      white-space: nowrap;
      opacity: 0;
      transition: opacity 0.2s;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .mood-selector__btn:hover .mood-label,
    .mood-selector__btn.active .mood-label {
      opacity: 1;
    }

    /* ── WEAKNESSES & STRENGTHS CARDS ── */

    .ws-item {
      background: linear-gradient(135deg, #151b2e, #131929) !important;
      transition: all 0.25s !important;
    }

    .ws-item:hover {
      transform: translateX(4px) !important;
    }

    /* ── SEARCH REDESIGN ── */

    .search-area__input {
      font-family: 'Inter', sans-serif !important;
      background: linear-gradient(135deg, #151b2e, #131929) !important;
      border: 2px solid #21262d !important;
    }

    .search-area__input:focus {
      border-color: #58a6ff !important;
      box-shadow: 0 0 0 4px rgba(88,166,255,0.1), 0 0 30px rgba(88,166,255,0.08) !important;
    }

    /* ── NOTE LINKING VISUAL ── */

    .note-link-inline {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 10px;
      background: rgba(88,166,255,0.1);
      border: 1px solid rgba(88,166,255,0.2);
      border-radius: 20px;
      color: #58a6ff;
      font-family: 'Inter', sans-serif;
      font-size: 0.8em;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s;
    }

    .note-link-inline:hover {
      background: rgba(88,166,255,0.2);
      border-color: #58a6ff;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(88,166,255,0.15);
    }

    .note-link-inline::before {
      content: '🔗';
      font-size: 0.7em;
    }

    /* ── TAG PILLS ENHANCED ── */

    .tag-pill {
      font-family: 'JetBrains Mono', monospace !important;
      font-size: 0.62rem !important;
      letter-spacing: 0.04em;
    }

    /* ── WRITING AREA OVERRIDES ── */

    .note-editor__writing-area {
      background: linear-gradient(135deg, #151b2e 0%, #131929 100%) !important;
      border-left: 4px solid #58a6ff !important;
      border-radius: 4px 12px 12px 4px !important;
      background-image: repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 31px,
        rgba(88,166,255,0.04) 31px,
        rgba(88,166,255,0.04) 32px
      ) !important;
    }

    .note-editor__title-input {
      font-family: 'Caveat', 'Shadows Into Light', cursive !important;
      font-size: 1.8rem !important;
      font-weight: 700 !important;
      background: transparent !important;
      border: none !important;
      border-bottom: 2px dashed rgba(88,166,255,0.2) !important;
      border-radius: 0 !important;
      padding: 8px 4px !important;
      letter-spacing: 0.01em;
    }

    .note-editor__title-input:focus {
      border-bottom-color: #58a6ff !important;
      box-shadow: none !important;
    }

    @media (max-width: 768px) {
      .main-content::before { left: 0; }
      .shortcuts-legend { left: 10px; right: 10px; max-width: none; }
      .color-palette-bar { right: 10px; }
      .notebook-page { padding: 20px 20px 20px 52px; }
    }
    `;

    document.head.appendChild(themeCSS);
  }


  /* ══════════════════════════════════════════════════════════
     CONSTANTS
     ══════════════════════════════════════════════════════════ */

  const STORAGE_KEYS = {
    NOTES: 'learn_notes',
    DAILY_LOGS: 'learn_dailyLogs',
    WEAKNESSES: 'learn_weaknesses',
    STRENGTHS: 'learn_strengths',
    PROGRESS: 'learn_progress',
    SETTINGS: 'learn_settings',
    TOPICS: 'learn_topics'
  };

  const AUTOSAVE_INTERVAL = 30000;
  const TOAST_DURATION = 3500;
  const SEARCH_DEBOUNCE = 200;
  const MAX_DAYS = 60;

  const CATEGORIES = {
    'my-notes': 'My Notes',
    'methodology': 'Methodology',
    'daily-log': 'Daily Log',
    'parking-lot': 'Parking Lot'
  };

  // Topic/bubble definitions with icons and colors
  const TOPIC_THEMES = {
    'http':        { icon: '🌐', color: '#58a6ff', css: 'http',       label: 'HTTP' },
    'https':       { icon: '🔒', color: '#58a6ff', css: 'http',       label: 'HTTPS' },
    'dns':         { icon: '📡', color: '#3fb950', css: 'networking',  label: 'DNS' },
    'tcp':         { icon: '🔌', color: '#3fb950', css: 'networking',  label: 'TCP' },
    'udp':         { icon: '📨', color: '#3fb950', css: 'networking',  label: 'UDP' },
    'ip':          { icon: '🌍', color: '#3fb950', css: 'networking',  label: 'IP' },
    'networking':  { icon: '🕸️', color: '#3fb950', css: 'networking',  label: 'Networking' },
    'linux':       { icon: '🐧', color: '#d29922', css: 'linux',      label: 'Linux' },
    'bash':        { icon: '💻', color: '#d29922', css: 'linux',      label: 'Bash' },
    'terminal':    { icon: '⬛', color: '#d29922', css: 'linux',      label: 'Terminal' },
    'web':         { icon: '🕷️', color: '#f778ba', css: 'web',        label: 'Web' },
    'xss':         { icon: '💉', color: '#f778ba', css: 'web',        label: 'XSS' },
    'sqli':        { icon: '🗃️', color: '#f778ba', css: 'web',        label: 'SQLi' },
    'sql':         { icon: '🗃️', color: '#f778ba', css: 'web',        label: 'SQL' },
    'injection':   { icon: '💉', color: '#f778ba', css: 'web',        label: 'Injection' },
    'crypto':      { icon: '🔐', color: '#bc8cff', css: 'crypto',     label: 'Crypto' },
    'encryption':  { icon: '🔑', color: '#bc8cff', css: 'crypto',     label: 'Encryption' },
    'hash':        { icon: '#️⃣', color: '#bc8cff', css: 'crypto',     label: 'Hash' },
    'recon':       { icon: '🔍', color: '#39d2c0', css: 'recon',      label: 'Recon' },
    'osint':       { icon: '🕵️', color: '#39d2c0', css: 'recon',      label: 'OSINT' },
    'nmap':        { icon: '📊', color: '#39d2c0', css: 'recon',      label: 'Nmap' },
    'scanning':    { icon: '📡', color: '#39d2c0', css: 'recon',      label: 'Scanning' },
    'exploit':     { icon: '💣', color: '#f85149', css: 'exploit',    label: 'Exploit' },
    'metasploit':  { icon: '🎯', color: '#f85149', css: 'exploit',    label: 'Metasploit' },
    'payload':     { icon: '📦', color: '#f85149', css: 'exploit',    label: 'Payload' },
    'privilege':   { icon: '👑', color: '#f85149', css: 'exploit',    label: 'Priv Esc' },
    'python':      { icon: '🐍', color: '#3fb950', css: 'networking',  label: 'Python' },
    'javascript':  { icon: '⚡', color: '#d29922', css: 'linux',      label: 'JavaScript' },
    'burp':        { icon: '🔶', color: '#f0883e', css: 'exploit',    label: 'Burp Suite' },
    'wireshark':   { icon: '🦈', color: '#58a6ff', css: 'http',       label: 'Wireshark' },
    'password':    { icon: '🔓', color: '#f85149', css: 'exploit',    label: 'Password' },
    'wifi':        { icon: '📶', color: '#3fb950', css: 'networking',  label: 'WiFi' },
    'active directory': { icon: '🏢', color: '#bc8cff', css: 'crypto', label: 'AD' },
    'ctf':         { icon: '🏁', color: '#d29922', css: 'linux',      label: 'CTF' },
    'tryhackme':   { icon: '🎮', color: '#3fb950', css: 'networking',  label: 'THM' },
    'hackthebox':  { icon: '📦', color: '#3fb950', css: 'networking',  label: 'HTB' }
  };

  // Text colors for Ctrl+Number shortcuts
  const SHORTCUT_COLORS = {
    1: { color: '#f85149', name: 'Red' },
    2: { color: '#f0883e', name: 'Orange' },
    3: { color: '#d29922', name: 'Yellow' },
    4: { color: '#3fb950', name: 'Green' },
    5: { color: '#58a6ff', name: 'Blue' },
    6: { color: '#bc8cff', name: 'Purple' },
    7: { color: '#f778ba', name: 'Pink' },
    8: { color: '#39d2c0', name: 'Cyan' },
    9: { color: '#e6edf3', name: 'White' },
    0: { color: '#c9d1d9', name: 'Reset' }
  };

  // AutoCorrect dictionary
  const AUTOCORRECT_DICT = {
    'teh': 'the', 'hte': 'the', 'taht': 'that', 'adn': 'and', 'becuase': 'because',
    'becasue': 'because', 'wiht': 'with', 'whihc': 'which', 'thier': 'their',
    'recieve': 'receive', 'occured': 'occurred', 'seperate': 'separate',
    'definately': 'definitely', 'goverment': 'government', 'acheive': 'achieve',
    'accross': 'across', 'agressive': 'aggressive', 'apparantly': 'apparently',
    'calender': 'calendar', 'catagory': 'category', 'committment': 'commitment',
    'concious': 'conscious', 'enviroment': 'environment', 'excercise': 'exercise',
    'existance': 'existence', 'foriegn': 'foreign', 'gauruntee': 'guarantee',
    'happend': 'happened', 'immediatly': 'immediately', 'independant': 'independent',
    'knowlege': 'knowledge', 'liason': 'liaison', 'millenium': 'millennium',
    'neccessary': 'necessary', 'noticable': 'noticeable', 'occurence': 'occurrence',
    'persistant': 'persistent', 'posession': 'possession', 'prefered': 'preferred',
    'publically': 'publicly', 'recomend': 'recommend', 'reffered': 'referred',
    'relevent': 'relevant', 'surprize': 'surprise', 'tommorow': 'tomorrow',
    'untill': 'until', 'whereever': 'wherever', 'writting': 'writing',
    'vulnerabilty': 'vulnerability', 'vulnerabilites': 'vulnerabilities',
    'authetication': 'authentication', 'authroization': 'authorization',
    'encyption': 'encryption', 'certifcate': 'certificate', 'protocal': 'protocol',
    'firwall': 'firewall', 'pacekt': 'packet', 'netwrok': 'network',
    'scirpt': 'script', 'funciton': 'function', 'varialbe': 'variable',
    'paramter': 'parameter', 'configuraton': 'configuration', 'explotiation': 'exploitation'
  };

  const MOOD_OPTIONS = [
    { key: 'frustrated', emoji: '😤', label: 'Frustrated' },
    { key: 'meh',        emoji: '😐', label: 'Meh' },
    { key: 'satisfied',  emoji: '😊', label: 'Good' },
    { key: 'fire',       emoji: '🔥', label: 'On Fire' }
  ];

  const DAILY_LOG_SECTIONS = [
    { key: 'learned',       icon: '📗', label: 'What I Learned',              prompt: 'Today I learned...',                          color: '#3fb950' },
    { key: 'surprised',     icon: '😲', label: 'What Surprised Me',           prompt: 'I was surprised that...',                     color: '#d29922' },
    { key: 'struggled',     icon: '📙', label: 'What I Struggled With',       prompt: 'I struggled with...',                         color: '#f0883e' },
    { key: 'hackerInsight', icon: '🧠', label: 'Hacker Insight',              prompt: 'I can hack ___ because ___',                  color: '#f85149' },
    { key: 'curious',       icon: '💡', label: 'What Am I Curious About',     prompt: 'I want to explore...',                        color: '#bc8cff' },
    { key: 'confused',      icon: '❓', label: 'What Confused Me',            prompt: 'I\'m confused about...',                      color: '#f778ba' },
    { key: 'dontUnderstand',icon: '📕', label: 'What I Still Don\'t Understand', prompt: 'I still don\'t understand...',             color: '#f85149' },
    { key: 'proudOf',       icon: '🏆', label: 'One Thing I\'m Proud Of',     prompt: 'Today I\'m proud that...',                    color: '#39d2c0' }
  ];


  /* ══════════════════════════════════════════════════════════
     APPLICATION STATE
     ══════════════════════════════════════════════════════════ */

  const state = {
    notes: [],
    dailyLogs: [],
    weaknesses: [],
    strengths: [],
    progress: { currentDay: 1, streak: 0, lastActiveDate: null },
    settings: { autoCorrect: true, handwrittenFont: true },
    currentSection: 'all-notes',
    currentNoteId: null,
    currentDailyLogId: null,
    currentView: 'grid',
    currentSort: 'newest',
    currentTagFilter: 'all',
    autoSaveTimer: null,
    editorDirty: false,
    shiftHeld: false,
    ctrlHeld: false,
    modalResolve: null,
    lastWordBoundary: 0
  };


  /* ══════════════════════════════════════════════════════════
     UTILITIES
     ══════════════════════════════════════════════════════════ */

  function generateId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9);
  }

  function getTodayISO() {
    return new Date().toISOString().split('T')[0];
  }

  function formatDate(d) {
    try { return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
    catch { return d; }
  }

  function formatDateTime(d) {
    try { return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); }
    catch { return d; }
  }

  function escapeHtml(t) {
    const d = document.createElement('div');
    d.textContent = t || '';
    return d.innerHTML;
  }

  function stripHtml(h) {
    const d = document.createElement('div');
    d.innerHTML = h || '';
    return d.textContent || d.innerText || '';
  }

  function truncate(t, m) {
    if (!t) return '';
    return t.length > m ? t.substring(0, m) + '…' : t;
  }

  function getWordCount(h) {
    const t = stripHtml(h).trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }

  function debounce(fn, delay) {
    let t;
    return function (...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), delay); };
  }


  /* ══════════════════════════════════════════════════════════
     LOCAL STORAGE
     ══════════════════════════════════════════════════════════ */

  function storageGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch { return fallback; }
  }

  function storageSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { console.error('[Learn] Storage error:', e); showToast('Storage full!', 'error'); }
  }

  function loadAllData() {
    state.notes = storageGet(STORAGE_KEYS.NOTES, []);
    state.dailyLogs = storageGet(STORAGE_KEYS.DAILY_LOGS, []);
    state.weaknesses = storageGet(STORAGE_KEYS.WEAKNESSES, []);
    state.strengths = storageGet(STORAGE_KEYS.STRENGTHS, []);
    state.progress = storageGet(STORAGE_KEYS.PROGRESS, { currentDay: 1, streak: 0, lastActiveDate: null });
    state.settings = storageGet(STORAGE_KEYS.SETTINGS, { autoCorrect: true, handwrittenFont: true });

    if (!Array.isArray(state.notes)) state.notes = [];
    if (!Array.isArray(state.dailyLogs)) state.dailyLogs = [];
    if (!Array.isArray(state.weaknesses)) state.weaknesses = [];
    if (!Array.isArray(state.strengths)) state.strengths = [];
    if (typeof state.progress !== 'object' || !state.progress) {
      state.progress = { currentDay: 1, streak: 0, lastActiveDate: null };
    }
  }

  function saveNotes() { storageSet(STORAGE_KEYS.NOTES, state.notes); }
  function saveDailyLogs() { storageSet(STORAGE_KEYS.DAILY_LOGS, state.dailyLogs); }
  function saveWeaknesses() { storageSet(STORAGE_KEYS.WEAKNESSES, state.weaknesses); }
  function saveStrengths() { storageSet(STORAGE_KEYS.STRENGTHS, state.strengths); }
  function saveProgress() { storageSet(STORAGE_KEYS.PROGRESS, state.progress); }
  function saveSettings() { storageSet(STORAGE_KEYS.SETTINGS, state.settings); }


  /* ══════════════════════════════════════════════════════════
     TOAST NOTIFICATIONS
     ══════════════════════════════════════════════════════════ */

  function showToast(message, type = 'success') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const t = document.createElement('div');
    t.className = `toast toast--${type}`;
    t.setAttribute('role', 'status');
    t.innerHTML = `<span class="toast__message">${escapeHtml(message)}</span>
      <button class="toast__close" aria-label="Dismiss">&times;</button>`;
    c.appendChild(t);
    t.querySelector('.toast__close').addEventListener('click', () => t.remove());
    setTimeout(() => { if (t.parentNode) t.remove(); }, TOAST_DURATION);
  }


  /* ══════════════════════════════════════════════════════════
     MODAL
     ══════════════════════════════════════════════════════════ */

  function showModal(title, message, confirmText = 'Confirm') {
    return new Promise(resolve => {
      const o = document.getElementById('modal-overlay');
      if (!o) { resolve(false); return; }
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-message').textContent = message;
      document.getElementById('modal-confirm-btn').textContent = confirmText;
      o.hidden = false;
      state.modalResolve = resolve;
      document.getElementById('modal-cancel-btn')?.focus();
    });
  }

  function closeModal(result) {
    const o = document.getElementById('modal-overlay');
    if (o) o.hidden = true;
    if (state.modalResolve) { state.modalResolve(result); state.modalResolve = null; }
  }


  /* ══════════════════════════════════════════════════════════
     TOPIC BUBBLE SYSTEM
     ══════════════════════════════════════════════════════════ */

  function detectTopics(text) {
    const found = [];
    const lower = (text || '').toLowerCase();
    for (const [keyword, theme] of Object.entries(TOPIC_THEMES)) {
      if (lower.includes(keyword)) {
        found.push({ keyword, ...theme });
      }
    }
    // Deduplicate by css class, keeping first
    const seen = new Set();
    return found.filter(t => {
      const k = t.label;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  function createTopicBubble(topic) {
    const el = document.createElement('span');
    el.className = `topic-bubble topic-bubble--${topic.css}`;
    el.innerHTML = `<span class="topic-bubble__icon">${topic.icon}</span>
      <span class="topic-bubble__label">${escapeHtml(topic.label)}</span>`;
    el.title = topic.label;
    return el;
  }

  function renderTopicBubbles(container, text) {
    const topics = detectTopics(text);
    container.innerHTML = '';
    topics.slice(0, 5).forEach(t => container.appendChild(createTopicBubble(t)));
  }

  /** Get accent color for a note based on detected topic */
  function getNoteAccentColor(note) {
    const combined = `${note.title || ''} ${(note.tags || []).join(' ')}`.toLowerCase();
    for (const [keyword, theme] of Object.entries(TOPIC_THEMES)) {
      if (combined.includes(keyword)) return theme.color;
    }
    return '#58a6ff';
  }

  function getNoteTopicCSS(note) {
    const combined = `${note.title || ''} ${(note.tags || []).join(' ')}`.toLowerCase();
    for (const [keyword, theme] of Object.entries(TOPIC_THEMES)) {
      if (combined.includes(keyword)) return theme.css;
    }
    return 'custom';
  }


  /* ══════════════════════════════════════════════════════════
     AUTOCORRECT ENGINE
     ══════════════════════════════════════════════════════════ */

  function autoCorrectWord(word) {
    if (!state.settings.autoCorrect) return word;
    const lower = word.toLowerCase();
    if (AUTOCORRECT_DICT[lower]) {
      // Preserve original capitalization pattern
      const corrected = AUTOCORRECT_DICT[lower];
      if (word[0] === word[0].toUpperCase()) {
        return corrected.charAt(0).toUpperCase() + corrected.slice(1);
      }
      return corrected;
    }
    return word;
  }

  /**
   * Process autocorrect on the current contenteditable
   * Called when user types space or enter
   */
  function processAutoCorrect(editorEl) {
    if (!state.settings.autoCorrect || state.shiftHeld) return;

    const sel = window.getSelection();
    if (!sel.rangeCount || !sel.isCollapsed) return;

    const node = sel.anchorNode;
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    if (!editorEl.contains(node)) return;

    const text = node.textContent;
    const cursorPos = sel.anchorOffset;

    // Find the last word before cursor
    const beforeCursor = text.substring(0, cursorPos);
    const match = beforeCursor.match(/(\S+)\s?$/);
    if (!match) return;

    const word = match[1];
    // Don't correct single characters or very short
    if (word.length < 3) return;

    // Remove trailing punctuation for lookup
    const cleanWord = word.replace(/[.,;:!?]+$/, '');
    const corrected = autoCorrectWord(cleanWord);

    if (corrected !== cleanWord) {
      const wordStart = match.index;
      const punctuation = word.slice(cleanWord.length);

      // Replace in text node
      const before = text.substring(0, wordStart);
      const after = text.substring(wordStart + word.length);
      node.textContent = before + corrected + punctuation + after;

      // Restore cursor position
      const newPos = wordStart + corrected.length + punctuation.length;
      const range = document.createRange();
      range.setStart(node, Math.min(newPos, node.textContent.length));
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  function createAutoCorrectIndicator() {
    let el = document.getElementById('autocorrect-indicator');
    if (!el) {
      el = document.createElement('div');
      el.id = 'autocorrect-indicator';
      el.className = 'autocorrect-indicator';
      document.body.appendChild(el);
    }
    updateAutoCorrectIndicator();
    return el;
  }

  function updateAutoCorrectIndicator() {
    const el = document.getElementById('autocorrect-indicator');
    if (!el) return;
    if (state.settings.autoCorrect) {
      el.className = 'autocorrect-indicator autocorrect-indicator--on';
      el.textContent = '✓ AutoCorrect ON';
    } else {
      el.className = 'autocorrect-indicator autocorrect-indicator--off';
      el.textContent = '✕ AutoCorrect OFF';
    }
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 500);
  }

  function toggleAutoCorrect() {
    state.settings.autoCorrect = !state.settings.autoCorrect;
    saveSettings();
    updateAutoCorrectIndicator();
    showToast(`AutoCorrect ${state.settings.autoCorrect ? 'ON' : 'OFF'}`, 'info');
  }


  /* ══════════════════════════════════════════════════════════
     COLOR PALETTE BAR
     ══════════════════════════════════════════════════════════ */

  function createColorPaletteBar() {
    let bar = document.getElementById('color-palette-bar');
    if (bar) return bar;

    bar = document.createElement('div');
    bar.id = 'color-palette-bar';
    bar.className = 'color-palette-bar';

    for (const [num, info] of Object.entries(SHORTCUT_COLORS)) {
      const swatch = document.createElement('div');
      swatch.className = 'color-palette-bar__swatch';
      swatch.style.background = info.color;
      swatch.dataset.key = num;
      swatch.title = `Ctrl+${num}: ${info.name}`;
      swatch.addEventListener('click', () => applyTextColor(parseInt(num)));
      bar.appendChild(swatch);
    }

    document.body.appendChild(bar);
    return bar;
  }

  function showColorPalette() {
    const bar = document.getElementById('color-palette-bar');
    if (bar) bar.classList.add('visible');
  }

  function hideColorPalette() {
    const bar = document.getElementById('color-palette-bar');
    if (bar) bar.classList.remove('visible');
  }


  /* ══════════════════════════════════════════════════════════
     SHORTCUTS LEGEND
     ══════════════════════════════════════════════════════════ */

  function createShortcutsLegend() {
    let el = document.getElementById('shortcuts-legend');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'shortcuts-legend';
    el.className = 'shortcuts-legend';

    el.innerHTML = `
      <div class="shortcuts-legend__title">⌨️ Keyboard Shortcuts</div>

      <div class="shortcuts-legend__group">
        <div class="shortcuts-legend__group-title">Text Colors</div>
        ${Object.entries(SHORTCUT_COLORS).map(([n, c]) => `
          <div class="shortcuts-legend__item">
            <span style="color:${c.color}">■ ${c.name}</span>
            <span class="shortcuts-legend__keys">
              <span class="key-badge">Ctrl</span><span class="key-badge">${n}</span>
            </span>
          </div>
        `).join('')}
      </div>

      <div class="shortcuts-legend__group">
        <div class="shortcuts-legend__group-title">Headings (Shift + Number)</div>
        <div class="shortcuts-legend__item"><span>Heading 1</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">1</span></span></div>
        <div class="shortcuts-legend__item"><span>Heading 2</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">2</span></span></div>
        <div class="shortcuts-legend__item"><span>Heading 3</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">3</span></span></div>
        <div class="shortcuts-legend__item"><span>Heading 4</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">4</span></span></div>
        <div class="shortcuts-legend__item"><span>Heading 5</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">5</span></span></div>
        <div class="shortcuts-legend__item"><span>Normal text</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Shift</span><span class="key-badge">6</span></span></div>
      </div>

      <div class="shortcuts-legend__group">
        <div class="shortcuts-legend__group-title">Formatting</div>
        <div class="shortcuts-legend__item"><span>Bold</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">B</span></span></div>
        <div class="shortcuts-legend__item"><span>Italic</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">I</span></span></div>
        <div class="shortcuts-legend__item"><span>Underline</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">U</span></span></div>
        <div class="shortcuts-legend__item"><span>Save</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">S</span></span></div>
      </div>

      <div class="shortcuts-legend__group">
        <div class="shortcuts-legend__group-title">Tools</div>
        <div class="shortcuts-legend__item"><span>Toggle AutoCorrect</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">.</span></span></div>
        <div class="shortcuts-legend__item"><span>Show Shortcuts</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">/</span></span></div>
        <div class="shortcuts-legend__item"><span>New Note</span>
          <span class="shortcuts-legend__keys"><span class="key-badge">Ctrl</span><span class="key-badge">N</span></span></div>
      </div>
    `;

    document.body.appendChild(el);
    return el;
  }

  function toggleShortcutsLegend() {
    const el = document.getElementById('shortcuts-legend');
    if (el) el.classList.toggle('visible');
  }


  /* ══════════════════════════════════════════════════════════
     NAVIGATION
     ══════════════════════════════════════════════════════════ */

  function navigateTo(sectionName) {
    const panelMap = {
      'all-notes': 'all-notes',
      'daily-log': 'daily-log',
      'methodology-docs': 'methodology-docs',
      'weaknesses-strengths': 'weaknesses-strengths',
      'curiosity-parking-lot': 'curiosity-parking-lot',
      'search': 'search',
      'export': 'export'
    };
    const panelName = panelMap[sectionName];
    if (!panelName) return;

    stopAutoSave();
    state.editorDirty = false;

    document.querySelectorAll('[data-section-panel]').forEach(el => {
      el.hidden = true;
      el.classList.remove('content-section--active');
    });

    const target = document.querySelector(`[data-section-panel="${panelName}"]`);
    if (target) { target.hidden = false; target.classList.add('content-section--active'); }

    document.querySelectorAll('[data-nav="section-link"]').forEach(link => {
      link.classList.remove('sidebar__nav-link--active');
      link.removeAttribute('aria-current');
    });
    const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeLink) { activeLink.classList.add('sidebar__nav-link--active'); activeLink.setAttribute('aria-current', 'true'); }

    const breadcrumbMap = {
      'all-notes': 'All Notes', 'daily-log': 'Daily Log',
      'methodology-docs': 'Methodology Docs', 'weaknesses-strengths': 'Weaknesses & Strengths',
      'curiosity-parking-lot': 'Curiosity Parking Lot', 'search': 'Search', 'export': 'Export'
    };
    const bc = document.getElementById('breadcrumb-current');
    if (bc) bc.textContent = breadcrumbMap[sectionName] || sectionName;

    state.currentSection = sectionName;

    switch (sectionName) {
      case 'all-notes': renderNotesList('all'); break;
      case 'daily-log': renderDailyLogList(); break;
      case 'methodology-docs': renderNotesList('methodology'); break;
      case 'curiosity-parking-lot': renderNotesList('parking-lot'); break;
      case 'weaknesses-strengths': renderWeaknessesStrengths(); break;
      case 'search':
        setTimeout(() => document.getElementById('search-input')?.focus(), 100);
        break;
      case 'export': renderExportSection(); break;
    }

    closeSidebar();
    updateSidebarCounts();
  }

  function navigateToEditor(noteId) {
    stopAutoSave();
    document.querySelectorAll('[data-section-panel]').forEach(el => {
      el.hidden = true; el.classList.remove('content-section--active');
    });
    const editor = document.querySelector('[data-section-panel="note-editor"]');
    if (editor) { editor.hidden = false; editor.classList.add('content-section--active'); }
    const bc = document.getElementById('breadcrumb-current');
    if (bc) bc.textContent = noteId ? 'Edit Note' : 'New Note';
    renderNoteEditor(noteId);
  }

  function navigateToDailyLogEditor(logId) {
    stopAutoSave();
    document.querySelectorAll('[data-section-panel]').forEach(el => {
      el.hidden = true; el.classList.remove('content-section--active');
    });
    const editor = document.querySelector('[data-section-panel="daily-log-editor"]');
    if (editor) { editor.hidden = false; editor.classList.add('content-section--active'); }
    const bc = document.getElementById('breadcrumb-current');
    if (bc) bc.textContent = logId ? 'Edit Daily Log' : 'New Daily Log';
    renderDailyLogEditor(logId);
  }


  /* ══════════════════════════════════════════════════════════
     NOTES CRUD
     ══════════════════════════════════════════════════════════ */

  function createNote(category = 'my-notes') {
    const now = new Date().toISOString();
    const note = {
      id: generateId(), title: '', content: '', category,
      tags: [], dateCreated: now, dateModified: now, linkedNoteIds: []
    };
    state.notes.unshift(note);
    saveNotes();
    return note;
  }

  function saveNote(id, updates) {
    const i = state.notes.findIndex(n => n.id === id);
    if (i === -1) return null;
    Object.assign(state.notes[i], updates, { dateModified: new Date().toISOString() });
    saveNotes();
    return state.notes[i];
  }

  async function deleteNote(id) {
    const note = state.notes.find(n => n.id === id);
    if (!note) return;
    const ok = await showModal('Delete Note', `Delete "${note.title || 'Untitled'}"? This cannot be undone.`, 'Delete');
    if (!ok) return;
    state.notes = state.notes.filter(n => n.id !== id);
    saveNotes();
    showToast('Note deleted.', 'info');
    const catMap = { 'methodology': 'methodology-docs', 'parking-lot': 'curiosity-parking-lot' };
    navigateTo(catMap[note.category] || 'all-notes');
  }

  function getAllNotes() { return [...state.notes]; }

  function getNotesByCategory(cat) {
    return cat === 'all' ? getAllNotes() : state.notes.filter(n => n.category === cat);
  }

  function searchNotes(query) {
    if (!query || query.trim().length < 2) return [];
    const q = query.toLowerCase().trim();
    return state.notes.filter(n => {
      return (n.title || '').toLowerCase().includes(q)
        || stripHtml(n.content || '').toLowerCase().includes(q)
        || (n.tags || []).some(t => t.toLowerCase().includes(q));
    });
  }

  function sortNotes(notes, sortBy) {
    const s = [...notes];
    switch (sortBy) {
      case 'newest': s.sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated)); break;
      case 'oldest': s.sort((a, b) => new Date(a.dateCreated) - new Date(b.dateCreated)); break;
      case 'alpha-asc': s.sort((a, b) => (a.title || '').localeCompare(b.title || '')); break;
      case 'alpha-desc': s.sort((a, b) => (b.title || '').localeCompare(a.title || '')); break;
      case 'last-modified': s.sort((a, b) => new Date(b.dateModified) - new Date(a.dateModified)); break;
      default: s.sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated));
    }
    return s;
  }

  function getAllTags() {
    const tags = new Set();
    state.notes.forEach(n => (n.tags || []).forEach(t => { if (t.trim()) tags.add(t.trim().toLowerCase()); }));
    return [...tags].sort();
  }


  /* ══════════════════════════════════════════════════════════
     RENDER NOTES LIST
     ══════════════════════════════════════════════════════════ */

  function renderNotesList(category = 'all') {
    let containerId, emptyId;
    switch (category) {
      case 'methodology': containerId = 'methodology-container'; break;
      case 'parking-lot': containerId = 'parking-lot-container'; break;
      default: containerId = 'notes-container';
    }

    const container = document.getElementById(containerId);
    if (!container) return;

    let notes = category === 'all' ? getAllNotes() : getNotesByCategory(category);

    if (state.currentTagFilter && state.currentTagFilter !== 'all') {
      notes = notes.filter(n => (n.tags || []).some(t => t.toLowerCase() === state.currentTagFilter.toLowerCase()));
    }

    notes = sortNotes(notes, state.currentSort);
    container.innerHTML = '';
    container.className = `notes-container notes-container--${state.currentView}`;
    container.dataset.view = state.currentView;

    if (notes.length === 0) {
      container.appendChild(createEmptyState(category));
      return;
    }

    notes.forEach(note => container.appendChild(createNoteCard(note)));
    updateTagFilterDropdown();
  }

  function createNoteCard(note) {
    const article = document.createElement('article');
    article.className = 'note-card';
    article.dataset.noteId = note.id;
    article.dataset.category = note.category;
    article.setAttribute('tabindex', '0');
    article.setAttribute('role', 'button');

    const accent = getNoteAccentColor(note);
    article.style.setProperty('--card-accent', accent);
    article.style.setProperty('--card-glow', accent.replace(')', ',0.1)').replace('rgb', 'rgba'));

    const preview = truncate(stripHtml(note.content), 100);
    const tags = (note.tags || []).slice(0, 3);
    const topics = detectTopics(`${note.title} ${(note.tags || []).join(' ')}`);
    const topicBubble = topics.length > 0 ? topics[0] : null;

    let badgeHtml = '';
    if (topicBubble) {
      badgeHtml = `<div class="investigation-badge">
        <span class="topic-bubble topic-bubble--${topicBubble.css}" style="font-size:0.65rem;padding:3px 10px 3px 8px;">
          <span class="topic-bubble__icon" style="font-size:0.75rem;">${topicBubble.icon}</span>
          <span class="topic-bubble__label">${escapeHtml(topicBubble.label)}</span>
        </span>
      </div>`;
    }

    article.innerHTML = `
      ${badgeHtml}
      <header class="note-card__header">
        <h3 class="note-card__title">${escapeHtml(note.title || 'Untitled')}</h3>
        <time class="note-card__date" datetime="${note.dateCreated}">${formatDate(note.dateCreated)}</time>
      </header>
      <p class="note-card__preview">${escapeHtml(preview) || 'No content yet…'}</p>
      <footer class="note-card__footer">
        <div class="note-card__tags">
          ${tags.map(t => `<span class="note-card__tag tag-pill" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`).join('')}
        </div>
        <span class="note-card__category">${escapeHtml(CATEGORIES[note.category] || note.category)}</span>
      </footer>
    `;

    article.addEventListener('click', (e) => {
      if (e.target.closest('.tag-pill')) {
        const tag = e.target.closest('.tag-pill').dataset.tag;
        if (tag) { filterByTag(tag); return; }
      }
      navigateToEditor(note.id);
    });
    article.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateToEditor(note.id); }
    });

    return article;
  }

  function createEmptyState(category) {
    const div = document.createElement('div');
    div.className = 'notes-empty';
    const configs = {
      'all': { icon: '📝', title: 'No investigation notes yet', text: 'Create your first note and start documenting.' },
      'methodology': { icon: '📐', title: 'No methodology docs', text: 'Document your hacking methodologies here.' },
      'parking-lot': { icon: '💡', title: 'Parking lot is empty', text: 'Park your curiosities and random questions here.' },
      'daily-log': { icon: '📅', title: 'No daily logs', text: 'Start recording your daily hacking journey.' }
    };
    const c = configs[category] || configs['all'];
    div.innerHTML = `<div class="notes-empty__icon">${c.icon}</div>
      <h3 class="notes-empty__title">${c.title}</h3>
      <p class="notes-empty__text">${c.text}</p>`;
    return div;
  }

  function filterByTag(tag) {
    state.currentTagFilter = tag;
    const sel = document.getElementById('filter-tags');
    if (sel) {
      let found = false;
      for (const o of sel.options) { if (o.value === tag) { found = true; break; } }
      if (!found) { const o = document.createElement('option'); o.value = tag; o.textContent = tag; sel.appendChild(o); }
      sel.value = tag;
    }
    if (state.currentSection === 'all-notes') renderNotesList('all');
    else if (state.currentSection === 'methodology-docs') renderNotesList('methodology');
    else if (state.currentSection === 'curiosity-parking-lot') renderNotesList('parking-lot');
    showToast(`Filtered: "${tag}"`, 'info');
  }

  function updateTagFilterDropdown() {
    const sel = document.getElementById('filter-tags');
    if (!sel) return;
    const cur = sel.value;
    const tags = getAllTags();
    sel.innerHTML = '<option value="all">All Tags</option>';
    tags.forEach(t => { const o = document.createElement('option'); o.value = t; o.textContent = t; sel.appendChild(o); });
    if (cur && tags.includes(cur)) sel.value = cur;
  }


  /* ══════════════════════════════════════════════════════════
     NOTE EDITOR
     ══════════════════════════════════════════════════════════ */

  function renderNoteEditor(noteId) {
    let note;
    if (noteId) {
      note = state.notes.find(n => n.id === noteId);
      if (!note) { showToast('Note not found.', 'error'); navigateTo('all-notes'); return; }
    } else {
      let cat = 'my-notes';
      if (state.currentSection === 'methodology-docs') cat = 'methodology';
      else if (state.currentSection === 'curiosity-parking-lot') cat = 'parking-lot';
      note = createNote(cat);
      showToast('New investigation note created!', 'success');
    }

    state.currentNoteId = note.id;

    const idField = document.getElementById('note-id');
    const titleField = document.getElementById('note-title');
    const tagsField = document.getElementById('note-tags');
    const categoryField = document.getElementById('note-category');
    const bodyField = document.getElementById('note-body');
    const wordCount = document.getElementById('note-word-count');
    const lastSaved = document.getElementById('note-last-saved');

    if (idField) idField.value = note.id;
    if (titleField) titleField.value = note.title || '';
    if (tagsField) tagsField.value = (note.tags || []).join(', ');
    if (categoryField) categoryField.value = note.category || 'my-notes';

    if (bodyField) {
      bodyField.innerHTML = note.content || '';
      // Apply handwritten font class
      if (state.settings.handwrittenFont) {
        bodyField.classList.add('handwritten-editor', 'notebook-lined');
      }
    }

    if (wordCount) wordCount.textContent = getWordCount(note.content) + ' words';
    if (lastSaved) lastSaved.textContent = note.dateModified ? 'Saved: ' + formatDateTime(note.dateModified) : 'Not saved';

    const heading = document.getElementById('note-editor-heading');
    if (heading) heading.textContent = note.title || 'New Investigation Note';

    state.editorDirty = false;
    startAutoSave();
    showColorPalette();

    if (!note.title && titleField) setTimeout(() => titleField.focus(), 150);
  }

  function saveCurrentNote() {
    if (!state.currentNoteId) return null;

    const titleField = document.getElementById('note-title');
    const tagsField = document.getElementById('note-tags');
    const categoryField = document.getElementById('note-category');
    const bodyField = document.getElementById('note-body');

    const title = titleField ? titleField.value.trim() : '';
    const tagsRaw = tagsField ? tagsField.value : '';
    const tags = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);
    const category = categoryField ? categoryField.value : 'my-notes';
    const content = bodyField ? bodyField.innerHTML : '';

    const linkedNoteIds = [];
    if (bodyField) {
      bodyField.querySelectorAll('.note-link-inline[data-note-id], .note-link[data-note-id]').forEach(l => {
        linkedNoteIds.push(l.dataset.noteId);
      });
    }

    const updated = saveNote(state.currentNoteId, { title, tags, category, content, linkedNoteIds });

    if (updated) {
      const wordCount = document.getElementById('note-word-count');
      const lastSaved = document.getElementById('note-last-saved');
      if (wordCount) wordCount.textContent = getWordCount(content) + ' words';
      if (lastSaved) lastSaved.textContent = 'Saved: ' + formatDateTime(updated.dateModified);
      state.editorDirty = false;
      updateSidebarCounts();
    }
    return updated;
  }


  /* ══════════════════════════════════════════════════════════
     AUTOSAVE
     ══════════════════════════════════════════════════════════ */

  function startAutoSave() {
    stopAutoSave();
    state.autoSaveTimer = setInterval(() => {
      if (state.editorDirty && state.currentNoteId) {
        saveCurrentNote();
        showToast('Auto-saved ✓', 'info');
      }
    }, AUTOSAVE_INTERVAL);
  }

  function stopAutoSave() {
    if (state.autoSaveTimer) { clearInterval(state.autoSaveTimer); state.autoSaveTimer = null; }
  }

  function markEditorDirty() { state.editorDirty = true; }


  /* ══════════════════════════════════════════════════════════
     FORMATTING — execCommand + Custom
     ══════════════════════════════════════════════════════════ */

  function applyFormat(command, options = {}) {
    const editor = document.getElementById('note-body');
    if (!editor) return;
    editor.focus();

    switch (command) {
      case 'bold': document.execCommand('bold', false, null); break;
      case 'italic': document.execCommand('italic', false, null); break;
      case 'underline': document.execCommand('underline', false, null); break;
      case 'heading': {
        const tag = 'H' + (options.level || '2');
        const sel = window.getSelection();
        if (sel.rangeCount > 0) {
          const parent = sel.anchorNode?.parentElement;
          document.execCommand('formatBlock', false, parent?.tagName === tag ? 'P' : tag);
        }
        break;
      }
      case 'insertUnorderedList': document.execCommand('insertUnorderedList', false, null); break;
      case 'insertOrderedList': document.execCommand('insertOrderedList', false, null); break;
      case 'codeBlock': {
        const sel = window.getSelection();
        if (sel.rangeCount > 0) {
          const range = sel.getRangeAt(0);
          const txt = range.toString();
          const pre = document.createElement('pre');
          const code = document.createElement('code');
          code.textContent = txt || '$ ';
          pre.appendChild(code);
          range.deleteContents();
          range.insertNode(pre);
          const nr = document.createRange();
          nr.setStartAfter(pre);
          nr.collapse(true);
          sel.removeAllRanges();
          sel.addRange(nr);
        }
        break;
      }
      case 'highlight': {
        const color = options.color || 'yellow';
        const sel = window.getSelection();
        if (sel.rangeCount > 0 && !sel.isCollapsed) {
          const range = sel.getRangeAt(0);
          const parent = sel.anchorNode?.parentElement;
          if (parent?.tagName === 'MARK' && parent.dataset.highlight === color) {
            while (parent.firstChild) parent.parentNode.insertBefore(parent.firstChild, parent);
            parent.remove();
          } else {
            const mark = document.createElement('mark');
            mark.dataset.highlight = color;
            mark.className = `highlight-${color}`;
            try { range.surroundContents(mark); }
            catch { const f = range.extractContents(); mark.appendChild(f); range.insertNode(mark); }
          }
        }
        break;
      }
      case 'insertHorizontalRule': document.execCommand('insertHorizontalRule', false, null); break;
      case 'linkToNote': openLinkNoteModal(); break;
    }
    markEditorDirty();
  }

  /** Apply text color via Ctrl+Number */
  function applyTextColor(num) {
    const info = SHORTCUT_COLORS[num];
    if (!info) return;

    const editor = document.getElementById('note-body');
    if (!editor) return;

    const sel = window.getSelection();
    if (!sel.rangeCount) return;

    if (num === 0) {
      // Reset color
      document.execCommand('removeFormat', false, null);
      return;
    }

    if (!sel.isCollapsed) {
      // Wrap selection in span with color class
      const range = sel.getRangeAt(0);
      const span = document.createElement('span');
      span.className = `text-color-${num}`;
      try { range.surroundContents(span); }
      catch {
        const f = range.extractContents();
        span.appendChild(f);
        range.insertNode(span);
      }
      markEditorDirty();
    }

    showToast(`Color: ${info.name}`, 'info');
  }

  /** Apply heading via Shift+Number */
  function applyHeadingShortcut(num) {
    const editor = document.getElementById('note-body');
    if (!editor) return;
    editor.focus();

    if (num >= 1 && num <= 5) {
      document.execCommand('formatBlock', false, `H${num}`);
    } else if (num === 6) {
      document.execCommand('formatBlock', false, 'P');
    }
    markEditorDirty();
  }


  /* ══════════════════════════════════════════════════════════
     LINK TO NOTE MODAL
     ══════════════════════════════════════════════════════════ */

  function openLinkNoteModal() {
    const overlay = document.getElementById('link-note-modal-overlay');
    const list = document.getElementById('link-note-list');
    const searchInput = document.getElementById('link-note-search');
    if (!overlay || !list) return;

    const sel = window.getSelection();
    let savedRange = null;
    if (sel.rangeCount > 0) savedRange = sel.getRangeAt(0).cloneRange();

    renderLinkNoteList('', list, savedRange);
    overlay.hidden = false;
    if (searchInput) { searchInput.value = ''; setTimeout(() => searchInput.focus(), 100); }
    if (searchInput) searchInput.oninput = () => renderLinkNoteList(searchInput.value, list, savedRange);
  }

  function renderLinkNoteList(query, listEl, savedRange) {
    listEl.innerHTML = '';
    let notes = state.notes.filter(n => n.id !== state.currentNoteId);
    if (query.trim()) {
      const q = query.toLowerCase();
      notes = notes.filter(n => (n.title || '').toLowerCase().includes(q));
    }
    if (notes.length === 0) {
      const li = document.createElement('li');
      li.textContent = query ? 'No matching notes.' : 'No other notes available.';
      li.style.cssText = 'color:var(--text-faint);cursor:default;';
      listEl.appendChild(li);
      return;
    }
    notes.forEach(note => {
      const li = document.createElement('li');
      const topic = detectTopics(note.title)[0];
      li.innerHTML = `${topic ? topic.icon + ' ' : ''}${escapeHtml(note.title || 'Untitled')}`;
      li.dataset.noteId = note.id;
      li.addEventListener('click', () => { insertNoteLink(note, savedRange); closeLinkNoteModal(); });
      listEl.appendChild(li);
    });
  }

  function insertNoteLink(note, savedRange) {
    const editor = document.getElementById('note-body');
    if (!editor) return;
    editor.focus();
    const sel = window.getSelection();
    sel.removeAllRanges();
    if (savedRange) sel.addRange(savedRange);

    const link = document.createElement('a');
    link.className = 'note-link-inline';
    link.href = '#';
    link.dataset.noteId = note.id;
    link.textContent = note.title || 'Untitled';
    link.title = `Go to: ${note.title || 'Untitled'}`;

    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(link);

    const space = document.createTextNode(' ');
    link.parentNode.insertBefore(space, link.nextSibling);
    const nr = document.createRange();
    nr.setStartAfter(space);
    nr.collapse(true);
    sel.removeAllRanges();
    sel.addRange(nr);
    markEditorDirty();
  }

  function closeLinkNoteModal() {
    const o = document.getElementById('link-note-modal-overlay');
    if (o) o.hidden = true;
  }

  function handleNoteLinkClick(e) {
    const link = e.target.closest('.note-link-inline[data-note-id], .note-link[data-note-id]');
    if (!link) return;
    e.preventDefault();
    if (state.editorDirty) saveCurrentNote();
    navigateToEditor(link.dataset.noteId);
  }


  /* ══════════════════════════════════════════════════════════
     DAILY LOG — ENHANCED TEMPLATE
     ══════════════════════════════════════════════════════════ */

  function createDailyLog() {
    const now = new Date().toISOString();
    const log = {
      id: generateId(), date: getTodayISO(), missionName: '',
      learned: '', surprised: '', struggled: '', hackerInsight: '',
      curious: '', confused: '', dontUnderstand: '', proudOf: '', mood: '',
      dateCreated: now, dateModified: now
    };
    state.dailyLogs.unshift(log);
    saveDailyLogs();
    return log;
  }

  function saveDailyLog(id, updates) {
    const i = state.dailyLogs.findIndex(l => l.id === id);
    if (i === -1) return null;
    Object.assign(state.dailyLogs[i], updates, { dateModified: new Date().toISOString() });
    saveDailyLogs();
    return state.dailyLogs[i];
  }

  async function deleteDailyLog(id) {
    const log = state.dailyLogs.find(l => l.id === id);
    if (!log) return;
    const ok = await showModal('Delete Daily Log', `Delete log for ${formatDate(log.date)}?`, 'Delete');
    if (!ok) return;
    state.dailyLogs = state.dailyLogs.filter(l => l.id !== id);
    saveDailyLogs();
    showToast('Daily log deleted.', 'info');
    navigateTo('daily-log');
  }

  function renderDailyLogList() {
    const container = document.getElementById('daily-log-container');
    if (!container) return;
    const sortSel = document.getElementById('sort-daily-log');
    const sortBy = sortSel ? sortSel.value : 'newest';

    let logs = [...state.dailyLogs];
    logs.sort((a, b) => sortBy === 'newest' ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date));
    container.innerHTML = '';

    if (logs.length === 0) { container.appendChild(createEmptyState('daily-log')); return; }

    logs.forEach(log => {
      const card = document.createElement('article');
      card.className = 'note-card';
      card.dataset.logId = log.id;
      card.setAttribute('tabindex', '0');
      card.style.setProperty('--card-accent', '#d29922');

      const moodEmoji = MOOD_OPTIONS.find(m => m.key === log.mood)?.emoji || '—';
      const preview = truncate(stripHtml(log.learned), 80);

      card.innerHTML = `
        <header class="note-card__header">
          <h3 class="note-card__title">${escapeHtml(log.missionName || 'Untitled Mission')}</h3>
          <time class="note-card__date">${formatDate(log.date)}</time>
        </header>
        <p class="note-card__preview">${escapeHtml(preview) || 'No learning recorded…'}</p>
        <footer class="note-card__footer">
          <div class="note-card__tags"><span class="note-card__tag tag-pill">${moodEmoji}</span></div>
          <span class="note-card__category">Daily Log</span>
        </footer>
      `;
      card.addEventListener('click', () => navigateToDailyLogEditor(log.id));
      container.appendChild(card);
    });
  }

  /**
   * Render the ENHANCED daily log editor with all special sections
   * Rebuilds the daily-log-editor section entirely
   */
  function renderDailyLogEditor(logId) {
    let log;
    if (logId) {
      log = state.dailyLogs.find(l => l.id === logId);
      if (!log) { showToast('Log not found.', 'error'); navigateTo('daily-log'); return; }
    } else {
      log = createDailyLog();
      showToast('New daily log created!', 'success');
    }

    state.currentDailyLogId = log.id;

    // Rebuild the editor content area
    const editorForm = document.getElementById('daily-log-editor-form');
    if (!editorForm) return;

    editorForm.innerHTML = '';
    editorForm.dataset.logId = log.id;

    // ── Date Field ──
    const dateSection = document.createElement('div');
    dateSection.className = 'daily-log-section';
    dateSection.style.setProperty('--section-color', '#58a6ff');
    dateSection.innerHTML = `
      <div class="daily-log-section__label">📅 Date</div>
      <input type="date" id="dl-date" value="${log.date || getTodayISO()}"
        style="font-family:'JetBrains Mono',monospace;font-size:0.9rem;padding:8px 12px;
        background:#0d1117;border:1px solid #21262d;border-radius:6px;color:#e6edf3;
        color-scheme:dark;max-width:220px;" readonly>
    `;
    editorForm.appendChild(dateSection);

    // ── Mission Name ──
    const missionSection = document.createElement('div');
    missionSection.className = 'daily-log-section';
    missionSection.style.setProperty('--section-color', '#58a6ff');
    missionSection.innerHTML = `
      <div class="daily-log-section__label">🎯 Mission Name</div>
      <input type="text" id="dl-mission" value="${escapeHtml(log.missionName || '')}"
        placeholder="What's today's hacking mission?"
        style="width:100%;font-family:'Caveat',cursive;font-size:1.3rem;padding:8px 4px;
        background:transparent;border:none;border-bottom:2px dashed rgba(88,166,255,0.2);
        color:#e6edf3;outline:none;" maxlength="200">
    `;
    editorForm.appendChild(missionSection);

    // ── All Content Sections ──
    DAILY_LOG_SECTIONS.forEach(section => {
      const div = document.createElement('div');
      div.className = 'daily-log-section';
      div.style.setProperty('--section-color', section.color);
      div.innerHTML = `
        <div class="daily-log-section__label">
          <span>${section.icon}</span> ${section.label}
        </div>
        <div class="daily-log-section__prompt">${section.prompt}</div>
        <div class="daily-log-section__editor handwritten-editor notebook-lined"
          id="dl-${section.key}"
          contenteditable="true"
          data-placeholder="${section.prompt}"
          spellcheck="true"
          role="textbox"
          aria-multiline="true"
        >${log[section.key] || ''}</div>
      `;
      editorForm.appendChild(div);
    });

    // ── Mood Rating ──
    const moodSection = document.createElement('div');
    moodSection.className = 'daily-log-section';
    moodSection.style.setProperty('--section-color', '#d29922');
    moodSection.innerHTML = `
      <div class="daily-log-section__label">⭐ Rating</div>
      <div class="mood-selector" id="dl-mood-selector">
        ${MOOD_OPTIONS.map(m => `
          <button type="button" class="mood-selector__btn ${log.mood === m.key ? 'active' : ''}"
            data-mood="${m.key}" title="${m.label}">
            ${m.emoji}
            <span class="mood-label">${m.label}</span>
          </button>
        `).join('')}
      </div>
    `;
    editorForm.appendChild(moodSection);

    // Mood click handlers
    moodSection.querySelectorAll('.mood-selector__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        moodSection.querySelectorAll('.mood-selector__btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // ── Actions ──
    const actions = document.createElement('div');
    actions.className = 'daily-log-editor__actions';
    actions.style.marginTop = '20px';
    actions.innerHTML = `
      <button type="button" class="daily-log-editor__btn daily-log-editor__btn--save" id="btn-save-dl">💾 Save Log</button>
      <button type="button" class="daily-log-editor__btn daily-log-editor__btn--delete" id="btn-delete-dl">🗑️ Delete</button>
      <button type="button" class="daily-log-editor__btn daily-log-editor__btn--cancel" id="btn-cancel-dl">← Back</button>
    `;
    editorForm.appendChild(actions);

    // Action handlers
    document.getElementById('btn-save-dl')?.addEventListener('click', saveCurrentDailyLog);
    document.getElementById('btn-delete-dl')?.addEventListener('click', () => {
      if (state.currentDailyLogId) deleteDailyLog(state.currentDailyLogId);
    });
    document.getElementById('btn-cancel-dl')?.addEventListener('click', () => navigateTo('daily-log'));

    // Autocorrect on content areas
    editorForm.querySelectorAll('[contenteditable="true"]').forEach(el => {
      el.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          setTimeout(() => processAutoCorrect(el), 0);
        }
      });
    });
  }

  function saveCurrentDailyLog() {
    if (!state.currentDailyLogId) return;

    const missionField = document.getElementById('dl-mission');
    const activeBtn = document.querySelector('#dl-mood-selector .mood-selector__btn.active');

    const updates = {
      missionName: missionField ? missionField.value.trim() : '',
      mood: activeBtn ? activeBtn.dataset.mood : ''
    };

    DAILY_LOG_SECTIONS.forEach(section => {
      const el = document.getElementById(`dl-${section.key}`);
      if (el) updates[section.key] = el.innerHTML;
    });

    const saved = saveDailyLog(state.currentDailyLogId, updates);
    if (saved) {
      showToast('Daily log saved! ✓', 'success');
      updateSidebarCounts();
    }
  }


  /* ══════════════════════════════════════════════════════════
     WEAKNESSES & STRENGTHS
     ══════════════════════════════════════════════════════════ */

  function renderWeaknessesStrengths() {
    renderWSList('weaknesses');
    renderWSList('strengths');
  }

  function renderWSList(type) {
    const listEl = document.getElementById(`${type}-list`);
    if (!listEl) return;
    const items = type === 'weaknesses' ? state.weaknesses : state.strengths;
    listEl.innerHTML = '';

    if (items.length === 0) {
      const li = document.createElement('li');
      li.className = 'ws-column__empty';
      li.textContent = `No ${type} listed yet. Click "Add" to start.`;
      listEl.appendChild(li);
      return;
    }

    items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'ws-item';
      li.dataset.wsItemId = item.id;
      li.dataset.resolved = String(!!item.resolved);
      li.innerHTML = `
        <label class="ws-item__label">
          <input type="checkbox" class="ws-item__checkbox" ${item.resolved ? 'checked' : ''}>
          <span class="ws-item__text">${escapeHtml(item.text)}</span>
        </label>
        <button class="ws-item__delete-btn" aria-label="Delete">&times;</button>
      `;

      li.querySelector('.ws-item__checkbox').addEventListener('change', function () {
        item.resolved = this.checked;
        li.dataset.resolved = String(this.checked);
        if (type === 'weaknesses') saveWeaknesses(); else saveStrengths();
      });

      li.querySelector('.ws-item__delete-btn').addEventListener('click', async () => {
        const ok = await showModal('Delete', `Delete "${truncate(item.text, 40)}"?`, 'Delete');
        if (!ok) return;
        if (type === 'weaknesses') {
          state.weaknesses = state.weaknesses.filter(w => w.id !== item.id);
          saveWeaknesses();
        } else {
          state.strengths = state.strengths.filter(s => s.id !== item.id);
          saveStrengths();
        }
        renderWSList(type);
        showToast('Item deleted.', 'info');
      });

      listEl.appendChild(li);
    });
  }

  function addWSItem(type, text) {
    if (!text.trim()) return;
    const item = { id: generateId(), text: text.trim(), resolved: false, dateAdded: new Date().toISOString() };
    if (type === 'weaknesses') { state.weaknesses.push(item); saveWeaknesses(); }
    else { state.strengths.push(item); saveStrengths(); }
    renderWSList(type);
    showToast(`${type === 'weaknesses' ? 'Weakness' : 'Strength'} added!`, 'success');
  }


  /* ══════════════════════════════════════════════════════════
     PROGRESS TRACKER
     ══════════════════════════════════════════════════════════ */

  function updateStreak() {
    const today = getTodayISO();
    const last = state.progress.lastActiveDate;
    if (!last) { state.progress.streak = 1; }
    else if (last === today) { /* same day */ }
    else {
      const diff = Math.floor((new Date(today) - new Date(last)) / 86400000);
      state.progress.streak = diff === 1 ? state.progress.streak + 1 : 1;
    }
    state.progress.lastActiveDate = today;
    saveProgress();
  }

  function renderProgressTracker() {
    const day = Math.min(Math.max(state.progress.currentDay || 1, 1), MAX_DAYS);
    const streak = state.progress.streak || 0;
    const pct = ((day / MAX_DAYS) * 100).toFixed(1);

    const dayEl = document.getElementById('current-day-number');
    const streakEl = document.getElementById('streak-count');
    const barFill = document.getElementById('progress-bar-fill');
    const pctEl = document.getElementById('progress-percentage');
    const barC = document.querySelector('.progress-tracker__bar-container');

    if (dayEl) { dayEl.textContent = day; dayEl.dataset.value = day; }
    if (streakEl) { streakEl.textContent = streak; streakEl.dataset.value = streak; }
    if (barFill) barFill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (barC) barC.setAttribute('aria-valuenow', day);
  }

  function initProgressDayEditor() {
    const dayEl = document.getElementById('progress-day');
    if (!dayEl) return;
    dayEl.style.cursor = 'pointer';
    dayEl.title = 'Click to set day';

    dayEl.addEventListener('click', () => {
      const cur = state.progress.currentDay || 1;
      const input = document.createElement('input');
      input.type = 'number'; input.min = '1'; input.max = String(MAX_DAYS);
      input.value = cur;
      input.style.cssText = 'width:50px;font-size:0.75rem;padding:2px 4px;background:#0d1117;color:#e6edf3;border:1px solid #58a6ff;border-radius:4px;text-align:center;';

      const container = dayEl.parentElement;
      dayEl.style.display = 'none';
      container.insertBefore(input, dayEl.nextSibling);
      input.focus(); input.select();

      const confirm = () => {
        let v = parseInt(input.value, 10);
        if (isNaN(v) || v < 1) v = 1;
        if (v > MAX_DAYS) v = MAX_DAYS;
        state.progress.currentDay = v;
        saveProgress(); renderProgressTracker();
        input.remove(); dayEl.style.display = '';
        showToast(`Day set to ${v}`, 'info');
      };

      input.addEventListener('blur', confirm);
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); confirm(); }
        if (e.key === 'Escape') { input.remove(); dayEl.style.display = ''; }
      });
    });
  }


  /* ══════════════════════════════════════════════════════════
     SEARCH
     ══════════════════════════════════════════════════════════ */

  function handleSearch(query) {
    const container = document.getElementById('search-results-container');
    const resultCount = document.getElementById('search-result-count');
    const countNum = document.getElementById('search-count-number');
    const hint = document.getElementById('search-hint');
    const clearBtn = document.getElementById('search-clear-btn');

    if (!container) return;
    if (clearBtn) clearBtn.hidden = !query;

    if (!query || query.trim().length < 2) {
      container.innerHTML = '';
      if (resultCount) resultCount.hidden = true;
      if (hint) hint.hidden = false;
      return;
    }
    if (hint) hint.hidden = true;

    const results = searchNotes(query);
    container.innerHTML = '';
    if (resultCount) { resultCount.hidden = false; if (countNum) countNum.textContent = results.length; }

    if (results.length === 0) {
      const e = document.createElement('div');
      e.className = 'notes-empty';
      e.innerHTML = `<div class="notes-empty__icon">🔍</div>
        <h3 class="notes-empty__title">No results found</h3>
        <p class="notes-empty__text">Try different keywords.</p>`;
      container.appendChild(e);
      return;
    }

    const q = query.toLowerCase().trim();
    results.forEach(note => {
      const card = document.createElement('article');
      card.className = 'note-card';
      card.dataset.noteId = note.id;
      card.setAttribute('tabindex', '0');
      const accent = getNoteAccentColor(note);
      card.style.setProperty('--card-accent', accent);

      card.innerHTML = `
        <header class="note-card__header">
          <h3 class="note-card__title">${highlightTerm(note.title || 'Untitled', q)}</h3>
          <time class="note-card__date">${formatDate(note.dateCreated)}</time>
        </header>
        <p class="note-card__preview">${highlightTerm(truncate(stripHtml(note.content), 150), q)}</p>
        <footer class="note-card__footer">
          <div class="note-card__tags">
            ${(note.tags || []).slice(0, 3).map(t =>
        `<span class="note-card__tag tag-pill" data-tag="${escapeHtml(t)}">${highlightTerm(t, q)}</span>`
      ).join('')}
          </div>
          <span class="note-card__category">${escapeHtml(CATEGORIES[note.category] || '')}</span>
        </footer>
      `;
      card.addEventListener('click', (e) => {
        if (e.target.closest('.tag-pill')) { filterByTag(e.target.closest('.tag-pill').dataset.tag); return; }
        navigateToEditor(note.id);
      });
      container.appendChild(card);
    });
  }

  function highlightTerm(text, term) {
    if (!text || !term) return escapeHtml(text);
    const escaped = escapeHtml(text);
    const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return escaped.replace(re, '<mark class="highlight-yellow">$1</mark>');
  }


  /* ══════════════════════════════════════════════════════════
     EXPORT
     ══════════════════════════════════════════════════════════ */

  function exportAllJSON() {
    const data = {
      exportDate: new Date().toISOString(), version: '1.0',
      notes: state.notes, dailyLogs: state.dailyLogs,
      weaknesses: state.weaknesses, strengths: state.strengths, progress: state.progress
    };
    downloadFile(JSON.stringify(data, null, 2), 'learn-export.json', 'application/json');
    showToast('Exported all as JSON!', 'success');
  }

  function exportAllMarkdown() {
    let md = `# Hacker's Knowledge Base Export\n> ${formatDateTime(new Date().toISOString())}\n\n---\n\n`;

    if (state.notes.length > 0) {
      md += `## Investigation Notes\n\n`;
      state.notes.forEach(n => { md += noteToMd(n) + '\n---\n\n'; });
    }
    if (state.dailyLogs.length > 0) {
      md += `## Daily Logs\n\n`;
      state.dailyLogs.forEach(l => { md += logToMd(l) + '\n---\n\n'; });
    }
    if (state.weaknesses.length > 0 || state.strengths.length > 0) {
      md += `## Weaknesses & Strengths\n\n`;
      if (state.weaknesses.length) { md += `### Weaknesses\n${state.weaknesses.map(w => `- [${w.resolved ? 'x' : ' '}] ${w.text}`).join('\n')}\n\n`; }
      if (state.strengths.length) { md += `### Strengths\n${state.strengths.map(s => `- [${s.resolved ? 'x' : ' '}] ${s.text}`).join('\n')}\n\n`; }
    }

    downloadFile(md, 'learn-export.md', 'text/markdown');
    showToast('Exported all as Markdown!', 'success');
  }

  function htmlToMd(html) {
    if (!html) return '';
    let md = html;
    md = md.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
    md = md.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
    md = md.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');
    md = md.replace(/<h4[^>]*>(.*?)<\/h4>/gi, '#### $1\n\n');
    md = md.replace(/<h5[^>]*>(.*?)<\/h5>/gi, '##### $1\n\n');
    md = md.replace(/<(strong|b)>(.*?)<\/\1>/gi, '**$2**');
    md = md.replace(/<(em|i)>(.*?)<\/\1>/gi, '*$2*');
    md = md.replace(/<u>(.*?)<\/u>/gi, '_$1_');
    md = md.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, '```\n$1\n```\n\n');
    md = md.replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`');
    md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');
    md = md.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (m, c) => c.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n') + '\n');
    md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (m, c) => { let n = 0; return c.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (m, t) => `${++n}. ${t.trim()}\n`) + '\n'; });
    md = md.replace(/<hr\s*\/?>/gi, '\n---\n\n');
    md = md.replace(/<mark[^>]*>(.*?)<\/mark>/gi, '==$1==');
    md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (m, c) => c.split('\n').map(l => '> ' + l).join('\n') + '\n\n');
    md = md.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');
    md = md.replace(/<br\s*\/?>/gi, '\n');
    md = md.replace(/<div[^>]*>(.*?)<\/div>/gi, '$1\n');
    md = md.replace(/<[^>]+>/g, '');
    md = md.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
    return md.replace(/\n{3,}/g, '\n\n').trim();
  }

  function noteToMd(n) {
    let md = `# ${n.title || 'Untitled'}\n\n`;
    md += `**Category:** ${CATEGORIES[n.category] || n.category}\n`;
    md += `**Tags:** ${(n.tags || []).join(', ') || 'none'}\n`;
    md += `**Created:** ${formatDateTime(n.dateCreated)}\n\n`;
    md += htmlToMd(n.content);
    return md;
  }

  function logToMd(l) {
    let md = `# Daily Log — ${formatDate(l.date)}\n\n`;
    md += `**Mission:** ${l.missionName || '—'}\n`;
    md += `**Mood:** ${MOOD_OPTIONS.find(m => m.key === l.mood)?.emoji || '—'}\n\n`;
    DAILY_LOG_SECTIONS.forEach(s => {
      if (l[s.key]) md += `## ${s.label}\n${htmlToMd(l[s.key])}\n\n`;
    });
    return md;
  }

  function exportSingleNote(id, format = 'json') {
    const note = state.notes.find(n => n.id === id);
    if (!note) { showToast('Note not found.', 'error'); return; }
    const name = (note.title || 'untitled').replace(/[^a-z0-9]/gi, '-').toLowerCase().substring(0, 50);
    if (format === 'json') downloadFile(JSON.stringify(note, null, 2), `${name}.json`, 'application/json');
    else downloadFile(noteToMd(note), `${name}.md`, 'text/markdown');
    showToast(`Exported "${note.title || 'Untitled'}"!`, 'success');
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = JSON.parse(e.target.result);
        const ok = await showModal('Import Data', 'Merge imported data with existing? Duplicates will be skipped.', 'Import');
        if (!ok) return;

        const merge = (arr, key) => {
          const existing = new Set((state[key] || []).map(x => x.id));
          (arr || []).forEach(x => { if (!existing.has(x.id)) state[key].push(x); });
        };

        merge(data.notes, 'notes'); saveNotes();
        merge(data.dailyLogs, 'dailyLogs'); saveDailyLogs();
        merge(data.weaknesses, 'weaknesses'); saveWeaknesses();
        merge(data.strengths, 'strengths'); saveStrengths();

        if (data.progress?.currentDay > state.progress.currentDay) {
          state.progress.currentDay = data.progress.currentDay;
          saveProgress();
        }

        showToast('Data imported!', 'success');
        updateSidebarCounts(); renderProgressTracker();
        navigateTo(state.currentSection);
      } catch { showToast('Invalid JSON file.', 'error'); }
    };
    reader.readAsText(file);
  }

  function renderExportSection() {
    const sel = document.getElementById('export-note-select');
    if (!sel) return;
    sel.innerHTML = '<option value="">— Choose a note —</option>';
    state.notes.forEach(n => { const o = document.createElement('option'); o.value = n.id; o.textContent = n.title || 'Untitled'; sel.appendChild(o); });

    const jb = document.querySelector('[data-action="export-individual-json"]');
    const mb = document.querySelector('[data-action="export-individual-markdown"]');
    const update = () => { const h = !!sel.value; if (jb) jb.disabled = !h; if (mb) mb.disabled = !h; };
    sel.addEventListener('change', update);
    update();
  }


  /* ══════════════════════════════════════════════════════════
     SIDEBAR
     ══════════════════════════════════════════════════════════ */

  function updateSidebarCounts() {
    const e = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    e('count-all-notes', state.notes.length);
    e('count-daily-log', state.dailyLogs.length);
    e('count-methodology', getNotesByCategory('methodology').length);
    e('count-parking-lot', getNotesByCategory('parking-lot').length);
  }

  function openSidebar() {
    const s = document.getElementById('sidebar');
    const o = document.getElementById('sidebar-overlay');
    const h = document.getElementById('hamburger-btn');
    if (s) s.dataset.state = 'open';
    if (o) { o.classList.add('active'); o.setAttribute('aria-hidden', 'false'); }
    if (h) h.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    const s = document.getElementById('sidebar');
    const o = document.getElementById('sidebar-overlay');
    const h = document.getElementById('hamburger-btn');
    if (s) s.dataset.state = 'closed';
    if (o) { o.classList.remove('active'); o.setAttribute('aria-hidden', 'true'); }
    if (h) h.setAttribute('aria-expanded', 'false');
  }

  function toggleSidebar() {
    const s = document.getElementById('sidebar');
    s && s.dataset.state === 'open' ? closeSidebar() : openSidebar();
  }


  /* ══════════════════════════════════════════════════════════
     KEYBOARD SHORTCUTS ENGINE
     ══════════════════════════════════════════════════════════ */

  function initKeyboardShortcuts() {

    // Track shift state for autocorrect suppression
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Shift') state.shiftHeld = true;
      if (e.key === 'Control' || e.key === 'Meta') state.ctrlHeld = true;
    });

    document.addEventListener('keyup', (e) => {
      if (e.key === 'Shift') state.shiftHeld = false;
      if (e.key === 'Control' || e.key === 'Meta') state.ctrlHeld = false;
    });

    document.addEventListener('keydown', (e) => {
      const isEditor = isInContentEditable();
      const ctrl = e.ctrlKey || e.metaKey;

      // ── Ctrl+S: Save ──
      if (ctrl && e.key === 's') {
        e.preventDefault();
        if (state.currentNoteId) { saveCurrentNote(); showToast('Saved ✓', 'success'); }
        else if (state.currentDailyLogId) saveCurrentDailyLog();
        return;
      }

      // ── Ctrl+N: New note ──
      if (ctrl && e.key === 'n' && !isEditor) {
        e.preventDefault();
        navigateToEditor(null);
        return;
      }

      // ── Ctrl+/: Toggle shortcuts legend ──
      if (ctrl && e.key === '/') {
        e.preventDefault();
        toggleShortcutsLegend();
        return;
      }

      // ── Ctrl+.: Toggle autocorrect ──
      if (ctrl && e.key === '.') {
        e.preventDefault();
        toggleAutoCorrect();
        return;
      }

      // ── Ctrl+Number (1-9, 0): Apply text color ──
      if (ctrl && !e.shiftKey && isEditor) {
        const num = parseInt(e.key, 10);
        if (!isNaN(num) && num >= 0 && num <= 9) {
          e.preventDefault();
          applyTextColor(num);
          return;
        }
      }

      // ── Shift+Number (1-6): Headings ──
      // Note: Shift+number normally produces symbols, so we check
      // the actual key code
      if (e.shiftKey && !ctrl && isEditor) {
        const shiftNumMap = {
          '!': 1, '@': 2, '#': 3, '$': 4, '%': 5, '^': 6
        };
        if (shiftNumMap[e.key] !== undefined) {
          e.preventDefault();
          applyHeadingShortcut(shiftNumMap[e.key]);
          return;
        }
      }

      // ── Escape: Close modals/palettes ──
      if (e.key === 'Escape') {
        const lm = document.getElementById('link-note-modal-overlay');
        const cm = document.getElementById('modal-overlay');
        const sl = document.getElementById('shortcuts-legend');

        if (lm && !lm.hidden) closeLinkNoteModal();
        else if (cm && !cm.hidden) closeModal(false);
        else if (sl && sl.classList.contains('visible')) sl.classList.remove('visible');
      }
    });
  }

  function isInContentEditable() {
    const a = document.activeElement;
    if (!a) return false;
    return a.isContentEditable || a.id === 'note-body' ||
      a.closest?.('.daily-log-section__editor') !== null;
  }

  function isInEditor() {
    const a = document.activeElement;
    if (!a) return false;
    return a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT' || a.isContentEditable;
  }


  /* ══════════════════════════════════════════════════════════
     EVENT LISTENERS INITIALIZATION
     ══════════════════════════════════════════════════════════ */

  function initEventListeners() {

    // ── Sidebar Nav ──
    document.querySelectorAll('[data-nav="section-link"]').forEach(link => {
      link.addEventListener('click', () => { const s = link.dataset.section; if (s) navigateTo(s); });
    });

    // ── Mobile ──
    document.getElementById('hamburger-btn')?.addEventListener('click', toggleSidebar);
    document.querySelectorAll('[data-action="close-sidebar"]').forEach(el => el.addEventListener('click', closeSidebar));

    // ── Breadcrumb ──
    document.querySelector('[data-breadcrumb="home"]')?.addEventListener('click', e => { e.preventDefault(); navigateTo('all-notes'); });

    // ── Create Note Buttons ──
    document.querySelector('[data-action="create-note"]')?.addEventListener('click', () => navigateToEditor(null));
    document.querySelector('[data-action="create-methodology-note"]')?.addEventListener('click', () => { state.currentSection = 'methodology-docs'; navigateToEditor(null); });
    document.querySelector('[data-action="create-parking-lot-note"]')?.addEventListener('click', () => { state.currentSection = 'curiosity-parking-lot'; navigateToEditor(null); });

    // ── Sort ──
    document.getElementById('sort-select')?.addEventListener('change', function () { state.currentSort = this.value; renderNotesList('all'); });
    document.getElementById('filter-tags')?.addEventListener('change', function () { state.currentTagFilter = this.value; renderNotesList('all'); });

    // ── View Toggle ──
    document.querySelectorAll('[data-action="view-toggle"]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentView = btn.dataset.view;
        document.querySelectorAll('[data-action="view-toggle"]').forEach(b => { b.classList.remove('toolbar__view-btn--active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('toolbar__view-btn--active'); btn.setAttribute('aria-pressed', 'true');
        renderNotesList('all');
      });
    });

    document.querySelectorAll('[data-action="view-toggle-methodology"]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentView = btn.dataset.view;
        document.querySelectorAll('[data-action="view-toggle-methodology"]').forEach(b => { b.classList.remove('toolbar__view-btn--active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('toolbar__view-btn--active'); btn.setAttribute('aria-pressed', 'true');
        renderNotesList('methodology');
      });
    });

    document.querySelectorAll('[data-action="view-toggle-parking"]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentView = btn.dataset.view;
        document.querySelectorAll('[data-action="view-toggle-parking"]').forEach(b => { b.classList.remove('toolbar__view-btn--active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('toolbar__view-btn--active'); btn.setAttribute('aria-pressed', 'true');
        renderNotesList('parking-lot');
      });
    });

    // ── Note Editor ──
    initEditorEvents();

    // ── Daily Log original buttons (fallback) ──
    document.querySelector('[data-action="create-daily-log"]')?.addEventListener('click', () => navigateToDailyLogEditor(null));
    document.getElementById('sort-daily-log')?.addEventListener('change', renderDailyLogList);

    // ── Original daily log buttons (from HTML, as fallback) ──
    document.getElementById('btn-save-daily-log')?.addEventListener('click', saveCurrentDailyLog);
    document.getElementById('btn-delete-daily-log')?.addEventListener('click', () => { if (state.currentDailyLogId) deleteDailyLog(state.currentDailyLogId); });
    document.getElementById('btn-cancel-daily-log')?.addEventListener('click', () => navigateTo('daily-log'));

    // ── Original mood buttons (from HTML, fallback) ──
    document.querySelectorAll('[data-action="select-mood"]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-action="select-mood"]').forEach(b => b.classList.remove('daily-log-editor__mood-btn--selected', 'selected'));
        btn.classList.add('daily-log-editor__mood-btn--selected', 'selected');
        const mc = document.getElementById('mood-buttons');
        if (mc) mc.dataset.selected = btn.dataset.mood;
      });
    });

    // ── Weaknesses & Strengths ──
    initWSEvents();

    // ── Search ──
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.addEventListener('input', debounce(() => handleSearch(searchInput.value), SEARCH_DEBOUNCE));
    document.getElementById('search-clear-btn')?.addEventListener('click', () => {
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      handleSearch('');
    });

    // ── Export ──
    document.querySelector('[data-action="export-json-all"]')?.addEventListener('click', exportAllJSON);
    document.querySelector('[data-action="export-markdown-all"]')?.addEventListener('click', exportAllMarkdown);
    document.querySelector('[data-action="export-individual-json"]')?.addEventListener('click', () => {
      const s = document.getElementById('export-note-select');
      if (s?.value) exportSingleNote(s.value, 'json');
    });
    document.querySelector('[data-action="export-individual-markdown"]')?.addEventListener('click', () => {
      const s = document.getElementById('export-note-select');
      if (s?.value) exportSingleNote(s.value, 'markdown');
    });
    document.getElementById('import-file')?.addEventListener('change', e => { if (e.target.files[0]) importJSON(e.target.files[0]); e.target.value = ''; });

    // ── Modal ──
    document.querySelector('[data-action="modal-confirm"]')?.addEventListener('click', () => closeModal(true));
    document.querySelector('[data-action="modal-cancel"]')?.addEventListener('click', () => closeModal(false));
    document.querySelector('#modal-overlay [data-action="modal-close"]')?.addEventListener('click', () => closeModal(false));
    document.getElementById('modal-overlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(false); });
    document.querySelectorAll('[data-action="link-note-modal-close"]').forEach(el => el.addEventListener('click', closeLinkNoteModal));
    document.getElementById('link-note-modal-overlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeLinkNoteModal(); });
  }

  function initEditorEvents() {
    // Save / Delete / Cancel
    document.getElementById('btn-save-note')?.addEventListener('click', () => { const s = saveCurrentNote(); if (s) showToast('Note saved! ✓', 'success'); });
    document.getElementById('btn-delete-note')?.addEventListener('click', () => { if (state.currentNoteId) deleteNote(state.currentNoteId); });
    document.getElementById('btn-cancel-edit')?.addEventListener('click', () => {
      stopAutoSave(); hideColorPalette();
      if (state.editorDirty) saveCurrentNote();
      const note = state.notes.find(n => n.id === state.currentNoteId);
      const catMap = { 'methodology': 'methodology-docs', 'parking-lot': 'curiosity-parking-lot' };
      navigateTo(note ? (catMap[note.category] || 'all-notes') : 'all-notes');
    });

    // Dirty tracking
    document.getElementById('note-title')?.addEventListener('input', markEditorDirty);
    document.getElementById('note-tags')?.addEventListener('input', markEditorDirty);
    document.getElementById('note-category')?.addEventListener('change', markEditorDirty);

    const body = document.getElementById('note-body');
    if (body) {
      body.addEventListener('input', () => {
        markEditorDirty();
        const wc = document.getElementById('note-word-count');
        if (wc) wc.textContent = getWordCount(body.innerHTML) + ' words';
      });

      // AutoCorrect on space/enter
      body.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          setTimeout(() => processAutoCorrect(body), 0);
        }
      });

      // Note link clicks
      body.addEventListener('click', handleNoteLinkClick);

      // Apply handwritten class
      body.classList.add('handwritten-editor', 'notebook-lined');
    }

    // Formatting toolbar
    document.querySelectorAll('.formatting-toolbar__btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const cmd = btn.dataset.command;
        if (!cmd) return;
        const opts = {};
        if (btn.dataset.level) opts.level = btn.dataset.level;
        if (btn.dataset.color) opts.color = btn.dataset.color;
        applyFormat(cmd, opts);
      });
    });
  }

  function initWSEvents() {
    const setup = (type) => {
      const addBtn = document.querySelector(`[data-action="add-${type === 'weaknesses' ? 'weakness' : 'strength'}"]`);
      const inputRow = document.getElementById(`${type === 'weaknesses' ? 'weakness' : 'strength'}-input-row`);
      const input = document.getElementById(`${type === 'weaknesses' ? 'weakness' : 'strength'}-input`);

      if (!addBtn || !inputRow || !input) return;

      addBtn.addEventListener('click', () => { inputRow.hidden = false; input.value = ''; input.focus(); });

      document.querySelector(`[data-action="confirm-add-${type === 'weaknesses' ? 'weakness' : 'strength'}"]`)?.addEventListener('click', () => {
        addWSItem(type, input.value); input.value = ''; inputRow.hidden = true;
      });

      document.querySelector(`[data-action="cancel-add-${type === 'weaknesses' ? 'weakness' : 'strength'}"]`)?.addEventListener('click', () => { inputRow.hidden = true; });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); addWSItem(type, input.value); input.value = ''; inputRow.hidden = true; }
        if (e.key === 'Escape') inputRow.hidden = true;
      });
    };

    setup('weaknesses');
    setup('strengths');
  }


  /* ══════════════════════════════════════════════════════════
     INITIALIZATION
     ══════════════════════════════════════════════════════════ */

  function init() {
    try {
      // Inject notebook theme CSS
      injectNotebookTheme();

      // Load data
      loadAllData();

      // Update streak
      updateStreak();

      // Render progress
      renderProgressTracker();

      // Init events
      initEventListeners();
      initKeyboardShortcuts();
      initProgressDayEditor();

      // Create UI elements
      createAutoCorrectIndicator();
      createColorPaletteBar();
      createShortcutsLegend();

      // Update counts
      updateSidebarCounts();

      // Initial view
      navigateTo('all-notes');

      console.log(`[Learn] ✅ Hacker's Notebook initialized.`);
      console.log(`[Learn] 📊 ${state.notes.length} notes | ${state.dailyLogs.length} logs | Day ${state.progress.currentDay}/${MAX_DAYS} | 🔥 ${state.progress.streak} streak`);

    } catch (err) {
      console.error('[Learn] ❌ Init failed:', err);
      showToast('App error — check console.', 'error');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();