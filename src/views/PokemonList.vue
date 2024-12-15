<template>
  <div class="p-4 ml-5 mr-5 sm:ml-10 sm:mr-10 md:ml-20 md:mr-20">
    <!-- Filtro -->
    <div class="flex flex-col sm:flex-row gap-4 items-center justify-center mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Find your pokemon..."
        class="p-2 rounded text-black bg-white w-full sm:w-auto"
        @keydown.enter="searchPokemon" 
      />
      <div class="flex flex-row gap-4 justify-center w-full sm:w-auto">
        <button @click="searchPokemon" class="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 w-full sm:w-auto text-center inline-flex items-center justify-center">
          Search &nbsp
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"></path>
          </svg>
        </button>
        <button @click="clearSearch" class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700 w-full sm:w-auto text-center inline-flex items-center justify-center">
          Clear Filter &nbsp
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.651 7.65a7.131 7.131 0 0 0-12.68 3.15M18.001 4v4h-4m-7.652 8.35a7.13 7.13 0 0 0 12.68-3.15M6 20v-4h4"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <!-- Skeleton Loader: mientras cargan los datos -->
      <div v-if="loading" class="skeleton-loader-container-grid" v-for="index in pageSize" :key="'skeleton-' + index">
        <div class="skeleton-loader-grid"></div>
      </div>

      <!-- Si no se encuentran Pokémon, mostrar mensaje y gif -->
      <div v-if="filteredPokemon.length === 0 && !loading" class="flex flex-col items-center justify-center col-span-5 mt-6">
        <div class="bg-red-800 text-white rounded-md p-6 w-full max-w-md flex flex-col items-center">
          <p class="text-xl font-bold text-center mb-4">
            No Pokémon found within the first 150.<br />
            Please try again !!!
          </p>
          <img 
            src="https://gifdb.com/images/high/three-psyduck-screaming-in-distress-asz6kt20md0vwu08.webp" 
            alt="Psyduck in distress" 
            class="w-4/5 mt-4 rounded-md"
          />
        </div>
      </div>
      <!-- Grid con imagenes de los Pokemon -->
      <div
        v-for="pokemon in paginatedPokemon"
        :key="pokemon.name"
        @click="viewDetails(pokemon.id)"
        :class="`p-4 rounded shadow hover:cursor-pointer hover:scale-95 border-gray-500 border-4 ${getTypeColor(pokemon.type)}
        hover:border-gray-300 transition-all duration-400 relative overflow-hidden`"
      >
        <div class="flex items-center space-x-2 justify-between">
          <p class="text-left capitalize font-mono font-bold text-black">
            #{{ pokemon.id }}
          </p>
          <img
            :src="getTypeIcon(pokemon.type)"
            :alt="pokemon.type"
            class="w-7 h-7"
          />
        </div>
        <img :src="pokemon.image" :alt="pokemon.name" class="w-full h-40 object-contain" />
        <p class="text-center capitalize font-mono font-bold text-black">{{ pokemon.name }}</p>
      </div>
    </div>
    <div class="py-10 flex justify-center">
      <!-- Pagination -->
      <vue-awesome-paginate
        :total-items="totalItems"
        :items-per-page="pageSize"
        :max-pages-shown="5"
        v-model="currentPage"
        @update:modelValue="updatePage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import axios from "axios";

// Colores por cada tipo de Pokemon
const typeColorMap = {
  fire: 'bg-red-500 bg-gradient-to-r hover:from-red-300 hover:to-red-500 ...',
  water: 'bg-blue-500 bg-gradient-to-r hover:from-blue-300 hover:to-blue-500 ...',
  grass: 'bg-green-500 bg-gradient-to-r hover:from-green-300 hover:to-green-500',
  electric: 'bg-yellow-400 bg-gradient-to-r hover:from-yellow-200 hover:to-yellow-400',
  psychic: 'bg-pink-500 bg-gradient-to-r hover:from-pink-300 hover:to-pink-500',
  ice: 'bg-cyan-300 bg-gradient-to-r hover:from-cyan-300 hover:to-cyan-500',
  dragon: 'bg-indigo-700 bg-gradient-to-r hover:from-indigo-500 hover:to-indigo-700',
  dark: 'bg-gray-800 bg-gradient-to-r hover:from-gray-600 hover:to-gray-800',
  fairy: 'bg-pink-200 bg-gradient-to-r hover:from-pink-100 hover:to-pink-200',
  normal: 'bg-gray-300 bg-gradient-to-r hover:from-gray-100 hover:to-gray-300',
  fighting: 'bg-orange-600 bg-gradient-to-r hover:from-orange-400 hover:to-orange-600',
  flying: 'bg-indigo-400 bg-gradient-to-r hover:from-indigo-200 hover:to-indigo-400',
  poison: 'bg-purple-500 bg-gradient-to-r hover:from-purple-300 hover:to-purple-500',
  ground: 'bg-yellow-600 bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600',
  rock: 'bg-yellow-800 bg-gradient-to-r hover:from-yellow-600 hover:to-yellow-800',
  bug: 'bg-lime-500 bg-gradient-to-r hover:from-lime-300 hover:to-lime-500',
  ghost: 'bg-purple-900 bg-gradient-to-r hover:from-purple-700 hover:to-purple-900',
  steel: 'bg-gray-400 bg-gradient-to-r hover:from-gray-200 hover:to-gray-400',
};

// Definir variables de estado
const searchQuery = ref("");
const allPokemon = ref([]);
const filteredPokemon = ref([]);
const loading = ref(true);
const totalItems = ref(150);
const pageSize = 30;
const route = useRoute();
const router = useRouter();
const currentPage = ref(Number(route.query.page) || 1); 

// Función para obtener Pokémon desde la API
const fetchPokemon = async () => {
  const promises = [];
  for (let i = 1; i <= totalItems.value; i++) {
    promises.push(
      axios.get(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => ({
        id: res.data.id,
        name: res.data.name,
        image: res.data.sprites.other["official-artwork"].front_default,
        type: res.data.types[0].type.name, 
      }))
    );
  }
  allPokemon.value = await Promise.all(promises);
  filteredPokemon.value = [...allPokemon.value];
  loading.value = false;
};

const getTypeColor = (type) => typeColorMap[type] || 'bg-gray-100';

const getTypeIcon = (type) => {
  try {
    return new URL(`../assets/types/${type}.png`, import.meta.url).href;
  } catch {
    return ''; 
  }
};

// Función para aplicar el filtro de búsqueda
const searchPokemon = () => {
  if (!searchQuery.value.trim()) {
    filteredPokemon.value = [...allPokemon.value];
  } else {
    const query = searchQuery.value.toLowerCase(); 
    filteredPokemon.value = allPokemon.value.filter((pokemon) =>
      pokemon.name.toLowerCase().startsWith(query) 
    );
  }
  totalItems.value = filteredPokemon.value.length;
  if (currentPage.value > Math.ceil(totalItems.value / pageSize)) {
    currentPage.value = 1;
  }
};

const clearSearch = () => {
  searchQuery.value = '';
  filteredPokemon.value = [...allPokemon.value]; 
  totalItems.value = allPokemon.value.length;
  currentPage.value = 1; 
  window.history.pushState({}, '', window.location.pathname);
};

// Computed para la paginación de los Pokémon filtrados
const paginatedPokemon = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  const end = start + pageSize;
  return filteredPokemon.value.slice(start, end);
});

// Función para navegar a los detalles del Pokémon
const viewDetails = (id) => {
  window.location.href = `/pokemon/${id}`;
};

// Función para actualizar la página de paginación
const updatePage = (page) => {
  currentPage.value = page;
  router.push({ query: { ...route.query, page } }); 
};

watch(
  () => route.query, 
  (newQuery) => {
    if (newQuery.page) {
      currentPage.value = Number(newQuery.page);
    }
  }
);

// Ejecutar la función de obtener Pokémon al montar el componente
onMounted(fetchPokemon);

</script>