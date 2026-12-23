const ADMIN_STORAGE_KEYS = {
    ADMIN_TOKEN: 'cinestream_admin_token',
    ADMIN_USER:  'cinestream_admin_user'
};

const ADMIN_CONFIG = {
    ADMIN_CREDENTIALS: {
        username: 'admin',
        password: 'admin123'
    }
};

// API Configuration
// ─── RENDER BACKEND — Deployed 2026-10-19 ───
const BACKEND_OPTIONS = {
    NEW: 'https://a-phim.onrender.com',  // ✅ ACTIVE — Render mới
    OLD: 'https://a-phim-production-eba6.up.railway.app'   // ❌ Expired Railway
};

// Luôn dùng backend mới, chỉ fallback localhost khi dev
let chosenBackend = BACKEND_OPTIONS.NEW;

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    chosenBackend = 'http://localhost:5000';
}

// Clear cache cũ để không bị stuck ở backend đã hết hạn
try {
    const cached = localStorage.getItem('cinestream_active_backend');
    if (cached && cached !== BACKEND_OPTIONS.NEW && cached !== 'http://localhost:5000') {
        localStorage.removeItem('cinestream_active_backend');
        localStorage.removeItem('cinestream_new_backend_active');
    }
} catch(e) {}

// Default Fallback configuration
const API_CONFIG = {
    // Backend API - Auto-detect environment
    BACKEND_URL: chosenBackend + '/api',

    // Default Ophim API (primary)
    OPHIM_URL: 'https://ophim1.com/v1/api',

    // Default Ophim17 API (secondary - mirror)
    OPHIM17_URL: 'https://ophim1.com',

    // Backup PhimAPI (unblocked mirror)
    PHIMAPI_URL: 'https://ophim1.com',
    
    // NguonC (alternative source)
    NGUONC_URL: 'https://phim.nguonc.com/api/films',
    NGUONC_DETAIL_URL: 'https://phim.nguonc.com/api/film',

    ENDPOINTS: {
        HOME: '/home',
        MOVIE_LIST: '/danh-sach/phim-bo',
        MOVIE_DETAIL: '/phim',
        SEARCH: '/tim-kiem',
        CATEGORY: '/the-loai',
        COUNTRY: '/quoc-gia',
        YEAR: '/nam-phat-hanh'
    },
    IMAGE_BASE: 'https://phimimg.com/',
    IMAGE_BASE_BACKUP: 'https://phimimg.com/uploads/movies/',
    STREAM_BASE: 'https://vip.opstream13.com',

    // Use backend or direct Ophim FOR MOVIES
    USE_BACKEND_FOR_MOVIES: false,
    USE_BACKEND_FOR_AUTH: true,
    USE_MULTIPLE_SOURCES: false,
    // Custom UI settings — Pre-configured robust hardcoded fallbacks
    CATEGORY_BACKGROUNDS: {
        "danh-sach/phim-bo": "https://image.tmdb.org/t/p/original/tMQmL8rEZul6mfXrzcOYYflXWYX.jpg",
        "danh-sach/phim-moi-cap-nhat": "https://image.tmdb.org/t/p/original/ft4D3bgpJrJ4m4nhnwmKxr10FwY.jpg",
        "the-loai/hanh-dong": "https://image.tmdb.org/t/p/original/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg",
        "the-loai/tinh-cam": "https://image.tmdb.org/t/p/original/vbkpl0ps4s5tMTUnC7SFXNzWmVr.jpg",
        "the-loai/hai-huoc": "https://image.tmdb.org/t/p/original/ykYenWf8y5YqyZFkDdmVeKczTMl.jpg",
        "danh-sach/hoat-hinh": "https://image.tmdb.org/t/p/original/qX1Krx6zWIkF6q72fcB7sNlTrri.jpg"
    },
    HERO_THUMBNAILS: [
        {
            "movieSlug": "biet-doi-sieu-anh-hung-5-ngay-tan-the",
            "name": "Avengers: Ngày Tận Thế",
            "originName": "Avengers: Doomsday",
            "thumbUrl": "https://image.tmdb.org/t/p/original/tXNt66khUBZcusc22INKCeGRr4l.jpg",
            "posterUrl": "https://image-fworker.momocdn.net/momo-external/c2653c30ed7a51c3374521fac5667c595be21abb1e8327cbdcb569d6c22de344",
            "year": "2026"
        },
        {
            "movieSlug": "cong-anh-ma-chay",
            "name": "Cõng Anh Mà Chạy",
            "originName": "Lovely Runner",
            "thumbUrl": "https://image.tmdb.org/t/p/original/gh3DcCkB2TFdrWvOcwWmk6TFrpA.jpg",
            "posterUrl": "https://phimimg.com/upload/vod/20260509-1/ca355fb74afa0dbfa2717e91fd7be5c4.jpg",
            "year": "2024"
        },
        {
            "movieSlug": "tantara",
            "name": "Tantara: Chậm Mà Mãnh Liệt",
            "originName": "Tantara",
            "thumbUrl": "https://image.tmdb.org/t/p/original/x4C4gKZ442X0uODUSPR3SxCDRLy.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261212/tantara-poster-2.webp",
            "year": "2026"
        },
        {
            "movieSlug": "me-min",
            "name": "Mẹ Mìn",
            "originName": "Mẹ Mìn",
            "thumbUrl": "https://image-fworker.momocdn.net/momo-external/3338305f3dab112b763ac3712e6c0b11279c3ac674e4a0bbdcfacb3952481ee9",
            "posterUrl": "https://cinema.momocdn.net/img/9326682372995574-me_min_02-12_1200x1600.png",
            "year": "2026"
        },
        {
            "movieSlug": "cong-su-hoan-hao-phan-2",
            "name": "Cộng Sự Hoàn Hảo (Phần 2)",
            "originName": "Good Partner (Season 2)",
            "thumbUrl": "https://image.tmdb.org/t/p/original/vQiOE0Ig0sL1uvLiPLfo2aG6vRL.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261121/cong-su-hoan-hao-phan-2-poster.webp",
            "year": "2026"
        },
        {
            "movieSlug": "trai-giam-hanh-phuc",
            "name": "Trại Giam Hạnh Phúc",
            "originName": "Trại Giam Hạnh Phúc",
            "thumbUrl": "https://image.tmdb.org/t/p/original/j9zPNBRahc9Iis73hyOuygg9U6v.jpg",
            "posterUrl": "https://image-fworker.momocdn.net/momo-external/379a536eda2fe4619921b89cfe9dc1daa45d0cee66da4581c958592b58091f7b",
            "year": "2026"
        },
        {
            "movieSlug": "yeu-mot-ke-ngoc",
            "name": "Yêu Một Kẻ Ngốc",
            "originName": "Fool in Love",
            "thumbUrl": "https://image.tmdb.org/t/p/original/og09XyCKi1XKPgcD9OfSrObIbxW.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261010/yeu-mot-ke-ngoc-poster.webp",
            "year": "2026"
        },
        {
            "movieSlug": "hoang-hau-tai-hon",
            "name": "Hoàng Hậu Tái Hôn",
            "originName": "The Remarried Empress",
            "thumbUrl": "https://image.tmdb.org/t/p/original/fNcpHmuZLKoyhNMBEzdqzX8iIvg.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261105/hoang-hau-tai-hon-poster.webp",
            "year": "2026"
        },
        {
            "movieSlug": "bac-si-x",
            "name": "Bác Sĩ X",
            "originName": "Doctor X: Mafia in White",
            "thumbUrl": "https://image.tmdb.org/t/p/original/f0JkNBCO5WuCI63F0iM0Xs32k9C.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261010/bac-si-x-poster.webp",
            "year": "2026"
        },
        {
            "movieSlug": "100-ngay-lua-doi",
            "name": "100 Ngày Lừa Dối",
            "originName": "100 Days Of Deception",
            "thumbUrl": "https://image.tmdb.org/t/p/original/3SvKCITqMtjgPIhFBjRc4yTAc4H.jpg",
            "posterUrl": "https://phimimg.com/uploads/movies/20261011/100-ngay-lua-doi-poster.webp",
            "year": "2026"
        }
    ]
};

