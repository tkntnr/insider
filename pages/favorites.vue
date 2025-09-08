<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">Favorilerim</h1>

    <div v-if="favorites.length === 0" class="text-gray-400">
      Henüz favori eklemediniz.
    </div>

    <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
      <div v-for="item in favorites" :key="item.id" class="relative">
        <NuxtLink :to="getLink(item)">
          <img
            v-if="item.poster_path"
            :src="`https://image.tmdb.org/t/p/w500${item.poster_path}`"
            :alt="item.title || item.name"
            class="rounded-lg shadow"
          />
          <div v-else class="w-full h-64 flex items-center justify-center bg-gray-700 text-white rounded-lg">
            Poster Yok
          </div>
        </NuxtLink>

        <!-- Favori butonu -->
        <FavoriteButton :item="item" />

        <p class="mt-2 text-sm text-white truncate">
          {{ item.title || item.name }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getFavorites } from "@/utils/favorites";
import FavoriteButton from "@/components/FavoriteButton.vue";

const favorites = ref<any[]>([]);

onMounted(() => {
  favorites.value = getFavorites();
});

function getLink(item: any) {
  if (item.media_type === "movie" || item.title) {
    return `/movie/${item.id}`;
  }
  if (item.media_type === "tv" || item.name) {
    return `/tv/${item.id}`;
  }
  return "#";
}
</script>
