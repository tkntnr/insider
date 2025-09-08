<template>
  <div class="p-6 max-w-6xl mx-auto">
    <div v-if="tv" class="flex flex-col lg:flex-row gap-6 bg-gray-900 rounded-xl p-6 shadow-lg text-white">
      <!-- Poster -->
      <div class="flex-shrink-0 w-full lg:w-64 relative">
        <img
          v-if="tv.poster_path"
          :src="imageUrl(tv.poster_path, 'w500')"
          :alt="tv.name"
          class="w-full rounded-xl shadow-lg"
        />
        <div v-else class="w-full h-96 flex items-center justify-center bg-gray-700 text-white rounded-xl">
          Poster Yok
        </div>
        <button
          @click="toggleFavoriteTV"
          class="absolute top-2 right-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-full transition z-10"
        >
          {{ isFav ? 'Favori Çıkar' : 'Favori Ekle' }}
        </button>
      </div>

      <!-- TV Detay -->
      <div class="flex-1 flex flex-col">
        <h1 class="text-3xl font-bold mb-2">{{ tv.name }}</h1>
        <div class="flex flex-wrap gap-4 text-gray-300 mb-4">
          <span><strong>Puan:</strong> {{ tv.vote_average }}</span>
          <span><strong>İlk Yayın:</strong> {{ tv.first_air_date }}</span>
          <span v-if="tv.episode_run_time.length"><strong>Süre:</strong> {{ tv.episode_run_time.join(' / ') }} dk</span>
          <span v-if="tv.status"><strong>Durum:</strong> {{ tv.status }}</span>
        </div>

        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="g in tv.genres"
            :key="g.id"
            class="bg-gray-700 px-3 py-1 rounded-full text-sm"
          >
            {{ g.name }}
          </span>
        </div>

        <p class="text-gray-200 leading-relaxed mb-6">{{ tv.overview }}</p>

        <!-- Cast -->
        <div v-if="cast.length" class="mt-6">
          <h2 class="text-xl font-bold mb-2">Oyuncular</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              v-for="actor in cast"
              :key="actor.id"
              @click="goToPerson(actor.id)"
              class="cursor-pointer hover:scale-105 transition transform"
            >
              <img
                v-if="actor.profile_path"
                :src="imageUrl(actor.profile_path, 'w185')"
                :alt="actor.name"
                class="w-full h-44 object-cover rounded-lg shadow"
              />
              <div v-else class="w-full h-44 flex items-center justify-center bg-gray-700 text-white rounded-lg">
                Foto Yok
              </div>
              <p class="text-sm text-center mt-1 truncate">{{ actor.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center text-gray-400 mt-10">
      <p>Yükleniyor...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { imageUrl } from '@/utils/api'
import { toggleFavorite, isFavorite } from '@/utils/favorites'

const route = useRoute()
const router = useRouter()
const tv = ref<any>(null)
const isFav = ref(false)
const cast = ref<any[]>([])

const apiKey = useRuntimeConfig().public.tmdbApiKey

onMounted(async () => {
  try {
    tv.value = await $fetch(`https://api.themoviedb.org/3/tv/${route.params.id}?api_key=${apiKey}&language=tr-TR`)
    isFav.value = isFavorite(tv.value.id)

    // Cast bilgisi
    const credits = await $fetch(`https://api.themoviedb.org/3/tv/${route.params.id}/aggregate_credits?api_key=${apiKey}&language=tr-TR`)
    cast.value = (credits.cast || []).map((a:any) => ({
      id: a.id,
      name: a.name,
      profile_path: a.profile_path
    }))
  } catch (e) {
    console.error('TV detayları yüklenirken hata oluştu:', e)
    tv.value = null
  }
})

function toggleFavoriteTV() {
  if (!tv.value) return
  toggleFavorite({
    id: tv.value.id,
    type: 'tv',
    title: tv.value.name,
    poster_path: tv.value.poster_path
  })
  isFav.value = !isFav.value
}

function goToPerson(id:number) {
  router.push(`/people/${id}`)
}
</script>

<style scoped>
img:hover { transform: scale(1.02); transition: transform 0.3s; }
button { cursor: pointer; }
</style>
