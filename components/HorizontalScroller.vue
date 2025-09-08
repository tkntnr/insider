<template>
  <div class="relative w-full group">
    <div
      ref="wrap"
      class="flex gap-4 overflow-x-auto no-scrollbar py-2 px-2"
    >
      <MediaCard
        v-for="it in items"
        :key="itKey(it)"
        :item="it"
        class="flex-shrink-0 w-48 md:w-52 lg:w-56 hover:scale-105 transition-transform duration-300"
        @click="handleItemClick(it)"
      />
    </div>

    <!-- sol -->
    <button
      @click="scrollByAmount(-1)"
      class="absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-black/70 to-transparent hover:from-black/90 text-white rounded-r-full p-3 hidden md:flex z-20 transition"
      aria-label="Sol"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- sag -->
    <button
      @click="scrollByAmount(1)"
      class="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-black/70 to-transparent hover:from-black/90 text-white rounded-l-full p-3 hidden md:flex z-20 transition"
      aria-label="Sağ"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import MediaCard from '@/components/MediaCard.vue'

const props = defineProps<{
  items: any[]
}>()

const emit = defineEmits<{
  (e: 'clickItem', item: any): void
}>()

const wrap = ref<HTMLElement | null>(null)

function scrollByAmount(dir: number) {
  if (!wrap.value) return
  wrap.value.scrollBy({ left: dir * 500, behavior: 'smooth' })
}

function itKey(it: any) {
  return `${it.media_type ?? 'm'}-${it.id}`
}

// MediaCard tıklaması
function handleItemClick(item: any) {
  emit('clickItem', item)
}
</script>

<style>

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
