<template>
  <section class="mt-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl md:text-2xl font-semibold">İzlemesi Ücretsiz</h2>
      <div class="flex rounded-full overflow-hidden border border-neutral-700">
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='tv' ? active : idle" @click="tab='tv'">TV</button>
        <button class="px-3 py-1 text-sm md:text-base" :class="tab==='movie' ? active : idle" @click="tab='movie'">Filmler</button>
      </div>
    </div>

    <HorizontalScroller :items="itemsWithMedia" />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import HorizontalScroller from '@/components/HorizontalScroller.vue'
import { fetchDiscoverMonetization } from '@/utils/api'

type Tab = 'tv'|'movie'
const tab = ref<Tab>('tv')

const active = 'bg-emerald-500 text-black'
const idle = 'bg-neutral-800 text-neutral-200'

const items = ref<any[]>([])

async function loadItems() {
  items.value = await fetchDiscoverMonetization(tab.value, 'free')
}

watch(tab, loadItems, { immediate: true })

const itemsWithMedia = computed(() =>
  items.value.map(x => ({ ...x, media_type: tab.value }))
)
</script>