// ─── Custom Stream Catalog & Slug Aliases (Synced from APhim Super R2) ───
// Ensures hero cinema titles play reliably on static hosting (aphim1.io.vn)
const CUSTOM_STREAM_ALIASES = {
    'avengers-ngay-tan-the': 'biet-doi-sieu-anh-hung-5-ngay-tan-the'
};

const CUSTOM_STREAMS_CATALOG = {
    'biet-doi-sieu-anh-hung-5-ngay-tan-the': {
        slug: 'biet-doi-sieu-anh-hung-5-ngay-tan-the',
        name: 'Avengers: Ngày Tận Thế',
        origin_name: 'Avengers: Doomsday',
        year: 2026,
        quality: 'CAM',
        lang: 'Vietsub Full',
        type: 'single',
        status: 'completed',
        time: '165 phút',
        episode_current: 'Full',
        episode_total: 1,
        chieurap: true,
        thumb_url: 'https://image.tmdb.org/t/p/w1280/tXNt66khUBZcusc22INKCeGRr4l.jpg',
        poster_url: 'https://image-fworker.momocdn.net/momo-external/4805a84b9709066a4fd2cf533f3abccf98ef14ff778282e25b843ee758c8c177',
        content: 'Avengers: Doomsday theo chân những người hùng được yêu mến đến từ ba vũ trụ khác nhau, khi họ bị cuốn vào một hành trình va chạm sinh tử và phải đối mặt với một mối đe dọa mang tính sống còn chưa từng có trong lịch sử.',
        category: [
            { name: 'Phim Chiếu Rạp', slug: 'phim-chieu-rap' },
            { name: 'Hành Động', slug: 'hanh-dong' },
            { name: 'Khoa Học', slug: 'khoa-hoc' },
            { name: 'Viễn Tưởng', slug: 'vien-tuong' }
        ],
        country: [{ name: 'Mỹ', slug: 'my' }],
        tmdb: { id: '1003596', type: 'movie', vote_average: 9.8 },
        imdb: { id: 'tt21357150', vote_average: 9.8 },
        episodes: [
            {
                server_name: 'Vietsub (HLS dự phòng)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://a.kvp1202.com/20261217/S3W2ouOd/3500kb/hls/index.m3u8',
                        link_embed: ''
                    }
                ]
            },
            {
                server_name: 'Vietsub (MP4 dự phòng)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://media.gettr.com/group5/getter/2026/12/17/04/45917ba7-c87c-f1c2-f0cb-5f2fc1d6fe81/e32b606414f71780841b7629b61c62a7.mp4',
                        link_embed: ''
                    }
                ]
            }
        ]
    },
    'me-min': {
        slug: 'me-min',
        name: 'Mẹ Mìn',
        origin_name: 'Mẹ Mìn',
        year: 2026,
        quality: 'Bản Đẹp Rạp (Full HD)',
        lang: 'Vietsub Full',
        type: 'single',
        status: 'completed',
        time: 'Chiếu Rạp',
        episode_current: 'Full',
        episode_total: 1,
        chieurap: true,
        thumb_url: 'https://image-fworker.momocdn.net/momo-external/3338305f3dab112b763ac3712e6c0b11279c3ac674e4a0bbdcfacb3952481ee9',
        poster_url: 'https://cinema.momocdn.net/img/9326682372995574-me_min_02-12_1200x1600.png',
        content: 'MẸ MÌN – một nhân vật bí ẩn – có khả năng ban phát điều ước cho mọi người, nhưng điều ước nào cũng sẽ đi kèm điều kiện của nó.',
        category: [{ name: 'Phim Chiếu Rạp', slug: 'phim-chieu-rap' }],
        country: [{ name: 'Việt Nam', slug: 'viet-nam' }],
        imdb: { vote_average: 8.6 },
        tmdb: { vote_average: 8.6 },
        episodes: [
            {
                server_name: 'Vietsub #1 (MP4 Full)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://media.gettr.com/group5/getter/2026/12/07/05/ba42d65a-9d17-b3c0-bfc5-7a8e7b80400e/b20c7b6295f5d3f85edc92d0ec67c80d.mp4',
                        link_embed: ''
                    }
                ]
            },
            {
                server_name: 'Vietsub #2 (HLS Dự Phòng)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://video.twimg.com/ext_tw_video/2129813408908455936/pr/pl/08NgWqwOtYcsjW8F.m3u8',
                        link_embed: ''
                    }
                ]
            }
        ]
    },
    'trai-giam-hanh-phuc': {
        slug: 'trai-giam-hanh-phuc',
        name: 'Trại Giam Hạnh Phúc',
        origin_name: 'Trại Giam Hạnh Phúc',
        year: 2026,
        quality: 'Bản Đẹp Rạp (Full HD)',
        lang: 'Vietsub Full',
        type: 'single',
        status: 'completed',
        time: '2 giờ 3 phút',
        episode_current: 'Full',
        episode_total: 1,
        chieurap: true,
        trailer_url: 'https://www.youtube.com/watch?v=rG3MuGSBY5k',
        thumb_url: 'https://image.tmdb.org/t/p/w1280/j9zPNBRahc9Iis73hyOuygg9U6v.jpg',
        poster_url: 'https://cinema.momocdn.net/img/3867294930842850-tghp.jpg',
        content: 'Phúc (Tuấn Trần) vốn là một thầy giáo hiền lành, nhưng phải ngồi tù sau khi gây ra án mạng để bảo vệ em gái mình (Sally Hồng Anh). Trong trại giam, lòng tốt của Phúc dần cảm hóa các bạn tù và cả Tú (Ma Ran Đô), người quản giáo luôn làm đúng nguyên tắc. Trong khi em gái Phúc phải một mình đối mặt với khó khăn ở bên ngoài, Long (Lương Thế Thành), một phạm nhân sừng sỏ, vẫn nuôi ý định trả thù anh.',
        category: [
            { name: 'Phim Chiếu Rạp', slug: 'phim-chieu-rap' },
            { name: 'Hài', slug: 'hai' },
            { name: 'Chính Kịch', slug: 'chinh-kich' }
        ],
        country: [{ name: 'Việt Nam', slug: 'viet-nam' }],
        imdb: { vote_average: 9.6 },
        tmdb: { vote_average: 9.6 },
        episodes: [
            {
                server_name: 'Vietsub #1 (Nhanh • Chuẩn Mobile/iOS)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://pub-8f3b918d77aa4174a8b7af09fda29a8a.r2.dev/cam-phu-sv2.mp4',
                        link_embed: ''
                    }
                ]
            },
            {
                server_name: 'Vietsub #2 (CAM Full R2 • PC)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://pub-8f3b918d77aa4174a8b7af09fda29a8a.r2.dev/cam-full.mp4',
                        link_embed: ''
                    }
                ]
            },
            {
                server_name: 'Vietsub #3 (CAM Bản Gốc R2)',
                server_data: [
                    {
                        name: 'Full',
                        slug: 'tap-full',
                        link_m3u8: 'https://pub-8f3b918d77aa4174a8b7af09fda29a8a.r2.dev/cam-phu-goc.mp4',
                        link_embed: ''
                    }
                ]
            }
        ]
    }
};

