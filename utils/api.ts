const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_BASE = 'https://image.tmdb.org/t/p'

type Query = Record<string, string | number | boolean | undefined>

function getApiKey() {
  const config = useRuntimeConfig()
  return config.public.tmdbApiKey || ''
}

function toQuery(q: Query) {
  const params = new URLSearchParams()
  Object.entries(q).forEach(([k, v]) => {
    if (v !== undefined && v !== null) params.set(k, String(v))
  })
  return params.toString()
}

async function get<T = any>(path: string, query: Query = {}): Promise<T> {
  const api_key = getApiKey()
  const url = `${BASE_URL}${path}?${toQuery({
    api_key,
    language: 'tr-TR',
    region: 'TR',
    ...query
  })}`
  const res = await fetch(url)
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`[GET] "${url}": ${res.status} ${txt}`)
  }
  return res.json()
}

export function imageUrl(
  path?: string | null,
  size: 'w185'|'w342'|'w500'|'w780'|'original' = 'w500'
) {
  if (!path) return ''
  return `${IMG_BASE}/${size}${path}`
}

// Arama
export async function searchMulti(query: string) {
  if (!query?.trim()) return []
  const data = await get<{ results: any[] }>('/search/multi', {
    query,
    include_adult: false
  })
  return (data.results || []).filter(r => ['movie', 'tv', 'person'].includes(r.media_type))
}

// Trend
export async function fetchTrendingAll(window: 'day'|'week' = 'day') {
  const data = await get<{ results: any[] }>(`/trending/all/${window}`)
  return data.results || []
}

// Film
export async function fetchMovies(
  category: 'popular'|'now_playing'|'upcoming'|'top_rated',
  page = 1
) {
  const data = await get<{ results: any[] }>(`/movie/${category}`, { page })
  return data.results || []
}

export async function fetchMovieDetails(id: number | string) {
  return get(`/movie/${id}`)
}

// Film-cast
export async function fetchMovieCredits(id: number | string) {
  const data = await get<{ cast: any[] }>(`/movie/${id}/credits`)
  return (data.cast || []).map(actor => ({
    id: actor.id,
    name: actor.name,
    profile_path: actor.profile_path
  }))
}

// Film-frag
export async function fetchMovieTrailer(id: number | string) {
  const data = await get<{ results: any[] }>(`/movie/${id}/videos`)
  return (data.results || []).find(v => v.type === 'Trailer' && v.site === 'YouTube') || null
}

// Tv
export async function fetchTV(
  category: 'popular'|'airing_today'|'on_the_air'|'top_rated',
  page = 1
) {
  const data = await get<{ results: any[] }>(`/tv/${category}`, { page })
  return data.results || []
}

export async function fetchTVDetails(id: number | string) {
  return get(`/tv/${id}`)
}

// TV-cast
export async function fetchTVCredits(id: number | string) {
  const data = await get(`/tv/${id}/aggregate_credits`)
  if (data.aggregate_credits?.cast) {
    return data.aggregate_credits.cast.map((actor: any) => ({
      id: actor.id,
      name: actor.name,
      profile_path: actor.profile_path
    }))
  }
  
  return (data.cast || []).map((actor: any) => ({
    id: actor.id,
    name: actor.name,
    profile_path: actor.profile_path
  }))
}

// Tv-frag
export async function fetchTVTrailer(id: number | string) {
  const data = await get<{ results: any[] }>(`/tv/${id}/videos`)
  return (data.results || []).find(v => v.type === 'Trailer' && v.site === 'YouTube') || null
}

export async function fetchDiscoverMonetization(
  media: 'movie'|'tv',
  monetization: 'free'|'rent',
  page = 1
) {
  const data = await get<{ results: any[] }>(`/discover/${media}`, {
    with_watch_monetization_types: monetization,
    sort_by: 'popularity.desc',
    page,
  })
  return data.results || []
}

export async function fetchDiscoverMovies(
  page = 1,
  genres: number[] = [],
  sort: string = 'popularity.desc'
) {
  const genreQuery = genres.length ? genres.join(',') : undefined
  const data = await get<{ results: any[] }>('/discover/movie', {
    with_genres: genreQuery,
    sort_by: sort,
    page,
    include_adult: false,
    language: 'tr-TR',
    region: 'TR'
  })
  return data.results || []
}

export async function fetchDiscoverTV(
  page = 1,
  genres: string[] = [],
  sort: string = 'popularity.desc'
) {
  const genreQuery = genres.length ? genres.join(',') : undefined
  const data = await get<{ results: any[] }>('/discover/tv', {
    with_genres: genreQuery,
    sort_by: sort,
    page,
    include_adult: false,
    language: 'tr-TR',
    region: 'TR'
  })
  return data.results || []
}
