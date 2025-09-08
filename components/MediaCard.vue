<template>
  <div class="relative">
    <div
      class="w-40 flex-shrink-0 bg-neutral-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer relative"
      @click="handleClick"
    >
      <div class="aspect-[2/3] bg-neutral-700 flex items-center justify-center">
        <img
          v-if="img"
          :src="img"
          :alt="title"
          class="w-full h-full object-cover"
          loading="lazy"
        />
        <div v-else class="text-neutral-400 text-sm p-3 text-center">Poster Yok</div>

        <!-- Play -->
        <div
          v-if="item._play"
          class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition"
        >
          <svg class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 2v20l18-10L4 2z"/>
          </svg>
        </div>
      </div>

      <div class="p-2">
        <p class="text-sm font-medium line-clamp-2">{{ title }}</p>
        <p v-if="rating !== null" class="text-xs text-neutral-400 mt-1">⭐ {{ rating }}</p>
      </div>
    </div>

    <!-- Favori Butonu -->
    <button
      class="absolute top-2 right-2 text-xl z-10"
      @click.stop="toggleFav"
    >
      {{ isFav ? '❤️' : '🤍' }}
    </button>

    <!-- Trailer -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/75 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="w-full max-w-3xl aspect-video bg-black rounded-xl overflow-hidden relative">
        <button
          @click="closeModal"
          class="absolute top-2 right-2 z-10 text-white bg-neutral-800/70 hover:bg-neutral-900 rounded-full p-2"
        >✕</button>
        <iframe
          v-if="trailerUrl"
          :src="trailerUrl"
          class="w-full h-full"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { imageUrl, fetchMovieTrailer, fetchTVTrailer } from '@/utils/api'
import { toggleFavorite, isFavorite } from '@/utils/favorites'

type MediaItem = {
  id: number
  media_type?: 'movie' | 'tv' | 'person'
  title?: string
  name?: string
  poster_path?: string | null
  profile_path?: string | null
  vote_average?: number
  _play?: boolean
  trailerKey?: string | null
}

const props = defineProps<{ item: MediaItem }>()

const kind = computed(() => props.item.media_type || (props.item.title ? 'movie' : 'tv'))
const title = computed(() => props.item.title || props.item.name || '—')
const img = computed(() => imageUrl(props.item.poster_path || props.item.profile_path || null, 'w342'))
const rating = computed(() => typeof props.item.vote_average === 'number' ? props.item.vote_average.toFixed(1) : null)

const showModal = ref(false)
const trailerUrl = ref<string | null>(null)

// Favori butonu
const isFav = ref(isFavorite(props.item.id))
const toggleFav = () => {
  toggleFavorite({
    id: props.item.id,
    type: kind.value,
    title: props.item.title || props.item.name,
    poster_path: props.item.poster_path
  })
  isFav.value = !isFav.value
}

// Tıklama
const handleClick = async () => {
  if (props.item._play) {
    if (!props.item.trailerKey) {
      // trailerKey yoksa
      if (kind.value === 'movie') {
        const video = await fetchMovieTrailer(props.item.id)
        props.item.trailerKey = video?.key || null
      } else if (kind.value === 'tv') {
        const video = await fetchTVTrailer(props.item.id)
        props.item.trailerKey = video?.key || null
      }
    }
    if (props.item.trailerKey) {
      trailerUrl.value = `https://www.youtube.com/embed/${props.item.trailerKey}?autoplay=1`
      showModal.value = true
    }
  } else {
    // Detay
    const route = kind.value === 'person'
      ? `/people/${props.item.id}`
      : kind.value === 'tv'
        ? `/tv/${props.item.id}`
        : `/movies/${props.item.id}`
    window.location.href = route
  }
}

const closeModal = () => {
  showModal.value = false
  trailerUrl.value = null
}
</script>