window.CUSTOM_STREAM_ALIASES = CUSTOM_STREAM_ALIASES;
window.CUSTOM_STREAMS_CATALOG = CUSTOM_STREAMS_CATALOG;
window.resolveMovieSlugAlias = function (slug) {
    if (!slug) return slug;
    const key = String(slug).trim().toLowerCase();
    return CUSTOM_STREAM_ALIASES[key] || slug;
};
window.getCustomMovieEntry = function (slug) {
    if (!slug) return null;
    const key = String(slug).trim().toLowerCase();
    const resolved = CUSTOM_STREAM_ALIASES[key] || key;
    const entry = CUSTOM_STREAMS_CATALOG[resolved] || CUSTOM_STREAMS_CATALOG[key];
    return entry ? JSON.parse(JSON.stringify(entry)) : null;
};

// ─ ─Dynamic Configuration Override ─ 
// Apply cached config immediately for fast render
try {
    const cachedConfigStr = localStorage.getItem('cinestream_public_settings');
    if (cachedConfigStr) {
        const cachedContent = JSON.parse(cachedConfigStr);
        if (cachedContent.apiBase) {
            API_CONFIG.OPHIM_URL = cachedContent.apiBase;
        } else {
            API_CONFIG.OPHIM_URL = 'https://ophim1.com/v1/api';
            // Clear broken cached apiBase
            delete cachedContent.apiBase;
            localStorage.setItem('cinestream_public_settings', JSON.stringify(cachedContent));
        }
        if (cachedContent.apiSecondary && !cachedContent.apiSecondary.includes('_next/data') && !cachedContent.apiSecondary.includes('ophim17.cc')) {
            API_CONFIG.OPHIM17_URL = cachedContent.apiSecondary;
        } else {
            API_CONFIG.OPHIM17_URL = 'https://ophim1.com'; // fallback khi URL cũ hỏng
        }
        if (typeof cachedContent.enableMultipleSources === 'boolean') API_CONFIG.USE_MULTIPLE_SOURCES = cachedContent.enableMultipleSources;
        if (cachedContent.watermarkUrl) API_CONFIG.WATERMARK_URL = cachedContent.watermarkUrl;
        if (typeof cachedContent.enableWatermark === 'boolean') API_CONFIG.ENABLE_WATERMARK = cachedContent.enableWatermark;
        if (typeof cachedContent.enablePhimX === 'boolean') API_CONFIG.ENABLE_PHIM_X = cachedContent.enablePhimX;
        if (typeof cachedContent.maintenanceMode === 'boolean') API_CONFIG.MAINTENANCE_MODE = cachedContent.maintenanceMode;
        if (typeof cachedContent.allowRegister === 'boolean') API_CONFIG.ALLOW_REGISTER = cachedContent.allowRegister;
        if (typeof cachedContent.allowComments === 'boolean') API_CONFIG.ALLOW_COMMENTS = cachedContent.allowComments;
        if (cachedContent.categoryBackgrounds && Object.keys(cachedContent.categoryBackgrounds).length > 0) {
            API_CONFIG.CATEGORY_BACKGROUNDS = Object.assign({}, API_CONFIG.CATEGORY_BACKGROUNDS, cachedContent.categoryBackgrounds);
        }
        if (cachedContent.heroThumbnails && cachedContent.heroThumbnails.length > 0) {
            API_CONFIG.HERO_THUMBNAILS = cachedContent.heroThumbnails;
        }
    }
} catch (e) { console.error('Cache config read error:', e); }

