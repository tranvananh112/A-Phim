/**
 * A PHIM — Mobile Bottom Navigation Bar JS (Synced from APhim Super)
 * 5 Tabs: Khám phá — Thể loại — [Trang chủ Floating Gold Medallion] — Lịch sử — Tài khoản
 * Precision viewport-exact curved notch SVG, 6 GPU Noel rim fairy lights, tactile feedback
 */
(function () {
    'use strict';

    function getCurrentUser() {
        try {
            if (typeof authService !== 'undefined' && authService && typeof authService.getCurrentUser === 'function') {
                const u = authService.getCurrentUser();
                if (u) return u;
            }
            const stored = localStorage.getItem('cinestream_user') || localStorage.getItem('user') || localStorage.getItem('A Phim_user') || localStorage.getItem('currentUser') || localStorage.getItem('aphim_admin_user');
            if (stored) return JSON.parse(stored);
        } catch (e) {}
        return null;
    }

    function getActiveTab() {
        const path = (window.location.pathname || '').toLowerCase();
        const search = (window.location.search || '').toLowerCase();

        if (path === '/' || path === '/index.html' || path === '') return 'home';
        if (path.includes('categories') || path.includes('countries')) return 'categories';
        if (path.includes('danh-sach') || path.includes('filter') || path.includes('search')) return 'discover';
        if (path.includes('lich-su') || (path.includes('profile') && search.includes('tab=history'))) return 'history';
        if (path.includes('profile') || path.includes('login') || path.includes('register')) return 'account';

        // Movie detail and watch pages stay neutral
        return '';
    }

    function buildNotchSvgMarkup() {
        const W = Math.max(320, Math.round(window.innerWidth || 390));
        const H = 62;
        const wireY = 0.8;
        const cx = W / 2;

        let orbCenterY = 5;
        let cradleR = 33.5;
        let filletR = 13;
        if (W <= 360) {
            orbCenterY = 5;
            cradleR = 29;
            filletR = 11;
        } else if (W <= 390) {
            orbCenterY = 5;
            cradleR = 31.2;
            filletR = 12;
        }

        const sumR = cradleR + filletR;
        const dy = filletR - orbCenterY;
        const dx = Math.sqrt(Math.max(1, sumR * sumR - dy * dy));
        const tFrac = cradleR / sumR;
        const joinX = dx * tFrac;
        const joinY = orbCenterY + dy * tFrac;

        const lx0Num = cx - dx;
        const lx0 = lx0Num.toFixed(2);
        const lxt = (cx - joinX).toFixed(2);
        const rxt = (cx + joinX).toFixed(2);
        const rx0 = (cx + dx).toFixed(2);
        const jtY = joinY.toFixed(2);

        const fillPath = [
            `M 0,${H}`,
            `L 0,${wireY}`,
            `L ${lx0},${wireY}`,
            `A ${filletR} ${filletR} 0 0 1 ${lxt},${jtY}`,
            `A ${cradleR} ${cradleR} 0 0 0 ${rxt},${jtY}`,
            `A ${filletR} ${filletR} 0 0 1 ${rx0},${wireY}`,
            `L ${W},${wireY}`,
            `L ${W},${H}`,
            'Z'
        ].join(' ');

        const strokePath = [
            `M 0,${wireY}`,
            `L ${lx0},${wireY}`,
            `A ${filletR} ${filletR} 0 0 1 ${lxt},${(joinY + 0.35).toFixed(2)}`,
            `A ${cradleR} ${cradleR} 0 0 0 ${rxt},${(joinY + 0.35).toFixed(2)}`,
            `A ${filletR} ${filletR} 0 0 1 ${rx0},${wireY}`,
            `L ${W},${wireY}`
        ].join(' ');

        const bulbs = [
            { x: +(lx0Num * 0.18).toFixed(1), color: 'red',   group: 'odd'  },
            { x: +(lx0Num * 0.49).toFixed(1), color: 'green', group: 'even' },
            { x: +(lx0Num * 0.80).toFixed(1), color: 'gold',  group: 'odd'  },
            { x: +(W - lx0Num * 0.80).toFixed(1), color: 'blue',  group: 'even' },
            { x: +(W - lx0Num * 0.49).toFixed(1), color: 'red',   group: 'odd'  },
            { x: +(W - lx0Num * 0.18).toFixed(1), color: 'green', group: 'even' }
        ];

        const lightH = 18;
        const lightCy = 8.8;

        const shellNodes = bulbs.map(b =>
            `<circle class="bn-noel-shell bn-noel-shell-${b.color}" cx="${b.x}" cy="${lightCy}" r="3.65" stroke-width="1.1"></circle>`
        ).join('');

        const renderLitNodes = (groupName, suffix) => bulbs
            .filter(b => b.group === groupName)
            .map(b => `
                <circle class="bn-noel-halo" cx="${b.x}" cy="${lightCy}" r="7.5" fill="url(#bn-noel-halo-${b.color}-${suffix})"></circle>
                <circle class="bn-noel-core" cx="${b.x}" cy="${lightCy}" r="3.2" fill="url(#bn-noel-core-${b.color}-${suffix})"></circle>
                <circle class="bn-noel-glint" cx="${(b.x - 1.05).toFixed(1)}" cy="${(lightCy - 1.05).toFixed(1)}" r="0.95" fill="#ffffff" fill-opacity="0.92"></circle>
            `).join('');

        const buildLitDefs = (suffix) => `
            <defs>
                <radialGradient id="bn-noel-core-red-${suffix}" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="#ffffff"></stop>
                    <stop offset="38%" stop-color="#ff5a5f"></stop>
                    <stop offset="100%" stop-color="#dc2626"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-core-green-${suffix}" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="#ffffff"></stop>
                    <stop offset="38%" stop-color="#4ade80"></stop>
                    <stop offset="100%" stop-color="#16a34a"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-core-gold-${suffix}" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="#ffffff"></stop>
                    <stop offset="38%" stop-color="#ffe45e"></stop>
                    <stop offset="100%" stop-color="#f59e0b"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-core-blue-${suffix}" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="#ffffff"></stop>
                    <stop offset="38%" stop-color="#38bdf8"></stop>
                    <stop offset="100%" stop-color="#2563eb"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-halo-red-${suffix}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#ff4d57" stop-opacity="0.68"></stop>
                    <stop offset="100%" stop-color="#ff4d57" stop-opacity="0"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-halo-green-${suffix}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#22c55e" stop-opacity="0.64"></stop>
                    <stop offset="100%" stop-color="#22c55e" stop-opacity="0"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-halo-gold-${suffix}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#facc15" stop-opacity="0.72"></stop>
                    <stop offset="100%" stop-color="#facc15" stop-opacity="0"></stop>
                </radialGradient>
                <radialGradient id="bn-noel-halo-blue-${suffix}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.68"></stop>
                    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"></stop>
                </radialGradient>
            </defs>
        `;

        return `
            <svg class="bn-bg-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="bn-glass-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#161c2a" stop-opacity="1"></stop>
                        <stop offset="100%" stop-color="#0d111b" stop-opacity="1"></stop>
                    </linearGradient>
                    <linearGradient id="bn-glass-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="rgba(203, 213, 225, 0.34)"></stop>
                        <stop offset="34%" stop-color="rgba(203, 213, 225, 0.42)"></stop>
                        <stop offset="50%" stop-color="rgba(250, 204, 21, 0.56)"></stop>
                        <stop offset="66%" stop-color="rgba(203, 213, 225, 0.42)"></stop>
                        <stop offset="100%" stop-color="rgba(203, 213, 225, 0.34)"></stop>
                    </linearGradient>
                </defs>
                <path class="bn-bg-fill" d="${fillPath}" fill="url(#bn-glass-fill)" stroke="none"></path>
                <path class="bn-bg-rim" d="${strokePath}" fill="none" stroke="url(#bn-glass-stroke)" stroke-width="1.3" stroke-linecap="round"></path>
            </svg>
            <div class="bn-noel-lights-wrap" aria-hidden="true">
                <svg class="bn-noel-layer bn-noel-shells-svg" viewBox="0 0 ${W} ${lightH}" preserveAspectRatio="none">${shellNodes}</svg>
                <svg class="bn-noel-layer bn-noel-lit-layer bn-noel-lit-odd" viewBox="0 0 ${W} ${lightH}" preserveAspectRatio="none">${buildLitDefs('odd')}${renderLitNodes('odd', 'odd')}</svg>
                <svg class="bn-noel-layer bn-noel-lit-layer bn-noel-lit-even" viewBox="0 0 ${W} ${lightH}" preserveAspectRatio="none">${buildLitDefs('even')}${renderLitNodes('even', 'even')}</svg>
            </div>
        `;
    }

    const HOME_ICON_SVG = `
        <svg class="bn-center-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path class="bn-home-solid" d="M10.75 3.1a2 2 0 0 1 2.5 0l7.1 5.9a1.85 1.85 0 0 1 .65 1.41v8.34A2.25 2.25 0 0 1 18.75 21H15.5a1 1 0 0 1-1-1v-4.25a2.5 2.5 0 0 0-5 0V20a1 1 0 0 1-1 1H5.25A2.25 2.25 0 0 1 3 18.75v-8.34c0-.55.24-1.06.65-1.41l7.1-5.9Z" fill="currentColor"/>
        </svg>
    `;

    function buildDock() {
        const existing = document.getElementById('bottom-nav-dock');
        if (existing) existing.remove();

        const dock = document.createElement('nav');
        dock.id = 'bottom-nav-dock';
        dock.setAttribute('aria-label', 'Bottom Navigation');

        const active = getActiveTab();

        dock.innerHTML = `
            ${buildNotchSvgMarkup()}
            <div class="bn-safe-apron" aria-hidden="true"></div>

            <div class="bn-tabs-container">
                <!-- 1. Khám phá (3D Glossy Bento Grid — optically balanced 16.6x16.6) -->
                <a href="danh-sach.html?list=phim-moi-cap-nhat" class="bn-tab ${active === 'discover' ? 'active' : ''}" id="bn-tab-discover" aria-label="Khám phá phim mới">
                    <svg class="bn-tab-icon bn-icon-3d" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <defs>
                            <linearGradient id="bn3d-sky-a" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stop-color="#67e8f9"/>
                                <stop offset="55%" stop-color="#0ea5e9"/>
                                <stop offset="100%" stop-color="#1d4ed8"/>
                            </linearGradient>
                            <linearGradient id="bn3d-sky-b" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stop-color="#fde68a"/>
                                <stop offset="55%" stop-color="#f59e0b"/>
                                <stop offset="100%" stop-color="#ea580c"/>
                            </linearGradient>
                            <linearGradient id="bn3d-sky-c" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stop-color="#93c5fd"/>
                                <stop offset="55%" stop-color="#3b82f6"/>
                                <stop offset="100%" stop-color="#1e40af"/>
                            </linearGradient>
                        </defs>
                        <rect x="3.7" y="3.7" width="7.4" height="7.4" rx="2.2" fill="url(#bn3d-sky-a)"/>
                        <rect x="4.8" y="4.45" width="5.2" height="1.9" rx="0.95" fill="#ffffff" fill-opacity="0.45"/>
                        <rect x="12.9" y="3.7" width="7.4" height="7.4" rx="2.2" fill="url(#bn3d-sky-b)"/>
                        <rect x="14.0" y="4.45" width="5.2" height="1.9" rx="0.95" fill="#ffffff" fill-opacity="0.48"/>
                        <rect x="3.7" y="12.9" width="7.4" height="7.4" rx="2.2" fill="url(#bn3d-sky-c)"/>
                        <rect x="4.8" y="13.65" width="5.2" height="1.9" rx="0.95" fill="#ffffff" fill-opacity="0.42"/>
                        <rect x="12.9" y="12.9" width="7.4" height="7.4" rx="2.2" fill="url(#bn3d-sky-a)"/>
                        <rect x="14.0" y="13.65" width="5.2" height="1.9" rx="0.95" fill="#ffffff" fill-opacity="0.45"/>
                    </svg>
                    <span class="bn-tab-label">Khám phá</span>
                </a>

                <!-- 2. Thể loại (3D Glossy Cinema Clapperboard — optically balanced 16.6x16.4) -->
                <a href="categories.html" class="bn-tab ${active === 'categories' ? 'active' : ''}" id="bn-tab-categories" aria-label="Thể loại phim">
                    <svg class="bn-tab-icon bn-icon-3d" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <defs>
                            <linearGradient id="bn3d-cat-body" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#fb7185"/>
                                <stop offset="52%" stop-color="#e11d48"/>
                                <stop offset="100%" stop-color="#9f1239"/>
                            </linearGradient>
                            <linearGradient id="bn3d-cat-top" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stop-color="#fda4af"/>
                                <stop offset="50%" stop-color="#f43f5e"/>
                                <stop offset="100%" stop-color="#be123c"/>
                            </linearGradient>
                        </defs>
                        <rect x="3.7" y="8.4" width="16.6" height="11.8" rx="2.7" fill="url(#bn3d-cat-body)"/>
                        <rect x="3.7" y="3.8" width="16.6" height="5" rx="2" fill="url(#bn3d-cat-top)"/>
                        <path class="bn3d-stripe" d="M7.2 3.8l2 5H6.8l-2-5h2.4zm5.5 0l2 5h-2.4l-2-5h2.4zm5.5 0l2 5h-2.4l-2-5h2.4z" fill="#ffffff" fill-opacity="0.78"/>
                        <rect x="4.6" y="4.4" width="14.8" height="1.1" rx="0.55" fill="#ffffff" fill-opacity="0.34"/>
                        <path class="bn3d-play" d="M10.2 11.75a.65.65 0 0 1 .98-.56l4.05 2.45a.65.65 0 0 1 0 1.12l-4.05 2.45a.65.65 0 0 1-.98-.56v-4.9z" fill="#ffffff"/>
                        <rect x="5" y="18.5" width="14" height="0.85" rx="0.42" fill="#4c0519" fill-opacity="0.28"/>
                    </svg>
                    <span class="bn-tab-label">Thể loại</span>
                </a>

                <!-- 3. Floating Center Home Medallion -->
                <a href="index.html" class="bn-tab-center ${active === 'home' ? 'active' : ''}" id="bn-tab-home" aria-label="Trang chủ">
                    <div class="bn-center-circle">
                        ${HOME_ICON_SVG}
                    </div>
                    <span class="bn-center-indicator" aria-hidden="true"></span>
                </a>

                <!-- 4. Lịch sử (3D Glossy Emerald-Teal Clock Orb — r=10 optical parity with squares) -->
                <a href="profile.html?tab=history" class="bn-tab ${active === 'history' ? 'active' : ''}" id="bn-tab-history" aria-label="Lịch sử xem" onclick="return handleHistoryTabClick(event)">
                    <svg class="bn-tab-icon bn-icon-3d" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <defs>
                            <radialGradient id="bn3d-his-orb" cx="35%" cy="28%" r="72%">
                                <stop offset="0%" stop-color="#6ee7b7"/>
                                <stop offset="48%" stop-color="#10b981"/>
                                <stop offset="100%" stop-color="#0f766e"/>
                            </radialGradient>
                        </defs>
                        <circle class="bn3d-his-bg" cx="12" cy="12" r="10" fill="url(#bn3d-his-orb)"/>
                        <ellipse cx="9.3" cy="6.1" rx="4.6" ry="1.95" transform="rotate(-24 9.3 6.1)" fill="#ffffff" fill-opacity="0.38"/>
                        <circle class="bn3d-his-dial" cx="12" cy="12" r="6.5" fill="#064e3b" fill-opacity="0.20"/>
                        <path class="bn3d-white-stroke" d="M12 7.8v4.35l3.05 1.85" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                        <path class="bn3d-white-stroke" d="M5.9 10.5A6.35 6.35 0 0 1 12 5.65a6.35 6.35 0 0 1 4.5 1.85" stroke="#ecfdf5" stroke-width="1.45" stroke-linecap="round"/>
                        <path class="bn3d-white-stroke" d="M5.15 8.05l.5 2.6 2.55-.7" stroke="#ffffff" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle class="bn3d-his-pin" cx="12" cy="12.15" r="1.15" fill="#d1fae5"/>
                    </svg>
                    <span class="bn-tab-label">Lịch sử</span>
                </a>

                <!-- 5. Tài khoản (3D Glossy Royal Indigo-Violet Orb — r=10 optical parity with squares) -->
                <a href="profile.html?tab=account" class="bn-tab ${active === 'account' ? 'active' : ''}" id="bn-tab-account" aria-label="Tài khoản" onclick="return handleAccountTabClick(event)">
                    <svg class="bn-tab-icon bn-icon-3d" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <defs>
                            <radialGradient id="bn3d-acc-orb" cx="35%" cy="28%" r="72%">
                                <stop offset="0%" stop-color="#c4b5fd"/>
                                <stop offset="48%" stop-color="#7c3aed"/>
                                <stop offset="100%" stop-color="#3730a3"/>
                            </radialGradient>
                            <linearGradient id="bn3d-acc-sil" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="100%" stop-color="#ddd6fe"/>
                            </linearGradient>
                            <clipPath id="bn3d-acc-clip">
                                <circle cx="12" cy="12" r="10"/>
                            </clipPath>
                        </defs>
                        <circle class="bn3d-acc-bg" cx="12" cy="12" r="10" fill="url(#bn3d-acc-orb)"/>
                        <ellipse cx="9.3" cy="6.1" rx="4.6" ry="1.95" transform="rotate(-24 9.3 6.1)" fill="#ffffff" fill-opacity="0.36"/>
                        <g clip-path="url(#bn3d-acc-clip)">
                            <circle class="bn3d-acc-head" cx="12" cy="9.9" r="3.45" fill="url(#bn3d-acc-sil)"/>
                            <path class="bn3d-acc-body" d="M5.4 21.5c.55-3.6 3.25-5.9 6.6-5.9s6.05 2.3 6.6 5.9z" fill="url(#bn3d-acc-sil)"/>
                        </g>
                    </svg>
                    <span class="bn-tab-label">Tài khoản</span>
                </a>
            </div>
        `;

        document.body.appendChild(dock);
        attachInstantDockInteractions(dock);
    }

    function attachInstantDockInteractions(dock) {
        if (!dock) return;

        let pressStartY = 0;
        let pressStartX = 0;
        let activePressedTab = null;

        dock.addEventListener('touchstart', function (e) {
            const tab = e.target.closest('.bn-tab, .bn-tab-center');
            if (!tab) return;
            const t = e.touches && e.touches[0];
            pressStartX = t ? t.clientX : 0;
            pressStartY = t ? t.clientY : 0;
            activePressedTab = tab;
            tab.classList.add('bn-pressing');
            if (typeof window.triggerHaptic === 'function') {
                window.triggerHaptic(5);
            }
        }, { passive: true });

        dock.addEventListener('touchmove', function (e) {
            if (!activePressedTab) return;
            const t = e.touches && e.touches[0];
            if (!t) return;
            if (Math.abs(t.clientY - pressStartY) > 8 || Math.abs(t.clientX - pressStartX) > 10) {
                activePressedTab.classList.remove('bn-pressing');
                activePressedTab = null;
            }
        }, { passive: true });

        function clearPressState() {
            if (activePressedTab) {
                activePressedTab.classList.remove('bn-pressing');
                activePressedTab = null;
            }
        }

        dock.addEventListener('touchend', clearPressState, { passive: true });
        dock.addEventListener('touchcancel', clearPressState, { passive: true });

        dock.addEventListener('click', function (e) {
            const tab = e.target.closest('.bn-tab, .bn-tab-center');
            if (!tab) return;
            const tabId = tab.id || '';
            const isGuestAccountTap = tabId === 'bn-tab-account' && !getCurrentUser() && typeof window.showAuthModal === 'function';
            if (isGuestAccountTap) return;
            dock.querySelectorAll('.bn-tab, .bn-tab-center').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    }

    window.handleFavoritesTabClick = function (e) {
        if (window.location.pathname.includes('profile')) {
            if (e) e.preventDefault();
            if (typeof switchTab === 'function') switchTab('favorites');
            return false;
        }
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        window.location.href = 'profile.html?tab=favorites';
        return false;
    };

    window.handleHistoryTabClick = function (e) {
        if (window.location.pathname.includes('profile')) {
            if (e) e.preventDefault();
            if (typeof switchTab === 'function') switchTab('history');
            return false;
        }
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        window.location.href = 'profile.html?tab=history';
        return false;
    };

    window.handleAccountTabClick = function (e) {
        const user = getCurrentUser();
        if (!user && typeof window.showAuthModal === 'function') {
            if (e) e.preventDefault();
            window.showAuthModal('login');
            return false;
        }
        if (window.location.pathname.includes('profile')) {
            if (e) e.preventDefault();
            if (typeof switchTab === 'function') switchTab('account');
            return false;
        }
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        window.location.href = 'profile.html?tab=account';
        return false;
    };

    let lastBuiltWidth = 0;

    function init() {
        if (window.innerWidth >= 1024) {
            const existing = document.getElementById('bottom-nav-dock');
            if (existing) existing.remove();
            lastBuiltWidth = 0;
            return;
        }
        const curW = Math.round(window.innerWidth);
        if (document.getElementById('bottom-nav-dock') && Math.abs(curW - lastBuiltWidth) < 2) {
            return;
        }
        lastBuiltWidth = curW;
        buildDock();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(init, 140);
    });

    window.addEventListener('orientationchange', function () {
        lastBuiltWidth = 0;
        setTimeout(init, 200);
    });

    window.rebuildBottomNav = function () {
        lastBuiltWidth = 0;
        document.getElementById('bottom-nav-dock')?.remove();
        init();
    };
})();
