<template>
  <aside class="w-64 bg-neutral-900 p-4 rounded-xl space-y-6">
    <!-- Sıralama -->
    <div>
      <h3 class="text-lg font-semibold mb-2">Sıralama</h3>
      <select v-model="localModel.sort" class="w-full bg-neutral-800 text-white p-2 rounded">
        <option v-for="s in sorts" :key="s.value" :value="s.value">
          {{ s.label }}
        </option>
      </select>
    </div>

    <!-- Tür -->
    <div>
      <h3 class="text-lg font-semibold mb-2">Türler</h3>
      <ul class="space-y-1 max-h-60 overflow-y-auto">
        <li v-for="g in genres" :key="g.value">
          <label class="inline-flex items-center space-x-2 cursor-pointer hover:text-emerald-500">
            <input type="checkbox" v-model="localGenres" :value="g.value" class="accent-emerald-500" />
            <span>{{ g.label }}</span>
          </label>
        </li>
      </ul>
    </div>

    <!-- Buton -->
    <button
      class="w-full bg-emerald-500 text-black p-2 rounded font-semibold hover:bg-emerald-600 transition"
      @click="applyFilters"
    >
      Uygula
    </button>
  </aside>
</template>

<script setup lang="ts">
import { reactive, ref, defineProps, defineEmits, watch } from 'vue'

const props = defineProps<{
  modelValue: { sort: string; genres?: string[] }
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', val: { sort: string; genres?: string[] }): void
}>()

const localModel = reactive({
  sort: props.modelValue.sort
})
const localGenres = ref<string[]>(props.modelValue.genres || [])

// Sıralama
const sorts = [
  { label: 'Azalan Popülerlik', value: 'popularity.desc' },
  { label: 'Artan Popülerlik', value: 'popularity.asc' },
  { label: 'Azalan Oylama', value: 'vote_average.desc' },
  { label: 'Artan Oylama', value: 'vote_average.asc' },
  { label: 'Yayınlanma Tarihi (yeniden eskiye)', value: 'first_air_date.desc' },
  { label: 'Yayınlanma Tarihi (eskiden yeniye)', value: 'first_air_date.asc' },
  { label: 'Başlık (A-Z)', value: 'name.asc' },
  { label: 'Başlık (Z-A)', value: 'name.desc' }
]

// Türler
const genres = [
  { label: 'Aile', value: '10751' },
  { label: 'Aksiyon & Macera', value: '10759' },
  { label: 'Animasyon', value: '16' },
  { label: 'Belgesel', value: '99' },
  { label: 'Bilim Kurgu & Fantazi', value: '10765' },
  { label: 'Dram', value: '18' },
  { label: 'Gerçeklik', value: '10764' },
  { label: 'Gizem', value: '9648' },
  { label: 'Haber', value: '10763' },
  { label: 'Komedi', value: '35' },
  { label: 'Pembe Dizi', value: '10766' },
  { label: 'Savaş & Politik', value: '10768' },
  { label: 'Suç', value: '80' },
  { label: 'Talk', value: '10767' },
  { label: 'Vahşi Batı', value: '37' },
  { label: 'Çocuklar', value: '10762' }
]

// Kullanıcı seçimlerini ana sayfaya gönder
function applyFilters() {
  emit('update:modelValue', { ...localModel, genres: localGenres.value })
}

// Otomatik model güncellemesi
watch(() => props.modelValue, (newVal) => {
  localModel.sort = newVal.sort
  localGenres.value = newVal.genres || []
}, { deep: true })
</script>

<style scoped>
aside {
  scrollbar-width: thin;
  scrollbar-color: #10b981 transparent;
}

aside ul::-webkit-scrollbar {
  width: 6px;
}

aside ul::-webkit-scrollbar-thumb {
  background-color: #10b981;
  border-radius: 3px;
}

aside ul::-webkit-scrollbar-track {
  background: transparent;
}
</style>
