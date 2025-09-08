const FAVORITES_KEY = "favorites";

// Favorileri getir
export function getFavorites(): any[] {
  if (process.client) {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  }
  return [];
}

// Favori ekle/çıkar
export function toggleFavorite(item: any) {
  const favorites = getFavorites();
  const exists = favorites.find((f: any) => f.id === item.id);

  let newFavorites;
  if (exists) {
    newFavorites = favorites.filter((f: any) => f.id !== item.id);
  } else {
    newFavorites = [...favorites, item];
  }

  if (process.client) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
  }

  return newFavorites;
}

// kontrol
export function isFavorite(itemId: number): boolean {
  const favorites = getFavorites();
  return favorites.some((f: any) => f.id === itemId);
}
