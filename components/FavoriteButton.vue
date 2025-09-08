<template>
  <button @click="toggle()" class="absolute top-2 right-2 text-2xl">
    <span v-if="favorite">❤️</span>
    <span v-else>🤍</span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { toggleFavorite, isFavorite } from '@/utils/favorites'

interface Item {
  id: number
  type: 'movie' | 'tv'
  title: string
  poster_path: string | null
}

const props = defineProps<{ item: Item }>()
const favorite = ref(false)

onMounted(() => {
  favorite.value = isFavorite(props.item.id)
})

function toggle() {
  toggleFavorite(props.item)
  favorite.value = isFavorite(props.item.id)
}
</script>
