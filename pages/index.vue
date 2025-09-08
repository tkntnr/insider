<template>
  <div class="min-h-screen bg-neutral-900 text-white">
    <div class="px-4 md:px-8 py-6 space-y-16 max-w-[1920px] mx-auto">

      <!-- Hero Banner -->
      <div v-if="hero" class="relative rounded-xl overflow-hidden shadow-lg">
        <img
          :src="imageUrl(hero.backdrop_path, 'w1280')"
          :alt="hero.title || hero.name"
          class="w-full h-64 md:h-96 object-cover"
        />
        <div class="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6">
          <h1 class="text-3xl md:text-5xl font-bold">{{ hero.title || hero.name }}</h1>
          <p class="mt-2 text-sm md:text-base line-clamp-3">{{ hero.overview }}</p>
        </div>
      </div>

      <!-- trend -->
      <SectionWrapper title="Ana Akım">
        <HorizontalScroller :items="trendingItems" />
      </SectionWrapper>

      <!-- frag -->
      <TrailerSection />

      <!-- popular-->
      <SectionWrapper title="Popüler Olanlar">
        <HorizontalScroller :items="popularItems" />
      </SectionWrapper>

      <!-- ucretsiz-->
      <SectionWrapper title="Ücretsiz İzle">
        <HorizontalScroller :items="freeItems" />
      </SectionWrapper>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { fetchTrendingAll, fetchTV, fetchDiscoverMonetization, imageUrl } from '@/utils/api'

import SectionWrapper from '@/components/SectionWrapper.vue'
import HorizontalScroller from '@/components/HorizontalScroller.vue'
import TrailerSection from '@/components/TrailersSection.vue'

// hero
const hero = ref<any>(null)

// section
const trendingItems = ref<any[]>([])
const popularItems = ref<any[]>([])
const freeItems = ref<any[]>([])

onMounted(async () => {
  // hero ve tredn
  const trending = await fetchTrendingAll('day')
  hero.value = trending[0] || null
  trendingItems.value = trending

  // popler + ucretsiz
  popularItems.value = await fetchTV('on_the_air')
  freeItems.value = await fetchDiscoverMonetization('movie', 'free')
})
</script>
