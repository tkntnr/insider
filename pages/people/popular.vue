<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Popular People</h1>

    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div v-for="p in people" :key="p.id">
        <NuxtLink :to="`/people/${p.id}`">
          <img 
            v-if="p.profile_path"
            :src="imageUrl(p.profile_path)" 
            :alt="p.name" 
            class="rounded-xl shadow" 
          />
          <div 
            v-else 
            class="w-full h-64 flex items-center justify-center bg-gray-700 text-white rounded-xl"
          >
            Foto Yok
          </div>
          <p class="mt-2 font-medium">{{ p.name }}</p>
        </NuxtLink>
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

    <div v-if="loading && people.length > 0" class="text-center text-gray-400 mt-4">
      Yükleniyor...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { imageUrl } from '@/utils/api'

const people = ref<any[]>([])
const page = ref(1)
const totalPages = ref(10)
const loading = ref(false)

const hasMore = computed(() => page.value <= totalPages.value)

async function loadPeople(reset = true) {
  if (reset) {
    people.value = []
    page.value = 1
  }

  loading.value = true
  try {
    const res = await $fetch(`https://api.themoviedb.org/3/person/popular?api_key=${useRuntimeConfig().public.tmdbApiKey}&language=tr-TR&page=${page.value}`)
    people.value = [...people.value, ...res.results]
    page.value++
    totalPages.value = res.total_pages
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  if (loading.value || page.value > totalPages.value) return
  loadPeople(false)
}

onMounted(() => loadPeople(true))
</script>
