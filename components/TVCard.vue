<template>
  <div
    @click="goToDetail"
    class="cursor-pointer rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
  >
    <img
      v-if="show.poster_path"
      :src="`https://image.tmdb.org/t/p/w300${show.poster_path}`"
      :alt="show.name"
      class="w-full h-auto"
    />
    <div class="p-2 bg-gray-900 text-white">
      <h3 class="text-lg font-bold">{{ show.name }}</h3>
      <p>⭐ {{ show.vote_average?.toFixed(1) ?? 'N/A' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { TvShow } from '~/types/tv'
import { useRouter } from 'vue-router'

const props = defineProps<{ show: TvShow }>()
const router = useRouter()

function goToDetail() {
  router.push(`/tv/${props.show.id}`)
}
</script>
