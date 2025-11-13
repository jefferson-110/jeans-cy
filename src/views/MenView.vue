<template>
  <AppHeader />
  <CatalogView />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import CatalogView from '@/components/CatalogView.vue'
import AppHeader from '@/components/AppHeader.vue'
import { useCatalogoStore } from '@/stores/pantalones'

const store = useCatalogoStore()

onMounted(() => {
  store.setGenero('masculino')
})
</script>

<style scoped></style>
