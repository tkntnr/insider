<template>
  <div class="relative w-full max-w-xl mx-auto">
    <input
      v-model="query"
      @input="onSearch"
      type="text"
      placeholder="Film, dizi veya kişi ara..."
      class="w-full px-4 py-2 rounded-xl border border-neutral-700 bg-neutral-800 text-white placeholder-neutral-400 shadow focus:outline-none focus:ring-2 focus:ring-emerald-500"
    />

    <!-- Sonuç -->
    <transition name="fade">
      <div
        v-if="results.length"
        class="absolute bg-neutral-900 border border-neutral-700 rounded-xl mt-2 w-full z-50 max-h-96 overflow-y-auto shadow-lg"
      >
        <div
          v-for="r in results"
          :key="r.id"
          class="flex items-center gap-2 p-2 hover:bg-neutral-800 cursor-pointer transition-colors"
        >
          <NuxtLink
            v-if="r.media_type === 'movie'"
            :to="`/movies/${r.id}`"
            class="flex items-center gap-2 w-full"
            @click="clearSearch"
          >
            <img :src="imageUrl(r.poster_path)" class="w-10 h-14 object-cover rounded" />
            <span class="text-white line-clamp-1">{{ r.title }}</span>
          </NuxtLink>

          <NuxtLink
            v-else-if="r.media_type === 'tv'"
            :to="`/tv/${r.id}`"
            class="flex items-center gap-2 w-full"
            @click="clearSearch"
          >
            <img :src="imageUrl(r.poster_path)" class="w-10 h-14 object-cover rounded" />
            <span class="text-white line-clamp-1">{{ r.name }}</span>
          </NuxtLink>

          <NuxtLink
            v-else-if="r.media_type === 'person'"
            :to="`/people/${r.id}`"
            class="flex items-center gap-2 w-full"
            @click="clearSearch"
          >
            <img :src="imageUrl(r.profile_path)" class="w-10 h-10 object-cover rounded-full" />
            <span class="text-white line-clamp-1">{{ r.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { searchMulti, imageUrl } from '@/utils/api'

const query = ref('')
const results = ref<any[]>([])

// Arama
const onSearch = async () => {
  if (query.value.trim().length > 1) {
    results.value = await searchMulti(query.value)
  } else {
    results.value = []
  }
}

const clearSearch = () => {
  results.value = []
  query.value = ''
}

watch(query, (val) => {
  if (!val.trim()) results.value = []
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
