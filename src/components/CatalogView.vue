<template>
  <div class="catalogo">
    <div class="pantalones-container">
      <!-- Filtros -->
      <div class="bg-light p-4 rounded mb-4">
        <h2 class="mt-0 mb-3">Filtros</h2>
        <div class="row justify-content-center g-3">
          <!-- Filtro por Categoría -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column">
            <label for="categoria" class="mb-2 fw-semibold">Categoría:</label>
            <select class="form-select" id="categoria" v-model="store.filtroCategoria">
              <option value="">Todas</option>
              <option v-for="cat in store.categorias" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>

          <!-- Filtro por Talla -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column">
            <label for="talla" class="mb-2 fw-semibold">Talla:</label>
            <select class="form-select" id="talla" v-model="store.filtroTalla">
              <option value="">Todas</option>
              <option v-for="talla in store.tallas" :key="talla" :value="talla">
                {{ talla }}
              </option>
            </select>
          </div>

          <!-- Filtro por Tela -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column">
            <label for="tela" class="mb-2 fw-semibold">Tela:</label>
            <select class="form-select" id="tela" v-model="store.filtroTela">
              <option value="">Todas</option>
              <option v-for="tela in store.telas" :key="tela" :value="tela">
                {{ tela }}
              </option>
            </select>
          </div>

          <!-- Filtro por Precio -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column">
            <label class="mb-2 fw-semibold"
              >Precio:
              {{
                store.precioMin && store.precioMax
                  ? '$' + store.precioMin + ' -$' + store.precioMax
                  : store.precioMin
                    ? 'Min $' + store.precioMin
                    : store.precioMax
                      ? 'Max $' + store.precioMax
                      : ''
              }}</label
            >
            <div class="d-flex gap-2 align-items-center">
              <input
                class="form-control flex-fill"
                type="number"
                v-model.number="store.precioMin"
                min="0"
                placeholder="Mín"
              />
              <span>-</span>
              <input
                class="form-control flex-fill"
                type="number"
                v-model.number="store.precioMax"
                min="0"
                placeholder="Máx"
              />
            </div>
          </div>

          <!-- Filtro por Entrega -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column">
            <label for="entrega" class="mb-2 fw-semibold">Entrega:</label>
            <select class="form-select" id="entrega" v-model="store.filtroEntrega">
              <option value="">Todas</option>
              <option v-for="entrega in store.entregas" :key="entrega" :value="entrega">
                {{ entrega }}
              </option>
            </select>
          </div>

          <!-- Botón limpiar filtros -->
          <div class="col-12 col-md-6 col-lg-3 d-flex flex-column justify-content-end">
            <button @click="store.limpiarFiltros()" class="btn bg-blue btn-limpiar">
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>

      <!-- Contador de resultados -->
      <div class="mb-4 text-muted fst-italic">
        <p class="mb-0">
          Mostrando {{ store.jeansFiltrados.length }} de {{ store.jeans.length }} pantalones
        </p>
      </div>

      <!-- Lista de Pantalones -->
      <div class="row g-4" v-if="store.jeansFiltrados.length > 0">
        <div
          class="col-12 col-sm-6 col-md-4 col-lg-3"
          v-for="jean in store.jeansFiltrados"
          :key="jean.id"
        >
          <JeanCard :jean="jean" />
        </div>
      </div>

      <!-- Mensaje cuando no hay resultados -->
      <div v-else class="text-center p-5 text-muted">
        <p class="mb-0">No se encontraron pantalones con los filtros seleccionados.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCatalogoStore } from '@/stores/pantalones'
import JeanCard from '@/components/JeanCard.vue'
const store = useCatalogoStore()
</script>

<style scoped>
.catalogo {
  min-height: 100vh;
  padding: 1rem 0;
}

.pantalones-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.btn-limpiar {
  font-weight: 500;
}

.btn-limpiar:hover {
  background-color: var(--blue);
  color: var(--white);
  transform: scale(1.05);
}
</style>