// Fetch fresh config in background
(async function syncServerConfig() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1500);
        const res = await fetch(`${API_CONFIG.BACKEND_URL}/settings/public`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data && data.success && data.data) {
            const { content, general } = data.data;
            let configMap = {
                apiBase: (content?.apiBase && !content.apiBase.includes('_next/data')) ? content.apiBase : 'https://ophim1.com/v1/api',
                apiSecondary: (content?.apiSecondary && !content.apiSecondary.includes('_next/data') && !content.apiSecondary.includes('ophim17.cc')) ? content.apiSecondary : 'https://ophim1.com',
                enableMultipleSources: content?.enableMultipleSources,
                enableWatermark: content?.enableWatermark,
                watermarkUrl: content?.watermarkUrl,
                enablePhimX: content?.enablePhimX,
                autoplayDelay: content?.autoplayDelay,
                defaultServer: content?.defaultServer,
                logoUrl: general?.logoUrl,
                maintenanceMode: general?.maintenanceMode,
                allowRegister: general?.allowRegister,
                allowComments: general?.allowComments,
                siteName: general?.siteName,
                categoryBackgrounds: content?.categoryBackgrounds,
                heroThumbnails: content?.heroThumbnails
            };
            
            // Check diff
            const oldStr = localStorage.getItem('cinestream_public_settings');
            const newStr = JSON.stringify(configMap);
            
            if (oldStr !== newStr) {
                localStorage.setItem('cinestream_public_settings', newStr);
                // Dispatch event — pages listen to update UI live
                window.dispatchEvent(new CustomEvent('configSynced', { detail: configMap }));
                
                // Override runtime values
                if (configMap.apiBase) API_CONFIG.OPHIM_URL = configMap.apiBase;
                if (configMap.apiSecondary && !configMap.apiSecondary.includes('_next/data')) API_CONFIG.OPHIM17_URL = configMap.apiSecondary;
                if (typeof configMap.enableMultipleSources === 'boolean') API_CONFIG.USE_MULTIPLE_SOURCES = configMap.enableMultipleSources;
                if (configMap.watermarkUrl) API_CONFIG.WATERMARK_URL = configMap.watermarkUrl;
                if (typeof configMap.enableWatermark === 'boolean') API_CONFIG.ENABLE_WATERMARK = configMap.enableWatermark;
                if (typeof configMap.enablePhimX === 'boolean') API_CONFIG.ENABLE_PHIM_X = configMap.enablePhimX;
                if (typeof configMap.maintenanceMode === 'boolean') API_CONFIG.MAINTENANCE_MODE = configMap.maintenanceMode;
                if (typeof configMap.allowRegister === 'boolean') API_CONFIG.ALLOW_REGISTER = configMap.allowRegister;
                if (typeof configMap.allowComments === 'boolean') API_CONFIG.ALLOW_COMMENTS = configMap.allowComments;
                if (configMap.categoryBackgrounds) API_CONFIG.CATEGORY_BACKGROUNDS = configMap.categoryBackgrounds;
                if (configMap.heroThumbnails) API_CONFIG.HERO_THUMBNAILS = configMap.heroThumbnails;
            }
        }
    } catch (e) {
        // Silent fail: backend offline / expired
    }
})();

