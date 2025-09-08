<template>
  <section class="mt-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl md:text-2xl font-semibold">Popüler Olanlar</h2>
      <div class="flex rounded-full overflow-hidden border border-neutral-700">
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='now' ? active : idle" @click="tab='now'">Yayında</button>
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='tv' ? active : idle" @click="tab='tv'">Televizyonda</button>
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='rent' ? active : idle" @click="tab='rent'">Kiralık</button>
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='free' ? active : idle" @click="tab='free'">Ücretsiz</button>
      </div>
    </div>

    <HorizontalScroller :items="items" />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import HorizontalScroller from '@/components/HorizontalScroller.vue'
import { fetchMovies, fetchTV, fetchDiscoverMonetization } from '@/utils/api'

type Tab = 'now'|'tv'|'rent'|'free'
const tab = ref<Tab>('now')

const active = 'bg-emerald-500 text-black'
const idle = 'bg-neutral-800 text-neutral-200'

const items = ref<any[]>([])

async function loadItems() {
  switch (tab.value) {
    case 'now':  items.value = await fetchMovies('now_playing'); break
    case 'tv':   items.value = await fetchTV('on_the_air'); break
    case 'rent': items.value = await fetchDiscoverMonetization('movie', 'rent'); break
    case 'free': items.value = await fetchDiscoverMonetization('movie', 'free'); break
  }
}

watch(tab, loadItems, { immediate: true })

const itemsWithMedia = computed(() =>
  items.value.map(x => ({ ...x, media_type: x.title ? 'movie' : 'tv' }))
)
</script>
