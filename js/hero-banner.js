// ================================================================
// A PHIM – Hero Banner & Desktop Spotlight Engine v12
// Full Support: Custom Logos + TMDB Transparent Logos + 4K Backdrops
// + Auto-Slide (3s - 10s configurable) + LocalStorage Sync
// ================================================================

// -- Default Curated Spotlight & Thumbnails Data ------------------
// SET CỨNG (2026-11-18): 8 phim Hero Showcase mới nhất do Admin cấu hình
const DEFAULT_HERO_SLIDES = [
    {
        "imdb": {
            "vote_average": 9.8
        },
        "lang": "Vietsub Full",
        "name": "Avengers: Ngày Tận Thế",
        "slug": "biet-doi-sieu-anh-hung-5-ngay-tan-the",
        "tmdb": {
            "vote_average": 9.8
        },
        "type": "single",
        "year": "2026",
        "content": "Avengers: Doomsday theo chân những người hùng được yêu mến đến từ ba vũ trụ khác nhau, khi họ bị cuốn vào một hành trình va chạm sinh tử và phải đối mặt với một mối đe dọa mang tính sống còn chưa từng có trong lịch sử.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/8VgW50sPYx7YIoowNxQpAOL99DU.png",
        "quality": "Chiếu Rạp",
        "category": [
            {
                "name": "Phim Chiếu Rạp",
                "slug": "phim-chieu-rap"
            },
            {
                "name": "Hành Động",
                "slug": "hanh-dong"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/tXNt66khUBZcusc22INKCeGRr4l.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/tXNt66khUBZcusc22INKCeGRr4l.jpg",
        "chieu_rap": true,
        "movieSlug": "biet-doi-sieu-anh-hung-5-ngay-tan-the",
        "posterUrl": "https://image-fworker.momocdn.net/momo-external/c2653c30ed7a51c3374521fac5667c595be21abb1e8327cbdcb569d6c22de344",
        "thumb_url": "https://image.tmdb.org/t/p/original/tXNt66khUBZcusc22INKCeGRr4l.jpg",
        "originName": "Avengers: Doomsday",
        "poster_url": "https://image-fworker.momocdn.net/momo-external/c2653c30ed7a51c3374521fac5667c595be21abb1e8327cbdcb569d6c22de344",
        "origin_name": "Avengers: Doomsday",
        "episodeCurrent": "Chiếu Rạp",
        "episode_current": "Chiếu Rạp"
    },
    {
        "imdb": {
            "id": "tt31324295",
            "vote_average": 8.6
        },
        "lang": "Vietsub + Thuyết Minh",
        "name": "Cõng Anh Mà Chạy",
        "slug": "cong-anh-ma-chay",
        "tmdb": {
            "id": "230923",
            "type": "tv",
            "vote_average": 8.6
        },
        "type": "series",
        "year": "2024",
        "content": "Hành trình fangirl Im Sol quay ngược về quá khứ để thay đổi số mệnh bi thảm ở hiện tại của nam thần tượng mà cô yêu thích Ryu Sun Jae.",
        "logoUrl": "",
        "quality": "FHD",
        "category": [
            {
                "name": "Chính Kịch",
                "slug": "chinh-kich"
            },
            {
                "name": "Tâm Lý",
                "slug": "tam-ly"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/gh3DcCkB2TFdrWvOcwWmk6TFrpA.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/gh3DcCkB2TFdrWvOcwWmk6TFrpA.jpg",
        "movieSlug": "cong-anh-ma-chay",
        "posterUrl": "https://phimimg.com/upload/vod/20260509-1/ca355fb74afa0dbfa2717e91fd7be5c4.jpg",
        "thumb_url": "https://image.tmdb.org/t/p/original/gh3DcCkB2TFdrWvOcwWmk6TFrpA.jpg",
        "originName": "Lovely Runner",
        "poster_url": "https://phimimg.com/upload/vod/20260509-1/ca355fb74afa0dbfa2717e91fd7be5c4.jpg",
        "origin_name": "Lovely Runner",
        "episode_total": 16,
        "episodeCurrent": "Hoàn Tất (16/16)",
        "episode_current": "Hoàn Tất (16/16)"
    },
    {
        "imdb": {
            "id": "tt35685457",
            "vote_average": 6.8
        },
        "lang": "Vietsub",
        "name": "Tantara: Chậm Mà Mãnh Liệt",
        "slug": "tantara",
        "tmdb": {
            "id": "256726",
            "type": "tv",
            "vote_average": 6.8
        },
        "type": "series",
        "year": "2026",
        "content": "Lấy bối cảnh ngành giải trí Hàn Quốc giai đoạn 1960–1980, bộ phim theo chân Min-ja (Song Hye Kyo) và Dong-gu (Gong Yoo) từ thuở cơ hàn đến khi dấn thân vào showbiz khốc liệt. Cùng với những người đồng hành đầy tham vọng, họ bất chấp đánh đổi để theo đuổi giấc mơ âm nhạc, ánh hào quang và quyền lực, từng bước định hình nên nền công nghiệp giải trí Hàn Quốc hiện đại.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/fnjmiEQmZo23SNKWQq2ByFakhze.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Chính Kịch",
                "slug": "chinh-kich"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/x4C4gKZ442X0uODUSPR3SxCDRLy.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/x4C4gKZ442X0uODUSPR3SxCDRLy.jpg",
        "movieSlug": "tantara",
        "posterUrl": "https://phimimg.com/uploads/movies/20261212/tantara-poster-2.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/x4C4gKZ442X0uODUSPR3SxCDRLy.jpg",
        "originName": "Tantara",
        "poster_url": "https://phimimg.com/uploads/movies/20261212/tantara-poster-2.webp",
        "origin_name": "Tantara",
        "episode_total": 15,
        "episodeCurrent": "Hoàn Tất (8/8)",
        "episode_current": "Hoàn Tất (8/8)"
    },
    {
        "imdb": {
            "vote_average": 8.6
        },
        "lang": "Vietsub Full",
        "name": "Mẹ Mìn",
        "slug": "me-min",
        "tmdb": {
            "vote_average": 8.6
        },
        "type": "single",
        "year": "2026",
        "content": "MẸ MÌN – một nhân vật bí ẩn – có khả năng ban phát điều ước cho mọi người, nhưng điều ước nào cũng sẽ đi kèm điều kiện của nó.",
        "logoUrl": "",
        "quality": "Chiếu Rạp",
        "category": [
            {
                "name": "Phim Chiếu Rạp",
                "slug": "phim-chieu-rap"
            }
        ],
        "imageUrl": "https://image-fworker.momocdn.net/momo-external/3338305f3dab112b763ac3712e6c0b11279c3ac674e4a0bbdcfacb3952481ee9",
        "thumbUrl": "https://image-fworker.momocdn.net/momo-external/3338305f3dab112b763ac3712e6c0b11279c3ac674e4a0bbdcfacb3952481ee9",
        "chieu_rap": true,
        "movieSlug": "me-min",
        "posterUrl": "https://cinema.momocdn.net/img/9326682372995574-me_min_02-12_1200x1600.png",
        "thumb_url": "https://image-fworker.momocdn.net/momo-external/3338305f3dab112b763ac3712e6c0b11279c3ac674e4a0bbdcfacb3952481ee9",
        "originName": "Mẹ Mìn",
        "poster_url": "https://cinema.momocdn.net/img/9326682372995574-me_min_02-12_1200x1600.png",
        "origin_name": "Mẹ Mìn",
        "episodeCurrent": "Chiếu Rạp",
        "episode_current": "Chiếu Rạp"
    },
    {
        "imdb": {
            "id": "tt32840498",
            "vote_average": 7.9
        },
        "lang": "Vietsub + Thuyết Minh",
        "name": "Cộng Sự Hoàn Hảo (Phần 2)",
        "slug": "cong-su-hoan-hao-phan-2",
        "tmdb": {
            "id": "243761",
            "type": "tv",
            "vote_average": 7.9
        },
        "type": "series",
        "year": "2026",
        "content": "Bộ phim tiếp tục khai thác chủ đề pháp lý và các vụ án ly hôn trong hành trình mới của nữ luật sư tài ba Cha Eun Kyung. Sau khi rời công ty luật cũ và thành lập văn phòng riêng, Cha Eun Kyung hợp tác cùng cộng sự Kang Hye Sung, một luật sư trẻ đầy nhiệt huyết và quyết tâm. Dù khác biệt về tính cách và quan điểm nghề nghiệp, cả hai dần học cách phối hợp để giải quyết những vụ ly hôn phức tạp, đồng thời đối mặt với sự cạnh tranh gay gắt từ đối thủ.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/zyBcGJ7izQcITAu57p6W031Jg1H.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Chính Kịch",
                "slug": "chinh-kich"
            },
            {
                "name": "Hài Hước",
                "slug": "hai-huoc"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/vQiOE0Ig0sL1uvLiPLfo2aG6vRL.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/vQiOE0Ig0sL1uvLiPLfo2aG6vRL.jpg",
        "movieSlug": "cong-su-hoan-hao-phan-2",
        "posterUrl": "https://phimimg.com/uploads/movies/20261121/cong-su-hoan-hao-phan-2-poster.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/vQiOE0Ig0sL1uvLiPLfo2aG6vRL.jpg",
        "originName": "Good Partner (Season 2)",
        "poster_url": "https://phimimg.com/uploads/movies/20261121/cong-su-hoan-hao-phan-2-poster.webp",
        "origin_name": "Good Partner (Season 2)",
        "episode_total": 16,
        "episodeCurrent": "Tập 4",
        "episode_current": "Tập 4"
    },
    {
        "imdb": {
            "vote_average": 9.6
        },
        "lang": "Vietsub Full",
        "name": "Trại Giam Hạnh Phúc",
        "slug": "trai-giam-hanh-phuc",
        "tmdb": {
            "vote_average": 9.6
        },
        "type": "single",
        "year": "2026",
        "content": "Phúc (Tuấn Trần) vốn là một thầy giáo hiền lành, nhưng phải ngồi tù sau khi gây ra án mạng để bảo vệ em gái mình (Sally Hồng Anh). Trong trại giam, lòng tốt của Phúc dần cảm hóa các bạn tù và cả Tú (Ma Ran Đô), người quản giáo luôn làm đúng nguyên tắc. Trong khi em gái Phúc phải một mình đối mặt với khó khăn ở bên ngoài, Long (Lương Thế Thành), một phạm nhân sừng sỏ, vẫn nuôi ý định trả thù anh.",
        "logoUrl": "",
        "quality": "Chiếu Rạp",
        "category": [
            {
                "name": "Phim Chiếu Rạp",
                "slug": "phim-chieu-rap"
            },
            {
                "name": "Hài",
                "slug": "hai"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/j9zPNBRahc9Iis73hyOuygg9U6v.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/j9zPNBRahc9Iis73hyOuygg9U6v.jpg",
        "chieu_rap": true,
        "movieSlug": "trai-giam-hanh-phuc",
        "posterUrl": "https://image-fworker.momocdn.net/momo-external/379a536eda2fe4619921b89cfe9dc1daa45d0cee66da4581c958592b58091f7b",
        "thumb_url": "https://image.tmdb.org/t/p/original/j9zPNBRahc9Iis73hyOuygg9U6v.jpg",
        "originName": "Trại Giam Hạnh Phúc",
        "poster_url": "https://image-fworker.momocdn.net/momo-external/379a536eda2fe4619921b89cfe9dc1daa45d0cee66da4581c958592b58091f7b",
        "origin_name": "Trại Giam Hạnh Phúc",
        "episodeCurrent": "Chiếu Rạp",
        "episode_current": "Chiếu Rạp"
    },
    {
        "imdb": {
            "id": "tt47983833",
            "vote_average": 8
        },
        "lang": "Vietsub",
        "name": "Yêu Một Kẻ Ngốc",
        "slug": "yeu-mot-ke-ngoc",
        "tmdb": {
            "id": "317326",
            "type": "tv",
            "vote_average": 8
        },
        "type": "series",
        "year": "2026",
        "content": "Ing — người thừa kế vô cùng tự tin của Tập đoàn Araya — tình cờ gặp gỡ Yok, người thừa kế của một gia đình quý tộc lâu đời, thông qua Itt (em cùng cha khác mẹ của Ing và cũng là bạn của Yok). Lấy cớ bàn chuyện công việc, Ing liên tục tìm mọi cách để bước vào cuộc sống của Yok. Thế rồi, trong một đêm hỗn loạn chìm đắm trong men rượu, cả hai vượt qua giới hạn và trở nên thân mật, khiến tình cảm mà Yok dành cho Ing dần dần thay đổi. Khi tình yêu bắt đầu chớm nở giữa họ, Ing hoàn toàn không hề hay biết rằng bản thân đã bước vào một cái bẫy do chính Yok giăng sẵn.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/f9079w2qmvWTFgsQPfqmdrxpxSe.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Tình Cảm",
                "slug": "tinh-cam"
            },
            {
                "name": "Tâm Lý",
                "slug": "tam-ly"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/og09XyCKi1XKPgcD9OfSrObIbxW.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/og09XyCKi1XKPgcD9OfSrObIbxW.jpg",
        "movieSlug": "yeu-mot-ke-ngoc",
        "posterUrl": "https://phimimg.com/uploads/movies/20261010/yeu-mot-ke-ngoc-poster.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/og09XyCKi1XKPgcD9OfSrObIbxW.jpg",
        "originName": "Fool in Love",
        "poster_url": "https://phimimg.com/uploads/movies/20261010/yeu-mot-ke-ngoc-poster.webp",
        "origin_name": "Fool in Love",
        "episode_total": 20,
        "episodeCurrent": "Tập 13",
        "episode_current": "Tập 13"
    },
    {
        "imdb": {
            "id": "tt39325975",
            "vote_average": 8.3
        },
        "lang": "Vietsub",
        "name": "Hoàng Hậu Tái Hôn",
        "slug": "hoang-hau-tai-hon",
        "tmdb": {
            "id": "279246",
            "type": "tv",
            "vote_average": 8.3
        },
        "type": "series",
        "year": "2026",
        "content": "Hoàng hậu Navier là người đứng đầu hoàn hảo của Đông Đế Quốc, cai trị đất nước cùng chồng là Hoàng đế Sovieshu. Tuy nhiên, cuộc sống và ngai vị của cô đảo lộn khi Sovieshu mang về cô hầu gái trốn chạy tên Rashta và sủng ái cô ta đến mức đòi ly hôn Navier. Thay vì gục ngã hay bi lụy, Navier đồng ý ly hôn với một điều kiện: cô được phép tái hôn với Hoàng tử Heinrey quyền lực của Tây Vương Quốc, từ đó bắt đầu hành động lật ngược thế cờ và làm chủ vận mệnh mới của mình.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/3PuBFEJs2Tiepfw56SoA1lSPrDA.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Cổ Trang",
                "slug": "co-trang"
            },
            {
                "name": "Chính Kịch",
                "slug": "chinh-kich"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/fNcpHmuZLKoyhNMBEzdqzX8iIvg.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/fNcpHmuZLKoyhNMBEzdqzX8iIvg.jpg",
        "movieSlug": "hoang-hau-tai-hon",
        "posterUrl": "https://phimimg.com/uploads/movies/20261105/hoang-hau-tai-hon-poster.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/fNcpHmuZLKoyhNMBEzdqzX8iIvg.jpg",
        "originName": "The Remarried Empress",
        "poster_url": "https://phimimg.com/uploads/movies/20261105/hoang-hau-tai-hon-poster.webp",
        "origin_name": "The Remarried Empress",
        "episode_total": 10,
        "episodeCurrent": "Tập 4",
        "episode_current": "Tập 4"
    },
    {
        "imdb": {
            "id": "tt39328047",
            "vote_average": 9
        },
        "lang": "Vietsub",
        "name": "Bác Sĩ X",
        "slug": "bac-si-x",
        "tmdb": {
            "id": "293610",
            "type": "tv",
            "vote_average": 9
        },
        "type": "series",
        "year": "2026",
        "content": "Ở một bệnh viện nơi cái tôi và tham nhũng lộng hành, một bác sĩ phẫu thuật bí ẩn nhưng tài năng xuất hiện – nhận những ca tưởng chừng bất khả thi bất chấp sự phản đối quyết liệt.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/x8Xw8Wa0HUlRySJjYn8udIy7Mun.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Bí Ẩn",
                "slug": "bi-an"
            },
            {
                "name": "Hình Sự",
                "slug": "hinh-su"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/f0JkNBCO5WuCI63F0iM0Xs32k9C.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/f0JkNBCO5WuCI63F0iM0Xs32k9C.jpg",
        "movieSlug": "bac-si-x",
        "posterUrl": "https://phimimg.com/uploads/movies/20261010/bac-si-x-poster.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/f0JkNBCO5WuCI63F0iM0Xs32k9C.jpg",
        "originName": "Doctor X: Mafia in White",
        "poster_url": "https://phimimg.com/uploads/movies/20261010/bac-si-x-poster.webp",
        "origin_name": "Doctor X: Mafia in White",
        "episode_total": 12,
        "episodeCurrent": "Tập 1",
        "episode_current": "Tập 1"
    },
    {
        "imdb": {
            "id": "tt39201866",
            "vote_average": 9.5
        },
        "lang": "Vietsub",
        "name": "100 Ngày Lừa Dối",
        "slug": "100-ngay-lua-doi",
        "tmdb": {
            "id": "293607",
            "type": "tv",
            "vote_average": 9.5
        },
        "type": "series",
        "year": "2026",
        "content": "Khao khát tự do, cô nàng móc túi số một của Gyeongseong thâm nhập vào chính quyền thực dân Nhật để đánh cắp bí mật, nhưng lại phải lòng con trai của mục tiêu.",
        "logoUrl": "https://image.tmdb.org/t/p/w500/hP32NrFGeACEoXkZn1MzB13UHKG.png",
        "quality": "FHD",
        "category": [
            {
                "name": "Hành Động",
                "slug": "hanh-dong"
            },
            {
                "name": "Chính Kịch",
                "slug": "chinh-kich"
            }
        ],
        "imageUrl": "https://image.tmdb.org/t/p/original/3SvKCITqMtjgPIhFBjRc4yTAc4H.jpg",
        "thumbUrl": "https://image.tmdb.org/t/p/original/3SvKCITqMtjgPIhFBjRc4yTAc4H.jpg",
        "movieSlug": "100-ngay-lua-doi",
        "posterUrl": "https://phimimg.com/uploads/movies/20261011/100-ngay-lua-doi-poster.webp",
        "thumb_url": "https://image.tmdb.org/t/p/original/3SvKCITqMtjgPIhFBjRc4yTAc4H.jpg",
        "originName": "100 Days Of Deception",
        "poster_url": "https://phimimg.com/uploads/movies/20261011/100-ngay-lua-doi-poster.webp",
        "origin_name": "100 Days Of Deception",
        "episode_total": 16,
        "episodeCurrent": "Tập 2",
        "episode_current": "Tập 2"
    }
];

// -- State Variables ---------------------------------------------
let currentAdminBanner = DEFAULT_HERO_SLIDES[0];
let heroSlides = DEFAULT_HERO_SLIDES.map(m => ({ ...m }));
let currentSlideIndex = 0;
let isTransitioning = false;

// -- Auto-Slide State --------------------------------------------
let autoSlideConfig = {
    enabled: false,
    interval: 10
};
let autoSlideTimer = null;
let isUserHoldingOrDragging = false;
let lastAutoSlideConfigHash = '';

// -- Entry Point -------------------------------------------------
async function loadHeroBanner() {
    if (window.innerWidth < 1024) return;

    // 1. INSTANT: Render dữ liệu set cứng mẫu ngay lập tức (0ms) - không phụ thuộc backend
    renderHeroBannerContent(currentAdminBanner, true);
    renderThumbnails(heroSlides);
    updateThumbnailActive(0);
    initHeroAutoSlide();
    attachSwipeHandler();
    preloadSlideImages(heroSlides);

    // 2. Kiểm tra cache LocalStorage nếu có cấu hình Admin tùy chỉnh hợp lệ
    try {
        const cacheVersion = localStorage.getItem('aphim_hero_version');
        if (cacheVersion !== 'v20261223_hero_v2') {
            localStorage.removeItem('aphim_hero_autoslide_config');
            localStorage.removeItem('aphim_hero_desktop_config');
            localStorage.setItem('aphim_hero_version', 'v20261223_hero_v2');
        }
        const desktopHeroConfig = localStorage.getItem('aphim_hero_desktop_config');
        if (desktopHeroConfig) {
            const parsedList = JSON.parse(desktopHeroConfig);
            if (Array.isArray(parsedList) && parsedList.length > 0 && parsedList[0]?.slug) {
                heroSlides = parsedList.map(convertBannerToMovie);
                currentAdminBanner = heroSlides[0];
                renderHeroBannerContent(currentAdminBanner, true);
                renderThumbnails(heroSlides);
                updateThumbnailActive(0);
                preloadSlideImages(heroSlides);
            }
        }
    } catch (e) { console.warn('Hero cache read error:', e); }

    // 3. BACKGROUND (NON-BLOCKING): Chỉ cập nhật ngầm nếu backend online, timeout cực nhanh 1.5s
    try {
        const apiUrl = (typeof getBackendBaseURL === 'function') ? window.getBackendBaseURL() : '';
        const endpoints = apiUrl
            ? [`${apiUrl}/api/settings/desktop-hero-showcase`, '/api/settings/desktop-hero-showcase']
            : ['/api/settings/desktop-hero-showcase'];
        for (const ep of endpoints) {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 1500);
            const res = await fetch(`${ep}?t=` + Date.now(), {
                signal: controller.signal
            }).then(r => r.json()).catch(() => null);
            clearTimeout(timeoutId);

            if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
                localStorage.setItem('aphim_hero_desktop_config', JSON.stringify(res.data));
                heroSlides = res.data.map(convertBannerToMovie);
                currentAdminBanner = heroSlides[0];
                renderHeroBannerContent(currentAdminBanner, false);
                renderThumbnails(heroSlides);
                updateThumbnailActive(0);
                preloadSlideImages(heroSlides);
                break;
            }
        }
    } catch (err) {
        // Silent fail - đã có dữ liệu set cứng hoạt động độc lập
    }
}

// -- Convert Banner API / Storage format -> Standard Movie format -
function convertBannerToMovie(banner) {
    if (!banner) return null;
    const landscape = banner.imageUrl || banner.bannerUrl || banner.image || banner.thumb_url || banner.thumbUrl || '';
    const portrait = banner.posterUrl || banner.poster_url || banner.thumbUrl || banner.thumb_url || landscape;
    const rawSlug = banner.movieSlug || banner.slug || '';
    const resolvedSlug = (typeof window.resolveMovieSlugAlias === 'function')
        ? window.resolveMovieSlugAlias(rawSlug)
        : rawSlug;
    return {
        slug: resolvedSlug,
        name: banner.name || '',
        origin_name: banner.originName || banner.origin_name || '',
        thumb_url: landscape,
        poster_url: portrait,
        content: banner.content || '',
        year: banner.year || '2026',
        quality: banner.quality || 'FHD',
        age: banner.age || 'T13',
        lang: banner.lang || 'Vietsub',
        episode_current: banner.episodeCurrent || banner.episode_current || 'Full',
        category: banner.category || [{ name: 'Phim Hot', slug: 'phim-hot' }],
        tmdb: banner.tmdb || {},
        imdb: banner.imdb || {},
        logoUrl: banner.logoUrl || ''
    };
}

// -- URL Image Selector (Optimized) -------------------------------
function getHeroImageUrl(movie) {
    if (!movie) return '';
    if (movie.thumb_url) {
        return movie.thumb_url.startsWith('http') 
            ? movie.thumb_url 
            : `https://phimimg.com/${movie.thumb_url.startsWith('uploads/') ? '' : 'uploads/movies/'}${movie.thumb_url}`;
    }
    if (movie.poster_url) {
        return movie.poster_url.startsWith('http')
            ? movie.poster_url
            : `https://phimimg.com/${movie.poster_url.startsWith('uploads/') ? '' : 'uploads/movies/'}${movie.poster_url}`;
    }
    return '';
}

function resizeTmdbUrl(url, width) {
    if (!url || typeof url !== 'string' || !url.includes('image.tmdb.org/t/p/')) return url;
    const size = width && width <= 340 ? 'w300'
               : width && width <= 540 ? 'w500'
               : width && width <= 820 ? 'w780'
               : 'w1280';
    return url.replace(/\/t\/p\/(?:original|w\d+)\//, `/t/p/${size}/`);
}

function buildImageUrl(rawUrl, width) {
    if (!rawUrl) return '';
    if (rawUrl.includes('tmdb.org')) return resizeTmdbUrl(rawUrl, width || 1280);
    if (typeof movieAPI !== 'undefined' && movieAPI.getImageURL) {
        return movieAPI.getImageURL(rawUrl, width, 90, true);
    }
    return rawUrl.startsWith('http')
        ? rawUrl
        : `https://phimimg.com/${rawUrl.startsWith('uploads/') ? '' : 'uploads/movies/'}${rawUrl}`;
}

// -- TMDB & Custom Transparent Logo Engine -----------------------
let currentLogoLoadId = 0;
const logoCache = new Map();

try {
    const _s = localStorage.getItem('aphim_logo_cache_v2');
    if (_s) Object.entries(JSON.parse(_s)).forEach(([k, v]) => logoCache.set(k, v));
} catch (e) {}

function _persistLogoCache() {
    try {
        const obj = {};
        logoCache.forEach((v, k) => { if (v && v !== 'TEXT_ONLY') obj[k] = v; });
        localStorage.setItem('aphim_logo_cache_v2', JSON.stringify(obj));
    } catch (e) {}
}

async function loadHeroLogo(movie) {
    const heroTitle = document.getElementById('heroTitle');
    if (!heroTitle) return;

    const loadId = ++currentLogoLoadId;
    document.querySelectorAll('#heroTitleImg').forEach(el => el.remove());

    if (!movie) {
        heroTitle.style.display = 'block';
        return;
    }

    function applyLogoToDOM(url) {
        if (loadId !== currentLogoLoadId) return;
        document.querySelectorAll('#heroTitleImg').forEach(el => el.remove());

        heroTitle.style.display = 'none';

        const img = new Image();
        img.id = 'heroTitleImg';
        img.src = url;
        img.alt = movie.name || '';
        img.className = 'w-auto h-auto max-h-[75px] md:max-h-[110px] lg:max-h-[130px] object-contain drop-shadow-2xl transition-opacity duration-300 opacity-0';
        img.style.filter = 'drop-shadow(0px 4px 10px rgba(0,0,0,0.85))';
        img.fetchPriority = 'high';
        img.loading = 'eager';

        img.onload = () => {
            if (loadId !== currentLogoLoadId) return;
            document.querySelectorAll('#heroTitleImg').forEach(el => el.remove());
            if (heroTitle.parentNode) {
                heroTitle.parentNode.insertBefore(img, heroTitle);
                heroTitle.style.display = 'none';
                setTimeout(() => {
                    if (loadId === currentLogoLoadId) img.classList.remove('opacity-0');
                }, 20);
            }
        };
        img.onerror = () => {
            if (loadId === currentLogoLoadId) {
                document.querySelectorAll('#heroTitleImg').forEach(el => el.remove());
                heroTitle.style.display = 'block';
            }
        };

        if (img.complete && img.naturalWidth > 0) {
            document.querySelectorAll('#heroTitleImg').forEach(el => el.remove());
            if (heroTitle.parentNode) {
                heroTitle.parentNode.insertBefore(img, heroTitle);
                heroTitle.style.display = 'none';
                img.classList.remove('opacity-0');
            }
        }
    }

    // 1. Ưu tiên Custom Logo URL do Admin thiết lập
    if (movie.logoUrl && movie.logoUrl.trim() !== '') {
        applyLogoToDOM(movie.logoUrl.trim());
        return;
    }

    // 2. Kiểm tra Cache
    const cacheKey = movie.slug || movie.name;
    if (logoCache.has(cacheKey)) {
        const cachedUrl = logoCache.get(cacheKey);
        if (cachedUrl && cachedUrl !== 'TEXT_ONLY') {
            applyLogoToDOM(cachedUrl);
        } else {
            heroTitle.style.display = 'block';
        }
        return;
    }

    // Hiển thị text tạm thời
    heroTitle.style.display = 'block';

    // 3. Tìm logo chính thức từ TMDB
    const API_KEY = '5fb3c8d9ad2ca4cd2029836befcc3ab5';

    async function secureFetch(target) {
        try {
            const r = await fetch(target, { signal: AbortSignal.timeout(3500) });
            if (r.ok) return r;
        } catch (e) {}
        return null;
    }

    try {
        let tmdbId = movie.tmdb?.id;
        let type = movie.tmdb?.type === 'tv' ? 'tv' : 'movie';

        if (!tmdbId) {
            const query = encodeURIComponent(movie.origin_name || movie.name);
            const searchUrl = `https://api.tmdb.org/3/search/multi?api_key=${API_KEY}&query=${query}`;
            const searchRes = await secureFetch(searchUrl);
            if (loadId !== currentLogoLoadId) return;

            if (searchRes) {
                const searchData = await searchRes.json();
                if (searchData.results && searchData.results.length > 0) {
                    const bestResult = searchData.results.find(r => r.media_type === 'tv' || r.media_type === 'movie') || searchData.results[0];
                    if (bestResult && bestResult.id) {
                        tmdbId = bestResult.id;
                        type = bestResult.media_type || 'movie';
                    }
                }
            }
        }

        if (loadId !== currentLogoLoadId) return;
        if (!tmdbId) {
            logoCache.set(cacheKey, 'TEXT_ONLY');
            return;
        }

        const url = `https://api.tmdb.org/3/${type}/${tmdbId}/images?api_key=${API_KEY}`;
        const res = await secureFetch(url);
        if (loadId !== currentLogoLoadId || !res) {
            logoCache.set(cacheKey, 'TEXT_ONLY');
            return;
        }

        const data = await res.json();
        if (loadId !== currentLogoLoadId) return;

        if (data.logos && data.logos.length > 0) {
            const viLogo = data.logos.find(l => l.iso_639_1 === 'vi');
            const enLogo = data.logos.find(l => l.iso_639_1 === 'en');
            const bestLogo = viLogo || enLogo || data.logos[0];

            if (bestLogo && bestLogo.file_path) {
                const imgUrl = `https://image.tmdb.org/t/p/w500${bestLogo.file_path}`;
                logoCache.set(cacheKey, imgUrl);
                _persistLogoCache();
                applyLogoToDOM(imgUrl);
                return;
            }
        }
        logoCache.set(cacheKey, 'TEXT_ONLY');
    } catch (e) {
        if (loadId === currentLogoLoadId) {
            logoCache.set(cacheKey, 'TEXT_ONLY');
        }
    }
}

// ================================================================
// SLIDE SWITCHING – Dual-Layer 60fps Cinema Slide & Crossfade
// (Mượt mà uyển chuyển, ảnh lướt từ phải vào, chữ lướt từ trái vào)
// ================================================================
let currentLayerName = 'A';
let transitionTimer = null;

function switchHeroSlide(newIndex, explicitDirection, isAutoReturn) {
    if (!heroSlides || heroSlides.length === 0) return;
    if (newIndex < 0) newIndex = heroSlides.length - 1;
    if (newIndex >= heroSlides.length) newIndex = 0;
    if (newIndex === currentSlideIndex && !isTransitioning) return;

    const prevIndex = currentSlideIndex;
    currentSlideIndex = newIndex;

    if (transitionTimer) {
        clearTimeout(transitionTimer);
        transitionTimer = null;
    }
    isTransitioning = true;
    clearAutoSlideTimer();

    const movie = heroSlides[newIndex];
    if (!movie) {
        isTransitioning = false;
        return;
    }

    // Xác định chiều chuyển động: 1: Lướt sang phải (Next), -1: Lướt sang trái (Prev)
    let direction = explicitDirection !== undefined ? explicitDirection : 1;
    if (explicitDirection === undefined) {
        if (newIndex < prevIndex) direction = -1;
        if (prevIndex === heroSlides.length - 1 && newIndex === 0) direction = 1;
        if (prevIndex === 0 && newIndex === heroSlides.length - 1) direction = -1;
    }

    // 1. Cập nhật ngay trạng thái active của Thumbnail (chuyển viền sáng lập tức 0ms)
    updateThumbnailActive(newIndex);

    // 2. Lấy link ảnh chất lượng cao
    const rawUrl = getHeroImageUrl(movie);
    const optUrl = (typeof buildImageUrl === 'function') ? buildImageUrl(rawUrl, 1400) : rawUrl;

    const layerA = document.getElementById('heroImageLayerA');
    const layerB = document.getElementById('heroImageLayerB');
    const heroInfoCol = document.querySelector('.hero-info-col') || document.getElementById('heroContent');

    const currentLayer = currentLayerName === 'A' ? layerA : layerB;
    const nextLayer = currentLayerName === 'A' ? layerB : layerA;

    // 3. PHASE 1: Cập nhật dữ liệu phim & Chuẩn bị vị trí xuất phát cho cả 2 bên
    updateHeroBannerText(movie);
    updateHeroButtons(movie);
    setupHeroActions(movie);
    fetchLatestEpisodeCount(movie);

    // Chuẩn bị lớp ảnh nền tiếp theo (Lướt từ bên phải vào)
    if (nextLayer && currentLayer) {
        nextLayer.src = optUrl || rawUrl;
        nextLayer.style.transition = 'none';
        nextLayer.style.transform = `translateZ(0) translateX(${direction * 48}px) scale(1.03)`;
        nextLayer.style.opacity = '0';
        nextLayer.style.zIndex = '2';
        currentLayer.style.zIndex = '1';
        nextLayer.offsetHeight; // Trigger reflow
    }

    // Chuẩn bị khung nội dung bên trái (Lướt nhẹ nhàng đồng bộ từ bên trái vào)
    if (heroInfoCol) {
        heroInfoCol.style.transition = 'none';
        heroInfoCol.style.opacity = '0';
        heroInfoCol.style.transform = `translateZ(0) translateX(${-direction * 45}px)`;
        heroInfoCol.offsetHeight; // Trigger reflow
    }

    // 4. PHASE 2: Kích hoạt đồng thời hiệu ứng lướt êm ái cho CẢ 2 BÊN (Cùng 0.68s, cùng gia tốc chuẩn điện ảnh)
    requestAnimationFrame(() => {
        // Ảnh lớn lướt từ phải vào giữa
        if (nextLayer && currentLayer) {
            nextLayer.style.transition = 'opacity 0.68s cubic-bezier(0.25, 1, 0.5, 1), transform 0.78s cubic-bezier(0.16, 1, 0.3, 1)';
            nextLayer.style.opacity = '1';
            nextLayer.style.transform = 'translateZ(0) translateX(0) scale(1)';

            currentLayer.style.transition = 'opacity 0.68s cubic-bezier(0.25, 1, 0.5, 1), transform 0.78s cubic-bezier(0.16, 1, 0.3, 1)';
            currentLayer.style.opacity = '0';
            currentLayer.style.transform = `translateZ(0) translateX(${-direction * 45}px) scale(1.02)`;
        }

        // Khung chữ / nội dung lướt nhẹ nhàng từ trái vào giữa (Đồng bộ 100% với ảnh nền)
        if (heroInfoCol) {
            heroInfoCol.style.transition = 'opacity 0.68s cubic-bezier(0.25, 1, 0.5, 1), transform 0.78s cubic-bezier(0.16, 1, 0.3, 1)';
            heroInfoCol.style.opacity = '1';
            heroInfoCol.style.transform = 'translateZ(0) translateX(0)';
        }
    });

    // 5. PHASE 3: Hoàn tất chu kỳ chuyển cảnh & mở khóa thao tác nhanh
    transitionTimer = setTimeout(() => {
        currentLayerName = currentLayerName === 'A' ? 'B' : 'A';
        isTransitioning = false;
        transitionTimer = null;
        startAutoSlideTimer();
    }, 350);
}

// -- Update Text & Badges on DOM ----------------------------------
function updateHeroBannerText(movie) {
    const heroTitle = document.getElementById('heroTitle');
    const heroSubtitle = document.getElementById('heroSubtitle');
    const heroBadges = document.getElementById('heroBadges');
    const heroGenres = document.getElementById('heroGenres');
    const heroDescription = document.getElementById('heroDescription');

    if (heroTitle) {
        heroTitle.textContent = movie.name || '';
        const cacheKeyCheck = movie.slug || movie.name;
        const hasLogoReady = (movie.logoUrl && movie.logoUrl.trim() !== '') ||
                             (logoCache.has(cacheKeyCheck) && logoCache.get(cacheKeyCheck) !== 'TEXT_ONLY');
        heroTitle.style.display = hasLogoReady ? 'none' : 'block';
    }
    if (heroSubtitle) heroSubtitle.textContent = movie.origin_name || '';

    // Async Logo
    loadHeroLogo(movie);

    if (heroBadges) {
        let epText = movie.episode_current || movie.episode || '';
        if (epText) {
            const lcText = epText.toLowerCase().trim();
            if (lcText === 'tập' || lcText === 'tập ' || lcText.includes('hoàn tất') || lcText.includes('full')) {
                epText = 'Hoàn Tất (Full)';
            } else if (!epText.toLowerCase().includes('tập') && !isNaN(epText)) {
                epText = `Tập ${epText}`;
            }
        }

        const quality = movie.quality || 'FHD';
        const year = movie.year || '2026';
        const imdbScore = (movie.imdb && movie.imdb.vote_average) 
            ? Number(movie.imdb.vote_average).toFixed(1) 
            : ((movie.tmdb && movie.tmdb.vote_average) ? Number(movie.tmdb.vote_average).toFixed(1) : '9.5');
        const ageTag = movie.age || 'T13';

        heroBadges.innerHTML = `
            ${epText ? `
            <span class="hero-badge-ep" data-ep-badge>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span>${epText}</span>
            </span>` : ''}
            <span class="hero-badge-year">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x1="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
                <span>${year}</span>
            </span>
            <span class="hero-badge-imdb">
                <span class="hero-badge-imdb-label">IMDb</span> <span class="hero-badge-imdb-val">${imdbScore}</span>
            </span>
            <div class="hero-feature-ribbon">
                <span class="hero-ribbon-seg hero-seg-vs" title="Phụ đề Vietsub">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/></svg>
                    <span>VS</span>
                </span>
                <span class="hero-ribbon-seg hero-seg-age" title="Độ tuổi">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 5h2v2h-2V7zm0 4h2v6h-2v-6z"/></svg>
                    <span>${ageTag}</span>
                </span>
                <span class="hero-ribbon-seg hero-seg-tm" title="Thuyết minh / Lồng tiếng">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                    <span>TM</span>
                </span>
                <span class="hero-ribbon-seg hero-seg-fhd" title="Chất lượng Full HD">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
                    <span>${quality}</span>
                </span>
            </div>
        `;
    }

    if (heroGenres) {
        let genreHtml = '';
        if (movie.category && Array.isArray(movie.category) && movie.category.length > 0) {
            genreHtml = movie.category.slice(0, 2).map(cat => {
                const cName = cat.name || cat;
                const cSlug = cat.slug || 'phim-hot';
                return `<a href="categories.html?category=${cSlug}" class="hero-genre-pill">${cName}</a>`;
            }).join('');
        } else {
            genreHtml = `<a href="categories.html?category=chinh-kich" class="hero-genre-pill">Phim hot</a>`;
        }
        heroGenres.innerHTML = genreHtml;
        heroGenres.style.display = 'flex';
    }

    if (heroDescription) {
        if (movie.content && movie.content.trim() !== '') {
            const clean = movie.content.replace(/<[^>]*>/g, '').trim();
            heroDescription.textContent = clean.length > 220 ? clean.substring(0, 220) + '...' : clean;
        } else {
            heroDescription.textContent = 'Đang tải thông tin phim...';
        }
    }
}

function updateHeroButtons(movie) {
    const heroPlayBtn = document.getElementById('heroPlayBtn');
    const heroInfoBtn = document.getElementById('heroInfoBtn');
    if (heroPlayBtn) heroPlayBtn.href = `watch.html?slug=${movie.slug}`;
    if (heroInfoBtn) heroInfoBtn.href = `movie-detail.html?slug=${movie.slug}`;
}

// -- Render Thumbnails Rail ---------------------------------------
function renderThumbnails(movies) {
    const container = document.getElementById('heroThumbnails');
    if (!container || !Array.isArray(movies) || movies.length === 0) return;

    container.innerHTML = movies.map((movie, i) => {
        const rawUrl = movie.thumb_url || movie.poster_url || '';
        const imgSrc = rawUrl.includes('tmdb.org')
            ? buildImageUrl(rawUrl, 300)
            : ((typeof imageOptimizer !== 'undefined')
                ? imageOptimizer.optimizeImageUrl(rawUrl, 300, 75)
                : (typeof buildImageUrl === 'function' ? buildImageUrl(rawUrl, 300) : rawUrl));

        const santaHtml = i === 0 ? `
            <span class="noel-thumb-santa" aria-hidden="true">
                <svg class="noel-thumb-santa-svg" viewBox="0 0 88 46" fill="none">
                    <defs>
                        <linearGradient id="noelSantaSuitHero" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#ef4444"/>
                            <stop offset="100%" stop-color="#c81e2b"/>
                        </linearGradient>
                    </defs>
                    <g class="noel-santa-leg">
                        <path d="M26 34.5 L12.5 27.5 C10.5 26.5 10.5 23.2 12.8 22.5 L27 27.8 Z" fill="#dc2626" stroke="#3b1c12" stroke-width="2.2" stroke-linejoin="round"/>
                        <ellipse cx="10.2" cy="23.8" rx="4.2" ry="5.6" transform="rotate(52 10.2 23.8)" fill="#2b1b15" stroke="#3b1c12" stroke-width="2.2"/>
                        <ellipse cx="10.2" cy="23.8" rx="2.1" ry="3.2" transform="rotate(52 10.2 23.8)" fill="#140d0a"/>
                    </g>
                    <path d="M20.5 37 C20 26 28 20.5 37 20.5 C46 20.5 53.5 26 53 37 Z" fill="url(#noelSantaSuitHero)" stroke="#3b1c12" stroke-width="2.3" stroke-linejoin="round"/>
                    <path d="M33.2 20.8 Q35.7 20.4 38.2 20.8 L38.2 36.8 L33.2 36.8 Z" fill="#231916"/>
                    <rect x="31.8" y="29" width="7.6" height="6.2" rx="1.6" fill="#facc15" stroke="#3b1c12" stroke-width="1.9"/>
                    <circle cx="58.5" cy="24.5" r="8.6" fill="#fed7aa" stroke="#3b1c12" stroke-width="2.3"/>
                    <path d="M49.9 24.8 C50.3 32.8 54.4 35.8 58.6 35.8 C62.8 35.8 66.8 32.8 67.1 24.8 Q62.8 27.6 58.5 26.4 Q54.2 27.6 49.9 24.8 Z" fill="#ffffff" stroke="#3b1c12" stroke-width="2.1" stroke-linejoin="round"/>
                    <circle cx="55.6" cy="22.8" r="1.45" fill="#2b1610"/>
                    <circle cx="61.4" cy="22.8" r="1.45" fill="#2b1610"/>
                    <circle cx="58.5" cy="25.2" r="2.05" fill="#fb7185"/>
                    <path d="M49.2 15.8 C51 5.2 64.5 3.6 70.6 12.2 L68.8 15.8 Z" fill="#dc2626" stroke="#3b1c12" stroke-width="2.3" stroke-linejoin="round"/>
                    <circle cx="73.2" cy="11.8" r="3.4" fill="#ffffff" stroke="#3b1c12" stroke-width="2.1"/>
                    <rect x="47.2" y="13.5" width="22.2" height="5.2" rx="2.6" fill="#ffffff" stroke="#3b1c12" stroke-width="2.1"/>
                    <rect x="24.5" y="33.2" width="12.6" height="9.2" rx="4.6" fill="#dc2626" stroke="#3b1c12" stroke-width="2.3"/>
                    <rect x="53.6" y="33.2" width="12.6" height="9.2" rx="4.6" fill="#dc2626" stroke="#3b1c12" stroke-width="2.3"/>
                </svg>
            </span>` : '';

        return `
        <div class="hero-thumb-item flex-shrink-0 snap-start ${i === currentSlideIndex ? 'active hero-thumb-active' : ''}"
             data-slide-index="${i}"
             role="button"
             tabindex="0"
             title="${(movie.name || '').replace(/"/g, '&quot;')}"
             onclick="selectHeroThumbnail(${i})">
            ${santaHtml}
            <div class="hero-thumb-poster responsive-thumb-width aspect-video rounded-md overflow-hidden bg-gray-900">
                <img
                    alt="${(movie.name || '').replace(/"/g, '&quot;')}"
                    class="w-full h-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                    src="${imgSrc || 'https://placehold.co/300x170?text=No+Image'}"
                    data-src="${imgSrc}"
                    data-tmdb-slug="${movie.slug}"
                    data-tmdb-id="${movie.tmdb?.id || ''}"
                    data-tmdb-name="${(movie.name || '').replace(/"/g, '&quot;')}"
                    data-tmdb-year="${movie.year || ''}"
                    data-tmdb-type="backdrop"
                    onerror="this.onerror=null; if(window.autoHealMovieImage) { window.autoHealMovieImage(this, '${movie.slug}', '${(movie.name || '').replace(/'/g, "\\'")}'); } else { this.src='https://placehold.co/300x170?text=No+Image'; }"
                     />
            </div>
            <div class="hero-thumb-glow"></div>
        </div>`;
    }).join('');

    // Keyboard navigation
    container.querySelectorAll('.hero-thumb-item').forEach(el => {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectHeroThumbnail(parseInt(el.getAttribute('data-slide-index')));
            }
        });
    });
}

function updateThumbnailActive(slideIndex) {
    const thumbItems = document.querySelectorAll('.hero-thumb-item');
    thumbItems.forEach((el, i) => {
        if (i === slideIndex) {
            el.classList.add('hero-thumb-active', 'active');
        } else {
            el.classList.remove('hero-thumb-active', 'active');
        }
    });
}

// ================================================================
// AUTO-SLIDE TIMER (3s - 10s Configurable)
// ================================================================
function initHeroAutoSlide() {
    try {
        const savedCfg = localStorage.getItem('aphim_hero_autoslide_config');
        if (savedCfg) {
            const parsed = JSON.parse(savedCfg);
            if (parsed && typeof parsed === 'object') {
                applyAutoSlideConfig(parsed, true);
            }
        }
    } catch (e) {}

    // Gắn sự kiện tạm dừng khi nhấn giữ / kéo lướt
    const heroEl = document.getElementById('desktopHeroShowcase') || document.querySelector('.desktop-hero-showcase');
    if (heroEl && !heroEl._hasAutoSlideEvents) {
        heroEl._hasAutoSlideEvents = true;

        const onUserHoldStart = () => {
            isUserHoldingOrDragging = true;
            clearAutoSlideTimer();
        };

        const onUserHoldEnd = () => {
            if (isUserHoldingOrDragging) {
                isUserHoldingOrDragging = false;
                if (autoSlideConfig.enabled) {
                    startAutoSlideTimer();
                }
            }
        };

        heroEl.addEventListener('pointerdown', onUserHoldStart, { passive: true });
        heroEl.addEventListener('touchstart', onUserHoldStart, { passive: true });
        heroEl.addEventListener('mousedown', onUserHoldStart, { passive: true });

        window.addEventListener('pointerup', onUserHoldEnd, { passive: true });
        window.addEventListener('pointercancel', onUserHoldEnd, { passive: true });
        window.addEventListener('touchend', onUserHoldEnd, { passive: true });
        window.addEventListener('mouseup', onUserHoldEnd, { passive: true });
    }

    startAutoSlideTimer();
}

function startHeroAutoSlide() {
    initHeroAutoSlide();
}

function applyAutoSlideConfig(cfg, forceRestart = false) {
    if (!cfg || typeof cfg !== 'object') return;
    const isEnabled = typeof cfg.enabled === 'boolean' ? cfg.enabled : false;
    const intervalSec = parseInt(cfg.interval, 10);
    const cleanInterval = Math.min(10, Math.max(3, !isNaN(intervalSec) ? intervalSec : 6));

    const newHash = `${isEnabled}_${cleanInterval}`;
    if (!forceRestart && newHash === lastAutoSlideConfigHash && autoSlideTimer !== null) {
        return;
    }
    lastAutoSlideConfigHash = newHash;

    autoSlideConfig.enabled = isEnabled;
    autoSlideConfig.interval = cleanInterval;

    if (autoSlideConfig.enabled) {
        startAutoSlideTimer();
    } else {
        clearAutoSlideTimer();
    }
}

function startAutoSlideTimer() {
    clearAutoSlideTimer();
    if (!autoSlideConfig.enabled || !heroSlides || heroSlides.length <= 1) return;
    if (isUserHoldingOrDragging) return;

    const delayMs = Math.min(10, Math.max(3, Number(autoSlideConfig.interval) || 6)) * 1000;
    autoSlideTimer = setTimeout(() => {
        if (!isUserHoldingOrDragging && autoSlideConfig.enabled && heroSlides.length > 1 && !isTransitioning) {
            const nextIdx = (currentSlideIndex + 1) % heroSlides.length;
            switchHeroSlide(nextIdx, false, true);
            return;
        }
        startAutoSlideTimer();
    }, delayMs);
}

function clearAutoSlideTimer() {
    if (autoSlideTimer) {
        clearTimeout(autoSlideTimer);
        autoSlideTimer = null;
    }
}

// ================================================================
// SWIPE / DRAG TOUCH HANDLER
// ================================================================
function attachSwipeHandler() {
    const heroEl = document.getElementById('desktopHeroShowcase') || document.querySelector('.desktop-hero-showcase');
    if (!heroEl || heroEl._hasSwipeAttached) return;
    heroEl._hasSwipeAttached = true;

    let startX = 0;
    let startY = 0;
    let isDragging = false;
    const SWIPE_THRESHOLD = 45;

    heroEl.addEventListener('mousedown', (e) => {
        if (e.target.closest('a, button, .hero-thumb-item, .interests-section, input')) return;
        startX = e.clientX;
        startY = e.clientY;
        isDragging = true;
        clearAutoSlideTimer();
    });

    heroEl.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dy) > Math.abs(dx) * 0.85) {
            startAutoSlideTimer();
            return;
        }

        if (dx < 0) {
            switchHeroSlide((currentSlideIndex + 1) % heroSlides.length);
        } else {
            switchHeroSlide((currentSlideIndex - 1 + heroSlides.length) % heroSlides.length);
        }
    });

    heroEl.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            startAutoSlideTimer();
        }
    });
}

