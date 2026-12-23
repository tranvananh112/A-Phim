// TMDB API Integration for Actor Images
// API Documentation: https://developers.themoviedb.org/3

const TMDB_API_KEY = '5fb3c8d9ad2ca4cd2029836befcc3ab5'; // TMDB API Key (v3)
const TMDB_BASE_URL = 'https://api.tmdb.org/3';
const TMDB_FALLBACK_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w185';

// Direct TMDB API v3 fetch (TMDB natively supports CORS; falls back between api.tmdb.org & api.themoviedb.org)
async function fetchWithProxy(targetUrl) {
    const candidates = [targetUrl];
    if (typeof targetUrl === 'string' && targetUrl.includes(TMDB_BASE_URL)) {
        candidates.push(targetUrl.replace(TMDB_BASE_URL, TMDB_FALLBACK_BASE_URL));
    }
    for (const url of candidates) {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tid = controller ? setTimeout(() => controller.abort(), 4500) : null;
        try {
            const response = await fetch(url, controller ? { signal: controller.signal } : undefined);
            if (tid) clearTimeout(tid);
            if (response.ok) return response;
        } catch (err) {
            if (tid) clearTimeout(tid);
        }
    }
    throw new Error('TMDB fetch unavailable');
}

async function fetchTmdbDirect(endpoint, params) {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') return null;
    const cleanPath = String(endpoint || '').replace(/^\/+/, '');
    const qs = new URLSearchParams();
    if (params && typeof params === 'object') {
        Object.keys(params).forEach((k) => {
            if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
                qs.set(k, String(params[k]));
            }
        });
    }
    qs.set('api_key', TMDB_API_KEY);
    const cacheKey = 'aphim_tmdb_v1_' + cleanPath + '?' + qs.toString().replace(/api_key=[^&]+&?/, '');
    try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
    } catch (_) { }
    try {
        const res = await fetchWithProxy(`${TMDB_BASE_URL}/${cleanPath}?${qs.toString()}`);
        const data = await res.json();
        try {
            sessionStorage.setItem(cacheKey, JSON.stringify(data));
        } catch (_) { }
        return data;
    } catch (_) {
        return null;
    }
}

