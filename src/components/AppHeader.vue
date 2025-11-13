<template>
  <header class="portada py-5">
    <div class="portada-bg woman-bg" :class="{ active: store.genero === 'femenino' }"></div>
    <div class="portada-bg man-bg" :class="{ active: store.genero === 'masculino' }"></div>
    <div class="container px-4 px-lg-5 my-5">
      <div class="text-center">
        <h1 class="display-4 fw-bolder text-gray">Jeans a tu estilo</h1>
        <p class="lead fw-normal text-gray mb-0">
          Catálogo para {{ store.genero === 'femenino' ? 'damas' : 'caballeros' }}
        </p>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCatalogoStore } from '@/stores/pantalones'

const store = useCatalogoStore()

// Precargar imágenes para transición suave
onMounted(() => {
  const womanImg = new Image()
  womanImg.src = '/images/sitio/woman.jpg'

  const manImg = new Image()
  manImg.src = '/images/sitio/man.jpg'
})
</script>

<style scoped>
.portada {
  position: relative;
  text-shadow: 0 -100px 0 var(--gray);
  overflow: hidden;
  min-height: 400px;
}

.portada-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  transition: opacity 8s ease-in-out;
  will-change: opacity;
  z-index: 0;
}

.portada-bg.active {
  opacity: 1;
  z-index: 1;
}

.woman-bg {
  background-image: url('/images/sitio/woman.jpg');
}

.man-bg {
  background-image: url('/images/sitio/man.jpg');
}

.portada > .container {
  position: relative;
  z-index: 2;
  text-shadow:
    1px 1px 5px var(--white),
    1px -1px 5px var(--white),
    -1px 1px 5px var(--white),
    -1px -1px 5px var(--white);
}
</style>
