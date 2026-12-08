const Setting = require('../models/Setting');
const cache = require('../utils/cache');

// Helper to ensure a single settings document exists
const getOrCreateSettings = async () => {
    let settings = await Setting.findOne();
    if (!settings) {
        settings = await Setting.create({});
    }
    return settings;
};

// @desc    Get full admin settings
// @route   GET /api/settings
// @access  Private/Admin
exports.getSettings = async (req, res) => {
    try {
        const cachedSettings = cache.get('public_settings');
        if (cachedSettings) return res.json({ success: true, data: cachedSettings });

        const settings = await getOrCreateSettings();
        res.json({ success: true, data: settings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update admin settings
// @route   PUT /api/settings
// @access  Private/Admin
exports.updateSettings = async (req, res) => {
    try {
        const updateFields = {};
        const allowed = ['general', 'payment', 'content', 'security', 'notifications', 'desktop_interests', 'desktop_hero_showcase', 'desktop_hero_autoslide', 'mobile_3d_showcase'];
        for (const section of allowed) {
            if (req.body[section] !== undefined) {
                if (typeof req.body[section] === 'object' && !Array.isArray(req.body[section])) {
                    for (const [key, val] of Object.entries(req.body[section])) {
                        updateFields[`${section}.${key}`] = val;
                    }
                } else {
                    updateFields[section] = req.body[section];
                }
            }
        }

        const settings = await Setting.findOneAndUpdate(
            {},
            { $set: updateFields },
            { new: true, upsert: true, runValidators: true }
        );

        cache.del('public_settings');
        res.json({ success: true, data: settings, message: 'Lưu cấu hình thành công' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get public settings for frontend rendering
// @route   GET /api/settings/public
// @access  Public
exports.getPublicSettings = async (req, res) => {
    const defaults = {
        general: {
            siteName: 'A Phim',
            siteDesc: 'Nền tảng xem phim trực tuyến hàng đầu Việt Nam',
            siteDomain: 'APhim.vn',
            logoUrl: '../apple-touch-icon.png',
            faviconUrl: '../apple-touch-icon.png',
            maintenanceMode: false
        },
        content: {
            enablePhimX: false,
            enableWatermark: true,
            watermarkUrl: '',
            apiBase: 'https://phimapi.com/v1/api',
            apiSecondary: 'https://phimapi.com',
            enableMultipleSources: false,
            defaultServer: 'Server #1 (OPhim)',
            autoplayDelay: '5 giây',
            categoryBackgrounds: {
                "danh-sach/phim-bo": "",
                "danh-sach/phim-moi-cap-nhat": "",
                "the-loai/hanh-dong": "",
                "the-loai/tinh-cam": "",
                "the-loai/hai-huoc": "",
                "danh-sach/hoat-hinh": ""
            }
        }
    };

    try {
        const cachedSettings = cache.get('public_settings');
        if (cachedSettings) {
            return res.json({ success: true, data: cachedSettings });
        }

        const settings = await getOrCreateSettings();

        const publicData = {
            general: {
                siteName:        settings.general?.siteName        ?? defaults.general.siteName,
                siteDesc:        settings.general?.siteDesc        ?? defaults.general.siteDesc,
                siteDomain:      settings.general?.siteDomain      ?? defaults.general.siteDomain,
                logoUrl:         settings.general?.logoUrl         ?? defaults.general.logoUrl,
                faviconUrl:      settings.general?.faviconUrl      ?? defaults.general.faviconUrl,
                maintenanceMode: settings.general?.maintenanceMode ?? false,
                allowRegister:   settings.general?.allowRegister   ?? true,
                allowComments:   settings.general?.allowComments   ?? true
            },
            content: {
                enablePhimX:          settings.content?.enablePhimX          ?? false,
                enableWatermark:      settings.content?.enableWatermark      ?? true,
                watermarkUrl:         settings.content?.watermarkUrl         ?? '',
                apiBase:              settings.content?.apiBase              ?? defaults.content.apiBase,
                apiSecondary:         settings.content?.apiSecondary         ?? defaults.content.apiSecondary,
                enableMultipleSources:settings.content?.enableMultipleSources ?? false,
                defaultServer:        settings.content?.defaultServer        ?? defaults.content.defaultServer,
                autoplayDelay:        settings.content?.autoplayDelay        ?? defaults.content.autoplayDelay,
                categoryBackgrounds:  settings.content?.categoryBackgrounds  ?? defaults.content.categoryBackgrounds,
                heroThumbnails:       settings.content?.heroThumbnails       ?? []
            }
        };

        cache.set('public_settings', publicData, 300);
        res.json({ success: true, data: publicData });
    } catch (error) {
        console.error('Settings/public fetch error - returning defaults:', error.message);
        res.json({ success: true, data: defaults });
    }
};

// @desc    Get public payment info (prices + basic bank info) for pricing page
// @route   GET /api/settings/payment-public
// @access  Public
exports.getPaymentPublic = async (req, res) => {
    const defaults = {
        pricePremium:     69000,
        priceStandard:    220000,
        priceBasic:       109000,
        pricePremiumYear: 699000,
        bankName:         'MB Bank',
        bankOwner:        'TRAN VAN ANH',
        bankAccount:      '048889019999',
        momoPhone:        ''
    };

    try {
        const settings = await getOrCreateSettings();
        const p = settings.payment || {};

        res.json({
            success: true,
            data: {
                pricePremium:     p.pricePremium     ?? defaults.pricePremium,
                priceStandard:    p.priceStandard     ?? defaults.priceStandard,
                priceBasic:       p.priceBasic        ?? defaults.priceBasic,
                pricePremiumYear: p.pricePremiumYear  ?? defaults.pricePremiumYear,
                bankName:         p.bankName          ?? defaults.bankName,
                bankOwner:        p.bankOwner         ?? defaults.bankOwner,
                bankAccount:      p.bankAccount       ?? defaults.bankAccount,
                momoPhone:        p.momoPhone         ?? defaults.momoPhone
            }
        });
    } catch (error) {
        console.error('Payment/public fetch error - returning defaults:', error.message);
        res.json({ success: true, data: defaults });
    }
};

// @desc    Get desktop interests ("Bạn đang quan tâm gì?")
// @route   GET /api/settings/desktop-interests
// @access  Public
exports.getDesktopInterests = async (req, res) => {
    try {
        const settings = await getOrCreateSettings();
        if (Array.isArray(settings.desktop_interests) && settings.desktop_interests.length > 0) {
            return res.json({ success: true, data: settings.desktop_interests });
        }

        const defaultInterests = [
          {
                    "id": "phim-bo",
                    "link": "danh-sach.html?list=phim-bo",
                    "title": "Phim Bộ",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/tMQmL8rEZul6mfXrzcOYYflXWYX.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"></path></svg>",
                    "iconName": "flame",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          },
          {
                    "id": "phim-moi",
                    "link": "danh-sach.html?list=phim-moi-cap-nhat",
                    "title": "Phim Mới",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/ft4D3bgpJrJ4m4nhnwmKxr10FwY.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M8 14c1.5 2 6.5 2 8 0\"></path><line x1=\"9\" y1=\"9\" x2=\"9.01\" y2=\"9\"></line><line x1=\"15\" y1=\"9\" x2=\"15.01\" y2=\"9\"></line></svg>",
                    "iconName": "smile",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          },
          {
                    "id": "hanh-dong",
                    "link": "categories.html?category=hanh-dong",
                    "title": "Hành Động",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"></path></svg>",
                    "iconName": "flame",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          },
          {
                    "id": "tinh-cam",
                    "link": "categories.html?category=tinh-cam",
                    "title": "Tình Cảm",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/vbkpl0ps4s5tMTUnC7SFXNzWmVr.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"></path></svg>",
                    "iconName": "heart",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          },
          {
                    "id": "hai-huoc",
                    "link": "categories.html?category=hai-huoc",
                    "title": "Hài Hước",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/ykYenWf8y5YqyZFkDdmVeKczTMl.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M8 14c1.5 2 6.5 2 8 0\"></path><line x1=\"9\" y1=\"9\" x2=\"9.01\" y2=\"9\"></line><line x1=\"15\" y1=\"9\" x2=\"15.01\" y2=\"9\"></line></svg>",
                    "iconName": "smile",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          },
          {
                    "id": "hoat-hinh",
                    "link": "danh-sach.html?list=hoat-hinh",
                    "title": "Hoạt Hình",
                    "color": "none",
                    "gradient": "none",
                    "imageUrl": "https://image.tmdb.org/t/p/original/qX1Krx6zWIkF6q72fcB7sNlTrri.jpg",
                    "colorRgb": "0, 0, 0",
                    "themeColor": "none",
                    "noAura": true,
                    "iconSvg": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"3\"></rect><polyline points=\"17 2 12 7 7 2\"></polyline></svg>",
                    "iconName": "tv",
                    "iconColor": "#ffffff",
                    "textColor": "#ffffff",
                    "actionText": "XEM NGAY"
          }
        ];
        return res.json({ success: true, data: defaultInterests });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update desktop interests ("Bạn đang quan tâm gì?")
// @route   PUT /api/settings/desktop-interests
// @access  Private/Admin
exports.updateDesktopInterests = async (req, res) => {
    try {
        const { items } = req.body;
        if (!Array.isArray(items)) {
            return res.status(400).json({ success: false, message: 'Dữ liệu items phải là mảng danh sách thẻ.' });
        }
        const settings = await Setting.findOneAndUpdate(
            {},
            { $set: { desktop_interests: items } },
            { new: true, upsert: true, runValidators: true }
        );
        cache.del('public_settings');
        res.json({ success: true, message: 'Đã lưu cấu hình "Bạn đang quan tâm gì?" thành công!', data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get desktop hero showcase slides
// @route   GET /api/settings/desktop-hero-showcase
// @access  Public
exports.getDesktopHeroShowcase = async (req, res) => {
    try {
        const settings = await getOrCreateSettings();
        if (Array.isArray(settings.desktop_hero_showcase) && settings.desktop_hero_showcase.length > 0) {
            return res.json({ success: true, data: settings.desktop_hero_showcase });
        }
        return res.json({ success: true, data: [] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update desktop hero showcase slides
// @route   PUT /api/settings/desktop-hero-showcase
// @access  Private/Admin
exports.updateDesktopHeroShowcase = async (req, res) => {
    try {
        const { items } = req.body;
        if (!Array.isArray(items)) {
            return res.status(400).json({ success: false, message: 'Dữ liệu items phải là mảng danh sách slide.' });
        }
        const settings = await Setting.findOneAndUpdate(
            {},
            { $set: { desktop_hero_showcase: items } },
            { new: true, upsert: true, runValidators: true }
        );
        cache.del('public_settings');
        res.json({ success: true, message: 'Đã lưu cấu hình Hero Showcase thành công!', data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get desktop hero autoslide config
// @route   GET /api/settings/desktop-hero-autoslide
// @access  Public
exports.getDesktopHeroAutoSlide = async (req, res) => {
    try {
        const settings = await getOrCreateSettings();
        const conf = settings.desktop_hero_autoslide || { enabled: true, interval: 6, pauseOnHover: true };
        res.json({ success: true, data: conf });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update desktop hero autoslide config
// @route   PUT /api/settings/desktop-hero-autoslide
// @access  Private/Admin
exports.updateDesktopHeroAutoSlide = async (req, res) => {
    try {
        const { enabled, interval, pauseOnHover } = req.body;
        const parsedInterval = parseInt(interval, 10);
        const cleanInterval = Math.min(10, Math.max(3, !isNaN(parsedInterval) ? parsedInterval : 6));
        const cleanConfig = {
            enabled: enabled === true || enabled === 'true' || enabled === 1,
            interval: cleanInterval,
            pauseOnHover: pauseOnHover !== false && pauseOnHover !== 'false' && pauseOnHover !== 0
        };
        const settings = await Setting.findOneAndUpdate(
            {},
            { $set: { desktop_hero_autoslide: cleanConfig } },
            { new: true, upsert: true, runValidators: true }
        );
        cache.del('public_settings');
        res.json({ success: true, message: 'Đã lưu cấu hình tự động chuyển slide thành công!', data: cleanConfig });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get mobile 3D showcase slides
// @route   GET /api/settings/mobile-3d-showcase
// @access  Public
exports.getMobile3DShowcase = async (req, res) => {
    try {
        const settings = await getOrCreateSettings();
        if (Array.isArray(settings.mobile_3d_showcase) && settings.mobile_3d_showcase.length > 0) {
            return res.json({ success: true, data: settings.mobile_3d_showcase });
        }

        const defaultShowcase = [
          {
                    "lang": "Vietsub Full",
                    "name": "Trại Giam Hạnh Phúc",
                    "slug": "trai-giam-hanh-phuc",
                    "year": "2026",
                    "content": "Phúc (Tuấn Trần) vốn là một thầy giáo hiền lành, nhưng phải ngồi tù sau khi gây ra án mạng để bảo vệ em gái mình (Sally Hồng Anh). Trong trại giam, lòng tốt của Phúc dần cảm hóa các bạn tù và cả Tú (Ma Ran Đô), người quản giáo luôn làm đúng nguyên tắc. Trong khi em gái Phúc phải một mình đối mặt với khó khăn ở bên ngoài, Long (Lương Thế Thành), một phạm nhân sừng sỏ, vẫn nuôi ý định trả thù anh.",
                    "quality": "Chiếu Rạp",
                    "thumb_url": "https://image.tmdb.org/t/p/original/lQWHcA1Lt2MOizjyCcOZHzsZeOP.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/lQWHcA1Lt2MOizjyCcOZHzsZeOP.jpg",
                    "origin_name": "Trại Giam Hạnh Phúc"
          },
          {
                    "lang": "Vietsub + Thuyết Minh",
                    "name": "Cộng Sự Hoàn Hảo (Phần 2)",
                    "slug": "cong-su-hoan-hao-phan-2",
                    "year": "2026",
                    "content": "Bộ phim tiếp tục khai thác chủ đề pháp lý và các vụ án ly hôn trong hành trình mới của nữ luật sư tài ba Cha Eun Kyung. Sau khi rời công ty luật cũ và thành lập văn phòng riêng, Cha Eun Kyung hợp tác cùng cộng sự Kang Hye Sung, một luật sư trẻ đầy nhiệt huyết và quyết tâm. Dù khác biệt về tính cách và quan điểm nghề nghiệp, cả hai dần học cách phối hợp để giải quyết những vụ ly hôn phức tạp, đồng thời đối mặt với sự cạnh tranh gay gắt từ đối thủ.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/2f5e4DkYYxwKCRUQx4LeOkmWhEA.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/2f5e4DkYYxwKCRUQx4LeOkmWhEA.jpg",
                    "origin_name": "Good Partner (Season 2)"
          },
          {
                    "lang": "Vietsub",
                    "name": "NEW GROUP",
                    "slug": "new-group",
                    "year": "2026",
                    "content": "Ai is a high school girl who feels suffocated by social pressure, but finds it hard to fight going with the flow. One day, the people in her school inexplicably start to form a human pyramid. The principal and other teachers start to act weird and encourage taking part in it, and the various gymnastic formations start to spread and take over the whole town. Eventually only Ai and Yuu, a transfer student who finds it hard to fit in, are left to rebel against the conformity madness.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/tGsNHkaypxCDSGEr6zY5Y5NT6oL.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/tGsNHkaypxCDSGEr6zY5Y5NT6oL.jpg",
                    "origin_name": "New Group"
          },
          {
                    "lang": "Vietsub",
                    "name": "Yêu Một Kẻ Ngốc",
                    "slug": "yeu-mot-ke-ngoc",
                    "year": "2026",
                    "content": "Ing — người thừa kế vô cùng tự tin của Tập đoàn Araya — tình cờ gặp gỡ Yok, người thừa kế của một gia đình quý tộc lâu đời, thông qua Itt (em cùng cha khác mẹ của Ing và cũng là bạn của Yok). Lấy cớ bàn chuyện công việc, Ing liên tục tìm mọi cách để bước vào cuộc sống của Yok. Thế rồi, trong một đêm hỗn loạn chìm đắm trong men rượu, cả hai vượt qua giới hạn và trở nên thân mật, khiến tình cảm mà Yok dành cho Ing dần dần thay đổi. Khi tình yêu bắt đầu chớm nở giữa họ, Ing hoàn toàn không hề hay biết rằng bản thân đã bước vào một cái bẫy do chính Yok giăng sẵn.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/rJ53a094u23wTZ26rMsJ4yqon0G.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/rJ53a094u23wTZ26rMsJ4yqon0G.jpg",
                    "origin_name": "Fool in Love"
          },
          {
                    "lang": "Vietsub Full",
                    "name": "Godzilla Trừ Không",
                    "slug": "godzilla-tru-khong",
                    "year": "2026",
                    "content": "Chiến tranh đã đưa Nhật Bản về con số 0, Godzilla đã kéo con số ấy lao dốc xuống số âm. Đã hai năm kể từ cuộc chiến, đất nước đang đấu tranh để phục hồi và họ cuối cùng đã lấy lại được cuộc sống thường nhật. Ngay khi nhân loại cố bám giữ sự yên bình mong manh vừa giành lại được, thì một mối đe dọa mới xuất hiện, nghiền nát tất cả hy vọng. Không còn cơ hội nào nữa. Tất cả sẽ kết thúc tại đây.",
                    "quality": "Chiếu Rạp",
                    "thumb_url": "https://image.tmdb.org/t/p/original/2piGWfFpOAVnw8IVUGczYAOTKYk.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/2piGWfFpOAVnw8IVUGczYAOTKYk.jpg",
                    "origin_name": "Godzilla Minus 0"
          },
          {
                    "lang": "Vietsub",
                    "name": "Hoàng Hậu Tái Hôn",
                    "slug": "hoang-hau-tai-hon",
                    "year": "2026",
                    "content": "Hoàng hậu Navier là người đứng đầu hoàn hảo của Đông Đế Quốc, cai trị đất nước cùng chồng là Hoàng đế Sovieshu. Tuy nhiên, cuộc sống và ngai vị của cô đảo lộn khi Sovieshu mang về cô hầu gái trốn chạy tên Rashta và sủng ái cô ta đến mức đòi ly hôn Navier. Thay vì gục ngã hay bi lụy, Navier đồng ý ly hôn với một điều kiện: cô được phép tái hôn với Hoàng tử Heinrey quyền lực của Tây Vương Quốc, từ đó bắt đầu hành động lật ngược thế cờ và làm chủ vận mệnh mới của mình.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/nWuOUzOHrn4VB7zRrrcZQHcB5Vx.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/nWuOUzOHrn4VB7zRrrcZQHcB5Vx.jpg",
                    "origin_name": "The Remarried Empress"
          },
          {
                    "lang": "Vietsub",
                    "name": "Tình Yêu Trong Vỏ Bọc / Tình Yêu Ngụy Trang",
                    "slug": "tinh-yeu-trong-vo-boc-tinh-yeu-nguy-trang",
                    "year": "2026",
                    "content": "Tình Yêu Trong Vỏ Bọc (Love in Disguise) là một bộ phim truyền hình hài lãng mạn công sở của Hàn Quốc, với sự tham gia của các diễn viên Yim Si-wan, Seol In-ah, Kim Jung-hyun và Yeonwoo. Dựa trên tiểu thuyết mạng \"Tại Sao Bạn Không Biết Đó Là Con Gái?\"",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/c9DEtqCDZBPL9i06WmbDrcndrBy.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/c9DEtqCDZBPL9i06WmbDrcndrBy.jpg",
                    "origin_name": "Love in Disguise"
          },
          {
                    "lang": "Vietsub",
                    "name": "100 Ngày Lừa Dối",
                    "slug": "100-ngay-lua-doi",
                    "year": "2026",
                    "content": "Khao khát tự do, cô nàng móc túi số một của Gyeongseong thâm nhập vào chính quyền thực dân Nhật để đánh cắp bí mật, nhưng lại phải lòng con trai của mục tiêu.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/yukp2lBvw4ENQvdLN1slneX6jxN.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/yukp2lBvw4ENQvdLN1slneX6jxN.jpg",
                    "origin_name": "100 Days Of Deception"
          },
          {
                    "lang": "Vietsub",
                    "name": "Bác Sĩ X",
                    "slug": "bac-si-x",
                    "year": "2026",
                    "content": "Ở một bệnh viện nơi cái tôi và tham nhũng lộng hành, một bác sĩ phẫu thuật bí ẩn nhưng tài năng xuất hiện – nhận những ca tưởng chừng bất khả thi bất chấp sự phản đối quyết liệt.",
                    "quality": "FHD",
                    "thumb_url": "https://image.tmdb.org/t/p/original/1R1fjtoNFylF4JpJE3ThCIbepvf.jpg",
                    "poster_url": "https://image.tmdb.org/t/p/original/1R1fjtoNFylF4JpJE3ThCIbepvf.jpg",
                    "origin_name": "Doctor X: Mafia in White"
          }
        ];
        return res.json({ success: true, data: defaultShowcase });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update mobile 3D showcase slides
// @route   PUT /api/settings/mobile-3d-showcase
// @access  Private/Admin
exports.updateMobile3DShowcase = async (req, res) => {
    try {
        const { items } = req.body;
        if (!Array.isArray(items)) {
            return res.status(400).json({ success: false, message: 'Dữ liệu items phải là mảng danh sách phim.' });
        }
        const settings = await Setting.findOneAndUpdate(
            {},
            { $set: { mobile_3d_showcase: items } },
            { new: true, upsert: true, runValidators: true }
        );
        cache.del('public_settings');
        res.json({ success: true, message: 'Đã lưu cấu hình Showcase 3D Mobile thành công!', data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get TMDB Posters, Backdrops and Logos for movie
// @route   GET /api/settings/movie-backdrops
// @access  Public
exports.getMovieBackdrops = async (req, res) => {
    try {
        const { query = '', name = '', origin_name = '', tmdbId, mediaType, slug = '' } = req.query;
        const TMDB_KEY = process.env.TMDB_API_KEY || '5fb3c8d9ad2ca4cd2029836befcc3ab5';

        let targetId = tmdbId ? parseInt(tmdbId, 10) : null;
        let targetType = mediaType || null;
        let movieDetail = null;

        // 1. If slug exists, fetch details from PhimAPI to extract exact TMDB ID
        if (slug) {
            try {
                const pRes = await fetch(`https://phimapi.com/phim/${encodeURIComponent(slug)}`);
                const pData = await pRes.json();
                if (pData.status === true && pData.movie) {
                    movieDetail = pData.movie;
                    if (!targetId && movieDetail.tmdb && movieDetail.tmdb.id) {
                        targetId = parseInt(movieDetail.tmdb.id, 10);
                        targetType = movieDetail.tmdb.type || (movieDetail.type === 'series' || movieDetail.type === 'hoathinh' || movieDetail.type === 'tvshows' ? 'tv' : 'movie');
                    }
                }
            } catch (e) {}

            if (!targetId && !movieDetail) {
                try {
                    const ophimRes = await fetch(`https://ophim1.com/phim/${encodeURIComponent(slug)}`);
                    const ophimData = await ophimRes.json();
                    if (ophimData.status === 'success' && ophimData.data?.item) {
                        movieDetail = ophimData.data.item;
                        if (movieDetail.tmdb && movieDetail.tmdb.id) {
                            targetId = parseInt(movieDetail.tmdb.id, 10);
                            targetType = movieDetail.tmdb.type || (movieDetail.type === 'series' ? 'tv' : 'movie');
                        }
                    }
                } catch (e) {}
            }
        }

        // 2. Search TMDB Multi Search if still no targetId
        if (!targetId) {
            const searchTerms = [origin_name, name, query, slug.replace(/-/g, ' ')].filter(Boolean);
            for (const term of searchTerms) {
                if (targetId) break;
                try {
                    const multiRes = await fetch(`https://api.tmdb.org/3/search/multi?api_key=${TMDB_KEY}&query=${encodeURIComponent(term)}&include_adult=false`);
                    const multiData = await multiRes.json();
                    if (multiData.results && multiData.results.length > 0) {
                        const validResults = multiData.results.filter(r => r.media_type === 'movie' || r.media_type === 'tv');
                        if (validResults.length > 0) {
                            const bestMatch = validResults.sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0))[0];
                            targetId = bestMatch.id;
                            targetType = bestMatch.media_type;
                            break;
                        }
                    }
                } catch (e) {}
            }
        }

        if (!targetType) {
            targetType = 'movie';
        }

        const backdrops = [];
        const posters = [];
        const logos = [];

        // 3. Fetch images from TMDB
        if (targetId) {
            try {
                let imgRes = await fetch(`https://api.tmdb.org/3/${targetType}/${targetId}/images?api_key=${TMDB_KEY}&include_image_language=vi,en,zh,ja,ko,null`);
                let imgData = await imgRes.json();

                if ((!imgData.posters || !imgData.posters.length) && (!imgData.backdrops || !imgData.backdrops.length) && (!imgData.logos || !imgData.logos.length)) {
                    const altType = targetType === 'tv' ? 'movie' : 'tv';
                    const altRes = await fetch(`https://api.tmdb.org/3/${altType}/${targetId}/images?api_key=${TMDB_KEY}&include_image_language=vi,en,zh,ja,ko,null`);
                    const altData = await altRes.json();
                    if ((altData.posters && altData.posters.length) || (altData.backdrops && altData.backdrops.length) || (altData.logos && altData.logos.length)) {
                        targetType = altType;
                        imgData = altData;
                    }
                }

                if (imgData.posters && Array.isArray(imgData.posters)) {
                    imgData.posters
                        .slice(0, 24)
                        .forEach(p => {
                            posters.push({
                                url: `https://image.tmdb.org/t/p/original${p.file_path}`,
                                previewUrl: `https://image.tmdb.org/t/p/w500${p.file_path}`,
                                width: p.width,
                                height: p.height,
                                aspectRatio: p.aspect_ratio,
                                voteAverage: p.vote_average
                            });
                        });
                }

                if (imgData.backdrops && Array.isArray(imgData.backdrops)) {
                    imgData.backdrops
                        .filter(b => (!b.aspect_ratio || b.aspect_ratio >= 1.2) && (!b.width || !b.height || b.width > b.height))
                        .slice(0, 24)
                        .forEach(b => {
                            backdrops.push({
                                url: `https://image.tmdb.org/t/p/original${b.file_path}`,
                                previewUrl: `https://image.tmdb.org/t/p/w780${b.file_path}`,
                                width: b.width,
                                height: b.height,
                                aspectRatio: b.aspect_ratio,
                                voteAverage: b.vote_average
                            });
                        });
                }

                if (imgData.logos && Array.isArray(imgData.logos)) {
                    imgData.logos.slice(0, 20).forEach(l => {
                        logos.push({
                            url: `https://image.tmdb.org/t/p/w500${l.file_path}`,
                            previewUrl: `https://image.tmdb.org/t/p/w300${l.file_path}`,
                            lang: l.iso_639_1 || 'en',
                            aspectRatio: l.aspect_ratio
                        });
                    });
                }
            } catch (e) {
                console.warn('[TMDB Image Fetch Warning]', e);
            }
        }

        // 4. Complement with movieDetail poster/thumb if available
        if (movieDetail) {
            if (movieDetail.poster_url) {
                const fullPoster = movieDetail.poster_url.startsWith('http') ? movieDetail.poster_url : `https://phimimg.com/${movieDetail.poster_url.replace(/^\//, '')}`;
                if (!posters.some(p => p.url === fullPoster)) {
                    posters.unshift({
                        url: fullPoster,
                        previewUrl: fullPoster,
                        width: 800,
                        height: 1200,
                        isPrimary: true
                    });
                }
            }
            if (movieDetail.thumb_url) {
                const fullThumb = movieDetail.thumb_url.startsWith('http') ? movieDetail.thumb_url : `https://phimimg.com/${movieDetail.thumb_url.replace(/^\//, '')}`;
                if (!backdrops.some(b => b.url === fullThumb)) {
                    backdrops.unshift({
                        url: fullThumb,
                        previewUrl: fullThumb,
                        width: 1920,
                        height: 1080,
                        isPrimary: true
                    });
                }
            }
        }

        return res.json({
            success: true,
            tmdbId: targetId,
            mediaType: targetType,
            posters,
            backdrops,
            logos
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, posters: [], backdrops: [], logos: [] });
    }
};
