<template>
  <section class="mt-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-semibold">Son Fragmanlar</h2>
      <div class="flex flex-wrap gap-2">
        <button v-for="o in options" :key="o.key"
          class="px-3 py-1 text-sm rounded-full border"
          :class="tab===o.key ? 'bg-emerald-500 border-emerald-500 text-black' : 'bg-neutral-800 border-neutral-700 text-neutral-200'"
          @click="tab=o.key"
        >{{ o.label }}</button>
      </div>
    </div>

    <div class="relative">
      <HorizontalScroller :items="itemsWithPlay" @clickItem="handleClick" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import HorizontalScroller from '@/components/HorizontalScroller.vue'
import { fetchMovies, fetchTV, fetchMovieTrailer, fetchTVTrailer } from '@/utils/api'

type TabKey = 'now_playing'|'on_tv'
const tab = ref<TabKey>('now_playing')
const router = useRouter()

const options = [
  { key: 'now_playing',  label: 'Sinemalarda' },
  { key: 'on_tv',        label: 'Televizyonda' },
] as const

const data = ref<any[]>([])

// Veri çekme
const fetchData = async () => {
  switch (tab.value) {
    case 'now_playing': data.value = await fetchMovies('now_playing'); break
    case 'on_tv':       data.value = await fetchTV('airing_today'); break
  }

  // Her item için trailerKey çek
  for (const item of data.value) {
    if (item.title) { 
      const trailer = await fetchMovieTrailer(item.id)
      item.trailerKey = trailer?.key || null
    } else { 
      const trailer = await fetchTVTrailer(item.id)
      item.trailerKey = trailer?.key || null
    }
  }
}

fetchData()
watch(tab, fetchData)

const itemsWithPlay = computed(() =>
  (data.value || []).map((x: any) => ({
    ...x,
    media_type: x.title ? 'movie' : 'tv',
    _play: !!x.trailerKey, // trailer varsa _play true
    trailerKey: x.trailerKey || null
  }))
)

const emit = defineEmits<{
  (e: 'playTrailer', item: any): void
}>()

function handleClick(item: any) {
  if (item._play && item.trailerKey) {
    emit('playTrailer', item)
  } else {
    const route = item.title ? `/movies/${item.id}` : `/tv/${item.id}`
    router.push(route)
  }
}
</script>
