/**
 * APhim Super Filter Panel Engine
 * - Hydrates #filterPanel across all listing pages (danh-sach, categories, countries, phim-theo-quoc-gia, search)
 * - 8 criteria dropdowns + DANH SÁCH A-Z + THỂ LOẠI pills (100% verified PhimAPI slugs)
 * - Combined PhimAPI query engine (category + country + year + lang + status + sort + order + az + keyword)
 */
(function () {
    'use strict';

    const LIST_OPTIONS = [
        { value: '', label: 'Tất cả' },
        { value: 'phim-bo', label: 'Phim Bộ' },
        { value: 'phim-le', label: 'Phim Lẻ' },
        { value: 'hoat-hinh', label: 'Hoạt Hình' },
        { value: 'tv-shows', label: 'TV Shows' },
        { value: 'phim-chieu-rap', label: 'Phim Chiếu Rạp' }
    ];

    // All verified non-18+ PhimAPI categories
    const GENRE_OPTIONS = [
        { value: 'am-nhac', label: 'Âm Nhạc' },
        { value: 'bi-an', label: 'Bí Ẩn' },
        { value: 'chien-tranh', label: 'Chiến Tranh' },
        { value: 'chinh-kich', label: 'Chính Kịch' },
        { value: 'co-trang', label: 'Cổ Trang' },
        { value: 'gia-dinh', label: 'Gia Đình' },
        { value: 'hai-huoc', label: 'Hài Hước' },
        { value: 'hanh-dong', label: 'Hành Động' },
        { value: 'hinh-su', label: 'Hình Sự' },
        { value: 'hoc-duong', label: 'Học Đường' },
        { value: 'khoa-hoc', label: 'Khoa Học' },
        { value: 'kinh-di', label: 'Kinh Dị' },
        { value: 'kinh-dien', label: 'Kinh Điển' },
        { value: 'lich-su', label: 'Lịch Sử' },
        { value: 'mien-tay', label: 'Miền Tây' },
        { value: 'phieu-luu', label: 'Phiêu Lưu' },
        { value: 'phim-ngan', label: 'Phim Ngắn' },
        { value: 'tai-lieu', label: 'Tài Liệu' },
        { value: 'tam-ly', label: 'Tâm Lý' },
        { value: 'than-thoai', label: 'Thần Thoại' },
        { value: 'the-thao', label: 'Thể Thao' },
        { value: 'tinh-cam', label: 'Tình Cảm' },
        { value: 'tre-em', label: 'Trẻ Em' },
        { value: 'vien-tuong', label: 'Viễn Tưởng' },
        { value: 'vo-thuat', label: 'Võ Thuật' }
    ];

    // Topic dropdown includes all verified genres + Hoạt Hình / TV Shows
    const TOPIC_OPTIONS = [
        { value: '', label: 'Tất cả' },
        { value: 'hoat-hinh', label: 'Hoạt Hình' },
        { value: 'tv-shows', label: 'TV Shows' },
        ...GENRE_OPTIONS
    ];

    const COUNTRY_OPTIONS = [
        { value: '', label: 'Tất cả' },
        { value: 'viet-nam', label: 'Việt Nam' },
        { value: 'trung-quoc', label: 'Trung Quốc' },
        { value: 'han-quoc', label: 'Hàn Quốc' },
        { value: 'nhat-ban', label: 'Nhật Bản' },
        { value: 'thai-lan', label: 'Thái Lan' },
        { value: 'au-my', label: 'Âu Mỹ' },
        { value: 'dai-loan', label: 'Đài Loan' },
        { value: 'hong-kong', label: 'Hồng Kông' },
        { value: 'an-do', label: 'Ấn Độ' },
        { value: 'anh', label: 'Anh' },
        { value: 'phap', label: 'Pháp' },
        { value: 'duc', label: 'Đức' },
        { value: 'tay-ban-nha', label: 'Tây Ban Nha' },
        { value: 'tho-nhi-ky', label: 'Thổ Nhĩ Kỳ' },
        { value: 'ha-lan', label: 'Hà Lan' },
        { value: 'uc', label: 'Úc' },
        { value: 'y', label: 'Ý' },
        { value: 'canada', label: 'Canada' },
        { value: 'indonesia', label: 'Indonesia' },
        { value: 'nga', label: 'Nga' }
    ];

    const STATUS_OPTIONS = [
        { value: '', label: 'Tất cả' },
        { value: 'completed', label: 'Đã xong' },
        { value: 'ongoing', label: 'Đang chiếu' },
        { value: 'trailer', label: 'Sắp chiếu' }
    ];

    const YEAR_OPTIONS = [{ value: '', label: 'Tất cả' }];
    for (let y = 2026; y >= 2010; y--) {
        YEAR_OPTIONS.push({ value: String(y), label: String(y) });
    }
    YEAR_OPTIONS.push({ value: 'truoc-2010', label: 'Trước 2010' });

    const LANG_OPTIONS = [
        { value: '', label: 'Tất cả' },
        { value: 'vietsub', label: 'Vietsub' },
        { value: 'thuyet-minh', label: 'Thuyết minh' },
        { value: 'long-tieng', label: 'Lồng tiếng' }
    ];

    const SORT_OPTIONS = [
        { value: 'year', label: 'Năm phát hành' },
        { value: 'modified', label: 'Mới cập nhật' },
        { value: 'name', label: 'Tên phim A-Z' }
    ];

    const ORDER_OPTIONS = [
        { value: 'desc', label: 'Giảm dần' },
        { value: 'asc', label: 'Tăng dần' }
    ];

    const LETTERS = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];

    const SPECIAL_LIST_SLUGS = new Set([
        'phim-bo', 'phim-le', 'hoat-hinh', 'tv-shows', 'phim-chieu-rap',
        'phim-moi-cap-nhat', 'phim-moi', 'phim-vietsub', 'phim-thuyet-minh',
        'phim-long-tieng', 'phim-sap-chieu', 'subteam'
    ]);

    const LIST_TITLE_MAP = {
        'phim-moi-cap-nhat': 'Phim Mới Cập Nhật',
        'phim-moi': 'Phim Mới Cập Nhật',
        'phim-bo': 'Phim Bộ',
        'phim-le': 'Phim Lẻ',
        'hoat-hinh': 'Phim Hoạt Hình & Anime',
        'tv-shows': 'TV Shows',
        'phim-chieu-rap': 'Phim Chiếu Rạp',
        'phim-vietsub': 'Phim Vietsub',
        'phim-thuyet-minh': 'Phim Thuyết Minh',
        'phim-long-tieng': 'Phim Lồng Tiếng',
        'phim-sap-chieu': 'Phim Sắp Chiếu',
        'subteam': 'Phim Subteam'
    };

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function findLabel(options, value) {
        const match = options.find(o => o.value === value);
        return match ? match.label : (options[0] ? options[0].label : '');
    }

    function buildDropdownHtml(id, label, options) {
        const defaultOpt = options[0] || { value: '', label: 'Tất cả' };
        const optionsHtml = options.map(o =>
            `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`
        ).join('');
        const menuHtml = options.map((o, idx) =>
            `<div class="dropdown-option${idx === 0 ? ' is-selected' : ''}" data-val="${escapeHtml(o.value)}" data-label="${escapeHtml(o.label)}" role="option">${escapeHtml(o.label)}</div>`
        ).join('');

        return `
        <div class="custom-dropdown-wrap" data-dropdown="${id}">
            <div class="custom-dropdown-trigger" role="button" tabindex="0" aria-haspopup="listbox" aria-expanded="false">
                <span class="custom-dropdown-label">${escapeHtml(label)}</span>
                <div class="custom-dropdown-val-wrap">
                    <span id="label_${id}" class="filter-dropdown-val">${escapeHtml(defaultOpt.label)}</span>
                    <svg width="10" height="10" class="dropdown-chevron filter-dropdown-chevron" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </div>
                <select id="${id}" aria-label="Lọc theo ${escapeHtml(label)}" class="hidden">${optionsHtml}</select>
            </div>
            <div class="custom-dropdown-menu hidden" role="listbox">${menuHtml}</div>
        </div>`;
    }

    function buildPanelMarkup() {
        const azButtons = [
            `<button type="button" data-az="" class="filter-az-btn active-filter-btn">All</button>`,
            `<button type="button" data-az="#" class="filter-az-btn inactive-filter-btn">#</button>`,
            ...LETTERS.map(l => `<button type="button" data-az="${l}" class="filter-az-btn inactive-filter-btn">${l}</button>`)
        ].join('');

        const catButtons = [
            `<button type="button" data-cat="" class="filter-cat-btn active-filter-btn">Tất cả</button>`,
            ...GENRE_OPTIONS.map(c => `<button type="button" data-cat="${escapeHtml(c.value)}" class="filter-cat-btn inactive-filter-btn">${escapeHtml(c.label)}</button>`)
        ].join('');

        return `
        <div class="ap-filter-section">
            <h2 class="ap-filter-heading">TIÊU CHÍ LỌC</h2>
            <div class="filter-criteria-grid">
                ${buildDropdownHtml('filterTopic', 'Chủ đề', TOPIC_OPTIONS)}
                ${buildDropdownHtml('filterCountry', 'Quốc gia', COUNTRY_OPTIONS)}
                ${buildDropdownHtml('filterStatus', 'Trạng thái', STATUS_OPTIONS)}
                ${buildDropdownHtml('filterYear', 'Năm', YEAR_OPTIONS)}
                ${buildDropdownHtml('filterLang', 'Ngôn ngữ', LANG_OPTIONS)}
                ${buildDropdownHtml('filterSort', 'Sắp xếp', SORT_OPTIONS)}
                ${buildDropdownHtml('filterOrder', 'Thứ tự', ORDER_OPTIONS)}
                ${buildDropdownHtml('filterList', 'Loại phim', LIST_OPTIONS)}
            </div>
        </div>

        <div class="ap-filter-section">
            <h2 class="ap-filter-heading">DANH SÁCH A-Z</h2>
            <div id="azFilterWrap" class="az-filter-wrap">${azButtons}</div>
        </div>

        <div class="ap-filter-section">
            <h2 class="ap-filter-heading">THỂ LOẠI</h2>
            <div id="catFilterWrap" class="cat-filter-wrap">${catButtons}</div>
        </div>

        <div class="ap-filter-actions">
            <button type="button" class="ap-filter-apply-btn" data-filter-action="apply">Tìm Kiếm</button>
            <button type="button" class="ap-filter-reset-btn" data-filter-action="reset">Xóa</button>
        </div>`;
    }

    function normalizeText(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .trim()
            .toUpperCase();
    }

    function getCurrentPageFile() {
        return window.location.pathname.replace(/.*\//, '').toLowerCase() || 'index.html';
    }

    function getStateFromUrl() {
        const sp = new URLSearchParams(window.location.search);
        const pageFile = getCurrentPageFile();

        let list = (sp.get('list') || sp.get('type') || '').trim().toLowerCase();
        if (list === 'phim-moi') list = 'phim-moi-cap-nhat';
        if (list === 'phim-bo-dang-chieu') {
            list = 'phim-bo';
        }
        let category = (sp.get('category') || '').trim().toLowerCase();
        let country  = (sp.get('country') || '').trim().toLowerCase();
        let status   = (sp.get('status') || '').trim().toLowerCase();
        const year   = (sp.get('year') || '').trim();
        const lang   = (sp.get('lang') || '').trim().toLowerCase();
        const sort   = (sp.get('sort') || 'year').trim().toLowerCase();
        const order  = (sp.get('order') || 'desc').trim().toLowerCase();
        const az     = (sp.get('az') || '').trim().toUpperCase();
        const keyword = (sp.get('keyword') || sp.get('q') || '').trim();
        const page   = Math.max(1, parseInt(sp.get('page'), 10) || 1);
        const openFilter = sp.get('openFilter') === '1' || sp.get('openFilter') === 'true';

        // Handle legacy list shortcuts cleanly
        if (sp.get('list') === 'phim-bo-dang-chieu' && !status) status = 'ongoing';
        if ((sp.get('list') === 'phim-bo-da-xong' || sp.get('list') === 'phim-bo-hoan-thanh') && !status) {
            list = 'phim-bo';
            status = 'completed';
        }
        if (sp.get('list') === 'phim-sap-chieu' && !status) {
            status = 'trailer';
        }

        // Apply sensible page defaults only when no other filter is passed
        if (pageFile === 'categories.html' && !category && !list && !country && !year && !lang && !status && !az) {
            category = 'hanh-dong';
        } else if ((pageFile === 'countries.html' || pageFile === 'phim-theo-quoc-gia.html') && !country && !list && !category && !year && !lang && !status && !az) {
            country = 'viet-nam';
        } else if (pageFile === 'danh-sach.html' && !list && !category && !country && !year && !lang && !status && !az) {
            list = 'phim-moi-cap-nhat';
        }

        return { list, category, country, year, lang, status, sort, order, az, keyword, page, openFilter };
    }

    function hasActiveFilters(state) {
        if (!state) return false;
        const defaultList = state.list === 'phim-moi-cap-nhat';
        return Boolean(
            (state.list && !defaultList) ||
            state.category ||
            state.country ||
            state.year ||
            state.lang ||
            state.status ||
            state.az ||
            (state.sort && state.sort !== 'year') ||
            (state.order && state.order !== 'desc')
        );
    }

    function countActiveFilters(state) {
        let count = 0;
        if (state.list && state.list !== 'phim-moi-cap-nhat') count++;
        if (state.category) count++;
        if (state.country) count++;
        if (state.year) count++;
        if (state.lang) count++;
        if (state.status) count++;
        if (state.az) count++;
        if (state.sort && state.sort !== 'year') count++;
        if (state.order && state.order !== 'desc') count++;
        return count;
    }

    function hasCombinedFilters(state) {
        return Boolean(
            state.year ||
            state.lang ||
            state.status ||
            state.az ||
            (state.sort && state.sort !== 'year') ||
            (state.order && state.order !== 'desc') ||
            ([state.list && state.list !== 'phim-moi-cap-nhat', state.category, state.country].filter(Boolean).length >= 2)
        );
    }

    function setDropdownValue(id, value) {
        const select = document.getElementById(id);
        const wrap = document.querySelector(`.custom-dropdown-wrap[data-dropdown="${id}"]`);
        if (!select || !wrap) return;

        let targetVal = value || '';
        const hasOpt = Array.from(select.options).some(o => o.value === targetVal);
        if (!hasOpt) targetVal = select.options[0] ? select.options[0].value : '';
        select.value = targetVal;

        const lbl = document.getElementById('label_' + id);
        if (lbl && select.selectedIndex >= 0) {
            lbl.textContent = select.options[select.selectedIndex].text;
        }

        wrap.querySelectorAll('.dropdown-option').forEach(opt => {
            opt.classList.toggle('is-selected', opt.getAttribute('data-val') === targetVal);
        });
    }

    function closeAllDropdowns() {
        document.querySelectorAll('#filterPanel .custom-dropdown-menu').forEach(m => m.classList.add('hidden'));
        document.querySelectorAll('#filterPanel .custom-dropdown-trigger').forEach(t => {
            t.classList.remove('is-open');
            t.setAttribute('aria-expanded', 'false');
        });
        document.querySelectorAll('#filterPanel .dropdown-chevron').forEach(c => {
            c.style.transform = 'rotate(0deg)';
        });
    }

    window.selectedAZ = '';
    window.selectedCategoryPill = '';

    window.toggleCustomDropdown = function (triggerEl) {
        const wrap = triggerEl && triggerEl.closest ? triggerEl.closest('.custom-dropdown-wrap') : null;
        if (!wrap) return;
        const menu = wrap.querySelector('.custom-dropdown-menu');
        const chevron = wrap.querySelector('.dropdown-chevron');
        const isOpened = menu && !menu.classList.contains('hidden');

        closeAllDropdowns();
        if (!isOpened && menu) {
            menu.classList.remove('hidden');
            triggerEl.classList.add('is-open');
            triggerEl.setAttribute('aria-expanded', 'true');
            if (chevron) chevron.style.transform = 'rotate(180deg)';
        }
    };

    window.updateFilterLabel = function (selectEl) {
        if (!selectEl) return;
        const lbl = document.getElementById('label_' + selectEl.id);
        if (lbl && selectEl.selectedIndex >= 0) {
            lbl.textContent = selectEl.options[selectEl.selectedIndex].text;
        }
    };

    window.selectCustomOption = function (optionEl, val, labelText) {
        const wrap = optionEl && optionEl.closest ? optionEl.closest('.custom-dropdown-wrap') : null;
        if (!wrap) return;
        const select = wrap.querySelector('select');
        if (select) {
            select.value = val;
            window.updateFilterLabel(select);
            select.dispatchEvent(new Event('change'));
        }
        const labelSpan = wrap.querySelector('[id^="label_"]');
        if (labelSpan && labelText != null) labelSpan.textContent = labelText;

        wrap.querySelectorAll('.dropdown-option').forEach(opt => opt.classList.remove('is-selected'));
        optionEl.classList.add('is-selected');

        // Keep Chủ đề dropdown & Thể loại pills in sync
        if (select && select.id === 'filterTopic') {
            syncCategoryPills(val);
        }
        closeAllDropdowns();
    };

    function syncAzButtons(val) {
        const normVal = String(val || '').trim().toUpperCase();
        window.selectedAZ = normVal;
        document.querySelectorAll('#azFilterWrap .filter-az-btn').forEach(b => {
            const bVal = (b.getAttribute('data-az') || '').toUpperCase();
            const isActive = bVal === normVal;
            b.classList.toggle('active-filter-btn', isActive);
            b.classList.toggle('inactive-filter-btn', !isActive);
        });
    }

    function syncCategoryPills(val) {
        const normVal = String(val || '').trim().toLowerCase();
        window.selectedCategoryPill = normVal;
        document.querySelectorAll('#catFilterWrap .filter-cat-btn').forEach(b => {
            const bVal = (b.getAttribute('data-cat') || '').toLowerCase();
            const isActive = bVal === normVal;
            b.classList.toggle('active-filter-btn', isActive);
            b.classList.toggle('inactive-filter-btn', !isActive);
        });
    }

    window.selectAZFilter = function (btn, val) {
        syncAzButtons(val);
    };

    window.selectCategoryFilter = function (btn, val) {
        syncCategoryPills(val);
        setDropdownValue('filterTopic', val);
    };

    function syncToggleButton(isOpen, count) {
        const btn = document.querySelector('button[onclick*="toggleFilterPanel"]');
        if (!btn) return;
        btn.classList.add('ap-filter-toggle-btn');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const svgs = btn.querySelectorAll('svg');
        if (svgs[1]) svgs[1].classList.add('ap-filter-toggle-chevron');

        let badge = btn.querySelector('.ap-filter-active-badge');
        if (count > 0) {
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'ap-filter-active-badge';
                const labelSpan = btn.querySelector('span');
                if (labelSpan) labelSpan.insertAdjacentElement('afterend', badge);
                else btn.appendChild(badge);
            }
            badge.textContent = String(count);
        } else if (badge) {
            badge.remove();
        }
    }

    window.toggleFilterPanel = function () {
        const panel = document.getElementById('filterPanel');
        if (!panel) return;
        const willOpen = panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !willOpen);
        if (!willOpen) closeAllDropdowns();
        syncToggleButton(willOpen, countActiveFilters(getStateFromUrl()));
    };

    window.resetFilterPanel = function () {
        setDropdownValue('filterTopic', '');
        setDropdownValue('filterCountry', '');
        setDropdownValue('filterStatus', '');
        setDropdownValue('filterYear', '');
        setDropdownValue('filterLang', '');
        setDropdownValue('filterSort', 'year');
        setDropdownValue('filterOrder', 'desc');
        setDropdownValue('filterList', '');
        syncAzButtons('');
        syncCategoryPills('');
        closeAllDropdowns();
    };

    window.applyFilterPanel = function () {
        const topic   = (document.getElementById('filterTopic')?.value || '').trim().toLowerCase();
        const catPill = (window.selectedCategoryPill || '').trim().toLowerCase();
        let list      = (document.getElementById('filterList')?.value || '').trim().toLowerCase();
        let category  = catPill || topic;

        // If user picks Hoạt Hình / TV Shows in Chủ đề, treat it as list type
        if (category === 'hoat-hinh' || category === 'tv-shows') {
            if (!list) list = category;
            category = '';
        }

        const country = (document.getElementById('filterCountry')?.value || '').trim().toLowerCase();
        const year    = (document.getElementById('filterYear')?.value || '').trim();
        const lang    = (document.getElementById('filterLang')?.value || '').trim().toLowerCase();
        const status  = (document.getElementById('filterStatus')?.value || '').trim().toLowerCase();
        const sort    = (document.getElementById('filterSort')?.value || 'year').trim().toLowerCase();
        const order   = (document.getElementById('filterOrder')?.value || 'desc').trim().toLowerCase();
        const az      = (window.selectedAZ || '').trim().toUpperCase();

        const currentUrlParams = new URLSearchParams(window.location.search);
        const pageFile = getCurrentPageFile();
        const keyword = (currentUrlParams.get('keyword') || currentUrlParams.get('q') || '').trim();

        const qs = new URLSearchParams();
        if (pageFile === 'search.html' && keyword) {
            qs.set('keyword', keyword);
            if (list) qs.set('list', list);
            if (category) qs.set('category', category);
            if (country) qs.set('country', country);
            if (year) qs.set('year', year);
            if (lang) qs.set('lang', lang);
            if (status) qs.set('status', status);
            if (sort && sort !== 'year') qs.set('sort', sort);
            if (order && order !== 'desc') qs.set('order', order);
            if (az) qs.set('az', az);
            window.location.href = 'search.html?' + qs.toString();
            return;
        }

        const extraActive = Boolean(year || lang || status || az || (sort && sort !== 'year') || (order && order !== 'desc'));
        const mainCount = [list, category, country].filter(Boolean).length;

        if (mainCount === 0 && !extraActive) {
            window.location.href = 'danh-sach.html?list=phim-moi-cap-nhat';
            return;
        }

        if (mainCount === 1 && !extraActive) {
            if (country) {
                window.location.href = 'phim-theo-quoc-gia.html?country=' + encodeURIComponent(country);
                return;
            }
            if (category) {
                window.location.href = 'categories.html?category=' + encodeURIComponent(category);
                return;
            }
            if (list) {
                window.location.href = 'danh-sach.html?list=' + encodeURIComponent(list);
                return;
            }
        }

        qs.set('list', list || 'phim-moi-cap-nhat');
        if (category) qs.set('category', category);
        if (country) qs.set('country', country);
        if (year) qs.set('year', year);
        if (lang) qs.set('lang', lang);
        if (status) qs.set('status', status);
        if (sort && sort !== 'year') qs.set('sort', sort);
        if (order && order !== 'desc') qs.set('order', order);
        if (az) qs.set('az', az);

        window.location.href = 'danh-sach.html?' + qs.toString();
    };

    function matchesAZ(movie, az) {
        if (!az) return true;
        const nameNorm = normalizeText(movie && movie.name);
        const origNorm = normalizeText(movie && movie.origin_name);
        const firstVi = nameNorm.charAt(0);
        const firstEn = origNorm.charAt(0);
        if (az === '#') {
            return (firstVi && !/[A-Z]/.test(firstVi)) || (firstEn && !/[A-Z]/.test(firstEn));
        }
        return firstVi === az || firstEn === az;
    }

    function matchesStatus(movie, status) {
        if (!status || status === 'trailer') return true;
        const ep = normalizeText(movie && movie.episode_current);
        const type = String((movie && movie.type) || '').toLowerCase();
        const isDone = ep.includes('FULL') || ep.includes('HOAN TAT') || ep.includes('TRON BO') || type === 'single';
        if (status === 'completed') return isDone;
        if (status === 'ongoing') return !isDone && !ep.includes('TRAILER') && !ep.includes('SAP CHIEU');
        return true;
    }

    function matchesYearFilter(movie, year) {
        if (!year) return true;
        if (year === 'truoc-2010') {
            const y = parseInt(movie && movie.year, 10);
            return y > 0 && y < 2010;
        }
        return true;
    }

    function buildPhimApiUrl(state, page) {
        const params = new URLSearchParams();
        params.set('page', String(page));

        let path = '';
        let skipCategoryParam = false;
        let skipCountryParam = false;
        let skipYearParam = false;

        if (state.keyword) {
            path = '/v1/api/tim-kiem';
            params.set('keyword', state.keyword);
        } else if (state.status === 'trailer' && (!state.list || state.list === 'phim-moi-cap-nhat')) {
            path = '/v1/api/danh-sach/phim-sap-chieu';
        } else if (state.list && state.list !== 'phim-moi-cap-nhat' && SPECIAL_LIST_SLUGS.has(state.list)) {
            path = '/v1/api/danh-sach/' + encodeURIComponent(state.list);
        } else if (state.category) {
            path = '/v1/api/the-loai/' + encodeURIComponent(state.category);
            skipCategoryParam = true;
        } else if (state.country) {
            path = '/v1/api/quoc-gia/' + encodeURIComponent(state.country);
            skipCountryParam = true;
        } else if (state.year && /^\d{4}$/.test(state.year)) {
            path = '/v1/api/nam/' + encodeURIComponent(state.year);
            skipYearParam = true;
        } else {
            path = '/v1/api/danh-sach/phim-moi-cap-nhat';
        }

        if (state.category && !skipCategoryParam) params.set('category', state.category);
        if (state.country && !skipCountryParam) params.set('country', state.country);
        if (state.year && /^\d{4}$/.test(state.year) && !skipYearParam) params.set('year', state.year);
        if (state.lang) params.set('sort_lang', state.lang);

        const sortFieldMap = { year: 'year', modified: 'modified.time', name: 'name' };
        if (state.sort && sortFieldMap[state.sort]) {
            params.set('sort_field', sortFieldMap[state.sort]);
        }
        if (state.order === 'asc' || state.order === 'desc') {
            params.set('sort_type', state.order);
        }
        params.set('limit', '24');

        return `${path}?${params.toString()}`;
    }

    async function fetchApiPage(endpointPath) {
        const isLocal = typeof window !== 'undefined' && window.location &&
            (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const attempts = [
            { url: 'https://phimapi.com' + endpointPath, delayMs: 0, timeoutMs: 10000 },
            ...(isLocal ? [{ url: endpointPath, delayMs: 0, timeoutMs: 10000 }] : []),
            { url: 'https://phimapi.com' + endpointPath, delayMs: 350, timeoutMs: 12000 }
        ];
        let lastErr = null;
        for (const attempt of attempts) {
            if (attempt.delayMs > 0) {
                await new Promise(r => setTimeout(r, attempt.delayMs));
            }
            let timer = null;
            try {
                const controller = new AbortController();
                timer = setTimeout(() => controller.abort(), attempt.timeoutMs);
                const res = await fetch(attempt.url, {
                    signal: controller.signal,
                    headers: { accept: 'application/json' }
                });
                clearTimeout(timer);
                timer = null;
                if (!res.ok) {
                    lastErr = new Error('HTTP ' + res.status);
                    continue;
                }
                const ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
                if (ct && !/json|javascript/i.test(ct)) {
                    lastErr = new Error('Non-JSON response');
                    continue;
                }
                const data = await res.json();
                const items = (data && data.data && data.data.items) || (data && data.items) || [];
                const totalPages = (data && data.data && data.data.params && data.data.params.pagination && data.data.params.pagination.totalPages)
                    || (data && data.pagination && data.pagination.totalPages)
                    || 1;
                const titlePage = (data && data.data && data.data.titlePage) || '';
                return { items, totalPages, titlePage };
            } catch (err) {
                if (timer) clearTimeout(timer);
                lastErr = err;
            }
        }
        throw lastErr || new Error('API unavailable');
    }

    async function fetchFilteredMovies(state, page) {
        const s = Object.assign({}, getStateFromUrl(), state || {});
        const targetPage = Math.max(1, parseInt(page, 10) || 1);
        const needsClientFilter = Boolean(s.az || s.year === 'truoc-2010' || s.status === 'completed' || s.status === 'ongoing');

        if (!needsClientFilter) {
            const path = buildPhimApiUrl(s, targetPage);
            const res = await fetchApiPage(path);
            if (window.APhimCore && typeof window.APhimCore.preloadImages === 'function') {
                window.APhimCore.preloadImages(res.items, 16);
            }
            return res;
        }

        // Scan up to 5 pages to gather rich results for client-side A-Z / status / pre-2010 filters
        const collected = [];
        const seen = new Set();
        let totalPages = 1;
        const maxScan = 5;
        let scanPage = targetPage;

        for (let i = 0; i < maxScan; i++) {
            const path = buildPhimApiUrl(s, scanPage);
            const res = await fetchApiPage(path);
            totalPages = res.totalPages || totalPages;
            const rawItems = Array.isArray(res.items) ? res.items : [];
            if (!rawItems.length) break;

            for (const m of rawItems) {
                const key = (m && (m.slug || m._id || m.name)) || '';
                if (key && seen.has(key)) continue;
                if (key) seen.add(key);
                if (matchesAZ(m, s.az) && matchesStatus(m, s.status) && matchesYearFilter(m, s.year)) {
                    collected.push(m);
                }
            }
            if (collected.length >= 24 || scanPage >= totalPages) break;
            scanPage++;
        }

        if (window.APhimCore && typeof window.APhimCore.preloadImages === 'function') {
            window.APhimCore.preloadImages(collected, 16);
        }
        return { items: collected.slice(0, 32), totalPages, titlePage: '' };
    }

    function getSummaryChips(state) {
        const chips = [];
        if (state.list && state.list !== 'phim-moi-cap-nhat') {
            chips.push(LIST_TITLE_MAP[state.list] || findLabel(LIST_OPTIONS, state.list));
        }
        if (state.category) chips.push(findLabel(TOPIC_OPTIONS, state.category));
        if (state.country) chips.push(findLabel(COUNTRY_OPTIONS, state.country));
        if (state.status) chips.push(findLabel(STATUS_OPTIONS, state.status));
        if (state.year) chips.push(state.year === 'truoc-2010' ? 'Trước 2010' : 'Năm ' + state.year);
        if (state.lang) chips.push(findLabel(LANG_OPTIONS, state.lang));
        if (state.az) chips.push('Chữ cái: ' + state.az);
        if (state.sort && state.sort !== 'year') chips.push('Sắp xếp: ' + findLabel(SORT_OPTIONS, state.sort));
        if (state.order === 'asc') chips.push('Tăng dần');
        return chips;
    }

    function renderFilterSummary(state) {
        const panel = document.getElementById('filterPanel');
        if (!panel) return;
        let strip = document.getElementById('apFilterSummary');
        const chips = getSummaryChips(state);
        if (!hasCombinedFilters(state) || chips.length === 0) {
            if (strip) strip.remove();
            return;
        }
        if (!strip) {
            strip = document.createElement('div');
            strip.id = 'apFilterSummary';
            strip.className = 'ap-filter-summary';
            panel.insertAdjacentElement('afterend', strip);
        }
        strip.innerHTML = chips.map(c => `<span class="ap-filter-chip">${escapeHtml(c)}</span>`).join('');
    }

    function buildPageTitle(state, fallback) {
        const chips = getSummaryChips(state);
        if (state.keyword) {
            return chips.length ? `Tìm Kiếm: "${state.keyword}" • ${chips.join(' • ')}` : `Kết Quả Tìm Kiếm: "${state.keyword}"`;
        }
        if (hasCombinedFilters(state) && chips.length) {
            return 'Lọc Phim: ' + chips.join(' • ');
        }
        if (state.country && !state.category && (!state.list || state.list === 'phim-moi-cap-nhat')) {
            return 'Phim ' + findLabel(COUNTRY_OPTIONS, state.country);
        }
        if (state.category && (!state.list || state.list === 'phim-moi-cap-nhat')) {
            return 'Phim ' + findLabel(TOPIC_OPTIONS, state.category);
        }
        if (state.list && LIST_TITLE_MAP[state.list]) {
            return LIST_TITLE_MAP[state.list];
        }
        return fallback || 'Danh Sách Phim';
    }

    function bindPanelEvents(panel) {
        if (!panel || panel.dataset.apFilterBound === '1') return;
        panel.dataset.apFilterBound = '1';

        panel.addEventListener('click', (e) => {
            const opt = e.target.closest('.dropdown-option');
            if (opt) {
                e.stopPropagation();
                window.selectCustomOption(opt, opt.getAttribute('data-val') || '', opt.getAttribute('data-label') || '');
                return;
            }
            const trigger = e.target.closest('.custom-dropdown-trigger');
            if (trigger) {
                e.stopPropagation();
                window.toggleCustomDropdown(trigger);
                return;
            }
            const azBtn = e.target.closest('.filter-az-btn');
            if (azBtn) {
                window.selectAZFilter(azBtn, azBtn.getAttribute('data-az') || '');
                return;
            }
            const catBtn = e.target.closest('.filter-cat-btn');
            if (catBtn) {
                window.selectCategoryFilter(catBtn, catBtn.getAttribute('data-cat') || '');
                return;
            }
            const actionBtn = e.target.closest('[data-filter-action]');
            if (actionBtn) {
                const action = actionBtn.getAttribute('data-filter-action');
                if (action === 'apply') window.applyFilterPanel();
                else if (action === 'reset') window.resetFilterPanel();
            }
        });

        panel.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const trigger = e.target.closest('.custom-dropdown-trigger');
                if (trigger) {
                    e.preventDefault();
                    window.toggleCustomDropdown(trigger);
                }
            }
        });

        if (!window._apFilterGlobalBound) {
            document.addEventListener('click', (e) => {
                if (!e.target.closest('#filterPanel .custom-dropdown-wrap')) {
                    closeAllDropdowns();
                }
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeAllDropdowns();
            });
            window._apFilterGlobalBound = true;
        }
    }

    function initFilterPanel() {
        const panel = document.getElementById('filterPanel');
        if (!panel) return;

        panel.innerHTML = buildPanelMarkup();
        bindPanelEvents(panel);

        const state = getStateFromUrl();
        setDropdownValue('filterTopic', state.category);
        setDropdownValue('filterCountry', state.country);
        setDropdownValue('filterStatus', state.status);
        setDropdownValue('filterYear', state.year);
        setDropdownValue('filterLang', state.lang);
        setDropdownValue('filterSort', state.sort || 'year');
        setDropdownValue('filterOrder', state.order || 'desc');
        setDropdownValue('filterList', state.list && state.list !== 'phim-moi-cap-nhat' ? state.list : '');
        syncAzButtons(state.az);
        syncCategoryPills(state.category);
        renderFilterSummary(state);

        if (state.openFilter) {
            panel.classList.remove('hidden');
        }
        syncToggleButton(!panel.classList.contains('hidden'), countActiveFilters(state));
    }

    window.APhimFilter = {
        getStateFromUrl,
        hasActiveFilters,
        hasCombinedFilters,
        fetchFilteredMovies,
        buildPageTitle,
        buildPhimApiUrl,
        initFilterPanel,
        normalizeText,
        LIST_OPTIONS,
        GENRE_OPTIONS,
        COUNTRY_OPTIONS
    };

    function bindHeaderScrollBlend() {
        if (window._apSubpageHeaderScrollBound) return;
        const header = document.getElementById('sofa-header');
        if (!header) return;
        window._apSubpageHeaderScrollBound = true;
        const sync = () => {
            header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset || 0) > 20);
        };
        sync();
        window.addEventListener('scroll', sync, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { initFilterPanel(); bindHeaderScrollBlend(); });
    } else {
        initFilterPanel();
        bindHeaderScrollBlend();
    }
})();
