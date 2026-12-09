/**
 * ⚡ APHIM — Máy Chủ & Ping HTTP Engine (Static-Host Compatible Popover Kính Mờ)
 * Đo độ trễ HTTP trực tiếp đến CDN video bằng fetch(no-cors) không gây lỗi CORS,
 * hiển thị danh sách máy chủ dạng popover kính mờ tinh gọn và chuyển server 1 chạm.
 */
(function () {
    'use strict';

    const pingCache = new Map();
    let currentTriggerEl = null;

    function getEpisodesList() {
        return (window.currentMovie && window.currentMovie.episodes) || window.initialEpisodes || [];
    }

    function getServerTestUrl(server, targetEpName) {
        if (!server || !server.server_data || !server.server_data.length) return '';
        const list = server.server_data;
        if (targetEpName) {
            const ep = list.find(e => e.name === targetEpName || e.slug === targetEpName);
            if (ep && (ep.link_m3u8 || ep.link_embed)) return ep.link_m3u8 || ep.link_embed;
        }
        return list[0]?.link_m3u8 || list[0]?.link_embed || '';
    }

    function formatPingData(elapsed, isOk) {
        if (!isOk) {
            return { ok: false, ping: elapsed, status: 'error', text: 'Lỗi' };
        }
        const ms = Math.max(12, Math.round(elapsed));
        if (ms < 380) {
            return { ok: true, ping: ms, status: 'fast', text: 'Nhanh' };
        } else if (ms < 850) {
            return { ok: true, ping: ms, status: 'good', text: 'Trung bình' };
        } else {
            return { ok: true, ping: ms, status: 'slow', text: 'Chậm' };
        }
    }

    // Đo RTT thực tế bằng fetch(no-cors) — chạy trực tiếp trên Cloudflare Pages không cần backend proxy và không báo lỗi CORS
    async function measureHttpPing(url) {
        if (!url) return { ok: false, ping: -1, status: 'error', text: 'Không khả dụng' };

        const cached = pingCache.get(url);
        if (cached && (Date.now() - cached.time < 30000)) {
            return cached.data;
        }

        let pingResult = null;
        const start = performance.now();
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3500);
            await fetch(url, {
                method: 'GET',
                mode: 'no-cors',
                cache: 'no-store',
                credentials: 'omit',
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            const elapsed = performance.now() - start;
            pingResult = formatPingData(elapsed, true);
        } catch (err) {
            pingResult = { ok: false, ping: -1, status: 'error', text: 'Chậm/Lỗi' };
        }

        pingCache.set(url, { time: Date.now(), data: pingResult });
        return pingResult;
    }

    window.renderSignalBars = function (status, isMini = false) {
        let bar1Color = '#334155';
        let bar2Color = '#334155';
        let bar3Color = '#334155';
        let bar4Color = '#334155';

        if (status === 'fast') {
            bar1Color = bar2Color = bar3Color = bar4Color = '#10b981';
        } else if (status === 'good') {
            bar1Color = bar2Color = bar3Color = '#f59e0b';
        } else if (status === 'slow') {
            bar1Color = bar2Color = '#f43f5e';
        } else if (status === 'error') {
            bar1Color = '#ef4444';
        } else {
            bar1Color = bar2Color = bar3Color = bar4Color = '#64748b';
        }

        const sz = isMini ? 14 : 18;
        return `
            <svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" class="flex-shrink-0">
                <rect x="2" y="15" width="3.5" height="6" rx="1" fill="${bar1Color}" />
                <rect x="7.5" y="11" width="3.5" height="10" rx="1" fill="${bar2Color}" />
                <rect x="13" y="7" width="3.5" height="14" rx="1" fill="${bar3Color}" />
                <rect x="18.5" y="3" width="3.5" height="18" rx="1" fill="${bar4Color}" />
            </svg>
        `;
    };

    window.getServerPingDataSync = function (server) {
        if (!server) return null;
        const currentEpName = window.currentEpisode?.name || '';
        const testUrl = getServerTestUrl(server, currentEpName);
        if (!testUrl) return null;
        return pingCache.get(testUrl)?.data || null;
    };

    function getCleanServerTitle(server, index, allServers) {
        if (!server) return `Máy chủ #${index + 1}`;
        const rawName = (server.original_server_name || server.server_name || '').trim();
        const lower = rawName.toLowerCase();
        if (lower.includes('4k')) return '4K';
        if (lower.includes('dự phòng') || lower.includes('du phong')) return 'Dự phòng';

        let cat = 'Vietsub';
        if (lower.includes('song ngữ') || lower.includes('song ngu') || lower.includes('bilingual')) {
            cat = 'Song Ngữ';
        } else if (lower.includes('thuyết minh') || lower.includes('thuyet minh')) {
            cat = 'Thuyết Minh';
        } else if (lower.includes('lồng tiếng') || lower.includes('long tieng')) {
            cat = 'Lồng Tiếng';
        }

        if (cat === 'Song Ngữ') {
            return lower.includes('song ngữ') ? rawName : 'Song Ngữ';
        }

        const sameCatServers = allServers.filter(s => {
            const n = (s.original_server_name || s.server_name || '').toLowerCase();
            if (cat === 'Thuyết Minh') return n.includes('thuyết minh') || n.includes('thuyet minh');
            if (cat === 'Lồng Tiếng') return n.includes('lồng tiếng') || n.includes('long tieng');
            return !n.includes('song ngữ') && !n.includes('song ngu') && !n.includes('bilingual')
                && !n.includes('thuyết minh') && !n.includes('thuyet minh')
                && !n.includes('lồng tiếng') && !n.includes('long tieng');
        });

        if (sameCatServers.length <= 1) return cat;
        const subIdx = sameCatServers.indexOf(server) + 1;
        return subIdx === 1 ? `${cat} (Chính)` : `${cat} #${subIdx}`;
    }

    function updateServerCountBadge() {
        const episodes = getEpisodesList();
        const count = episodes.length || 1;
        const badgeEl = document.getElementById('badgeServerCount');
        if (badgeEl) {
            badgeEl.textContent = count;
        }
    }
    window.updateServerCountBadge = updateServerCountBadge;

    function positionServerPopover(triggerEl) {
        const card = document.getElementById('serverPingModalCard');
        if (!card) return;

        const isMobile = window.innerWidth <= 768;
        const cardWidth = Math.min(isMobile ? 290 : 315, window.innerWidth - 20);
        card.style.width = `${cardWidth}px`;

        if (!triggerEl) {
            card.style.top = '50%';
            card.style.left = '50%';
            card.style.right = 'auto';
            card.style.bottom = 'auto';
            card.style.transform = 'translate(-50%, -50%)';
            return;
        }

        card.style.transform = '';
        const rect = triggerEl.getBoundingClientRect();
        const isInsidePlayer = !!(triggerEl.closest('#aphim-player-wrapper') || triggerEl.closest('#main-player-box'));
        const isPlayerCtrlBar = !!(triggerEl.id === 'btnServerPingModal' || triggerEl.closest('#btnServerPingModal') || triggerEl.closest('.player-ctrl-bar'));
        const isDesktop = window.innerWidth > 768;
        const spaceAbove = rect.top;
        const spaceBelow = window.innerHeight - rect.bottom;

        const shouldPopUp = isInsidePlayer || (isDesktop && isPlayerCtrlBar) || (spaceAbove >= 300 && spaceBelow < 320);

        if (shouldPopUp) {
            card.style.bottom = `${Math.max(10, window.innerHeight - rect.top + 8)}px`;
            card.style.top = 'auto';
            card.style.maxHeight = `${Math.min(360, Math.max(180, rect.top - 20))}px`;
        } else {
            card.style.top = `${rect.bottom + 8}px`;
            card.style.bottom = 'auto';
            const availableBelow = window.innerHeight - rect.bottom - 20;
            card.style.maxHeight = `${Math.max(200, Math.min(360, availableBelow))}px`;
        }

        const triggerCenter = rect.left + (rect.width / 2);
        const isRightHalf = triggerCenter > (window.innerWidth / 2);

        if (isRightHalf) {
            const rightMargin = window.innerWidth - rect.right;
            let targetRight = Math.max(10, rightMargin - 4);
            if (targetRight + cardWidth > window.innerWidth - 10) {
                targetRight = window.innerWidth - cardWidth - 10;
            }
            card.style.right = `${targetRight}px`;
            card.style.left = 'auto';
            card.style.transformOrigin = shouldPopUp ? 'bottom right' : 'top right';
        } else {
            let targetLeft = Math.max(10, rect.left - 4);
            if (targetLeft + cardWidth > window.innerWidth - 10) {
                targetLeft = window.innerWidth - cardWidth - 10;
            }
            card.style.left = `${targetLeft}px`;
            card.style.right = 'auto';
            card.style.transformOrigin = shouldPopUp ? 'bottom left' : 'top left';
        }
    }

    window.openServerPingModal = function (triggerEl, event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        const modal = document.getElementById('serverPingModal');
        const card = document.getElementById('serverPingModalCard');
        if (!modal || !card) return;

        if (modal.style.display === 'block') {
            window.closeServerPingModal();
            return;
        }

        currentTriggerEl = triggerEl || event?.currentTarget || document.getElementById('btnServerPingModal');
        updateServerCountBadge();
        modal.style.display = 'block';
        positionServerPopover(currentTriggerEl);

        requestAnimationFrame(() => {
            modal.classList.remove('opacity-0');
            modal.classList.add('opacity-100');
            card.classList.remove('scale-95', 'opacity-0');
            card.classList.add('scale-100', 'opacity-100');
        });

        renderServerPingList();
    };

    window.closeServerPingModal = function () {
        const modal = document.getElementById('serverPingModal');
        const card = document.getElementById('serverPingModalCard');
        if (!modal) return;

        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0');
        if (card) {
            card.classList.remove('scale-100', 'opacity-100');
            card.classList.add('scale-95', 'opacity-0');
        }
        setTimeout(() => {
            modal.style.display = 'none';
        }, 180);
    };

    async function renderServerPingList() {
        const container = document.getElementById('serverPingListContainer');
        if (!container) return;

        const episodes = getEpisodesList();
        if (!episodes || !episodes.length) {
            container.innerHTML = `
                <div class="text-center py-6 text-gray-400 text-xs">
                    <p>Đang tải danh sách máy chủ...</p>
                </div>
            `;
            return;
        }

        const activeServerIdx = typeof window.currentServerIndex === 'number' ? window.currentServerIndex : 0;
        const currentEpName = window.currentEpisode?.name || '';

        let html = '';
        episodes.forEach((server, index) => {
            const title = getCleanServerTitle(server, index, episodes);
            const totalEps = server.server_data ? server.server_data.length : 0;
            const epText = totalEps === 1 ? '1 tập' : `${totalEps} tập`;
            const isActive = index === activeServerIdx;

            const testUrl = getServerTestUrl(server, currentEpName);
            const cached = testUrl ? pingCache.get(testUrl)?.data : null;
            const pingText = cached ? (cached.ok ? `${cached.ping} ms` : cached.text) : 'Đang đo...';
            const statusText = cached ? cached.text : 'Đang kiểm tra';
            const statusHex = cached ? (cached.ok ? (cached.status === 'fast' ? '#34d399' : (cached.status === 'good' ? '#fbbf24' : '#f87171')) : '#f87171') : '#94a3b8';
            const signalSvg = window.renderSignalBars(cached ? cached.status : 'loading');

            html += `
                <div class="server-ping-row flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${isActive ? 'active bg-white/[0.20] shadow-[0_2px_10px_rgba(0,0,0,0.2)] border border-white/25' : 'hover:bg-white/[0.12]'}"
                     id="server-ping-item-${index}"
                     onclick="window.selectServerFromPingModal(${index})"
                     title="Bấm để chọn máy chủ ${title}">
                    <div class="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                        <div class="w-7 h-7 rounded-lg bg-white/[0.14] flex items-center justify-center flex-shrink-0"
                             id="server-signal-box-${index}">
                            ${signalSvg}
                        </div>
                        <div class="min-w-0 text-left">
                            <div class="font-bold flex items-center gap-1.5 truncate leading-tight">
                                <span class="server-title-text ${isActive ? 'server-active-name' : ''}" style="color: ${isActive ? '#fcd576' : '#ffffff'} !important; -webkit-text-fill-color: ${isActive ? '#fcd576' : '#ffffff'} !important; font-size: 13px; font-weight: ${isActive ? '800' : '600'};">${title}</span>
                                ${isActive ? '<span class="server-active-name" style="color: #fcd576 !important; -webkit-text-fill-color: #fcd576 !important; font-size: 11.5px; font-weight: 900; margin-left: 2px;">✓</span>' : ''}
                            </div>
                            <div class="server-subtext flex items-center gap-1.5 mt-0.5" style="font-size: 11px; color: #cbd5e1 !important; -webkit-text-fill-color: #cbd5e1 !important;">
                                <span style="color: #cbd5e1 !important; -webkit-text-fill-color: #cbd5e1 !important;">${epText}</span>
                                <span style="color: #94a3b8 !important;">•</span>
                                <span class="font-semibold" id="server-status-label-${index}" style="color: ${statusHex} !important; -webkit-text-fill-color: ${statusHex} !important;">${statusText}</span>
                            </div>
                        </div>
                    </div>
                    <div class="text-right flex-shrink-0">
                        <span class="font-semibold text-[11px]" id="server-ping-val-${index}" style="color: ${statusHex} !important; -webkit-text-fill-color: ${statusHex} !important; font-size: 11px !important; font-weight: 600 !important; font-variant-numeric: tabular-nums;">${pingText}</span>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        window.triggerMeasureAllPings();
    }

    window.triggerMeasureAllPings = function () {
        const episodes = getEpisodesList();
        if (!episodes || !episodes.length) return;

        const currentEpName = window.currentEpisode?.name || '';
        episodes.forEach(async (server, index) => {
            const testUrl = getServerTestUrl(server, currentEpName);
            if (!testUrl) return;

            const res = await measureHttpPing(testUrl);
            const pingValEl = document.getElementById(`server-ping-val-${index}`);
            const statusLabelEl = document.getElementById(`server-status-label-${index}`);
            const signalBoxEl = document.getElementById(`server-signal-box-${index}`);

            if (pingValEl && statusLabelEl && signalBoxEl) {
                const colorHex = res.ok
                    ? (res.status === 'fast' ? '#34d399' : (res.status === 'good' ? '#fbbf24' : '#f87171'))
                    : '#f87171';
                pingValEl.textContent = res.ok ? `${res.ping} ms` : 'Lỗi';
                pingValEl.style.setProperty('color', colorHex, 'important');
                pingValEl.style.setProperty('-webkit-text-fill-color', colorHex, 'important');
                statusLabelEl.textContent = res.text || (res.ok ? 'Ổn định' : 'Không phát');
                statusLabelEl.style.setProperty('color', colorHex, 'important');
                statusLabelEl.style.setProperty('-webkit-text-fill-color', colorHex, 'important');
                signalBoxEl.innerHTML = window.renderSignalBars(res.status);
            }
        });
    };

    window.refreshServerPings = function (event) {
        if (event) event.stopPropagation();
        const refreshIcon = document.getElementById('serverPingRefreshSvg');
        if (refreshIcon) {
            refreshIcon.style.transform = 'rotate(360deg)';
            setTimeout(() => { refreshIcon.style.transform = ''; }, 500);
        }
        pingCache.clear();
        renderServerPingList();
    };

    window.selectServerFromPingModal = function (index) {
        if (typeof window.changeServer === 'function') {
            window.changeServer(index);
        }
        setTimeout(() => { window.closeServerPingModal(); }, 140);

        const episodes = getEpisodesList();
        const title = episodes[index] ? getCleanServerTitle(episodes[index], index, episodes) : `Máy chủ #${index + 1}`;
        if (typeof window.showToast === 'function') {
            window.showToast(`Đang phát trên ${title}`);
        }
    };

    document.addEventListener('click', (e) => {
        const modal = document.getElementById('serverPingModal');
        const card = document.getElementById('serverPingModalCard');
        if (!modal || modal.style.display !== 'block') return;
        if (card && card.contains(e.target)) return;
        if (currentTriggerEl && (currentTriggerEl === e.target || currentTriggerEl.contains(e.target))) return;
        window.closeServerPingModal();
    });

    window.addEventListener('resize', () => {
        const modal = document.getElementById('serverPingModal');
        if (modal && modal.style.display === 'block') {
            positionServerPopover(currentTriggerEl);
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('serverPingModal');
            if (modal && modal.style.display !== 'none') {
                window.closeServerPingModal();
            }
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateServerCountBadge);
    } else {
        updateServerCountBadge();
    }
})();
