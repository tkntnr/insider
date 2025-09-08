<template>
  <div class="space-y-4">
    <h2 class="text-2xl font-semibold">{{ title }}</h2>
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ title: string }>()
</script>
