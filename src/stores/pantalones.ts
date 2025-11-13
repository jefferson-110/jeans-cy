import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface Jean {
  id: string
  nombre: string
  precio: number
  tallas: string[]
  categoria: string
  tela: string
  imagen: string
  entrega: string
}

export const useCatalogoStore = defineStore('catalogo', () => {
  // Estado
  const genero = ref<'femenino' | 'masculino'>('femenino')
  const jeans = ref<Jean[]>([])
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // Caché para almacenar los datos ya cargados
  const datosCache = ref<{
    femenino?: Jean[]
    masculino?: Jean[]
  }>({})

  // Función para cargar los datos dinámicamente desde JSON
  async function cargarDatosPorGenero(g: 'femenino' | 'masculino', forzarRecarga = false): Promise<Jean[]> {
    // Si ya está en caché y no se fuerza recarga, retornar directamente
    if (datosCache.value[g] && !forzarRecarga) {
      return datosCache.value[g]!
    }

    try {
      isLoading.value = true
      error.value = null

      // Cargar el archivo JSON correspondiente
      const url = g === 'femenino' 
        ? '/data/jeans-dama.json' 
        : '/data/jeans-caballero.json'

      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error(`Error al cargar datos: ${response.statusText}`)
      }

      const datos = await response.json() as Jean[]

      // Guardar en caché y retornar
      datosCache.value[g] = datos
      return datos
    } catch (err) {
      const mensajeError = err instanceof Error ? err.message : 'Error desconocido al cargar datos'
      error.value = mensajeError
      console.error('Error cargando datos:', mensajeError)
      return []
    } finally {
      isLoading.value = false
    }
  }

  // Función para establecer el género y actualizar los jeans
  async function setGenero(nuevoGenero: 'femenino' | 'masculino') {
    genero.value = nuevoGenero
    jeans.value = await cargarDatosPorGenero(nuevoGenero)
  }

  const filtroCategoria = ref<string>('')
  const filtroTalla = ref<string>('')
  const filtroTela = ref<string>('')
  const filtroEntrega = ref<string>('')
  const precioMin = ref<number>()
  const precioMax = ref<number>()

  // Cargar datos iniciales
  cargarDatosPorGenero(genero.value).then(datos => {
    jeans.value = datos
  })

  // Computed - Pantalones filtrados
  const jeansFiltrados = computed(() => {
    return jeans.value.filter((jean) => {
      const cumpleCategoria = !filtroCategoria.value || jean.categoria === filtroCategoria.value
      const cumpleTalla = !filtroTalla.value || jean.tallas.includes(filtroTalla.value)
      const cumpleTela = !filtroTela.value || jean.tela === filtroTela.value
      const cumpleEntrega = !filtroEntrega.value || jean.entrega === filtroEntrega.value
      const cumplePrecioMin = !precioMin.value || jean.precio >= precioMin.value
      const cumplePrecioMax = !precioMax.value || jean.precio <= precioMax.value

      return (
        cumpleCategoria &&
        cumpleTalla &&
        cumpleTela &&
        cumpleEntrega &&
        cumplePrecioMin &&
        cumplePrecioMax
      )
    })
  })

  // Computed - Opciones únicas para los filtros
  const categorias = computed(() => {
    return [...new Set(jeans.value.map((jean) => jean.categoria))].sort()
  })

  const tallas = computed(() => {
    const tallasUnicas = [...new Set(jeans.value.flatMap((jean) => jean.tallas))]
    const todosSonNumeros = tallasUnicas.every(
      (talla) => !isNaN(Number(talla)) && talla.trim() !== '',
    )

    if (todosSonNumeros) return tallasUnicas.sort((a, b) => Number(a) - Number(b))
    return tallasUnicas.sort()
  })

  const telas = computed(() => {
    return [...new Set(jeans.value.map((jean) => jean.tela))].sort()
  })

  const entregas = computed(() => {
    return [...new Set(jeans.value.map((jean) => jean.entrega))].sort()
  })

  // Funciones para actualizar filtros
  function limpiarFiltros() {
    filtroCategoria.value = ''
    filtroTalla.value = ''
    filtroTela.value = ''
    filtroEntrega.value = ''
    precioMin.value = undefined
    precioMax.value = undefined
  }

  // Función para invalidar caché y recargar datos (útil cuando se actualizan los JSON)
  async function recargarDatos(g?: 'femenino' | 'masculino') {
    const generoARecargar = g || genero.value
    // Limpiar caché del género especificado
    if (g) {
      delete datosCache.value[g]
    } else {
      // Si no se especifica, limpiar todo el caché
      datosCache.value = {}
    }
    // Recargar datos
    jeans.value = await cargarDatosPorGenero(generoARecargar, true)
  }

  return {
    genero,
    jeans,
    isLoading,
    error,
    jeansFiltrados,
    categorias,
    tallas,
    telas,
    entregas,
    filtroCategoria,
    filtroTalla,
    filtroTela,
    filtroEntrega,
    precioMin,
    precioMax,
    setGenero,
    limpiarFiltros,
    cargarDatosPorGenero,
    recargarDatos, // Función para invalidar caché y recargar datos
  }
})
