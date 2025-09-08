<template>
  <div class="flex gap-6">
    <!-- Sidebar -->
    <FilterSidebar v-model="options" />

    <!-- Liste -->
    <div class="flex-1">
      <h1 class="text-2xl font-bold mb-4">Filmler</h1>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <MediaCard
          v-for="movie in movies"
          :key="movie.id"
          :item="{
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average,
            media_type: 'movie'
          }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FilterSidebar from '@/components/FilterSidebar.vue'
import MediaCard from '@/components/MediaCard.vue'
import type { Movie } from '@/types/movie'

const options = ref({
  filter: 'popular',
  sort: 'popularity.desc'
})

const movies = ref<Movie[]>([])

watchEffect(async () => {
  const res = await $fetch<{ results: Movie[] }>(
    `https://api.themoviedb.org/3/movie/${options.value.filter}?api_key=${useRuntimeConfig().public.tmdbKey}&sort_by=${options.value.sort}&language=tr-TR`
  )
  movies.value = res.results
})
</script>