// App Configuration
const APP_CONFIG = {
    ITEMS_PER_PAGE: 20,
    VIDEO_QUALITIES: ['360p', '480p', '720p', '1080p', '4K'],
    PLAYBACK_SPEEDS: [0.5, 0.75, 1, 1.25, 1.5, 2],
    SUBSCRIPTION_PLANS: {
        FREE: {
            id: 'FREE',
            name: 'Cơ bản',
            price: 0,
            features: ['Xem phim miễn phí', 'Chất lượng SD', 'Có quảng cáo'],
            quality: 'SD', devices: 1,
            ads: true,
            coinsReward: 0
        },
        PREMIUM: {
            id: 'PREMIUM',
            name: 'Cao cấp',
            price: 69000,
            features: ['Không quảng cáo', 'Chất lượng Full HD', 'Tải phim offline', 'Tặng 5.000 Xu'],
            quality: 'FHD', devices: 3,
            ads: false,
            coinsReward: 5000
        },
        FAMILY: {
            id: 'FAMILY',
            name: 'Gia đình',
            price: 699000,
            features: ['Không quảng cáo', 'Chất lượng 4K', 'Tải phim offline', 'Chia sẻ 5 màn hình', 'Tặng 50.000 Xu'],
            quality: '4K', devices: 5,
            ads: false,
            yearly: true,
            coinsReward: 50000
        }
    }
};

