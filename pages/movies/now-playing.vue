<template>
  <div class="flex gap-6">
    <!-- sidebar -->
    <FilterSidebar v-model="filterState" />

    <!-- grid -->
    <div class="flex-1">
      <h1 class="text-2xl font-bold mb-4">
        {{ currentTitle }}
      </h1>

      <div v-if="loading && movies.length === 0" class="text-gray-400">Yükleniyor...</div>

      <div v-else>
        <div v-if="movies.length === 0" class="text-gray-500">
          Bu kriterlere uygun film bulunamadı.
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div v-for="m in movies" :key="m.id" class="relative">
            <NuxtLink :to="`/movies/${m.id}`">
              <img
                v-if="m.poster_path"
                :src="imageUrl(m.poster_path)"
                :alt="m.title"
                class="rounded-xl shadow"
              />
              <div
                v-else
                class="w-full h-64 flex items-center justify-center bg-gray-700 text-white rounded-xl"
              >
                Poster Yok
              </div>
              <p class="mt-2 font-medium">{{ m.title }}</p>
            </NuxtLink>

            <!-- Favori butonu -->
            <FavoriteButton
              :item="{ id: m.id, type: 'movie', title: m.title, poster_path: m.poster_path }"
            />
          </div>
        </div>

        <!-- Daha Fazla.. -->
        <div v-if="!loading && hasMore" class="flex justify-center mt-6">
          <button
            @click="loadMore"
            class="px-6 py-2 bg-emerald-500 text-black font-medium rounded-full hover:bg-emerald-600 transition"
          >
            Daha Fazla Göster
          </button>
        </div>

        <div v-if="loading && movies.length > 0" class="text-center text-gray-400 mt-4">
          Yükleniyor...
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { imageUrl, fetchMovies, fetchDiscoverMovies } from '@/utils/api'
import type { Movie } from '@/types/movie'
import FilterSidebar from '@/components/FilterSidebar.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'

interface FilterState {
  filter: 'popular' | 'top_rated' | 'now_playing' | 'upcoming'
  sort:
    | 'popularity.desc'
    | 'popularity.asc'
    | 'vote_average.desc'
    | 'vote_average.asc'
    | 'release_date.desc'
    | 'release_date.asc'
    | 'title.asc'
    | 'title.desc'
  genres?: number[]
}

const filterState = ref<FilterState>({
  filter: 'popular',
  sort: 'popularity.desc',
  genres: []
})

const movies = ref<Movie[]>([])
const loading = ref(false)
const page = ref(1)
const totalPages = ref(1)

const currentTitle = computed(() => {
  switch (filterState.value.filter) {
    case 'popular': return 'Popular Movies'
    case 'top_rated': return 'Top Rated Movies'
    case 'now_playing': return 'Now Playing Movies'
    case 'upcoming': return 'Upcoming Movies'
  }
})

async function loadMovies(reset = true) {
  if (loading.value) return
  if (reset) {
    movies.value = []
    page.value = 1
  }

  loading.value = true
  try {
    let newMovies: Movie[] = []

    if (filterState.value.genres && filterState.value.genres.length > 0) {
      newMovies = await fetchDiscoverMovies(page.value, filterState.value.genres, filterState.value.sort)
      totalPages.value = 10
    } else {
      newMovies = await fetchMovies(filterState.value.filter, page.value)
      totalPages.value = 10
    }

    // sıralama
    newMovies = [...newMovies].sort((a, b) => {
      switch (filterState.value.sort) {
        case 'vote_average.desc': return b.vote_average - a.vote_average
        case 'vote_average.asc': return a.vote_average - b.vote_average
        case 'popularity.desc': return b.popularity - a.popularity
        case 'popularity.asc': return a.popularity - b.popularity
        case 'release_date.desc': return (new Date(b.release_date).getTime() || 0) - (new Date(a.release_date).getTime() || 0)
        case 'release_date.asc': return (new Date(a.release_date).getTime() || 0) - (new Date(b.release_date).getTime() || 0)
        case 'title.asc': return a.title.localeCompare(b.title)
        case 'title.desc': return b.title.localeCompare(a.title)
      }
      return 0
    })

    movies.value = [...movies.value, ...newMovies]
    page.value++
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  if (loading.value || page.value > totalPages.value) return
  loadMovies(false)
}

const hasMore = computed(() => page.value <= totalPages.value)

watch(filterState, () => loadMovies(true), { deep: true })
onMounted(() => loadMovies(true))
</script>
