<template>
  <div class="p-6 max-w-6xl mx-auto">
    <div v-if="person" class="flex flex-col md:flex-row gap-6 bg-gray-900 rounded-xl p-6 shadow-lg text-white">
      <!-- Profil Foto -->
      <img
        v-if="person.profile_path"
        :src="imageUrl(person.profile_path, 'w500')"
        :alt="person.name"
        class="w-full md:w-64 rounded-xl shadow-lg"
      />

      <div class="flex-1">
        <!-- İsim -->
        <h1 class="text-3xl font-bold mb-2">{{ person.name }}</h1>

        <!-- Bilgiler -->
        <div class="flex flex-wrap gap-4 text-gray-300 mb-4">
          <span v-if="person.known_for_department"><strong>Bilinen Alan:</strong> {{ person.known_for_department }}</span>
          <span v-if="person.place_of_birth"><strong>Doğum Yeri:</strong> {{ person.place_of_birth }}</span>
          <span v-if="person.birthday"><strong>Doğum Tarihi:</strong> {{ person.birthday }}</span>
          <span v-if="person.deathday"><strong>Ölüm Tarihi:</strong> {{ person.deathday }}</span>
        </div>

        <!-- Gecmis -->
        <p class="text-gray-200 leading-relaxed mb-6">{{ person.biography }}</p>
      </div>
    </div>

    <!-- Film-Dizi Listesi -->
    <div v-if="credits.length" class="mt-8">
      <h2 class="text-2xl font-bold mb-4 text-white">Oynadığı Filmler & Diziler</h2>
      <div class="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        <div
          v-for="item in credits"
          :key="item.id + '-' + item.media_type"
          @click="goToMedia(item)"
          class="flex-shrink-0 w-32 cursor-pointer hover:scale-105 transition transform"
        >
          <img
            v-if="item.poster_path"
            :src="imageUrl(item.poster_path, 'w185')"
            :alt="item.title || item.name"
            class="w-full h-44 object-cover rounded-lg shadow"
          />
          <div v-else class="w-full h-44 flex items-center justify-center bg-gray-700 text-white rounded-lg">
            Poster Yok
          </div>
          <p class="text-sm text-center mt-1 truncate">{{ item.title || item.name }}</p>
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

const route = useRoute()
const router = useRouter()
const person = ref<any>(null)
const credits = ref<any[]>([])

const apiKey = useRuntimeConfig().public.tmdbApiKey

onMounted(async () => {
  try {
    // Kişi detayları
    person.value = await $fetch(`https://api.themoviedb.org/3/person/${route.params.id}?api_key=${apiKey}&language=tr-TR`)

    // Oynadığı filmler/diziler
    const creditData = await $fetch(`https://api.themoviedb.org/3/person/${route.params.id}/combined_credits?api_key=${apiKey}&language=tr-TR`)
    credits.value = (creditData.cast || []).sort((a,b) => (b.popularity || 0) - (a.popularity || 0))
  } catch (e) {
    console.error('Person detayları yüklenirken hata oluştu:', e)
    person.value = null
  }
})

function goToMedia(item: any) {
  if (item.media_type === 'movie') router.push(`/movies/${item.id}`)
  else if (item.media_type === 'tv') router.push(`/tv/${item.id}`)
}
</script>

<style scoped>
img:hover {
  transform: scale(1.02);
  transition: transform 0.3s;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