// Backward compatibility and Global Helper
const API_BASE_URL = chosenBackend;

// Global helper to get base URL without /api suffix
window.getBackendBaseURL = function() {
    if (window.API_CONFIG && window.API_CONFIG.BACKEND_URL) {
        return window.API_CONFIG.BACKEND_URL.replace(/\/api$/, '');
    }
    return API_BASE_URL;
};

// Global Sync for Hidden Movies
// We dispatch 'hiddenMoviesSynced' event when done
window.is_hidden_movies_synced = false;

(async function syncHiddenMovies() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1500);
        const res = await fetch(`${API_CONFIG.BACKEND_URL}/movies/hidden/list`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data && data.success) {
            localStorage.setItem('cinestream_hidden_movies', JSON.stringify(data.data));
            window.is_hidden_movies_synced = true;
            window.dispatchEvent(new CustomEvent('hiddenMoviesSynced', { detail: data.data }));
        }
    } catch (e) {
        window.is_hidden_movies_synced = true;
    }
})();

// Real-time synchronization for hidden movies across different origins/tabs
setInterval(async () => {
    // Only poll if the tab is currently active/visible to save resources
    if (document.hidden) return;
    
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1500);
        const res = await fetch(`${API_CONFIG.BACKEND_URL}/movies/hidden/list`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data && data.success) {
            const currentDataStr = localStorage.getItem('cinestream_hidden_movies');
            const newDataStr = JSON.stringify(data.data);
            
            // Only dispatch event if data has actually changed
            if (currentDataStr !== newDataStr) {
                localStorage.setItem('cinestream_hidden_movies', newDataStr);
                window.is_hidden_movies_synced = true;
                window.dispatchEvent(new CustomEvent('hiddenMoviesSynced', { detail: data.data }));
            }
        }
    } catch (e) {
        // Silently fail during polling if backend is unreachable
    }
}, 120000); // Polling every 120 seconds (2 minutes) to save server resources