function normalizeActorNameForMatch(str) {
    return removeVietnameseAccents(String(str || '').toLowerCase())
        .replace(/^(nsut|nsnd|nghe si|dao dien|mc|dien vien)\s+/i, '')
        .replace(/[-_.,'"]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

async function getActorAvatarClient(actorName) {
    const cleanName = String(actorName || '').replace(/^(NSƯT|NSND|Nghệ sĩ|Đạo diễn|MC|Diễn viên)\s+/i, '').trim();
    if (!cleanName || cleanName.length < 2) return '';
    const normKey = normalizeActorNameForMatch(cleanName);
    const cacheKey = 'aphim_actor_avatar_v1_' + normKey;
    try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) return cached === '__none__' ? '' : cached;
    } catch (_) { }

    const data = await fetchTmdbDirect('search/person', { query: cleanName });
    if (!data || !Array.isArray(data.results) || data.results.length === 0) return '';

    const withPhoto = data.results.filter(p => p && p.profile_path);
    const exactMatch = withPhoto.find(p => normalizeActorNameForMatch(p.name) === normKey);
    const partialMatch = exactMatch || withPhoto.find(p => {
        const pNorm = normalizeActorNameForMatch(p.name);
        return pNorm && (pNorm.includes(normKey) || normKey.includes(pNorm));
    });
    const actingPick = partialMatch || withPhoto.find(p => p.known_for_department === 'Acting') || withPhoto[0];
    const url = actingPick && actingPick.profile_path ? `https://image.tmdb.org/t/p/w300${actingPick.profile_path}` : '';
    try {
        sessionStorage.setItem(cacheKey, url || '__none__');
    } catch (_) { }
    return url;
}

async function hydrateMissingWatchActorAvatars() {
    const els = Array.from(document.querySelectorAll('[data-actor-name]')).filter(el => {
        const box = el.querySelector('.actor-avatar-container');
        return box && !box.querySelector('img') && box.dataset.tmdbMatched !== '1';
    }).slice(0, 10);
    if (els.length === 0) return;

    const gradientClasses = [
        'bg-gradient-to-br', 'from-red-500', 'to-red-700',
        'from-blue-500', 'to-blue-700', 'from-green-500', 'to-green-700',
        'from-yellow-500', 'to-yellow-700', 'from-purple-500', 'to-purple-700',
        'from-pink-500', 'to-pink-700', 'from-indigo-500', 'to-indigo-700',
        'from-teal-500', 'to-teal-700'
    ];

    const chunkSize = 3;
    for (let i = 0; i < els.length; i += chunkSize) {
        const batch = els.slice(i, i + chunkSize);
        await Promise.all(batch.map(async (el) => {
            const actorName = el.getAttribute('data-actor-name') || '';
            const box = el.querySelector('.actor-avatar-container');
            if (!actorName || !box || box.querySelector('img')) return;
            const imageUrl = await getActorAvatarClient(actorName);
            if (!imageUrl || box.querySelector('img')) return;
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = actorName;
            img.referrerPolicy = 'no-referrer';
            img.className = 'w-full h-full object-cover object-[center_18%]';
            img.onload = () => {
                box.innerHTML = '';
                box.appendChild(img);
                box.classList.remove(...gradientClasses);
            };
        }));
    }
}

// Load actor images from TMDB based on movie data
async function loadActorImagesFromTMDB(movie) {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
        console.warn('⚠️ TMDB API key not configured');
        return false;
    }

    // Check cache first
    const cacheKey = `tmdb_actors_${movie.slug}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
        console.log('✅ Using cached actor images');
        const cachedData = JSON.parse(cached);
        updateActorAvatars(movie.actor, cachedData);
        hydrateMissingWatchActorAvatars().catch(() => {});
        return true;
    }

    try {
        console.log('🎬 Loading actor images for:', movie.name);

        // NEW: Try exact TMDB ID matching first if provided by Ophim API
        if (movie.tmdb && movie.tmdb.id && String(movie.tmdb.id).trim() !== '') {
            try {
                const tmdbType = movie.tmdb.type === 'tv' ? 'tv' : 'movie';
                const tmdbId = movie.tmdb.id;
                
                console.log(`🎯 Using exact TMDB ID provided by Ophim: ${tmdbId} (${tmdbType})`);
                const creditsUrl = `${TMDB_BASE_URL}/${tmdbType}/${tmdbId}/credits?api_key=${TMDB_API_KEY}`;
                const creditsResponse = await fetchWithProxy(creditsUrl);
                
                if (creditsResponse.ok) {
                    const creditsData = await creditsResponse.json();
                    if (creditsData.cast && creditsData.cast.length > 0) {
                        console.log('✅ Found', creditsData.cast.length, 'cast members via exact TMDB ID');
                        sessionStorage.setItem(cacheKey, JSON.stringify(creditsData.cast));
                        updateActorAvatars(movie.actor, creditsData.cast);
                        hydrateMissingWatchActorAvatars().catch(() => {});
                        return true;
                    }
                }
            } catch (err) {
                console.warn('⚠️ Exact TMDB ID fetch failed, falling back to search strategy...');
            }
        }

        // Try multiple search strategies (Fallback if TMDB ID is missing)
        const searchStrategies = [
            { query: movie.origin_name, year: movie.year, label: 'origin name + year' },
            { query: movie.name, year: movie.year, label: 'VN name + year' },
            { query: movie.origin_name, year: null, label: 'origin name only' },
            { query: movie.name, year: null, label: 'VN name only' }
        ];

        for (const strategy of searchStrategies) {
            if (!strategy.query) continue;

            const searchQuery = encodeURIComponent(strategy.query);
            const yearParam = strategy.year ? `&year=${strategy.year}` : '';
            const searchUrl = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${searchQuery}${yearParam}`;

            // console.log(`🔍 Trying: ${strategy.label}`); // suppress logging

            try {
                const searchResponse = await fetchWithProxy(searchUrl);
                if (!searchResponse || !searchResponse.ok) continue;

                const searchData = await searchResponse.json();

                if (searchData.results && searchData.results.length > 0) {
                    const tmdbMovie = searchData.results[0];
                    console.log('✅ Found movie:', tmdbMovie.title, '(ID:', tmdbMovie.id, ')');

                    // Get movie credits
                    const creditsUrl = `${TMDB_BASE_URL}/movie/${tmdbMovie.id}/credits?api_key=${TMDB_API_KEY}`;
                    const creditsResponse = await fetchWithProxy(creditsUrl);
                    const creditsData = await creditsResponse.json();

                    if (creditsData.cast && creditsData.cast.length > 0) {
                        console.log('✅ Found', creditsData.cast.length, 'cast members');
                        // Cache the result
                        sessionStorage.setItem(cacheKey, JSON.stringify(creditsData.cast));
                        updateActorAvatars(movie.actor, creditsData.cast);
                        hydrateMissingWatchActorAvatars().catch(() => {});
                        return true;
                    }
                }
            } catch (err) {
                // suppress strategy fail log to keep console clean
                continue;
            }
        }

        // Fallback: Try TMDB multi search (supports both movies and TV series when tmdb.id is missing)
        const multiQueries = [movie.origin_name, movie.name].filter(q => q && String(q).trim() !== '');
        for (const q of multiQueries) {
            const sData = await fetchTmdbDirect('search/multi', { query: q });
            const match = sData && Array.isArray(sData.results)
                ? sData.results.find(item => item && (item.media_type === 'movie' || item.media_type === 'tv'))
                : null;
            if (!match) continue;
            const cData = await fetchTmdbDirect(`${match.media_type}/${match.id}/credits`);
            if (cData && Array.isArray(cData.cast) && cData.cast.length > 0) {
                sessionStorage.setItem(cacheKey, JSON.stringify(cData.cast));
                updateActorAvatars(movie.actor, cData.cast);
                await hydrateMissingWatchActorAvatars();
                return true;
            }
        }

        // Last resort: resolve individual actor avatars via TMDB /search/person
        await hydrateMissingWatchActorAvatars();
        return false;

    } catch (error) {
        // console.error('❌ Error:', error); // suppress error
        return false;
    }
}