// -- Preload Images (chỉ nạp trước slide kế tiếp lúc rảnh để không nghẽn băng thông LCP) --
function preloadSlideImages(movies) {
    if (!Array.isArray(movies) || movies.length < 2) return;
    const schedule = window.requestIdleCallback || (fn => setTimeout(fn, 2500));
    schedule(() => {
        const nextMovie = movies[(currentSlideIndex + 1) % movies.length];
        const rawUrl = getHeroImageUrl(nextMovie);
        if (rawUrl) {
            const url = buildImageUrl(rawUrl, 1280);
            if (url) {
                const img = new Image();
                img.decoding = 'async';
                img.src = url;
            }
        }
    });
}

// -- Initial Render -----------------------------------------------
function renderHeroBannerContent(movie, isInstant) {
    updateHeroBannerText(movie);
    updateHeroButtons(movie);
    setupHeroActions(movie);
    fetchLatestEpisodeCount(movie);

    const layerA = document.getElementById('heroImageLayerA');
    const layerB = document.getElementById('heroImageLayerB');
    const heroImage = document.getElementById('heroImage');
    const placeholder = document.getElementById('heroPlaceholder') || document.querySelector('.hero-placeholder-mask');

    if (placeholder && movie) {
        const rawPlaceholderUrl = getHeroImageUrl(movie);
        const optPlaceholderUrl = buildImageUrl(rawPlaceholderUrl, 600);
        if (optPlaceholderUrl) {
            placeholder.style.backgroundImage = `url('${optPlaceholderUrl}')`;
            placeholder.style.opacity = '0.35';
        }
    }

    const rawUrl = getHeroImageUrl(movie);
    const optUrl = buildImageUrl(rawUrl, 1400);

    const finalUrl = optUrl || rawUrl;
    if (layerA) {
        if (finalUrl) layerA.src = finalUrl;
        layerA.style.opacity = '1';
        layerA.style.transform = 'translateZ(0) scale(1)';
    }
    if (layerB) {
        layerB.style.opacity = '0';
    }

    if (heroImage) {
        heroImage.fetchPriority = 'high';
        heroImage.loading = 'eager';
        heroImage.decoding = 'async';
        heroImage.onerror = () => {
            const fallbackUrl = rawUrl.startsWith('http') ? rawUrl : `https://phimimg.com/${rawUrl.startsWith('uploads/') ? '' : 'uploads/movies/'}${rawUrl}`;
            if (heroImage.src !== fallbackUrl) heroImage.src = fallbackUrl;
        };
        if (optUrl) {
            heroImage.setAttribute('data-current-src', optUrl);
            heroImage.src = optUrl;
        } else if (rawUrl) {
            heroImage.src = rawUrl;
        }
    }
}

