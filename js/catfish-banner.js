/**
 * APhim — Ad Management System: Catfish Bottom, Top Bar, Popup 5 Ô, Under Video
 * Version: 8.2 | 2026-12-23
 *
 * 1. Top Bar: Hàng 1 gồm MB66 + 78w (giữ đúng tỷ lệ 728x90) + Hàng 2 gồm HI88 + QQ88 (1090x66)
 * 2. Catfish Bottom: Hàng 1 gồm đủ 5 banner full ngang màn hình (VSBet | ColaTV | ColaScore | 78w | C168) + Hàng 2 gồm HI88 + QQ88 (1090x66 căn giữa)
 * 3. Popup (4 ô): MB66 | C168 | HI88 | QQ88 — Desktop 4 ngang, Mobile 2 trên + 2 dưới bằng nhau bo sát
 * 4. Under Video (watch.html & movie-detail.html): 2 banner ngang (HI88 | QQ88)
 */

(function () {
    'use strict';

    var HI88_URL = 'https://shortlink.linkroyal.workers.dev/book1421';
    var QQ88_URL = 'https://shortlink.linkroyal.workers.dev/booking473';
    var HI88_IMG_WIDE      = '/quangcao/hi88/y-gif-728x90-tet.webp?v=20261227';
    var HI88_IMG_WIDE_FB   = '/quangcao/hi88/y-gif-728x90-tet.gif?v=20261227';
    var HI88_IMG_1090      = '/quangcao/hi88/y-gif-1090x66-tet.webp?v=20261227b';
    var HI88_IMG_1090_FB   = '/quangcao/hi88/y-gif-1090x66-tet.gif?v=20261227b';
    var HI88_IMG_1090_2    = '/quangcao/hi88/y-gif-1090x66-tet.webp?v=20261227b';
    var HI88_IMG_1090_2_FB = '/quangcao/hi88/y-gif-1090x66-tet.gif?v=20261227b';
    var HI88_IMG_SQ        = '/quangcao/hi88/y-gif-500x500-tet.webp?v=20261227';
    var HI88_IMG_SQ_FB     = '/quangcao/hi88/y-gif-500x500-tet.gif?v=20261227';
    var QQ88_IMG_WIDE      = '/quangcao/q88/gif-R-728x90-qq88-tet.webp?v=20261227';
    var QQ88_IMG_WIDE_FB   = '/quangcao/q88/gif-R-728x90-qq88-tet.gif?v=20261227';
    var QQ88_IMG_1090      = '/quangcao/q88/gif-R-1090x66-qq88-tet.webp?v=20261227b';
    var QQ88_IMG_1090_FB   = '/quangcao/q88/gif-R-1090x66-qq88-tet.gif?v=20261227b';
    var QQ88_IMG_SQ        = '/quangcao/q88/gif-R-500x500-qq88-tet.webp?v=20261227';
    var QQ88_IMG_SQ_FB     = '/quangcao/q88/gif-R-500x500-qq88-tet.gif?v=20261227';
    var MB66_URL           = 'https://bit.ly/qtqctong2c240';
    var MB66_IMG_SQ        = '/quangcao/MB/300x300.webp?v=20261223';
    var MB66_IMG_SQ_FB     = '/quangcao/MB/300x300.gif?v=20261223';
    var MB66_IMG_WIDE      = '/quangcao/MB/728x90.webp?v=20261223';
    var MB66_IMG_WIDE_FB   = '/quangcao/MB/728x90.gif?v=20261223';
    var C168_URL           = 'https://c168n.biz/booking145';
    var C168_IMG_SQ        = '/quangcao/C1/300x300.webp?v=20261227';
    var C168_IMG_SQ_FB     = '/quangcao/C1/300x300.gif?v=20261227';
    var C168_IMG_WIDE      = '/quangcao/C1/728x90.webp?v=20261227';
    var C168_IMG_WIDE_FB   = '/quangcao/C1/728x90.gif?v=20261227';

    /* ─────────────────────────────────────────────────────────
       CONFIG (WebP động tối ưu kèm fallback GIF tự động)
    ───────────────────────────────────────────────────────── */
    var CONFIG = {
        // 1. CATFISH ĐÁY: Hàng 1 (5 banner full ngang bự & dài): VSBet + ColaTV + ColaScore + 78w + C168 | Hàng 2: HI88 + QQ88 (1090x66 căn giữa)
        catfish: {
            enabled: true,
            sessionKey: 'aphim_catfish_closed_v22',
            stake: null,
            extraBanners: [
                {
                    img: HI88_IMG_1090_2,
                    fallbackImg: HI88_IMG_1090_2_FB,
                    url: HI88_URL,
                    booking: 'book1421',
                    label: 'HI88 — Cược Một Nhận Hai (1090x66)'
                },
                {
                    img: QQ88_IMG_1090,
                    fallbackImg: QQ88_IMG_1090_FB,
                    url: QQ88_URL,
                    booking: 'booking473',
                    label: 'QQ88 — Giải Trí Đỉnh Cao (1090x66)'
                }
            ],
            banners: [
                {
                    img: '/quangcao/catfish/vsbet.webp',
                    fallbackImg: '/quangcao/catfish/vsbet.gif',
                    url: 'http://178.128.49.112/vsthethao.html',
                    label: 'VSBet — Bảo Hiểm Đơn Thể Thao 100%'
                },
                {
                    img: '/quangcao/catfish/colatv.webp',
                    fallbackImg: '/quangcao/catfish/colatv.gif',
                    url: 'http://178.128.49.112/colatv.html',
                    label: 'ColaTV — Trực Tiếp Bóng Đá'
                },
                {
                    img: '/quangcao/catfish/colascore.webp',
                    fallbackImg: '/quangcao/catfish/colascore.gif',
                    url: 'http://178.128.49.112/colaball.html',
                    label: 'ColaScore — Xem TTBĐ Full HD'
                },
                {
                    img: '/quangcao/78w/78win_banner_gif_729x90.webp?v=20261230',
                    fallbackImg: '/quangcao/78w/78win_banner_gif_729x90.gif?v=20261230',
                    url: 'https://bit.ly/7w109taydau',
                    label: '78w — Nạp Rút Cực Nhanh'
                },
                {
                    img: C168_IMG_WIDE,
                    fallbackImg: C168_IMG_WIDE_FB,
                    url: C168_URL,
                    label: 'C168 — Ưu Đãi Siêu Khủng'
                }
            ]
        },

        // 2. 4 POPUP: MB66 | C168 | HI88 | QQ88 (đã bỏ 78w khỏi popup)
        popup: {
            enabled: true,
            showAfterMs: 120,
            sessionKey: 'aphim_popup_session_v7',
            excludePaths: ['/admin'],
            banners: [
                {
                    img: MB66_IMG_SQ,
                    fallbackImg: MB66_IMG_SQ_FB,
                    url: MB66_URL,
                    label: 'MB66 — Thưởng Nạp Siêu Hấp Dẫn'
                },
                {
                    img: C168_IMG_SQ,
                    fallbackImg: C168_IMG_SQ_FB,
                    url: C168_URL,
                    label: 'C168 — Ưu Đãi Siêu Khủng'
                },
                {
                    img: HI88_IMG_SQ,
                    fallbackImg: HI88_IMG_SQ_FB,
                    url: HI88_URL,
                    booking: 'book1421',
                    label: 'HI88 — Nhà Cái Uy Tín Hàng Đầu'
                },
                {
                    img: QQ88_IMG_SQ,
                    fallbackImg: QQ88_IMG_SQ_FB,
                    url: QQ88_URL,
                    booking: 'booking473',
                    label: 'QQ88 — Giải Trí Đỉnh Cao'
                }
            ]
        },

        // 3. TOP BAR: Hàng trên MB66 + 78w | Hàng dưới 2 banner dài 1090x66 (HI88 + QQ88)
        catfishTop: {
            enabled: true,
            sessionKey: 'aphim_top_closed_v13',
            excludePaths: ['/admin'],
            banners: [
                {
                    img: MB66_IMG_WIDE,
                    fallbackImg: MB66_IMG_WIDE_FB,
                    url: MB66_URL,
                    label: 'MB66 — Thưởng Nạp Siêu Hấp Dẫn'
                },
                {
                    img: '/quangcao/78w/78win_banner_gif_729x90.webp?v=20261230',
                    fallbackImg: '/quangcao/78w/78win_banner_gif_729x90.gif?v=20261230',
                    url: 'https://bit.ly/7w109taydau',
                    label: '78w — Nạp Rút Cực Nhanh'
                }
            ],
            extraBanners: [
                {
                    img: HI88_IMG_1090,
                    fallbackImg: HI88_IMG_1090_FB,
                    url: HI88_URL,
                    booking: 'book1421',
                    label: 'HI88 — Nhà Cái Uy Tín Hàng Đầu (1090x66)'
                },
                {
                    img: QQ88_IMG_1090,
                    fallbackImg: QQ88_IMG_1090_FB,
                    url: QQ88_URL,
                    booking: 'booking473',
                    label: 'QQ88 — Giải Trí Đỉnh Cao (1090x66)'
                }
            ]
        },

        // 4. UNDER VIDEO: 2 banner đối tác (HI88 | QQ88)
        underAds: {
            enabled: true,
            intervalMs: 1400,
            banners: [],
            partnerBanners: [
                {
                    img: HI88_IMG_WIDE,
                    fallbackImg: HI88_IMG_WIDE_FB,
                    url: HI88_URL,
                    booking: 'book1421',
                    label: 'HI88 — Nhà Cái Uy Tín Hàng Đầu'
                },
                {
                    img: QQ88_IMG_WIDE,
                    fallbackImg: QQ88_IMG_WIDE_FB,
                    url: QQ88_URL,
                    booking: 'booking473',
                    label: 'QQ88 — Giải Trí Đỉnh Cao'
                }
            ]
        }
    };

    // ⚡ Preload ảnh popup CHỈ KHI popup chưa bị đóng trong phiên hiện tại
    try {
        if (CONFIG.popup && CONFIG.popup.enabled && !sessionStorage.getItem(CONFIG.popup.sessionKey)) {
            var _pb = CONFIG.popup.banners || [];
            for (var _pi = 0; _pi < _pb.length; _pi++) {
                if (_pb[_pi] && _pb[_pi].img) {
                    var _pImg = new Image();
                    _pImg.src = _pb[_pi].img;
                }
            }
        }
    } catch (e) {}

    /* ─────────────────────────────────────────────────────────
       HELPERS
    ───────────────────────────────────────────────────────── */
    function renderMedia(item, extraClass) {
        if (!item) return '';
        var cls = extraClass ? ' class="' + extraClass + '"' : '';
        if (item.isVideo || (item.img && item.img.toLowerCase().indexOf('.mp4') !== -1)) {
            return '<video src="' + item.img + '" autoplay loop muted playsinline disablePictureInPicture' + cls + ' style="width:100%; height:100%; object-fit:fill; display:block; pointer-events:none;"></video>';
        }
        var fbAttr = item.fallbackImg ? ' data-fb="' + item.fallbackImg + '" onerror="if(this.dataset.fb&&!this.dataset.fbd){this.dataset.fbd=\'1\';this.src=this.dataset.fb;}"' : '';
        return '<img src="' + item.img + '" alt="' + (item.label || '') + '"' + cls + fbAttr + ' loading="lazy" decoding="async" fetchpriority="low">';
    }

    function bookingAttr(item) {
        return item && item.booking ? ' data-booking="' + item.booking + '"' : '';
    }

    function getSession(key) {
        try { return sessionStorage.getItem(key); } catch (e) { return null; }
    }

    function setSession(key) {
        try { sessionStorage.setItem(key, '1'); } catch (e) {}
    }

    function currentPath() {
        return window.location.pathname || '/';
    }

    function isPathExcluded(list) {
        if (!list || !list.length) return false;
        var p = currentPath();
        for (var i = 0; i < list.length; i++) {
            if (p.indexOf(list[i]) !== -1) return true;
        }
        return false;
    }

    function isMobileDevice() {
        if (typeof window === 'undefined') return false;
        var ua = (navigator.userAgent || navigator.vendor || window.opera || '').toLowerCase();
        var isMobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua);
        var isNarrow = window.innerWidth <= 768;
        return isMobileUA || isNarrow;
    }

    function isBannerPermanentlyHidden(key) {
        try {
            if (localStorage.getItem(key + '_perm_closed') === 'true') {
                return true;
            }
            if (localStorage.getItem('aphim_all_banners_perm_closed') === 'true') {
                return true;
            }
        } catch (e) {}
        return false;
    }

    function isBannerHidden(key, usePageKey) {
        if (isBannerPermanentlyHidden(key)) return true;
        if (usePageKey) {
            var pageKey = key + '_' + (window.location.pathname || '/');
            if (getSession(pageKey)) return true;
        } else {
            if (getSession(key)) return true;
        }
        return false;
    }

    function registerBannerClose(key, usePageKey) {
        if (usePageKey) {
            var pageKey = key + '_' + (window.location.pathname || '/');
            setSession(pageKey);
        } else {
            setSession(key);
        }

        try {
            if (isMobileDevice()) {
                localStorage.setItem(key + '_perm_closed', 'true');
            } else {
                var countKey = key + '_close_count';
                var count = parseInt(localStorage.getItem(countKey) || '0', 10) + 1;
                localStorage.setItem(countKey, count.toString());
                if (count >= 3) {
                    localStorage.setItem(key + '_perm_closed', 'true');
                }
            }
        } catch (e) {}
    }

    /* ─────────────────────────────────────────────────────────
       1. CATFISH BOTTOM: Hàng 1 (2 HI88 + 2 QQ88) + Hàng 2 (3 banner cũ)
    ───────────────────────────────────────────────────────── */
    function shouldShowCatfish() {
        if (!CONFIG.catfish.enabled) return false;
        if (isPathExcluded(CONFIG.catfish.excludePaths)) return false;
        return !isBannerHidden(CONFIG.catfish.sessionKey, true);
    }

    function initCatfish() {
        if (document.getElementById('aphim-catfish')) return;
        if (!shouldShowCatfish()) return;

        var banners = CONFIG.catfish.banners || [];
        var extra = CONFIG.catfish.extraBanners || [];
        var stake = CONFIG.catfish.stake;
        var bar = document.createElement('div');
        bar.id = 'aphim-catfish';
        bar.setAttribute('role', 'complementary');
        bar.setAttribute('aria-label', 'Quảng cáo đối tác');

        var extraHTML = '';
        if (extra.length) {
            var extraItems = '';
            for (var eIdx = 0; eIdx < extra.length; eIdx++) {
                var eb = extra[eIdx];
                extraItems +=
                    '<a class="catfish-item catfish-partner-item" href="' + eb.url + '"' + bookingAttr(eb) + ' target="_blank" rel="noopener nofollow" aria-label="' + eb.label + '">' +
                        renderMedia(eb) +
                    '</a>';
            }
            extraHTML = '<div class="catfish-row-quad">' + extraItems + '</div>';
        }

        var itemsHTML = '';
        for (var i = 0; i < banners.length; i++) {
            var b = banners[i];
            itemsHTML +=
                '<a class="catfish-item catfish-col-' + (i + 1) + '" href="' + b.url + '"' + bookingAttr(b) + ' target="_blank" rel="noopener nofollow" aria-label="' + b.label + '">' +
                    renderMedia(b) +
                '</a>';
        }

        var rowHTML = banners.length ? '<div class="catfish-row-single cols-' + banners.length + '">' + itemsHTML + '</div>' : '';

        var stakeHTML = '';
        if (stake) {
            stakeHTML =
                '<div class="catfish-row-stake">' +
                    '<a class="catfish-stake-item" href="' + stake.url + '" target="_blank" rel="noopener nofollow" aria-label="' + stake.label + '">' +
                        renderMedia(stake) +
                    '</a>' +
                '</div>';
        }

        bar.innerHTML =
            '<div class="catfish-inner">' +
                stakeHTML +
                rowHTML +
                extraHTML +
            '</div>' +
            '<button id="aphim-catfish-close" title="Đóng quảng cáo" aria-label="Đóng">&#10005;</button>';

        document.body.appendChild(bar);
        document.body.classList.add('aphim-has-catfish');

        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                bar.classList.add('visible');
            });
        });

        var closeBtn = document.getElementById('aphim-catfish-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                bar.classList.remove('visible');
                document.body.classList.remove('aphim-has-catfish');
                setTimeout(function () {
                    if (bar.parentNode) bar.parentNode.removeChild(bar);
                }, 400);
                registerBannerClose(CONFIG.catfish.sessionKey, true);
            });
        }
    }

    /* ─────────────────────────────────────────────────────────
       2. CATFISH TOP: Hàng 1 (3 cũ) + Hàng 2 (2 HI88 + 2 QQ88)
    ───────────────────────────────────────────────────────── */
    function shouldShowCatfishTop() {
        if (!CONFIG.catfishTop.enabled) return false;
        if (isPathExcluded(CONFIG.catfishTop.excludePaths)) return false;
        return !isBannerHidden(CONFIG.catfishTop.sessionKey, true);
    }

    function initCatfishTop() {
        if (document.getElementById('aphim-catfish-top')) return;
        if (!shouldShowCatfishTop()) return;

        var banners = CONFIG.catfishTop.banners || [];
        var extra = CONFIG.catfishTop.extraBanners || [];
        if (!banners.length && !extra.length) return;
        var bar = document.createElement('div');
        bar.id = 'aphim-catfish-top';
        bar.setAttribute('role', 'complementary');
        bar.setAttribute('aria-label', 'Quảng cáo Top đối tác');

        var topRowHTML = '';
        if (banners.length) {
            var itemsHTML = '';
            for (var i = 0; i < banners.length; i++) {
                var b = banners[i];
                itemsHTML +=
                    '<a class="catfish-top-item" href="' + b.url + '"' + bookingAttr(b) + ' target="_blank" rel="noopener nofollow" aria-label="' + b.label + '">' +
                        renderMedia(b) +
                    '</a>';
            }
            topRowHTML = '<div class="catfish-top-row cols-' + banners.length + '">' + itemsHTML + '</div>';
        }

        var extraHTML = '';
        if (extra.length) {
            var extraItems = '';
            for (var eIdx = 0; eIdx < extra.length; eIdx++) {
                var eb = extra[eIdx];
                extraItems +=
                    '<a class="catfish-top-item catfish-top-partner-item" href="' + eb.url + '"' + bookingAttr(eb) + ' target="_blank" rel="noopener nofollow" aria-label="' + eb.label + '">' +
                        renderMedia(eb) +
                    '</a>';
            }
            extraHTML = '<div class="catfish-top-row-quad">' + extraItems + '</div>';
        }

        bar.innerHTML =
            '<div class="catfish-top-inner">' +
                '<div class="catfish-top-stack">' +
                    topRowHTML +
                    extraHTML +
                '</div>' +
                '<button id="aphim-catfish-top-close" title="Đóng quảng cáo" aria-label="Đóng">&#10005;</button>' +
            '</div>';

        document.body.appendChild(bar);

        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                bar.classList.add('visible');
            });
        });

        var closeBtn = document.getElementById('aphim-catfish-top-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                bar.classList.remove('visible');
                setTimeout(function () {
                    if (bar.parentNode) bar.parentNode.removeChild(bar);
                }, 400);
                registerBannerClose(CONFIG.catfishTop.sessionKey, true);
            });
        }
    }

    /* ─────────────────────────────────────────────────────────
       3. 5 POPUP: Desktop 5 ngang | Mobile 3 trên + 2 dưới bằng nhau bo sát
    ───────────────────────────────────────────────────────── */
    function shouldShowPopup() {
        if (!CONFIG.popup.enabled) return false;
        if (isPathExcluded(CONFIG.popup.excludePaths)) return false;
        try {
            if (sessionStorage.getItem(CONFIG.popup.sessionKey)) {
                return false;
            }
        } catch (e) {}
        return true;
    }

    function initPopup() {
        if (document.getElementById('aphim-popup-overlay')) return;
        if (!shouldShowPopup()) return;

        var banners = CONFIG.popup.banners || [];
        if (!banners.length) return;
        var buildBox = function (b) {
            return (
                '<a class="aph-popup-box" href="' + b.url + '"' + bookingAttr(b) + ' target="_blank" rel="noopener nofollow" aria-label="' + b.label + '">' +
                    renderMedia(b) +
                '</a>'
            );
        };

        var row1HTML = '';
        var row2HTML = '';
        var splitAt = banners.length === 4 ? 2 : 3;
        for (var i = 0; i < banners.length; i++) {
            if (i < splitAt) row1HTML += buildBox(banners[i]);
            else row2HTML += buildBox(banners[i]);
        }

        var colsHTML =
            '<div class="aph-popup-group is-row-top"><div class="aph-popup-group-inner">' + row1HTML + '</div></div>' +
            (row2HTML ? '<div class="aph-popup-group is-row-bot"><div class="aph-popup-group-inner">' + row2HTML + '</div></div>' : '');

        var modeClass = banners.length <= 2
            ? 'aph-popup-dual-mode'
            : (banners.length === 4 ? 'aph-popup-quad-mode' : 'aph-popup-triple-mode');

        var overlay = document.createElement('div');
        overlay.id = 'aphim-popup-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Quảng cáo đối tác');

        overlay.innerHTML =
            '<div class="aph-popup-wrapper ' + modeClass + '">' +
                '<button id="aphim-popup-close-btn" title="Đóng quảng cáo" aria-label="Đóng">&#10005;</button>' +
                '<div id="aphim-popup" class="aph-popup-card">' +
                    '<div class="aph-popup-triple-row">' +
                        colsHTML +
                    '</div>' +
                '</div>' +
            '</div>';

        document.body.appendChild(overlay);

        var showTimer = setTimeout(function () {
            requestAnimationFrame(function () {
                overlay.classList.add('visible');
            });
        }, CONFIG.popup.showAfterMs);

        function escH(e) {
            if (e.key === 'Escape') {
                closePopup();
            }
        }

        function closePopup() {
            clearTimeout(showTimer);
            document.removeEventListener('keydown', escH);
            try {
                sessionStorage.setItem(CONFIG.popup.sessionKey, 'closed');
            } catch (e) {}
            overlay.classList.remove('visible');
            setTimeout(function () {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            }, 260);
        }

        var closeBtn = document.getElementById('aphim-popup-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                closePopup();
            });
        }
        overlay.addEventListener('click', function (e) {
            if (e.target.closest('.aph-popup-box')) {
                return;
            }
            closePopup();
        });
        document.addEventListener('keydown', escH);
    }

    /* ─────────────────────────────────────────────────────────
       4. UNDER VIDEO: Hàng 1 (3 cũ) + Hàng 2 (2 mới: HI88 | QQ88 hiện đồng thời cả Desktop & Mobile)
    ───────────────────────────────────────────────────────── */
    function initUnderAds() {
        if (!CONFIG.underAds.enabled) return;
        var containers = document.querySelectorAll('#watch-episodes-ad, #movie-detail-content-ad');
        if (!containers || !containers.length) return;

        var banners = CONFIG.underAds.banners || [];
        var partners = CONFIG.underAds.partnerBanners || [];
        var n = banners.length;

        containers.forEach(function (container) {
            var desktopItemsHTML = '';
            var mobileSlidesHTML = '';

            for (var i = 0; i < n; i++) {
                var b = banners[i];
                desktopItemsHTML +=
                    '<a href="' + b.url + '"' + bookingAttr(b) + ' target="_blank" rel="noopener nofollow" class="watch-ad-col-item" aria-label="' + b.label + '">' +
                        renderMedia(b) +
                    '</a>';

                mobileSlidesHTML +=
                    '<div class="watch-ad-mobile-slide' + (i === 0 ? ' active' : '') + '">' +
                        '<a href="' + b.url + '"' + bookingAttr(b) + ' target="_blank" rel="noopener nofollow" aria-label="' + b.label + '">' +
                            renderMedia(b) +
                        '</a>' +
                    '</div>';
            }

            var partnerHTML = '';
            if (partners.length) {
                var partnerItems = '';
                for (var pIdx = 0; pIdx < partners.length; pIdx++) {
                    var pb = partners[pIdx];
                    partnerItems +=
                        '<a href="' + pb.url + '"' + bookingAttr(pb) + ' target="_blank" rel="noopener nofollow" class="watch-ad-col-item watch-ad-partner-item" aria-label="' + pb.label + '">' +
                            renderMedia(pb) +
                        '</a>';
                }
                partnerHTML = '<div class="watch-ad-pair-row">' + partnerItems + '</div>';
            }

            var wrapper = document.createElement('div');
            wrapper.className = 'watch-ad-responsive-container';
            wrapper.innerHTML =
                (n > 0 ? '<div class="watch-ad-desktop-row">' + desktopItemsHTML + '</div>' : '') +
                (n > 0 ? '<div class="watch-ad-mobile-slider">' + mobileSlidesHTML + '</div>' : '') +
                partnerHTML;

            var btn = container.querySelector('.watch-ad-close-btn, button');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.innerHTML = '&#10005;';
            }
            btn.className = 'watch-ad-close-btn';
            btn.removeAttribute('style');
            btn.setAttribute('title', 'Đóng quảng cáo');
            btn.setAttribute('aria-label', 'Đóng quảng cáo');
            btn.onclick = function (e) {
                e.stopPropagation();
                container.style.display = 'none';
            };

            container.innerHTML = '';
            container.appendChild(btn);
            container.appendChild(wrapper);

            var mobileSliderEl = container.querySelector('.watch-ad-mobile-slider');
            if (mobileSliderEl) {
                var currentMobIdx = 0;
                var mobSlides = mobileSliderEl.querySelectorAll('.watch-ad-mobile-slide');
                if (mobSlides && mobSlides.length > 1) {
                    setInterval(function () {
                        if (document.hidden) return;
                        mobSlides[currentMobIdx].classList.remove('active');
                        currentMobIdx = (currentMobIdx + 1) % mobSlides.length;
                        mobSlides[currentMobIdx].classList.add('active');
                    }, CONFIG.underAds.intervalMs);
                }
            }
        });
    }

    /* ─────────────────────────────────────────────────────────
       BOOTSTRAP
    ───────────────────────────────────────────────────────── */
    function boot() {
        initCatfish();
        initCatfishTop();
        initPopup();
        initUnderAds();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
