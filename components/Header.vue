<template>
  <header class="bg-gray-900 text-white shadow">
    <div class="container flex items-center justify-between py-4">
      <!-- Logo -->
      <NuxtLink to="/">
        <img src="@/assets/tmdb.svg" alt="Logo" class="h-8 w-auto" />
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-6">

        <!-- filmler -->
        <div class="relative group">
          <span
            class="cursor-default hover:text-gray-300"
            @click.prevent
          >Filmler</span>

          <div
            class="absolute left-0 top-full z-50
                   invisible opacity-0 translate-y-1 pointer-events-none
                   group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
                   transition-all duration-150"
          >
            <ul class="w-56 bg-gray-800 rounded-lg shadow-lg py-2">
              <li>
                <NuxtLink to="/movies/popular" class="block px-4 py-2 hover:bg-gray-700">Popüler</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/movies/now-playing" class="block px-4 py-2 hover:bg-gray-700">Gösterimde</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/movies/upcoming" class="block px-4 py-2 hover:bg-gray-700">Yakında</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/movies/top-rated" class="block px-4 py-2 hover:bg-gray-700">En Çok Oy Alanlar</NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- TV -->
        <div class="relative group">
          <span
            class="cursor-default hover:text-gray-300"
            @click.prevent
          >TV</span>

          <div
            class="absolute left-0 top-full z-50
                   invisible opacity-0 translate-y-1 pointer-events-none
                   group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
                   transition-all duration-150"
          >
            <ul class="w-56 bg-gray-800 rounded-lg shadow-lg py-2">
              <li>
                <NuxtLink to="/tv/popular" class="block px-4 py-2 hover:bg-gray-700">Popüler</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/tv/airing-today" class="block px-4 py-2 hover:bg-gray-700">Günün Programı</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/tv/on-the-air" class="block px-4 py-2 hover:bg-gray-700">Televizyonda</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/tv/top-rated" class="block px-4 py-2 hover:bg-gray-700">En Çok Oy Alanlar</NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- kisiler -->
        <div class="relative group">
          <span
            class="cursor-default hover:text-gray-300"
            @click.prevent
          >Kişiler</span>

          <div
            class="absolute left-0 top-full z-50
                   invisible opacity-0 translate-y-1 pointer-events-none
                   group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
                   transition-all duration-150"
          >
            <ul class="w-48 bg-gray-800 rounded-lg shadow-lg py-2">
              <li>
                <NuxtLink to="/people/popular" class="block px-4 py-2 hover:bg-gray-700">Popüler</NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- favoriler -->
        <NuxtLink to="/favorites" class="hover:text-gray-300">Favoriler</NuxtLink>
      </nav>

      <!-- arama -->
      <div class="w-72">
        <SearchBar />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import SearchBar from './SearchBar.vue'
</script>
