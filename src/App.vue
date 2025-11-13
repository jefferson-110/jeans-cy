<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-blue">
    <div class="container px-4 px-lg-5">
      <RouterLink class="navbar-brand text-white" to="/">Jeans CY</RouterLink>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
          <li class="nav-item">
            <RouterLink
              class="nav-link text-white"
              :to="{ name: 'women' }"
              active-class="active"
              aria-current="page"
            >
              Damas
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link text-white" :to="{ name: 'men' }">Caballeros</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <RouterView />

  <footer class="py-5 bg-blue">
    <div class="container">
      <div class="d-flex flex-column flex-md-row justify-content-center gap-1 mb-1">
        <a
          href="https://wa.me/573204502324"
          target="_blank"
          rel="noopener"
          class="text-white text-decoration-none d-flex align-items-center justify-content-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="#25D366"
            viewBox="0 0 24 24"
            class="me-2"
          >
            <path
              d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.627 5.373-12 12-12 3.191.001 6.198 1.24 8.477 3.514C22.908 5.384 24 8.29 24 11.217c-.003 6.626-5.373 12-12 12-2.003-.001-3.964-.501-5.743-1.449L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.874-4.425 9.877-9.873.001-2.651-1.033-5.142-2.902-7.01C16.16 3.03 13.693 2.003 11.006 2 5.561 2.003 1.135 6.429 1.132 11.876c-.001 2.225.794 4.41 2.26 6.162l.148.18-1.01 3.687 3.686-1.009.18.148zm11.387-5.464c-.074-.123-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.768.967-.941 1.166-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.494.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.203-.242-.579-.487-.499-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.361.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413z"
            />
          </svg>
          +57 320 450 2324
        </a>
        <a
          href="https://wa.me/573223445387"
          target="_blank"
          rel="noopener"
          class="text-white text-decoration-none d-flex align-items-center justify-content-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="#25D366"
            viewBox="0 0 24 24"
            class="me-2"
          >
            <path
              d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.627 5.373-12 12-12 3.191.001 6.198 1.24 8.477 3.514C22.908 5.384 24 8.29 24 11.217c-.003 6.626-5.373 12-12 12-2.003-.001-3.964-.501-5.743-1.449L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.874-4.425 9.877-9.873.001-2.651-1.033-5.142-2.902-7.01C16.16 3.03 13.693 2.003 11.006 2 5.561 2.003 1.135 6.429 1.132 11.876c-.001 2.225.794 4.41 2.26 6.162l.148.18-1.01 3.687 3.686-1.009.18.148zm11.387-5.464c-.074-.123-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.768.967-.941 1.166-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.494.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.203-.242-.579-.487-.499-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.361.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413z"
            />
          </svg>
          +57 322 344 5387
        </a>
      </div>
      <p class="m-0 text-center">Copyright &copy; Jeans CY 2025</p>
      <p class="m-0 text-center">Todos los derechos reservados</p>
    </div>
  </footer>
</template>

<style scoped></style>