// Utility helper: Trả về đối tượng CSS class & HTML badge
window.getHiddenMovieOverlay = function(slug) {
    const hidden = JSON.parse(localStorage.getItem('cinestream_hidden_movies') || '[]');
    if (hidden && Array.isArray(hidden) && hidden.includes(slug)) {
        return {
            badge: `<div class="absolute top-2 left-2 z-30 pointer-events-none">
                <div class="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-2xl flex items-center gap-2 transform transition-transform group-hover:scale-105">
                    <div class="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse"></div>
                    <span class="text-white text-[10px] font-black uppercase tracking-[0.15em] drop-shadow-sm">Đang Ẩn</span>
                </div>
            </div>`,
            imgClass: 'grayscale brightness-[0.3] contrast-[0.8] blur-[1px] opacity-80 transition-all duration-700',
            containerClass: 'pointer-events-none select-none touch-none cursor-not-allowed filter-none' // Filter none to keep badge clear
        };
    }
    return { badge: '', imgClass: '', containerClass: '' };
};


// 🚀 BACKEND HEALTH CHECK: Kiểm tra backend mới có sống không, log ra console
(async function checkNewBackend() {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;
    
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(`${BACKEND_OPTIONS.NEW}/api/settings/public`, { signal: controller.signal });
        clearTimeout(timeout);
        
        if (res.ok) {
            console.log('✅ [Backend] Railway e45a is online and healthy.');
        } else {
            console.warn('⚠️ [Backend] Railway e45a returned status:', res.status);
        }
    } catch (e) {
        console.warn('⚠️ [Backend] Could not reach Railway e45a:', e.message);
    }
})();

