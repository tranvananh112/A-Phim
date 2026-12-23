/**
 * A PHIM - Auth Modal (Login / Register / Forgot Password)
 * Glassmorphic Modal ported from Super UI with GPU Sliding Segmented Tabs
 * - Dark + Warm-Cream Light Mode (incl. -webkit-autofill overrides)
 * - 16px Mobile inputs (prevents iOS Safari auto-zoom)
 * - Preserves APhim authService.login / authService.register signatures
 */
(function () {
    'use strict';

    const _currentPage = window.location.pathname.replace(/.*\//, '');
    const _isAuthPage  = _currentPage === 'login.html' || _currentPage === 'register.html';
    const DEFAULT_POSTER_URL = '/images/auth-poster-doraemon.jpg';
    const SUPPORT_TELEGRAM_URL = 'https://t.me/dautayonly';

    let _cachedEmail = '';
    let currentAuthMode = 'login';
    let _prevFocusEl = null;

    function loadSavedCredentials() {
        try {
            _cachedEmail = localStorage.getItem('ap_saved_login_email') || localStorage.getItem('cinestream_last_email') || '';
            if (localStorage.getItem('ap_saved_login_pass')) {
                localStorage.removeItem('ap_saved_login_pass');
            }
        } catch (e) {
            _cachedEmail = '';
        }
    }

    function isMobileTouchEnv() {
        try {
            if (window.innerWidth <= 768) return true;
            if (window.matchMedia && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(hover: none)').matches)) return true;
        } catch (e) {}
        return false;
    }

    function focusFirstAuthField(backdrop, mode) {
        if (!backdrop || isMobileTouchEnv()) return;
        requestAnimationFrame(() => {
            const nameInput = backdrop.querySelector('#ap-field-name');
            const emailInput = backdrop.querySelector('#ap-field-email');
            const passInput = backdrop.querySelector('#ap-field-password');
            let target = null;
            if (mode === 'register') {
                target = nameInput;
            } else if (mode === 'forgot') {
                target = emailInput;
            } else {
                target = (emailInput && emailInput.value && passInput) ? passInput : emailInput;
            }
            if (target && typeof target.focus === 'function') {
                try { target.focus({ preventScroll: true }); } catch (err) {}
            }
        });
    }

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getSpinnerHtml(label) {
        return `<span class="ap-btn-spinner-wrap"><svg class="ap-btn-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 2a10 10 0 0 1 10 10"/></svg><span>${escapeHtml(label)}</span></span>`;
    }

    function getEyeSvg(open) {
        if (open) {
            return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
            </svg>`;
        }
        return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>`;
    }

    function injectStyles() {
        if (document.getElementById('ap-auth-modal-css')) return;
        const s = document.createElement('style');
        s.id = 'ap-auth-modal-css';
        s.textContent = `
        /* ── Backdrop ── */
        #ap-auth-backdrop {
            position: fixed; inset: 0; z-index: var(--z-modal, 99999);
            background: rgba(5, 7, 14, 0.72);
            display: flex; align-items: center; justify-content: center;
            padding: 16px;
            animation: ap-modal-fadein 180ms cubic-bezier(0.16, 1, 0.3, 1);
            transition: opacity 160ms cubic-bezier(0.16, 1, 0.3, 1);
            box-sizing: border-box;
            overscroll-behavior: contain;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }
        #ap-auth-backdrop::-webkit-scrollbar { display: none; width: 0; height: 0; }
        @keyframes ap-modal-fadein {
            from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes ap-btn-spin {
            to { transform: rotate(360deg); }
        }
        .ap-btn-spinner-wrap {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        }
        .ap-btn-spinner {
            animation: ap-btn-spin 0.7s linear infinite;
            flex-shrink: 0;
        }

        /* ── Modal Card ── */
        #ap-auth-modal {
            width: 100%; max-width: 880px;
            background: rgba(18, 22, 34, 0.96) !important;
            backdrop-filter: blur(8px) saturate(140%) !important;
            -webkit-backdrop-filter: blur(8px) saturate(140%) !important;
            border-radius: 24px;
            overflow: hidden;
            display: flex;
            box-shadow: 0 25px 80px rgba(0, 0, 0, 0.72), 0 0 30px rgba(252, 213, 118, 0.1) !important;
            animation: ap-modal-slidein 200ms cubic-bezier(0.16, 1, 0.3, 1);
            transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1), opacity 160ms ease;
            position: relative;
            border: 1px solid rgba(255, 255, 255, 0.12) !important;
            box-sizing: border-box;
            transform: translate3d(0, 0, 0);
            backface-visibility: hidden;
            contain: layout style;
            font-family: inherit;
        }
        #ap-auth-modal::before {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 24px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
            pointer-events: none;
            z-index: 25;
        }
        @keyframes ap-modal-slidein {
            from { transform: translate3d(0, 14px, 0) scale(0.97); opacity: 0; }
            to   { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
        }

        /* ── Desktop Fixed Dimensions across ALL modes (0px jump) ── */
        @media (min-width: 641px) {
            #ap-auth-modal {
                width: 880px !important;
                height: 560px !important;
                max-width: 94vw !important;
                max-height: 92dvh !important;
            }
            .ap-auth-left {
                width: 380px !important;
                height: 100% !important;
            }
            .ap-auth-right {
                height: 100% !important;
                padding: 28px 36px 26px 36px !important;
                justify-content: flex-start !important;
            }
            #ap-auth-modal[data-mode="login"] .ap-auth-field,
            #ap-auth-modal[data-mode="forgot"] .ap-auth-field {
                margin-bottom: 14px !important;
            }
            #ap-auth-modal[data-mode="login"] .ap-forgot-wrap {
                margin-top: 4px !important;
                margin-bottom: 18px !important;
            }
            #ap-auth-modal[data-mode="register"] .ap-auth-field {
                margin-bottom: 11px !important;
            }
            #ap-auth-modal[data-mode="register"] .ap-auth-input {
                padding: 11px 15px !important;
            }
        }

        /* ── Desktop Left Panel (Poster Column) ── */
        .ap-auth-left {
            width: 380px; flex-shrink: 0;
            background: linear-gradient(to bottom, rgba(15, 18, 30, 0.08) 0%, rgba(15, 18, 30, 0.32) 48%, rgba(15, 18, 30, 0.84) 100%),
                        url('${DEFAULT_POSTER_URL}') center / cover no-repeat;
            display: flex; flex-direction: column;
            justify-content: flex-end; align-items: center;
            padding: 36px 28px 42px 28px;
            box-sizing: border-box;
            position: relative;
            contain: paint;
        }
        .ap-auth-brand-logo {
            position: absolute; top: 18px; left: 20px;
            display: flex; align-items: center; z-index: 2;
        }
        .ap-auth-brand-logo img {
            height: 40px; width: auto; max-width: 200px; object-fit: contain;
            filter: drop-shadow(0 3px 10px rgba(0, 0, 0, 0.75));
        }
        .ap-auth-poster-text {
            width: 100%;
            display: flex; flex-direction: column;
            align-items: center; justify-content: center;
            text-align: center;
            z-index: 2;
            padding: 0 8px;
            box-sizing: border-box;
            min-height: 116px;
        }
        .ap-auth-poster-title {
            font-family: inherit;
            font-size: 23px; font-weight: 800; color: #ffffff !important;
            line-height: 1.32; margin: 0 0 10px 0;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            text-align: center;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
        }
        .ap-auth-poster-sub {
            font-family: inherit;
            font-size: 13.5px; color: rgba(255, 255, 255, 0.92) !important;
            margin: 0; font-weight: 400; line-height: 1.48;
            text-align: center;
            max-width: 292px;
            text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
        }

        /* ── Right Panel (Form Area) ── */
        .ap-auth-right {
            flex: 1; min-width: 0; padding: 28px 30px 24px 30px;
            display: flex; flex-direction: column;
            justify-content: flex-start !important;
            position: relative;
            overflow-y: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            box-sizing: border-box;
            isolation: isolate;
            transform: translateZ(0);
            contain: paint;
        }
        .ap-auth-right::-webkit-scrollbar { display: none; width: 0; height: 0; }
        #ap-auth-form {
            display: flex;
            flex-direction: column;
            flex: 1;
            width: 100%;
            min-width: 0;
            max-width: 100%;
            box-sizing: border-box;
            margin: 0;
        }

        /* ── Top Header Row: Segmented Tabs + Close Button ── */
        .ap-auth-head-row {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 14px;
            flex-shrink: 0;
            width: 100%;
            box-sizing: border-box;
        }
        .ap-auth-close {
            position: relative;
            flex-shrink: 0;
            width: 36px; height: 36px; border-radius: 50%;
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: rgba(255, 255, 255, 0.85); cursor: pointer;
            display: flex; align-items: center; justify-content: center;
            font-size: 20px; line-height: 1;
            transition: background 0.14s, color 0.14s, transform 0.14s;
            z-index: 10; outline: none !important;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
            padding: 0;
        }
        .ap-auth-close:hover {
            background: rgba(255, 255, 255, 0.25); color: #ffffff;
            transform: rotate(90deg);
        }

        /* ── GPU Sliding Segmented Pill Tabs ── */
        .ap-auth-tabs-wrap {
            position: relative;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: rgba(0, 0, 0, 0.35);
            border-radius: 9999px;
            padding: 3px;
            margin-bottom: 0;
            border: 1px solid rgba(255, 255, 255, 0.1);
            flex: 1;
            min-width: 0;
            box-sizing: border-box;
            isolation: isolate;
        }
        .ap-tab-slider-pill {
            position: absolute;
            top: 3px;
            bottom: 3px;
            left: 3px;
            width: calc(50% - 3px);
            background: rgba(255, 255, 255, 0.22);
            border-radius: 9999px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.3);
            transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.14s ease;
            pointer-events: none;
            z-index: 1;
            transform: translate3d(0, 0, 0);
            will-change: transform;
        }
        #ap-auth-modal[data-mode="register"] .ap-tab-slider-pill {
            transform: translate3d(100%, 0, 0);
        }
        #ap-auth-modal[data-mode="forgot"] .ap-tab-slider-pill {
            opacity: 0;
        }
        .ap-auth-tab-btn {
            position: relative;
            z-index: 2;
            background: transparent !important;
            border: none !important;
            color: rgba(255, 255, 255, 0.68);
            font-size: 14px;
            font-weight: 500;
            padding: 9px 0;
            cursor: pointer;
            text-align: center;
            border-radius: 9999px;
            transition: color 0.12s ease, font-weight 0.12s ease;
            user-select: none;
            outline: none;
            font-family: inherit;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
        }
        .ap-auth-tab-btn:hover { color: #ffffff; }
        #ap-auth-modal[data-mode="login"] .ap-auth-tab-btn.tab-login,
        #ap-auth-modal[data-mode="register"] .ap-auth-tab-btn.tab-register {
            color: #ffffff !important;
            font-weight: 700 !important;
        }

        /* ── Subtitle & Gold Inline Links ── */
        .ap-auth-subtitle {
            font-size: 13.5px; color: #d1d5db;
            margin: 0 0 16px; text-align: left;
            line-height: 1.45;
            min-height: 20px;
        }
        .ap-gold-link {
            color: #fcd576 !important; font-weight: 700;
            cursor: pointer; text-decoration: none;
            transition: color 0.12s ease;
            background: none; border: none; padding: 0; font-family: inherit; font-size: inherit;
            display: inline;
            touch-action: manipulation;
        }
        .ap-gold-link:hover {
            color: #ffe18d !important;
            text-decoration: underline;
        }

        /* ── Form Inputs + Dark Autofill Fix ── */
        .ap-auth-field {
            margin-bottom: 12px; position: relative;
            contain: layout style;
        }
        .ap-auth-input {
            width: 100%; box-sizing: border-box;
            background: rgba(0, 0, 0, 0.34);
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 14px; padding: 12px 16px;
            color: #ffffff; font-size: 15px; font-family: inherit;
            outline: none !important;
            outline-offset: 0 !important;
            caret-color: #fcd576;
            -webkit-appearance: none;
            appearance: none;
            transition: border-color 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
        }
        #ap-field-password,
        #ap-field-confirm {
            padding-right: 46px !important;
        }
        #ap-auth-modal .ap-auth-input:focus,
        #ap-auth-modal .ap-auth-input:focus-visible,
        #ap-auth-modal input:not([type="checkbox"]):focus,
        #ap-auth-modal input:not([type="checkbox"]):focus-visible {
            outline: none !important;
            outline-offset: 0 !important;
            border-color: #fcd576;
            background: rgba(0, 0, 0, 0.48);
            box-shadow: 0 0 0 3px rgba(252, 213, 118, 0.16);
        }
        #ap-auth-modal button:focus-visible {
            outline: none !important;
            outline-offset: 0 !important;
        }
        .ap-auth-input::placeholder {
            color: rgba(255, 255, 255, 0.45);
            font-size: 14px;
        }
        /* Dark Mode Autofill Override (prevents harsh white Chrome/Safari autofill box) */
        #ap-auth-modal input.ap-auth-input:-webkit-autofill,
        #ap-auth-modal input.ap-auth-input:-webkit-autofill:hover,
        #ap-auth-modal input.ap-auth-input:-webkit-autofill:focus,
        #ap-auth-modal input.ap-auth-input:-webkit-autofill:active {
            -webkit-text-fill-color: #ffffff !important;
            -webkit-box-shadow: 0 0 0 1000px #101420 inset !important;
            box-shadow: 0 0 0 1000px #101420 inset !important;
            caret-color: #fcd576 !important;
            border-color: rgba(255, 255, 255, 0.2) !important;
            transition: background-color 5000s ease-in-out 0s;
        }
        #ap-auth-modal input.ap-auth-input:-webkit-autofill:focus {
            border-color: #fcd576 !important;
            -webkit-box-shadow: 0 0 0 1000px #0d111d inset, 0 0 0 3px rgba(252, 213, 118, 0.16) !important;
            box-shadow: 0 0 0 1000px #0d111d inset, 0 0 0 3px rgba(252, 213, 118, 0.16) !important;
        }

        /* ── Password Eye Toggle ── */
        .ap-pwd-toggle-btn {
            position: absolute; right: 12px; top: 50%;
            transform: translateY(-50%);
            background: none; border: none;
            color: rgba(255, 255, 255, 0.55);
            cursor: pointer; padding: 6px;
            display: flex; align-items: center; justify-content: center;
            transition: color 0.12s ease; outline: none;
            touch-action: manipulation;
        }
        .ap-pwd-toggle-btn:hover { color: #fcd576; }

        /* ── Remember Me & Forgot Link ── */
        .ap-forgot-wrap {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 2px;
            margin-bottom: 16px;
            gap: 10px;
        }
        #ap-field-remember-label {
            display: inline-flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-size: 13px !important;
            color: rgba(255, 255, 255, 0.82) !important;
            cursor: pointer !important;
            user-select: none !important;
            margin: 0 !important;
            padding: 2px 0 !important;
            touch-action: manipulation;
        }
        #ap-field-remember {
            appearance: auto !important;
            -webkit-appearance: checkbox !important;
            width: 16px !important;
            height: 16px !important;
            accent-color: #fcd576 !important;
            cursor: pointer !important;
            margin: 0 !important;
        }
        .ap-forgot-link {
            font-size: 13px; color: #9ca3af;
            cursor: pointer; text-decoration: none;
            transition: color 0.12s ease; font-weight: 500;
            background: none; border: none; padding: 0; font-family: inherit;
            touch-action: manipulation;
        }
        .ap-forgot-link:hover { color: #fcd576; }

        /* ── Forgot Mode Support Card ── */
        .ap-forgot-hint {
            margin-top: 14px;
            padding: 12px 14px;
            border-radius: 13px;
            background: rgba(156, 176, 255, 0.1);
            border: 1px solid rgba(156, 176, 255, 0.24);
            color: #dbeafe;
            font-size: 12.75px;
            line-height: 1.5;
        }
        .ap-forgot-hint a {
            color: #fcd576;
            font-weight: 700;
            text-decoration: none;
        }
        .ap-forgot-hint a:hover { text-decoration: underline; }

        /* ── Submit Button ── */
        .ap-auth-submit-btn {
            width: 100%; padding: 13px;
            background: linear-gradient(135deg, #fff3b0 0%, #fcd576 45%, #f59e0b 100%);
            color: #0d0f1a; font-size: 15px; font-weight: 800;
            border: 1.5px solid rgba(255, 248, 210, 0.85);
            border-radius: 14px; cursor: pointer;
            transition: transform 0.12s ease, background 0.12s ease, box-shadow 0.12s ease;
            margin-top: 4px; letter-spacing: 0.02em;
            box-shadow: 0 8px 22px rgba(252, 213, 118, 0.35), 0 2px 6px rgba(0, 0, 0, 0.4);
            text-shadow: 0 1px 0 rgba(255, 255, 255, 0.4);
            outline: none;
            touch-action: manipulation;
            font-family: inherit;
        }
        .ap-auth-submit-btn:hover {
            background: linear-gradient(135deg, #ffffff 0%, #ffe18d 45%, #e69d05 100%);
            transform: translateY(-1px);
            box-shadow: 0 12px 28px rgba(252, 213, 118, 0.5), 0 4px 10px rgba(0, 0, 0, 0.5);
        }
        .ap-auth-submit-btn:active { transform: translateY(1px); }
        .ap-auth-submit-btn:disabled {
            opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none;
        }

        /* ── Structured Alert Banner ── */
        @keyframes ap-msg-enter {
            from { opacity: 0; transform: translate3d(0, -4px, 0); }
            to   { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .ap-auth-msg {
            display: none;
            width: 100%;
            box-sizing: border-box;
            padding: 11px 13px;
            border-radius: 13px;
            margin-bottom: 12px;
            font-size: 13px;
            line-height: 1.45;
            font-weight: 500;
            text-align: left;
            animation: ap-msg-enter 0.16s cubic-bezier(0.16, 1, 0.3, 1);
            word-break: break-word;
            overflow-wrap: anywhere;
        }
        .ap-auth-msg.error,
        .ap-auth-msg.success,
        .ap-auth-msg.info {
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .ap-auth-msg-icon {
            width: 28px; height: 28px; border-radius: 9px;
            flex-shrink: 0;
            display: inline-flex; align-items: center; justify-content: center;
            margin-top: 1px;
        }
        .ap-auth-msg-icon svg { width: 16px; height: 16px; display: block; flex-shrink: 0; }
        .ap-auth-msg-content {
            flex: 1; min-width: 0;
            display: flex; flex-direction: column; gap: 2px;
        }
        .ap-auth-msg-title {
            font-size: 13.5px; font-weight: 800; line-height: 1.3;
            letter-spacing: -0.01em; margin: 0;
        }
        .ap-auth-msg-body {
            font-size: 12.75px; font-weight: 500; line-height: 1.45; margin: 0;
        }
        .ap-auth-msg-body.is-single { font-weight: 600; padding-top: 4px; }
        .ap-auth-msg-body a { color: #fcd576; font-weight: 700; text-decoration: underline; }
        .ap-auth-msg-meta {
            font-size: 11.5px; font-weight: 600; line-height: 1.35;
            margin-top: 3px; opacity: 0.92;
        }

        .ap-auth-msg.error {
            background: rgba(225, 29, 72, 0.18);
            border: 1px solid rgba(251, 113, 133, 0.36);
            border-left: 4px solid #f43f5e;
            color: #fecdd3;
        }
        .ap-auth-msg.error .ap-auth-msg-icon {
            background: rgba(244, 63, 94, 0.22);
            border: 1px solid rgba(251, 113, 133, 0.34);
            color: #fda4af;
        }
        .ap-auth-msg.error .ap-auth-msg-title { color: #ffe4e6; }
        .ap-auth-msg.error .ap-auth-msg-body  { color: #fecdd3; }
        .ap-auth-msg.error .ap-auth-msg-meta  { color: #fda4af; }

        .ap-auth-msg.error.ap-msg-deleted {
            background: rgba(190, 18, 60, 0.24);
            border: 1px solid rgba(251, 113, 133, 0.48);
            border-left: 4px solid #fb7185;
            color: #ffe4e6;
        }
        .ap-auth-msg.error.ap-msg-blocked {
            background: rgba(194, 65, 12, 0.24);
            border: 1px solid rgba(251, 146, 60, 0.46);
            border-left: 4px solid #f59e0b;
            color: #fef3c7;
        }
        .ap-auth-msg.error.ap-msg-blocked .ap-auth-msg-icon {
            background: rgba(245, 158, 11, 0.24);
            border: 1px solid rgba(252, 211, 77, 0.4);
            color: #fde68a;
        }
        .ap-auth-msg.error.ap-msg-blocked .ap-auth-msg-title { color: #fffbeb; }
        .ap-auth-msg.error.ap-msg-blocked .ap-auth-msg-body  { color: #fde68a; }

        .ap-auth-msg.success {
            background: rgba(16, 185, 129, 0.18);
            border: 1px solid rgba(52, 211, 153, 0.36);
            border-left: 4px solid #10b981;
            color: #a7f3d0;
        }
        .ap-auth-msg.success .ap-auth-msg-icon {
            background: rgba(16, 185, 129, 0.24);
            border: 1px solid rgba(52, 211, 153, 0.38);
            color: #6ee7b7;
        }
        .ap-auth-msg.success .ap-auth-msg-title { color: #ecfdf5; }
        .ap-auth-msg.success .ap-auth-msg-body  { color: #a7f3d0; }

        .ap-auth-msg.info {
            background: rgba(59, 130, 246, 0.16);
            border: 1px solid rgba(147, 197, 253, 0.36);
            border-left: 4px solid #60a5fa;
            color: #dbeafe;
        }
        .ap-auth-msg.info .ap-auth-msg-icon {
            background: rgba(59, 130, 246, 0.22);
            border: 1px solid rgba(147, 197, 253, 0.36);
            color: #93c5fd;
        }
        .ap-auth-msg.info .ap-auth-msg-title { color: #eff6ff; }
        .ap-auth-msg.info .ap-auth-msg-body  { color: #dbeafe; }

        body.ap-modal-open { overflow: hidden !important; }

        /* ── Declarative 0ms Mode Switching ── */
        .ap-mode-login,
        .ap-mode-register,
        .ap-mode-forgot {
            display: none !important;
        }
        #ap-auth-modal[data-mode="login"] .ap-mode-login { display: block !important; }
        #ap-auth-modal[data-mode="login"] .ap-forgot-wrap { display: flex !important; }
        #ap-auth-modal[data-mode="login"] .ap-not-forgot { display: block !important; }

        #ap-auth-modal[data-mode="register"] .ap-mode-register { display: block !important; }
        #ap-auth-modal[data-mode="register"] .ap-forgot-wrap { display: none !important; }
        #ap-auth-modal[data-mode="register"] .ap-not-forgot { display: block !important; }

        #ap-auth-modal[data-mode="forgot"] .ap-mode-forgot { display: block !important; }
        #ap-auth-modal[data-mode="forgot"] .ap-mode-login,
        #ap-auth-modal[data-mode="forgot"] .ap-mode-register,
        #ap-auth-modal[data-mode="forgot"] .ap-not-forgot,
        #ap-auth-modal[data-mode="forgot"] .ap-forgot-wrap { display: none !important; }

        #ap-auth-modal[data-mode="forgot"] .ap-auth-submit-btn {
            background: linear-gradient(135deg, #b5c6ff 0%, #9cb0ff 100%) !important;
            color: #0c0f1d !important;
            border: 1.5px solid rgba(255, 255, 255, 0.4) !important;
            box-shadow: 0 8px 22px rgba(156, 176, 255, 0.35), 0 2px 6px rgba(0, 0, 0, 0.4) !important;
            text-shadow: none !important;
        }
        #ap-auth-modal[data-mode="forgot"] .ap-auth-submit-btn:hover {
            background: linear-gradient(135deg, #c7d5ff 0%, #adbfff 100%) !important;
            box-shadow: 0 12px 28px rgba(156, 176, 255, 0.5), 0 4px 10px rgba(0, 0, 0, 0.5) !important;
        }

        /* ── Mobile Responsive ── */
        @media (max-width: 640px) {
            .ap-auth-left { display: none !important; }
            #ap-auth-backdrop {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                padding: max(clamp(56px, 12dvh, 130px), env(safe-area-inset-top, 0px)) 14px max(28px, env(safe-area-inset-bottom, 0px)) 14px;
            }
            #ap-auth-modal {
                width: min(430px, 100%) !important;
                max-width: 100% !important;
                min-height: auto !important;
                height: auto !important;
                max-height: none !important;
                flex-shrink: 0;
                margin: 0 !important;
                border-radius: 24px !important;
                background: #141826 !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }
            .ap-auth-right {
                width: 100% !important;
                min-width: 0 !important;
                max-width: 100% !important;
                min-height: auto !important;
                height: auto !important;
                max-height: none !important;
                overflow: visible !important;
                padding: 22px 20px 24px 20px !important;
                justify-content: flex-start !important;
            }
            .ap-auth-head-row { gap: 10px !important; margin-bottom: 16px !important; }
            .ap-auth-close { width: 38px !important; height: 38px !important; font-size: 21px !important; }
            .ap-auth-tab-btn { font-size: 15px !important; padding: 10px 0 !important; }
            .ap-auth-subtitle { font-size: 14px !important; margin: 0 0 16px !important; }
            .ap-auth-field { margin-bottom: 13px !important; }
            .ap-forgot-wrap { margin-top: 2px !important; margin-bottom: 18px !important; }
            #ap-field-remember-label,
            .ap-forgot-link { font-size: 13.5px !important; }
            .ap-auth-submit-btn {
                padding: 14px !important;
                border-radius: 14px !important;
                font-size: 16px !important;
                min-height: 50px;
            }
            /* Strict 16px inputs on Mobile (Dark + Light) eliminates iOS Safari auto-zoom */
            #ap-auth-modal input.ap-auth-input,
            #ap-auth-modal input:not([type="checkbox"]),
            html.light-mode #ap-auth-modal input.ap-auth-input,
            html.light-mode #ap-auth-modal input:not([type="checkbox"]),
            html.light-mode #ap-auth-form input:not([type="checkbox"]) {
                font-size: 16px !important;
                line-height: 1.35 !important;
                padding: 13px 16px !important;
                border-radius: 14px !important;
            }
            #ap-auth-modal #ap-field-password,
            #ap-auth-modal #ap-field-confirm,
            html.light-mode #ap-auth-modal #ap-field-password,
            html.light-mode #ap-auth-modal #ap-field-confirm {
                padding-right: 48px !important;
            }
            #ap-auth-modal input:not([type="checkbox"])::placeholder,
            html.light-mode #ap-auth-modal input:not([type="checkbox"])::placeholder {
                font-size: 15px !important;
            }
            .ap-auth-close::after,
            .ap-pwd-toggle-btn::after {
                content: '';
                position: absolute;
                inset: -6px;
            }
        }

        /* ── Warm Cream Light Mode Overrides ── */
        html.light-mode #ap-auth-backdrop {
            background: rgba(30, 24, 15, 0.6) !important;
        }
        html.light-mode #ap-auth-modal {
            background: #faf7f2 !important;
            background-color: #faf7f2 !important;
            border: 1px solid #e7e0d3 !important;
            box-shadow: 0 24px 70px rgba(78, 64, 45, 0.25) !important;
        }
        html.light-mode #ap-auth-modal::before { display: none !important; }
        html.light-mode #ap-auth-modal input.ap-auth-input,
        html.light-mode #ap-auth-form input:not([type="checkbox"]) {
            background: #ffffff !important;
            background-color: #ffffff !important;
            border: 1.5px solid #d6cebf !important;
            color: #1c1917 !important;
            -webkit-text-fill-color: #1c1917 !important;
            font-weight: 600 !important;
            opacity: 1 !important;
            outline: none !important;
            caret-color: #d97706 !important;
        }
        html.light-mode #ap-auth-modal input.ap-auth-input::placeholder {
            color: #78716c !important;
            -webkit-text-fill-color: #78716c !important;
            opacity: 1 !important;
            font-weight: 500 !important;
        }
        html.light-mode #ap-auth-modal input.ap-auth-input:focus {
            border-color: #d97706 !important;
            box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.16) !important;
        }
        html.light-mode #ap-auth-modal input.ap-auth-input:-webkit-autofill,
        html.light-mode #ap-auth-modal input.ap-auth-input:-webkit-autofill:hover,
        html.light-mode #ap-auth-modal input.ap-auth-input:-webkit-autofill:focus {
            -webkit-text-fill-color: #1c1917 !important;
            -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
            box-shadow: 0 0 0 1000px #ffffff inset !important;
            caret-color: #d97706 !important;
            transition: background-color 5000s ease-in-out 0s;
        }
        html.light-mode .ap-auth-tabs-wrap {
            background: #eae3d5 !important;
            border: 1px solid #d6cebf !important;
        }
        html.light-mode .ap-tab-slider-pill {
            background: #ffffff !important;
            box-shadow: 0 2px 8px rgba(78, 64, 45, 0.15) !important;
        }
        html.light-mode .ap-auth-tab-btn { color: #57534e !important; }
        html.light-mode #ap-auth-modal[data-mode="login"] .ap-auth-tab-btn.tab-login,
        html.light-mode #ap-auth-modal[data-mode="register"] .ap-auth-tab-btn.tab-register {
            color: #1c1917 !important;
            font-weight: 800 !important;
        }
        html.light-mode .ap-auth-subtitle { color: #57534e !important; }
        html.light-mode .ap-gold-link { color: #b45309 !important; font-weight: 700 !important; }
        html.light-mode .ap-gold-link:hover { color: #d97706 !important; }
        html.light-mode .ap-forgot-link { color: #57534e !important; font-weight: 600 !important; }
        html.light-mode .ap-forgot-link:hover { color: #d97706 !important; }
        html.light-mode #ap-field-remember-label { color: #44403c !important; font-weight: 600 !important; }
        html.light-mode #ap-field-remember { accent-color: #d97706 !important; }
        html.light-mode .ap-pwd-toggle-btn { color: #57534e !important; }
        html.light-mode .ap-pwd-toggle-btn:hover { color: #d97706 !important; }
        html.light-mode .ap-forgot-hint {
            background: #eef2ff !important;
            border-color: #c7d2fe !important;
            color: #1e3a8a !important;
        }
        html.light-mode .ap-forgot-hint a { color: #b45309 !important; }
        html.light-mode .ap-auth-close {
            background: #eae3d5 !important;
            border: 1px solid #d6cebf !important;
            color: #1c1917 !important;
        }
        html.light-mode .ap-auth-close:hover {
            background: #dfd7c6 !important;
            color: #d97706 !important;
        }
        html.light-mode .ap-auth-submit-btn {
            background: linear-gradient(135deg, #fcd576 0%, #f59e0b 100%) !important;
            color: #0d0f1a !important;
            -webkit-text-fill-color: #0d0f1a !important;
            font-weight: 800 !important;
            border: none !important;
            box-shadow: 0 4px 14px rgba(217, 119, 6, 0.35) !important;
            text-shadow: none !important;
        }
        html.light-mode .ap-auth-submit-btn:hover {
            background: linear-gradient(135deg, #ffe08c 0%, #d97706 100%) !important;
            box-shadow: 0 6px 18px rgba(217, 119, 6, 0.5) !important;
        }
        html.light-mode .ap-auth-poster-title,
        html.light-mode #ap-auth-modal .ap-auth-poster-title {
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8) !important;
        }
        html.light-mode .ap-auth-poster-sub,
        html.light-mode #ap-auth-modal .ap-auth-poster-sub {
            color: rgba(255, 255, 255, 0.95) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.95) !important;
            text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8) !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.error,
        body.light-mode #ap-auth-modal .ap-auth-msg.error {
            background: #fff1f2 !important;
            border: 1px solid #fecdd3 !important;
            border-left: 4px solid #e11d48 !important;
            color: #9f1239 !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-icon,
        body.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-icon {
            background: #ffe4e6 !important;
            border: 1px solid #fda4af !important;
            color: #be123c !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-title,
        body.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-title { color: #881337 !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-body,
        body.light-mode #ap-auth-modal .ap-auth-msg.error .ap-auth-msg-body  { color: #9f1239 !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg.error.ap-msg-blocked,
        body.light-mode #ap-auth-modal .ap-auth-msg.error.ap-msg-blocked {
            background: #fff7ed !important;
            border: 1px solid #fdba74 !important;
            border-left: 4px solid #c2410c !important;
            color: #7c2d12 !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.success,
        body.light-mode #ap-auth-modal .ap-auth-msg.success {
            background: #ecfdf5 !important;
            border: 1px solid #a7f3d0 !important;
            border-left: 4px solid #059669 !important;
            color: #065f46 !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-icon,
        body.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-icon {
            background: #d1fae5 !important;
            border: 1px solid #6ee7b7 !important;
            color: #047857 !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-title,
        body.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-title { color: #064e3b !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-body,
        body.light-mode #ap-auth-modal .ap-auth-msg.success .ap-auth-msg-body  { color: #065f46 !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg.info,
        body.light-mode #ap-auth-modal .ap-auth-msg.info {
            background: #eff6ff !important;
            border: 1px solid #bfdbfe !important;
            border-left: 4px solid #2563eb !important;
            color: #1e3a8a !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-icon,
        body.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-icon {
            background: #dbeafe !important;
            border: 1px solid #93c5fd !important;
            color: #1d4ed8 !important;
        }
        html.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-title,
        body.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-title { color: #1e3a8a !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-body,
        body.light-mode #ap-auth-modal .ap-auth-msg.info .ap-auth-msg-body  { color: #1d4ed8 !important; }
        html.light-mode #ap-auth-modal .ap-auth-msg-body a { color: #b45309 !important; }
        `;
        document.head.appendChild(s);
    }

    // Password Visibility Toggle
    window.apTogglePassword = function (inputId, btnEl) {
        const input = document.getElementById(inputId);
        if (!input || !btnEl) return;
        const showPlain = input.type === 'password';
        input.type = showPlain ? 'text' : 'password';
        btnEl.setAttribute('aria-label', showPlain ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
        btnEl.innerHTML = getEyeSvg(showPlain);
    };

    // Instant 0ms Tab Switcher
    function switchAuthTab(mode) {
        const nextMode = (mode === 'register' || mode === 'forgot') ? mode : 'login';
        if (currentAuthMode === nextMode) return;
        currentAuthMode = nextMode;
        const modal = document.getElementById('ap-auth-modal');
        if (!modal) return;

        modal.setAttribute('data-mode', nextMode);
        clearMsg(document.getElementById('ap-auth-msg'));

        const nameInput    = document.getElementById('ap-field-name');
        const emailInput   = document.getElementById('ap-field-email');
        const passInput    = document.getElementById('ap-field-password');
        const confirmInput = document.getElementById('ap-field-confirm');

        if (nextMode === 'forgot') {
            if (nameInput) nameInput.removeAttribute('required');
            if (passInput) passInput.removeAttribute('required');
            if (confirmInput) confirmInput.removeAttribute('required');
            if (emailInput) emailInput.placeholder = 'email@example.com';
        } else if (nextMode === 'register') {
            if (nameInput) nameInput.setAttribute('required', 'required');
            if (passInput) {
                passInput.setAttribute('required', 'required');
                passInput.setAttribute('autocomplete', 'new-password');
            }
            if (confirmInput) confirmInput.setAttribute('required', 'required');
            if (emailInput) emailInput.placeholder = 'Email';
        } else {
            if (nameInput) nameInput.removeAttribute('required');
            if (confirmInput) confirmInput.removeAttribute('required');
            if (passInput) {
                passInput.setAttribute('required', 'required');
                passInput.setAttribute('autocomplete', 'current-password');
            }
            if (emailInput) {
                emailInput.placeholder = 'Nhập email của bạn';
                if (!emailInput.value && _cachedEmail) emailInput.value = _cachedEmail;
            }
        }
        focusFirstAuthField(document.getElementById('ap-auth-backdrop'), nextMode);
    }
    window.switchAuthTab = switchAuthTab;

    function populateSavedLoginInfo(backdrop) {
        if (!backdrop) backdrop = document.getElementById('ap-auth-backdrop');
        if (!backdrop) return;
        loadSavedCredentials();
        const emailInput = backdrop.querySelector('#ap-field-email');
        const remInput   = backdrop.querySelector('#ap-field-remember');
        if (_cachedEmail && emailInput && !emailInput.value) {
            emailInput.value = _cachedEmail;
        }
        if (remInput) {
            remInput.checked = true;
        }
    }

    function createModal(mode) {
        const nextMode = (mode === 'register' || mode === 'forgot') ? mode : 'login';
        let backdrop = document.getElementById('ap-auth-backdrop');
        if (backdrop) {
            switchAuthTab(nextMode);
            return;
        }

        if (window.APHeaderBellNotif && typeof window.APHeaderBellNotif.setPanelOpen === 'function') {
            window.APHeaderBellNotif.setPanelOpen(false);
        }
        document.querySelectorAll('.nav-profile-dropdown.is-open').forEach(d => d.classList.remove('is-open'));
        if (typeof window.toggleMobileHeaderMenu === 'function') {
            const drawer = document.getElementById('sofa-mobile-drawer');
            if (drawer && drawer.classList.contains('open')) window.toggleMobileHeaderMenu(false);
        }

        _prevFocusEl = document.activeElement;
        injectStyles();
        loadSavedCredentials();
        currentAuthMode = nextMode;

        const posterURL = escapeHtml(window.AUTH_MODAL_POSTER || DEFAULT_POSTER_URL);

        backdrop = document.createElement('div');
        backdrop.id = 'ap-auth-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-label', 'Tài khoản APhim');

        backdrop.innerHTML = `
        <div id="ap-auth-modal" data-mode="${currentAuthMode}">
            <div class="ap-auth-left" style="background: linear-gradient(to bottom, rgba(15, 18, 30, 0.08) 0%, rgba(15, 18, 30, 0.32) 48%, rgba(15, 18, 30, 0.84) 100%), url('${posterURL}') center / cover no-repeat;">
                <div class="ap-auth-brand-logo">
                    <picture>
                        <source srcset="/logo-aphim1.webp" type="image/webp" />
                        <img src="/logo-aphim1.png" alt="A Phim Logo" width="240" height="100" decoding="async" />
                    </picture>
                </div>

                <div class="ap-auth-poster-text">
                    <div class="ap-mode-login">
                        <h3 class="ap-auth-poster-title">CHÀO MỪNG BẠN ĐẾN VỚI A PHIM</h3>
                        <p class="ap-auth-poster-sub">Thỏa sức thưởng thức hàng ngàn bộ phim Vietsub HD chất lượng cao mỗi ngày.</p>
                    </div>
                    <div class="ap-mode-register">
                        <h3 class="ap-auth-poster-title">GIA NHẬP CỘNG ĐỒNG A PHIM</h3>
                        <p class="ap-auth-poster-sub">Tạo tài khoản miễn phí để lưu phim yêu thích, lịch sử xem và bình luận cùng bạn bè.</p>
                    </div>
                    <div class="ap-mode-forgot">
                        <h3 class="ap-auth-poster-title">KHÔI PHỤC MẬT KHẨU</h3>
                        <p class="ap-auth-poster-sub">Điền email đã đăng ký hoặc liên hệ Telegram hỗ trợ của APhim để cấp lại mật khẩu.</p>
                    </div>
                </div>
            </div>

            <div class="ap-auth-right">
                <div class="ap-auth-head-row">
                    <div class="ap-auth-tabs-wrap">
                        <div class="ap-tab-slider-pill"></div>
                        <button type="button" class="ap-auth-tab-btn tab-login" data-tab-action="login">Đăng nhập</button>
                        <button type="button" class="ap-auth-tab-btn tab-register" data-tab-action="register">Đăng ký</button>
                    </div>
                    <button type="button" class="ap-auth-close" id="ap-auth-close-btn" aria-label="Đóng">&times;</button>
                </div>

                <div class="ap-auth-subtitle" id="ap-auth-subtitle-wrap">
                    <div class="ap-mode-login">
                        Nếu bạn chưa có tài khoản, <button type="button" class="ap-gold-link" data-tab-action="register">đăng ký ngay</button>
                    </div>
                    <div class="ap-mode-register">
                        Nếu bạn đã có tài khoản, <button type="button" class="ap-gold-link" data-tab-action="login">đăng nhập ngay</button>
                    </div>
                    <div class="ap-mode-forgot">
                        Nhập email đã đăng ký để yêu cầu khôi phục, hoặc <button type="button" class="ap-gold-link" data-tab-action="login">quay lại đăng nhập</button>
                    </div>
                </div>

                <div class="ap-auth-msg" id="ap-auth-msg" role="alert" aria-live="polite"></div>

                <form id="ap-auth-form" autocomplete="on" novalidate>
                    <div class="ap-auth-field ap-mode-register" id="ap-field-name-wrap">
                        <input class="ap-auth-input" type="text" id="ap-field-name" name="name" autocomplete="name" placeholder="Họ và tên hiển thị" spellcheck="false" autocorrect="off" autocapitalize="words">
                    </div>

                    <div class="ap-auth-field" id="ap-field-email-wrap">
                        <input class="ap-auth-input" type="email" id="ap-field-email" name="email" autocomplete="username email" placeholder="${currentAuthMode === 'forgot' ? 'email@example.com' : (currentAuthMode === 'login' ? 'Nhập email của bạn' : 'Email')}" spellcheck="false" autocorrect="off" autocapitalize="none" required>
                    </div>

                    <div class="ap-auth-field ap-mode-register" id="ap-field-phone-wrap">
                        <input class="ap-auth-input" type="tel" id="ap-field-phone" name="phone" autocomplete="tel" placeholder="Số điện thoại (không bắt buộc)" spellcheck="false" autocorrect="off">
                    </div>

                    <div class="ap-auth-field ap-not-forgot" id="ap-field-password-wrap">
                        <input class="ap-auth-input" type="password" id="ap-field-password" name="password" autocomplete="${currentAuthMode === 'register' ? 'new-password' : 'current-password'}" placeholder="Mật khẩu" spellcheck="false" autocorrect="off" autocapitalize="none" required>
                        <button type="button" class="ap-pwd-toggle-btn" data-toggle-pwd="ap-field-password" aria-label="Hiện mật khẩu">${getEyeSvg(false)}</button>
                    </div>

                    <div class="ap-auth-field ap-mode-register" id="ap-field-confirm-wrap">
                        <input class="ap-auth-input" type="password" id="ap-field-confirm" name="confirm_password" autocomplete="new-password" placeholder="Nhập lại mật khẩu" spellcheck="false" autocorrect="off" autocapitalize="none">
                        <button type="button" class="ap-pwd-toggle-btn" data-toggle-pwd="ap-field-confirm" aria-label="Hiện mật khẩu">${getEyeSvg(false)}</button>
                    </div>

                    <div class="ap-forgot-wrap ap-mode-login" id="ap-forgot-wrap">
                        <label id="ap-field-remember-label" for="ap-field-remember">
                            <input type="checkbox" id="ap-field-remember" name="remember" checked>
                            <span>Ghi nhớ đăng nhập</span>
                        </label>
                        <button type="button" class="ap-forgot-link" id="ap-forgot-link" data-tab-action="forgot">Quên mật khẩu?</button>
                    </div>

                    <button class="ap-auth-submit-btn" type="submit" id="ap-auth-submit-btn">
                        <span class="ap-mode-login">Đăng nhập</span>
                        <span class="ap-mode-register">Đăng ký</span>
                        <span class="ap-mode-forgot">Gửi yêu cầu</span>
                    </button>

                    <div class="ap-mode-forgot ap-forgot-hint">
                        Cần hỗ trợ nhanh? Nhắn trực tiếp qua <a href="${SUPPORT_TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram APhim</a> kèm email đã đăng ký.
                    </div>
                </form>
            </div>
        </div>`;

        document.body.appendChild(backdrop);
        document.body.classList.add('ap-modal-open');
        if (window.APScrollLock) window.APScrollLock.lock('auth-modal');

        if (currentAuthMode === 'login') {
            populateSavedLoginInfo(backdrop);
        }
        focusFirstAuthField(backdrop, currentAuthMode);

        let _lastTabSwitchAt = 0;
        let _backdropPointerDownOnSelf = false;

        backdrop.addEventListener('pointerdown', (e) => {
            _backdropPointerDownOnSelf = (e.target === backdrop);
            const actionBtn = e.target.closest('[data-tab-action]');
            if (actionBtn) {
                e.preventDefault();
                e.stopPropagation();
                _lastTabSwitchAt = Date.now();
                switchAuthTab(actionBtn.getAttribute('data-tab-action'));
            }
        }, { passive: false });

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) {
                const canClose = _backdropPointerDownOnSelf && (Date.now() - _lastTabSwitchAt > 350);
                _backdropPointerDownOnSelf = false;
                if (canClose) removeModal(backdrop);
                return;
            }
            const toggleBtn = e.target.closest('[data-toggle-pwd]');
            if (toggleBtn) {
                e.preventDefault();
                window.apTogglePassword(toggleBtn.getAttribute('data-toggle-pwd'), toggleBtn);
                return;
            }
            if (e.target.closest('#ap-auth-close-btn')) {
                e.preventDefault();
                e.stopPropagation();
                removeModal(backdrop);
            }
        });

        document._apModalEsc = (e) => {
            if (e.key === 'Escape') {
                removeModal(backdrop);
                return;
            }
            if (e.key === 'Tab') {
                const modalEl = backdrop.querySelector('#ap-auth-modal');
                if (!modalEl) return;
                const focusables = Array.from(modalEl.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])'))
                    .filter(el => el.offsetParent !== null && !el.disabled);
                if (!focusables.length) return;
                const first = focusables[0];
                const last  = focusables[focusables.length - 1];
                if (e.shiftKey) {
                    if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else {
                    if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            }
        };
        document.addEventListener('keydown', document._apModalEsc);

        const form = backdrop.querySelector('#ap-auth-form');
        if (form) {
            form.addEventListener('keydown', (e) => {
                if (e.key !== 'Escape' && e.key !== 'Tab' && e.key !== 'Enter') {
                    e.stopPropagation();
                }
            }, { passive: true });

            form.addEventListener('input', (e) => {
                if (e.target && e.target.matches('input.ap-auth-input')) {
                    const msgEl = backdrop.querySelector('#ap-auth-msg');
                    if (msgEl && msgEl.classList.contains('error')) {
                        clearMsg(msgEl);
                    }
                }
            });

            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await handleSubmit(backdrop);
            });
        }
    }

    async function handleSubmit(backdrop) {
        const btn   = backdrop.querySelector('#ap-auth-submit-btn');
        const msgEl = backdrop.querySelector('#ap-auth-msg');
        const email = (backdrop.querySelector('#ap-field-email')?.value || '').trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (currentAuthMode === 'forgot') {
            if (!email || !emailOk) {
                showMsg(msgEl, 'Vui lòng nhập địa chỉ email hợp lệ.', 'error');
                return;
            }
            if (typeof authService !== 'undefined' && typeof authService.sendPasswordResetEmail === 'function') {
                btn.disabled = true;
                const originalHTML = btn.innerHTML;
                btn.innerHTML = getSpinnerHtml('Đang gửi yêu cầu...');
                clearMsg(msgEl);
                try {
                    const result = await authService.sendPasswordResetEmail(email);
                    if (result && result.success) {
                        showMsg(msgEl, result.message || 'Đã gửi yêu cầu khôi phục mật khẩu. Vui lòng kiểm tra hộp thư.', 'success');
                    } else {
                        showMsg(msgEl, (result && result.message) || 'Không thể gửi yêu cầu lúc này.', 'error', { code: result && result.code });
                    }
                } catch (err) {
                    showMsg(msgEl, 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.', 'error');
                }
                resetBtn(btn, originalHTML);
                return;
            }
            if (typeof authService !== 'undefined' && typeof authService.forgotPassword === 'function') {
                btn.disabled = true;
                const originalHTML = btn.innerHTML;
                btn.innerHTML = getSpinnerHtml('Đang gửi yêu cầu...');
                clearMsg(msgEl);
                try {
                    const result = await authService.forgotPassword(email);
                    if (result && result.success) {
                        showMsg(msgEl, result.message || 'Đã gửi yêu cầu khôi phục mật khẩu. Vui lòng kiểm tra hộp thư.', 'success');
                    } else {
                        showMsg(msgEl, (result && result.message) || 'Không thể gửi yêu cầu lúc này.', 'error', { code: result && result.code });
                    }
                } catch (err) {
                    showMsg(msgEl, 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.', 'error');
                }
                resetBtn(btn, originalHTML);
                return;
            }

            showMsgHtml(
                msgEl,
                'Hỗ trợ cấp lại mật khẩu',
                `Hệ thống đặt lại mật khẩu tự động đang bảo trì. Vui lòng nhắn <a href="${SUPPORT_TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram APhim</a> kèm email <strong>${escapeHtml(email)}</strong> để được hỗ trợ ngay.`,
                'info'
            );
            return;
        }

        const isLogin  = currentAuthMode === 'login';
        const password = backdrop.querySelector('#ap-field-password')?.value || '';

        if (!email || !password) {
            showMsg(msgEl, 'Vui lòng nhập đầy đủ thông tin.', 'error');
            return;
        }
        if (!emailOk) {
            showMsg(msgEl, 'Địa chỉ email chưa đúng định dạng.', 'error');
            return;
        }

        btn.disabled = true;
        const originalHTML = btn.innerHTML;
        btn.innerHTML = getSpinnerHtml(isLogin ? 'Đang đăng nhập...' : 'Đang đăng ký...');
        clearMsg(msgEl);

        try {
            let result;
            const rememberMe = backdrop.querySelector('#ap-field-remember')?.checked ?? true;
            let registeredName = '';

            if (isLogin) {
                if (typeof authService !== 'undefined' && typeof authService.login === 'function') {
                    result = await authService.login(email, password, rememberMe);
                } else {
                    result = { success: false, message: 'Dịch vụ đăng nhập chưa sẵn sàng. Vui lòng tải lại trang.' };
                }
            } else {
                const name    = (backdrop.querySelector('#ap-field-name')?.value || '').trim();
                const phone   = (backdrop.querySelector('#ap-field-phone')?.value || '').trim();
                const confirm = backdrop.querySelector('#ap-field-confirm')?.value || '';

                if (!name) {
                    showMsg(msgEl, 'Vui lòng nhập họ và tên hiển thị.', 'error');
                    resetBtn(btn, originalHTML);
                    return;
                }
                if (password.length < 6) {
                    showMsg(msgEl, 'Mật khẩu phải có tối thiểu 6 ký tự.', 'error');
                    resetBtn(btn, originalHTML);
                    return;
                }
                if (password !== confirm) {
                    showMsg(msgEl, 'Mật khẩu xác nhận không khớp.', 'error');
                    resetBtn(btn, originalHTML);
                    return;
                }

                registeredName = name;
                if (typeof authService !== 'undefined' && typeof authService.register === 'function') {
                    result = await authService.register(email, password, name, phone, true);
                } else {
                    result = { success: false, message: 'Dịch vụ đăng ký chưa sẵn sàng. Vui lòng tải lại trang.' };
                }
            }

            if (result && result.success) {
                try {
                    if (isLogin && !rememberMe) {
                        localStorage.removeItem('ap_saved_login_email');
                        _cachedEmail = '';
                    } else {
                        localStorage.setItem('ap_saved_login_email', email);
                        _cachedEmail = email;
                    }
                    localStorage.removeItem('ap_saved_login_pass');
                } catch (e) {}

                showMsg(msgEl, isLogin ? 'Đăng nhập thành công!' : 'Đăng ký thành công!', 'success');
                if (typeof window.showToast === 'function') {
                    const welcomeName = (result.user && (result.user.displayName || result.user.name)) || registeredName || '';
                    window.showToast(
                        isLogin
                            ? (welcomeName ? `Chào mừng ${welcomeName} quay trở lại!` : 'Đăng nhập thành công!')
                            : 'Đăng ký thành công! Chào mừng đến với APhim!',
                        'success'
                    );
                }
                setTimeout(() => {
                    removeModal(backdrop);
                    refreshCommentSection();
                    if (typeof updateUserUI === 'function') updateUserUI();
                    else if (window.userUI && typeof window.userUI.update === 'function') window.userUI.update();
                    if (typeof window.rebuildMobileMenu === 'function') window.rebuildMobileMenu();
                    if (typeof window.rebuildBottomNav === 'function') window.rebuildBottomNav();
                }, 400);
            } else {
                showMsg(msgEl, (result && result.message) || 'Thất bại, vui lòng thử lại.', 'error', {
                    code: result && result.code ? result.code : '',
                    deletedAt: result ? (result.deletedAt ?? result.deleted_at ?? null) : null,
                    status: (result && result.status) || 0
                });
                resetBtn(btn, originalHTML);
            }
        } catch (err) {
            showMsg(msgEl, 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.', 'error');
            resetBtn(btn, originalHTML);
        }
    }

    const ALERT_ICONS = {
        deleted: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" y1="8" x2="22" y2="13"/><line x1="22" y1="8" x2="17" y2="13"/></svg>',
        blocked: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>',
        ratelimit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
    };

    function formatDeletedAt(rawDate) {
        if (!rawDate) return '';
        try {
            const d = new Date(rawDate);
            if (isNaN(d.getTime())) return '';
            const formatted = new Intl.DateTimeFormat('vi-VN', {
                day: '2-digit', month: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            }).format(d);
            return 'Thời điểm xóa: ' + formatted;
        } catch (e) {
            return '';
        }
    }

    function clearMsg(msgEl) {
        const el = msgEl || document.getElementById('ap-auth-msg');
        if (!el) return;
        el.className = 'ap-auth-msg';
        el.innerHTML = '';
        delete el.dataset.code;
        delete el.dataset.variant;
    }

    function showMsgHtml(msgEl, title, safeHtmlBody, type) {
        if (!msgEl) return;
        const icon = ALERT_ICONS[type] || ALERT_ICONS.info;
        msgEl.className = 'ap-auth-msg ' + type;
        msgEl.dataset.variant = type;
        msgEl.innerHTML =
            '<span class="ap-auth-msg-icon">' + icon + '</span>' +
            '<div class="ap-auth-msg-content">' +
                (title ? '<div class="ap-auth-msg-title">' + escapeHtml(title) + '</div>' : '') +
                '<div class="ap-auth-msg-body' + (title ? '' : ' is-single') + '">' + safeHtmlBody + '</div>' +
            '</div>';
    }

    function showMsg(msgEl, text, type, options) {
        if (!msgEl) return;
        const opts = (options && typeof options === 'object') ? options : {};
        const code = String(opts.code || '').toUpperCase();
        const rawText = String(text || '').trim();

        if (type === 'success') {
            const cleanSuccess = rawText.replace(/^✓\s*/, '') || 'Thành công!';
            msgEl.className = 'ap-auth-msg success ap-msg-success';
            msgEl.dataset.variant = 'success';
            delete msgEl.dataset.code;
            msgEl.innerHTML =
                '<span class="ap-auth-msg-icon">' + ALERT_ICONS.success + '</span>' +
                '<div class="ap-auth-msg-content">' +
                    '<div class="ap-auth-msg-body is-single">' + escapeHtml(cleanSuccess) + '</div>' +
                '</div>';
            return;
        }

        let variantClass = 'ap-msg-default';
        let variantName = 'default';
        let iconSvg = ALERT_ICONS.error;
        let title = '';
        let body = rawText;
        let meta = '';

        if (code === 'ACCOUNT_DELETED') {
            variantClass = 'ap-msg-deleted';
            variantName = 'deleted';
            iconSvg = ALERT_ICONS.deleted;
            title = 'Tài khoản đã bị xóa';
            body = rawText || 'Tài khoản này đã bị xóa khỏi hệ thống. Vui lòng liên hệ hỗ trợ nếu có nhầm lẫn.';
            meta = formatDeletedAt(opts.deletedAt);
        } else if (code === 'ACCOUNT_BLOCKED') {
            variantClass = 'ap-msg-blocked';
            variantName = 'blocked';
            iconSvg = ALERT_ICONS.blocked;
            title = 'Tài khoản đang bị khóa';
            body = rawText || 'Tài khoản của bạn tạm thời bị khóa. Vui lòng liên hệ hỗ trợ để được giải đáp.';
        } else if (code === 'RATE_LIMITED' || opts.status === 429) {
            variantClass = 'ap-msg-ratelimit';
            variantName = 'ratelimit';
            iconSvg = ALERT_ICONS.ratelimit;
            title = 'Quá nhiều yêu cầu';
            body = rawText || 'Bạn đã thử quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.';
        } else if (code === 'INVALID_CREDENTIALS') {
            variantClass = 'ap-msg-invalid';
            variantName = 'invalid';
            iconSvg = ALERT_ICONS.error;
            title = 'Đăng nhập không thành công';
            body = rawText || 'Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.';
        } else {
            body = rawText || 'Thất bại, vui lòng thử lại.';
        }

        msgEl.className = 'ap-auth-msg error ' + variantClass;
        msgEl.dataset.variant = variantName;
        if (code) msgEl.dataset.code = code;
        else delete msgEl.dataset.code;

        msgEl.innerHTML =
            '<span class="ap-auth-msg-icon">' + iconSvg + '</span>' +
            '<div class="ap-auth-msg-content">' +
                (title ? '<div class="ap-auth-msg-title">' + escapeHtml(title) + '</div>' : '') +
                '<div class="ap-auth-msg-body' + (title ? '' : ' is-single') + '">' + escapeHtml(body) + '</div>' +
                (meta ? '<div class="ap-auth-msg-meta">' + escapeHtml(meta) + '</div>' : '') +
            '</div>';
    }

    function resetBtn(btn, originalHTML) {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
    }

    function refreshCommentSection() {
        const wrapper = document.getElementById('ap-cmt-wrapper');
        if (wrapper) wrapper.remove();
        if (typeof window._apInitComment === 'function') {
            window._apInitComment();
        } else {
            document.dispatchEvent(new CustomEvent('ap-auth-changed'));
        }
    }

    function removeModal(specificBackdrop) {
        const el = specificBackdrop || document.getElementById('ap-auth-backdrop');
        if (!el) return;

        if (document._apModalEsc) {
            document.removeEventListener('keydown', document._apModalEsc);
            delete document._apModalEsc;
        }

        el.id = 'ap-auth-backdrop-removing';
        el.style.opacity = '0';
        const modal = el.querySelector('#ap-auth-modal');
        if (modal) {
            modal.style.transform = 'translate3d(0, 12px, 0) scale(0.97)';
            modal.style.opacity = '0';
        }

        setTimeout(() => {
            el.remove();
            if (!document.getElementById('ap-auth-backdrop')) {
                document.body.classList.remove('ap-modal-open');
                if (window.APScrollLock) window.APScrollLock.unlock('auth-modal');
            }
            try {
                if (_prevFocusEl && typeof _prevFocusEl.focus === 'function' && document.contains(_prevFocusEl)) {
                    _prevFocusEl.focus({ preventScroll: true });
                }
            } catch (err) {}
            _prevFocusEl = null;
        }, 160);
    }

    // Public API
    window.showAuthModal = function (mode) {
        if (_isAuthPage) {
            const page = (mode === 'register') ? 'register.html' : 'login.html';
            if (!window.location.pathname.endsWith(page)) {
                window.location.href = page;
            }
            return;
        }
        createModal(mode || 'login');
    };

    // Global Click Interceptor (never hijacks logged-in users or guest local profile tabs)
    if (!_isAuthPage) {
        document.addEventListener('click', function (e) {
            if (e.target.closest('#ap-auth-modal')) return;

            const el = e.target.closest('[data-auth-required], a, button, .sofa-login-rect-btn, .nav-auth-btn, .mm-user-wrap');
            if (!el) return;

            const token = localStorage.getItem('cinestream_token');
            const user  = (typeof authService !== 'undefined' && typeof authService.getCurrentUser === 'function')
                ? authService.getCurrentUser()
                : null;
            if (token || user) return;

            const authAttr = el.getAttribute('data-auth-required');
            const href = (el.getAttribute('href') || el.getAttribute('data-href') || '').toLowerCase().trim();
            const cls  = (el.className || '').toString().toLowerCase();

            // Allow guest local tabs on profile.html without forcing modal
            if (/^(?:\/)?profile(?:\.html)?\?tab=(history|favorites|settings|watchlist|cinema)\b/.test(href)) {
                return;
            }

            const isLoginLink    = href === 'login' || href === '/login' || href === 'login.html' || href.startsWith('login.html?') || href === '/login.html';
            const isRegisterLink = href === 'register' || href === '/register' || href === 'register.html' || href.startsWith('register.html?') || href === '/register.html';
            const isAuthClass    = cls.includes('sofa-login-rect-btn') || cls.includes('nav-auth-btn') || cls.includes('mm-user-wrap');

            if (authAttr || isLoginLink || isRegisterLink || isAuthClass) {
                e.preventDefault();
                e.stopImmediatePropagation();
                if (typeof window.closeMobileMenu === 'function') window.closeMobileMenu();
                const mode = (authAttr === 'register' || isRegisterLink) ? 'register' : 'login';
                window.showAuthModal(mode);
            }
        }, { capture: true, passive: false });
    }

    // Auto open modal if navigated with ?login=true or ?login=1 while logged out
    try {
        const sp = new URLSearchParams(window.location.search);
        if (!_isAuthPage && (sp.get('login') === 'true' || sp.get('login') === '1')) {
            const hasUser  = localStorage.getItem('cinestream_user') || localStorage.getItem('user');
            const hasToken = localStorage.getItem('cinestream_token') || localStorage.getItem('token');
            if (!hasUser && !hasToken) {
                setTimeout(() => {
                    if (typeof window.showAuthModal === 'function') {
                        window.showAuthModal('login');
                    }
                }, 350);
            }
        }
    } catch (e) {}
})();