// Try searching for actors directly by name
async function trySearchActorsDirectly(movie) {
    if (!movie.actor || movie.actor.length === 0) {
        console.log('⚠️ No actors to search for');
        return false;
    }

    console.log('🔍 Searching for actors directly...');
    const actorElements = document.querySelectorAll('[data-actor-name]');
    let foundCount = 0;

    // Search for each actor individually
    for (let i = 0; i < Math.min(movie.actor.length, 10); i++) {
        const actorName = movie.actor[i];
        const actorElement = actorElements[i];

        if (!actorElement) continue;

        try {
            const searchQuery = encodeURIComponent(actorName);
            const searchUrl = `${TMDB_BASE_URL}/search/person?api_key=${TMDB_API_KEY}&query=${searchQuery}`;

            // console.log(`🔍 Searching for actor: ${actorName}`); // Suppress log

            const response = await fetchWithProxy(searchUrl);
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const actor = data.results[0];

                if (actor.profile_path) {
                    const imageUrl = TMDB_IMAGE_BASE + actor.profile_path;
                    console.log(`✅ Found image for ${actorName}:`, imageUrl);

                    const avatarContainer = actorElement.querySelector('.actor-avatar-container');
                    if (avatarContainer) {
                        const img = document.createElement('img');
                        img.src = imageUrl;
                        img.alt = actorName;
                        img.className = 'w-full h-full object-cover';

                        img.onload = () => {
                            avatarContainer.innerHTML = '';
                            avatarContainer.appendChild(img);

                            const gradientClasses = [
                                'bg-gradient-to-br', 'from-red-500', 'to-red-700',
                                'from-blue-500', 'to-blue-700', 'from-green-500', 'to-green-700',
                                'from-yellow-500', 'to-yellow-700', 'from-purple-500', 'to-purple-700',
                                'from-pink-500', 'to-pink-700', 'from-indigo-500', 'to-indigo-700',
                                'from-teal-500', 'to-teal-700'
                            ];
                            avatarContainer.classList.remove(...gradientClasses);
                            console.log('🖼️ Image loaded successfully for:', actorName);
                        };

                        img.onerror = () => {
                            console.log('❌ Failed to load image for:', actorName);
                        };

                        foundCount++;
                    }
                } else {
                    console.log(`⚠️ No image for ${actorName}`);
                }
            } else {
                console.log(`❌ Actor not found: ${actorName}`);
            }

            // Add small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 150));

        } catch (error) {
            console.error(`❌ Error searching for ${actorName}:`, error);
        }
    }

    console.log(`✅ Found images for ${foundCount}/${movie.actor.length} actors`);
    return foundCount > 0;
}