// Initialize Global Lottie Icons (Replaces static icons with premium Lottie animations)
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lottie === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
        script.onload = () => {
            injectGlobalLottieStyles();
            initLottieSearchGlobal();
            initLottieUserGlobal();
        };
        document.head.appendChild(script);
    } else {
        injectGlobalLottieStyles();
        initLottieSearchGlobal();
        initLottieUserGlobal();
    }

    function injectGlobalLottieStyles() {
        if (!document.getElementById('lottie-global-styles')) {
            const style = document.createElement('style');
            style.id = 'lottie-global-styles';
            style.textContent = `
                /* Global Search Lottie Icon Color overrides */
                .search-lottie-icon svg path,
                .search-lottie-icon svg [stroke] {
                    stroke: #FFFA07 !important;
                }
                .search-lottie-icon svg [fill]:not([fill="none"]) {
                    fill: #FFFA07 !important;
                }

                /* Hide the Lottie background box and any extra square outline layers */
                .user-lottie-icon svg g[aria-label*="background"],
                .user-lottie-icon svg g[id*="background"],
                .user-lottie-icon svg g[class*="background"],
                .user-lottie-icon svg [aria-label*="background"] path,
                .user-lottie-icon svg [id*="background"] path {
                    display: none !important;
                    opacity: 0 !important;
                    visibility: hidden !important;
                }

                /* Global User Profile Lottie Icon Color — Trắng #FFFFFF trên nền vàng */
                .user-lottie-icon svg path,
                .user-lottie-icon svg [stroke] {
                    stroke: #FFFFFF !important;
                    stroke-width: 2.2px !important;
                }
                .user-lottie-icon svg path {
                    fill: #000000 !important;
                    fill-opacity: 1 !important;  /* Override fill-opacity="0" từ JSON */
                }

                /* Vertically align icon and text inside login button */
                .nav-auth-btn {
                    display: inline-flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    gap: 6px !important;
                }

                .user-lottie-icon {
                    vertical-align: middle !important;
                    margin-bottom: 4px !important;
                    margin-right: -4px !important; /* Desktop: kéo chữ sát icon */
                }

                /* ── Mobile: icon đứng một mình → reset margin, căn giữa thực sự ── */
                @media (max-width: 768px) {
                    .user-lottie-icon {
                        margin: 0 !important;
                        width: 36px !important;
                        height: 36px !important;
                        overflow: hidden !important;
                    }
                    /* Scale SVG 2.2x → zoom vào hình người vốn chỉ chiếm 42% canvas 48x48 */
                    .user-lottie-icon svg {
                        transform: scale(1.9) translateY(-2px) !important;
                        transform-origin: center !important;
                    }
                    /* Giảm stroke vì scale đã phóng to rồi */
                    .user-lottie-icon svg path,
                    .user-lottie-icon svg [stroke] {
                        stroke-width: 1.8px !important;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    function initLottieSearchGlobal() {
        const icons = document.querySelectorAll('.material-icons, .material-icons-round, .material-icons-outlined');
        icons.forEach(icon => {
            if (icon.textContent.trim() === 'search' || icon.classList.contains('search-icon') || icon.classList.contains('mobile-inline-search-icon')) {
                if (icon.hasAttribute('data-lottie-initialized')) return;
                
                const lottieContainer = document.createElement('div');
                lottieContainer.className = icon.className;
                lottieContainer.classList.remove('material-icons-round', 'material-icons', 'material-icons-outlined', 'text-gray-500');
                lottieContainer.classList.add('search-lottie-icon');
                
                // Add specific styling - using content-box to keep padding outer bounds intact
                lottieContainer.style.setProperty('width', '24px', 'important');
                lottieContainer.style.setProperty('height', '24px', 'important');
                lottieContainer.style.setProperty('box-sizing', 'content-box', 'important');
                lottieContainer.style.setProperty('display', 'inline-flex', 'important');
                lottieContainer.style.setProperty('align-items', 'center', 'important');
                lottieContainer.style.setProperty('justify-content', 'center', 'important');
                lottieContainer.style.setProperty('cursor', 'pointer', 'important');
                lottieContainer.setAttribute('data-lottie-initialized', 'true');
                
                icon.parentNode.insertBefore(lottieContainer, icon);
                icon.remove();

                const anim = lottie.loadAnimation({
                    container: lottieContainer,
                    renderer: 'svg',
                    loop: true,
                    autoplay: false,
                    path: '/icons/search-zoom.json?v=3'
                });

                const triggerArea = lottieContainer.closest('form') || lottieContainer.parentNode;
                
                triggerArea.addEventListener('mouseenter', () => {
                    anim.play();
                });
                triggerArea.addEventListener('mouseleave', () => {
                    anim.stop();
                });

                lottieContainer.addEventListener('click', (e) => {
                    const input = triggerArea.querySelector('input');
                    if (input) {
                        e.preventDefault();
                        input.focus();
                    } else if (triggerArea.tagName === 'FORM') {
                        triggerArea.submit();
                    }
                });
            }
        });
    }

    function initLottieUserGlobal() {
        const replaceUserIcon = (icon) => {
            if (icon.hasAttribute('data-lottie-initialized')) return;
            icon.setAttribute('data-lottie-initialized', 'true');

            const lottieContainer = document.createElement('div');
            lottieContainer.className = icon.className;
            lottieContainer.classList.remove('material-icons-round', 'material-icons', 'material-icons-outlined', 'text-gray-500');
            lottieContainer.classList.add('user-lottie-icon');

            // Desktop: 20px (gốc). Mobile: CSS media query override lên 36px
            lottieContainer.style.width = '20px';
            lottieContainer.style.height = '20px';
            lottieContainer.style.setProperty('box-sizing', 'content-box', 'important');
            lottieContainer.style.setProperty('display', 'inline-flex', 'important');
            lottieContainer.style.setProperty('align-items', 'center', 'important');
            lottieContainer.style.setProperty('justify-content', 'center', 'important');

            icon.parentNode.insertBefore(lottieContainer, icon);
            icon.remove();

            const anim = lottie.loadAnimation({
                container: lottieContainer,
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: '/icons/user-profile.json?v=4'
            });

            anim.setSpeed(0.6); // 0.5-0.7x speed
        };

        const scanAndReplace = () => {
            const authBtns = document.querySelectorAll('.nav-auth-btn');
            authBtns.forEach(authBtn => {
                const icon = authBtn.querySelector('.material-icons-round, .material-icons, .material-icons-outlined');
                if (icon && (icon.textContent.trim() === 'person' || icon.classList.contains('person-icon'))) {
                    replaceUserIcon(icon);
                }
            });
        };

        // 1. Initial scan & replace
        scanAndReplace();

        // 2. Debounced MutationObserver to handle dynamic updates without per-node layout thrash
        let _scanRaf = 0;
        const observer = new MutationObserver(() => {
            if (_scanRaf) return;
            _scanRaf = requestAnimationFrame(() => {
                _scanRaf = 0;
                scanAndReplace();
            });
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
});

