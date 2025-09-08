<template>
  <div class="flex gap-6">
    <!-- sidebar -->
    <FilterSidebar v-model="filterState" />

    <!-- Grid -->
    <div class="flex-1">
      <h1 class="text-2xl font-bold mb-4">{{ currentTitle }}</h1>

      <div v-if="loading && shows.length === 0" class="text-gray-400">Yükleniyor...</div>

      <div v-else>
        <div v-if="shows.length === 0" class="text-gray-500">
          Bu kriterlere uygun TV dizisi bulunamadı.
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div v-for="t in shows" :key="t.id" class="relative">
            <NuxtLink :to="`/tv/${t.id}`">
              <img
                v-if="t.poster_path"
                :src="imageUrl(t.poster_path)"
                :alt="t.name"
                class="rounded-xl shadow"
              />
              <div
                v-else
                class="w-full h-64 flex items-center justify-center bg-gray-700 text-white rounded-xl"
              >
                Poster Yok
              </div>
              <p class="mt-2 font-medium">{{ t.name }}</p>
            </NuxtLink>

            <FavoriteButton
              :item="{ id: t.id, type: 'tv', title: t.name, poster_path: t.poster_path }"
            />
          </div>
        </div>

        <!-- Daha Fazla.. -->
        <div v-if="hasMore && !loading" class="flex justify-center mt-6">
          <button
            @click="loadMore"
            class="px-6 py-2 bg-emerald-500 text-black font-medium rounded-full hover:bg-emerald-600 transition"
          >
            Daha Fazla Göster
          </button>
        </div>

        <div v-if="loading && shows.length > 0" class="text-center text-gray-400 mt-4">
          Yükleniyor...
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { fetchDiscoverTV, imageUrl } from '@/utils/api'
import type { TvShow } from '@/types/tv'
import FilterSidebar from '@/components/FilterSidebar.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'

interface FilterState {
  filter: 'popular' | 'top_rated' | 'airing_today' | 'on_the_air'
  sort: 'vote_average.desc' | 'vote_average.asc' | 'popularity.desc' | 'popularity.asc' | 'first_air_date.desc' | 'first_air_date.asc' | 'name.asc' | 'name.desc'
  genres?: number[]
}

const filterState = ref<FilterState>({
  filter: 'popular',
  sort: 'popularity.desc',
  genres: []
})

const shows = ref<TvShow[]>([])
const loading = ref(false)
const page = ref(1)
const totalPages = ref(10) // Dinamik olarak API'den alabilirsiniz

const titleMap: Record<FilterState['filter'], string> = {
  popular: 'Popular TV Shows',
  top_rated: 'Top Rated TV Shows',
  airing_today: 'Airing Today TV Shows',
  on_the_air: 'On The Air TV Shows'
}

const currentTitle = computed(() => titleMap[filterState.value.filter])
const hasMore = computed(() => page.value <= totalPages.value)

async function loadShows(reset = true) {
  if (reset) {
    shows.value = []
    page.value = 1
  }

  loading.value = true
  try {
    const data = await fetchDiscoverTV(page.value, filterState.value.genres || [], filterState.value.sort)
    shows.value = [...shows.value, ...data].sort((a, b) => {
      switch (filterState.value.sort) {
        case 'vote_average.desc': return b.vote_average - a.vote_average
        case 'vote_average.asc': return a.vote_average - b.vote_average
        case 'popularity.desc': return b.popularity - a.popularity
        case 'popularity.asc': return a.popularity - b.popularity
        case 'first_air_date.desc': return (new Date(b.first_air_date).getTime() || 0) - (new Date(a.first_air_date).getTime() || 0)
        case 'first_air_date.asc': return (new Date(a.first_air_date).getTime() || 0) - (new Date(b.first_air_date).getTime() || 0)
        case 'name.asc': return a.name.localeCompare(b.name)
        case 'name.desc': return b.name.localeCompare(a.name)
      }
      return 0
    })
    page.value++
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  if (loading.value || page.value > totalPages.value) return
  loadShows(false)
}

watch(filterState, () => loadShows(true), { deep: true })
onMounted(() => loadShows(true))
</script>