// Update actor avatars with TMDB images
function updateActorAvatars(localActors, tmdbCast) {
    if (!localActors || localActors.length === 0) {
        console.log('⚠️ No local actors to update');
        return;
    }

    const actorElements = document.querySelectorAll('[data-actor-name]');
    console.log('🎭 Found', actorElements.length, 'actor elements to update');

    actorElements.forEach((element, index) => {
        const actorName = element.getAttribute('data-actor-name');
        const avatarContainer = element.querySelector('.actor-avatar-container');

        if (!avatarContainer) {
            console.log('⚠️ No avatar container for:', actorName);
            return;
        }

        // Try to find matching actor in TMDB data
        let tmdbActor = null;

        // Method 1: Try exact match or partial match by normalized name (ignores accents & hyphens)
        const normalizedLocal = normalizeActorNameForMatch(actorName);
        if (normalizedLocal) {
            tmdbActor = tmdbCast.find(cast => {
                if (!cast || !cast.name) return false;
                const normalizedTmdb = normalizeActorNameForMatch(cast.name);
                const normalizedOrig = normalizeActorNameForMatch(cast.original_name || '');
                return (
                    (normalizedTmdb && (normalizedTmdb === normalizedLocal || normalizedTmdb.includes(normalizedLocal) || normalizedLocal.includes(normalizedTmdb))) ||
                    (normalizedOrig && (normalizedOrig === normalizedLocal || normalizedOrig.includes(normalizedLocal) || normalizedLocal.includes(normalizedOrig)))
                );
            });
        }

        // Only use the actor if we found a match by name.
        // DO NOT fallback to index, as TMDB cast order rarely matches Ophim API, 
        // and if it's the wrong movie, it assigns completely wrong faces!

        // Update avatar if actor found and has profile image
        if (tmdbActor && tmdbActor.profile_path) {
            avatarContainer.dataset.tmdbMatched = '1';
            const imageUrl = TMDB_IMAGE_BASE + tmdbActor.profile_path;
            console.log('✅ Loading image for', actorName, '→', tmdbActor.name, ':', imageUrl);

            // Create image element
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = actorName;
            img.referrerPolicy = 'no-referrer';
            img.className = 'w-full h-full object-cover object-[center_18%]';

            img.onload = () => {
                // Replace placeholder with real image
                avatarContainer.innerHTML = '';
                avatarContainer.appendChild(img);

                // Remove gradient background classes
                const gradientClasses = [
                    'bg-gradient-to-br', 'from-red-500', 'to-red-700',
                    'from-blue-500', 'to-blue-700', 'from-green-500', 'to-green-700',
                    'from-yellow-500', 'to-yellow-700', 'from-purple-500', 'to-purple-700',
                    'from-pink-500', 'to-pink-700', 'from-indigo-500', 'to-indigo-700',
                    'from-teal-500', 'to-teal-700'
                ];
                avatarContainer.classList.remove(...gradientClasses);

                console.log('🖼️ Image loaded successfully for:', actorName);
            };

            img.onerror = () => {
                delete avatarContainer.dataset.tmdbMatched;
                console.log('❌ Failed to load image for:', actorName);
            };
        } else {
            console.log('⚠️ No image found for:', actorName);
        }
    });
}

// Helper function to remove Vietnamese accents for better name matching
function removeVietnameseAccents(str) {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D');
}

