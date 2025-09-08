<template>
  <section class="mt-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl md:text-2xl font-semibold">Ana Akım</h2>
      <div class="flex rounded-full overflow-hidden border border-neutral-700">
        <button
          class="px-4 py-1 text-sm md:text-base"
          :class="tab==='day' ? active : idle"
          @click="tab='day'"
        >Bugün</button>
        <button
          class="px-4 py-1 text-sm md:text-base"
          :class="tab==='week' ? active : idle"
          @click="tab='week'"
        >Bu Hafta</button>
      </div>
    </div>

    <HorizontalScroller :items="items" />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { fetchTrendingAll } from '@/utils/api'
import HorizontalScroller from '@/components/HorizontalScroller.vue'

const tab = ref<'day'|'week'>('day')
const active = 'bg-emerald-500 text-black'
const idle = 'bg-neutral-800 text-neutral-200'

const items = ref<any[]>([])

async function loadTrending() {
  items.value = await fetchTrendingAll(tab.value)
}

// veriyi yeniden yükle
watch(tab, loadTrending, { immediate: true })
</script>
