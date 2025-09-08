<template>
  <div class="min-h-screen bg-neutral-900 text-white">
 
    <Header />

    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
</script>

<style>
html, body, #__nuxt {
  background-color: #111827;
  color: #fff;
  margin: 0;
  padding: 0;
}
</style>