// --- NEW: HERO BANNER IMAGE FETCHING ---
async function getHeroImagesFromTMDB(movie) {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') return null;
    if (!movie) return null;

    const cacheKey = `tmdb_hero_${movie.slug}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
        return JSON.parse(cached);
    }

    try {
        let tmdbMovie = null;

        // Ưu tiên tải ảnh từ PhimAPI images endpoint vì rất nhanh và chính xác
        try {
            const imagesUrl = `https://ophim1.com/v1/api/phim/${movie.slug}/images`;
            const response = await fetch(imagesUrl);
            if (response.ok) {
                const json = await response.json();
                if (json.success && json.data && json.data.images && json.data.images.length > 0) {
                    const backdropImg = json.data.images.find(img => img.type === 'backdrop' || img.aspect_ratio > 1);
                    const posterImg = json.data.images.find(img => img.type === 'poster' || img.aspect_ratio < 1);
                    if (backdropImg || posterImg) {
                        const result = {
                            backdrop: backdropImg ? `https://image.tmdb.org/t/p/original${backdropImg.file_path}` : null,
                            poster: posterImg ? `https://image.tmdb.org/t/p/w780${posterImg.file_path}` : null
                        };
                        sessionStorage.setItem(cacheKey, JSON.stringify(result));
                        return result;
                    }
                }
            }
        } catch (err) {
            console.warn('Failed to load images from PhimAPI, trying TMDB API...', err);
        }

        // 1. Exact ID match (if Ophim provides tmdb.id)
        if (movie.tmdb && movie.tmdb.id && String(movie.tmdb.id).trim() !== '') {
            try {
                const tmdbType = movie.tmdb.type === 'tv' ? 'tv' : 'movie';
                const tmdbId = movie.tmdb.id;
                const detailUrl = `${TMDB_BASE_URL}/${tmdbType}/${tmdbId}?api_key=${TMDB_API_KEY}&language=vi-VN`;
                const response = await fetchWithProxy(detailUrl);
                if (response.ok) {
                    tmdbMovie = await response.json();
                }
            } catch (err) {}
        }

        // 2. Fallback to Search
        if (!tmdbMovie) {
            const searchStrategies = [
                { query: movie.origin_name, year: movie.year },
                { query: movie.name, year: movie.year },
                { query: movie.origin_name, year: null },
                { query: movie.name, year: null }
            ];

            for (const strategy of searchStrategies) {
                if (!strategy.query) continue;
                const query = encodeURIComponent(strategy.query);
                const yearParam = strategy.year ? `&year=${strategy.year}` : '';
                const searchUrl = `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${query}${yearParam}&language=vi-VN`;

                try {
                    const res = await fetchWithProxy(searchUrl);
                    if (res.ok) {
                        const data = await res.json();
                        if (data.results && data.results.length > 0) {
                            tmdbMovie = data.results[0];
                            break;
                        }
                    }
                } catch (err) { continue; }
            }
        }

        if (tmdbMovie && (tmdbMovie.backdrop_path || tmdbMovie.poster_path)) {
            // Build original/high-res URLs
            const result = {
                backdrop: tmdbMovie.backdrop_path ? `https://image.tmdb.org/t/p/original${tmdbMovie.backdrop_path}` : null,
                poster: tmdbMovie.poster_path ? `https://image.tmdb.org/t/p/w780${tmdbMovie.poster_path}` : null
            };
            sessionStorage.setItem(cacheKey, JSON.stringify(result));
            return result;
        }
    } catch (e) {}
    
    // Cache null so we don't retry failed movies
    sessionStorage.setItem(cacheKey, JSON.stringify(null));
    return null;
}

// --- NEW: FETCH TRENDING MOVIES FROM TMDB ---
async function getTrendingFromTMDB() {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') return [];
    
    // We fetch trending movies for the week
    const trendingUrl = `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}&language=vi-VN`;
    try {
        const response = await fetchWithProxy(trendingUrl);
        if (response.ok) {
            const data = await response.json();
            return data.results || [];
        }
    } catch (e) {
        console.error('Error fetching TMDB Trending:', e);
    }
    return [];
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadActorImagesFromTMDB, getHeroImagesFromTMDB, getTrendingFromTMDB, fetchTmdbDirect, getActorAvatarClient };
} else {
    window.getHeroImagesFromTMDB = getHeroImagesFromTMDB;
    window.getTrendingFromTMDB = getTrendingFromTMDB;
    window.fetchTmdbDirect = fetchTmdbDirect;
    window.getActorAvatarClient = getActorAvatarClient;
}