// -- Fetch Real Episodes ------------------------------------------
async function fetchLatestEpisodeCount(movie) {
    if (!movie?.slug) return;
    try {
        const ophimRes = await fetch(`https://phimapi.com/phim/${movie.slug}`);
        if (ophimRes.ok) {
            const ophimData = await ophimRes.json();
            const item = ophimData?.movie || ophimData?.data?.item;
            const eps = ophimData?.episodes || item?.episodes;
            if (!item) return;

            const rawContent = item.content || item.description || '';
            if (rawContent) {
                const cleanContent = rawContent.replace(/<[^>]*>/g, '').trim();
                const heroDescription = document.getElementById('heroDescription');
                if (heroDescription && cleanContent) {
                    heroDescription.textContent = cleanContent.length > 220 
                        ? cleanContent.substring(0, 220) + '...'
                        : cleanContent;
                }
            }

            let latestEpLabel = item.episode_current || '';
            if (Array.isArray(eps) && eps.length > 0) {
                const serverData = eps[0]?.server_data;
                if (Array.isArray(serverData) && serverData.length > 0) {
                    const count = serverData.length;
                    const lcLabel = (latestEpLabel || '').toLowerCase().trim();
                    if (item.type === 'single' || lcLabel.includes('full') || lcLabel.includes('hoàn tất')) {
                        latestEpLabel = 'Full';
                    } else {
                        latestEpLabel = `Tập ${count}`;
                    }
                }
            }
            if (latestEpLabel) {
                const badge = document.querySelector('#heroBadges [data-ep-badge] span');
                if (badge) {
                    badge.textContent = latestEpLabel.toLowerCase().includes('tập') || latestEpLabel.toLowerCase().includes('full') 
                        ? latestEpLabel 
                        : `Tập ${latestEpLabel}`;
                }
            }
        }
    } catch (e) {}
}

