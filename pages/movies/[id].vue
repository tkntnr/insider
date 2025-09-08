<template>
  <div class="p-6 max-w-6xl mx-auto">
    <div v-if="movie" class="flex flex-col lg:flex-row gap-6 bg-gray-900 rounded-xl p-6 shadow-lg text-white">
      <!-- Poster -->
      <div class="flex-shrink-0 w-full lg:w-64 relative">
        <img
          v-if="movie.poster_path"
          :src="imageUrl(movie.poster_path, 'w500')"
          :alt="movie.title"
          class="w-full rounded-xl shadow-lg"
        />
        <div v-else class="w-full h-96 flex items-center justify-center bg-gray-700 text-white rounded-xl">
          Poster Yok
        </div>
        <button
          @click="toggleFavoriteMovie"
          class="absolute top-2 right-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-full transition z-10"
        >
          {{ isFav ? 'Favori Çıkar' : 'Favori Ekle' }}
        </button>
      </div>

      <!-- Film Detayları -->
      <div class="flex-1 flex flex-col">
        <h1 class="text-3xl font-bold mb-2">{{ movie.title }}</h1>
        <div class="flex flex-wrap gap-4 text-gray-300 mb-4">
          <span><strong>Puan:</strong> {{ movie.vote_average }}</span>
          <span><strong>Yayın Tarihi:</strong> {{ movie.release_date }}</span>
          <span v-if="movie.runtime"><strong>Süre:</strong> {{ movie.runtime }} dk</span>
          <span v-if="movie.status"><strong>Durum:</strong> {{ movie.status }}</span>
        </div>

        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="g in movie.genres"
            :key="g.id"
            class="bg-gray-700 px-3 py-1 rounded-full text-sm"
          >
            {{ g.name }}
          </span>
        </div>

        <p class="text-gray-200 leading-relaxed mb-6">{{ movie.overview }}</p>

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
const movie = ref<any>(null)
const isFav = ref(false)
const cast = ref<any[]>([])

const apiKey = useRuntimeConfig().public.tmdbApiKey

onMounted(async () => {
  try {
    movie.value = await $fetch(`https://api.themoviedb.org/3/movie/${route.params.id}?api_key=${apiKey}&language=tr-TR`)
    isFav.value = isFavorite(movie.value.id)

    const credits = await $fetch(`https://api.themoviedb.org/3/movie/${route.params.id}/credits?api_key=${apiKey}&language=tr-TR`)
    cast.value = (credits.cast || []).map((a:any) => ({
      id: a.id,
      name: a.name,
      profile_path: a.profile_path
    }))
  } catch (e) {
    console.error('Film detayları yüklenirken hata oluştu:', e)
    movie.value = null
  }
})

function toggleFavoriteMovie() {
  if (!movie.value) return
  toggleFavorite({
    id: movie.value.id,
    type: 'movie',
    title: movie.value.title,
    poster_path: movie.value.poster_path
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
