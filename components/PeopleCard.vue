<template>
  <div
    @click="goToDetail"
    class="cursor-pointer rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
  >
    <img
      v-if="person.profile_path"
      :src="`https://image.tmdb.org/t/p/w300${person.profile_path}`"
      :alt="person.name"
      class="w-full h-auto"
    />
    <div class="p-2 bg-gray-900 text-white">
      <h3 class="text-lg font-bold">{{ person.name }}</h3>
      <p v-if="person.known_for_department">{{ person.known_for_department }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Person } from '~/types/person'
import { useRouter } from 'vue-router'

const props = defineProps<{ person: Person }>()
const router = useRouter()

function goToDetail() {
  router.push(`/person/${props.person.id}`)
}
</script>