// -- Favorite Action ----------------------------------------------
function setupHeroActions(movie) {
    const favBtn = document.getElementById('heroFavBtn');
    const infoBtn = document.getElementById('heroInfoBtn');

    if (!movie) return;
    if (infoBtn) infoBtn.href = `movie-detail.html?slug=${movie.slug}`;

    if (favBtn && typeof userService !== 'undefined') {
        const updateFavUI = () => {
            const isFav = userService.isFavorite(movie.slug);
            const svg = favBtn.querySelector('svg');
            const path = favBtn.querySelector('path');
            if (svg && path) {
                if (isFav) {
                    svg.setAttribute('fill', '#ef4444');
                    svg.style.color = '#ef4444';
                    path.setAttribute('d', 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z');
                } else {
                    svg.setAttribute('fill', 'none');
                    svg.style.color = '#ffffff';
                    path.setAttribute('d', 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z');
                }
            }
        };

        updateFavUI();

        favBtn.onclick = (e) => {
            e.preventDefault();
            if (typeof authService !== 'undefined' && !authService.isLoggedIn()) {
                if (typeof showAuthModal === 'function') showAuthModal('login');
                else alert('Vui lòng đăng nhập để lưu phim yêu thích');
                return;
            }
            if (userService.isFavorite(movie.slug)) {
                userService.removeFromFavorites(movie.slug);
                if (typeof showNotification === 'function') showNotification('Đã xóa khỏi danh sách yêu thích', 'info');
            } else {
                userService.addToFavorites({ slug: movie.slug, name: movie.name, thumb_url: movie.thumb_url, year: movie.year || '' });
                if (typeof showNotification === 'function') showNotification('Đã thêm vào danh sách yêu thích', 'success');
            }
            updateFavUI();
        };
    }
}

// -- Global Window Exports ----------------------------------------
window.selectHeroThumbnail = function(idx) {
    switchHeroSlide(idx);
};
window.switchHeroSlide = switchHeroSlide;
window.loadHeroBanner = loadHeroBanner;

// -- Boot ---------------------------------------------------------
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadHeroBanner);
} else {
    loadHeroBanner();
}

window.addEventListener('storage', (e) => {
    if (e.key === 'aphim_hero_desktop_config' || e.key === 'cinestream_active_banner' || e.key === 'aphim_hero_autoslide_config') {
        loadHeroBanner();
    }
});
