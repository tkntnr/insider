import type { Movie, TV } from '~/types/movie'

type FavItem = { id: number; type: 'movie' | 'tv'; title: string; poster_path: string | null }

export function useFavorites() {
  const favs = useState<FavItem[]>('favs', () => [])

  const toggle = (item: FavItem) => {
    const i = favs.value.findIndex(x => x.id === item.id && x.type === item.type)
    if (i >= 0) favs.value.splice(i, 1)
    else favs.value.push(item)
  }
  const has = (id: number, type: FavItem['type']) =>
    favs.value.some(x => x.id === id && x.type === type)

  return { favs, toggle, has }
}
