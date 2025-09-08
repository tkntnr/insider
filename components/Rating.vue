<template>
  <span class="inline-flex items-center gap-1 text-yellow-400 font-medium">
    ★ <span class="text-slate-200">{{ value?.toFixed(1) ?? 'N/A' }}</span>
  </span>
</template>
<script setup lang="ts">
defineProps<{ value?: number }>()
</script>
