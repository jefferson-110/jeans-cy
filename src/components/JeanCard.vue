<template>
  <div class="pantalon-card">
    <div class="pantalon-imagen">
      <img :src="jean.imagen" :alt="jean.nombre" />
    </div>
    <div class="pantalon-info">
      <h3>{{ jean.nombre }}</h3>
      <p class="referencia">Ref: {{ jean.id }}</p>
      <div class="pantalon-details">
        <span class="badge categoria">{{ jean.categoria }}</span>
        <span class="badge tela">{{ jean.tela }}</span>
        <span class="badge talla"
          >Tallas:
          <span v-for="(talla, index) in jean.tallas" :key="talla"
            >{{ talla }}{{ index === jean.tallas.length - 1 ? '' : ', ' }}</span
          ></span
        >
        <span class="badge entrega">Entrega: {{ jean.entrega }}</span>
      </div>
      <p class="precio">${{ jean.precio.toFixed(2) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Jean } from '@/stores/pantalones'

defineProps<{
  jean: Jean
}>()
</script>

<style scoped>
.pantalon-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}

.pantalon-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.pantalon-imagen {
  width: 100%;
  height: 300px;
  overflow: hidden;
  background: #f0f0f0;
}

.pantalon-imagen img {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.pantalon-info {
  padding: 1.5rem;
}

.pantalon-info h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.25rem;
}

.referencia {
  margin: 0 0 0.75rem 0;
  color: #6c757d;
  font-size: 0.85rem;
  font-weight: 500;
}

.pantalon-details {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.badge.categoria {
  background: #e3f2fd;
  color: #1976d2;
}

.badge.talla {
  background: #f3e5f5;
  color: #7b1fa2;
}

.badge.tela {
  background: #fff3e0;
  color: #e65100;
}

.badge.entrega {
  background: #f5ebe8;
  color: var(--orange);
}

.precio {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--green);
  margin: 0;
}
</style>
