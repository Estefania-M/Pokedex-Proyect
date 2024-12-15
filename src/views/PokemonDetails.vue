<template>
  <div class="p-5 ml-5 mr-5 sm:ml-10 sm:mr-10 md:ml-20 md:mr-20">
    <div class="pb-5">
      <!-- Botón de regreso -->
      <button @click="goBack" class="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none
      font-medium rounded-lg text-sm p-3 text-center inline-flex items-center">
        <svg class="rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" fill="none" viewBox="0 0 14 10">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
        </svg>
        &nbsp Back
      </button>
    </div>
    <div class="flex flex-col lg:flex-row lg:items-start gap-8">
      <!-- Skeleton Loader para la imagen -->
      <div
        v-if="loading"
        class="p-8 rounded-lg shadow-lg flex-shrink-0 border-gray-500 border-4 animate-pulse bg-neutral-700 w-full lg:w-1/3"
      >
        <div class="flex items-center space-x-2 justify-between">
          <div class="bg-neutral-800 rounded"></div>
          <div class="flex gap-2">
            <div class="w-10 h-10 bg-neutral-800 rounded"></div>
            <div class="w-10 h-10 bg-neutral-800 rounded"></div>
          </div>
        </div>
        <div class="flex justify-center items-center">
          <div class="w-80 h-80 mt-2 bg-neutral-800 object-contain rounded"></div>
        </div>
      </div>

      <!-- Imagen del Pokémon -->
      <div
        v-else
        :class="getTypeColor(pokemon.types[0])"
        class="p-8 rounded-lg shadow-lg flex-shrink-0 border-gray-500 border-4 w-full lg:w-1/3"
      >
        <div class="flex items-center space-x-2 justify-between">
          <p class="text-left capitalize font-mono font-bold text-black">
            #{{ pokemon.id }}
          </p>
          <div class="flex gap-2">
            <img 
              v-for="(type, index) in pokemon.types" 
              :key="index" 
              :src="getTypeImage(type)" 
              :alt="type" 
              class="w-10 h-10 mt-2"
            />
          </div>
        </div>
        <div class="flex justify-center items-center">
          <img :src="pokemon.image" :alt="pokemon.name" class="w-80 h-80 object-contain"/>
        </div>
      </div>

      <!-- Skeleton Loader para la información del Pokémon -->
      <div v-if="loading" class="flex-1 p-8 w-full lg:w-2/3 rounded-lg shadow-lg border-gray-500 border-4 bg-neutral-700 animate-pulse">
        <div class="flex space-x-2 justify-between">
          <div class="w-4/5">
            <div class="pt-5 pb-7 w-3/5 bg-neutral-800 rounded mb-8"></div>
            <div class="pt-5 pb-7 w-full bg-neutral-800 rounded mb-6"></div>
            <div class="pt-5 pb-7 w-full bg-neutral-800 rounded mb-6"></div>
            <div class="pt-5 pb-7 w-full bg-neutral-800 rounded mb-6"></div>
            <div class="pt-5 pb-7 w-full bg-neutral-800 rounded mb-6"></div>
          </div>
          <div class="flex align-top w-1/5 h-32 bg-neutral-800 rounded mb-6"></div>
        </div>
        
      </div>

      <!-- Información del Pokémon -->
      <div v-else class="flex-1 w-full lg:w-2/3">
        <div class="p-8 pb-6 rounded-lg shadow-lg border-gray-500 border-4 bg-[url('../assets/bg-card.jpg')] bg-cover bg-center">
          <div class="flex space-x-2 justify-between">
            <div class="w-3/5">
              <h1 class="text-2xl font-bold pb-10 uppercase title text-white">{{ pokemon.name }}</h1>
              <hr class="w-full">
              <p class="capitalize pt-5 pb-5"><strong>Number:</strong> {{ pokemon.id }}.</p>
              <hr class="w-full">
              <p class="capitalize pt-5 pb-5"><strong>Type:</strong> {{ types }}.</p>
              <hr class="w-full">
              <p class="capitalize pt-5 pb-5"><strong>Weight:</strong> {{ pokemon.weight }}Kg.</p>
              <hr class="w-full">
              <p class="capitalize pt-5 pb-5"><strong>Height:</strong> {{ pokemon.height }}m.</p>
              <hr class="w-full">
              <p class="capitalize pt-5">
                <strong>Abilities: </strong>
                <span v-for="(ability, index) in abilities" :key="index" class="capitalize">
                  {{ ability }}{{ index < abilities.length - 1 ? ", " : "" }}
                </span> .
              </p>
            </div>
            <div class="flex align-top">
              <img :src="pokemon.gif" :alt="pokemon.gif" class="h-1/5"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";

const route = useRoute();
const router = useRouter();
const pokemon = ref({ types: [] });
const abilities = ref([]);
const types = ref("");
const loading = ref(true);


// Colores por cada tipo de Pokemon
const typeColorMap = {
  fire: 'bg-red-500 bg-gradient-to-r from-red-300 to-red-500',
  water: 'bg-blue-500 bg-gradient-to-r from-blue-300 to-blue-500',
  grass: 'bg-green-500 bg-gradient-to-r from-green-300 to-green-500',
  electric: 'bg-yellow-400 bg-gradient-to-r from-yellow-200 to-yellow-400',
  psychic: 'bg-pink-500 bg-gradient-to-r from-pink-300 to-pink-500',
  ice: 'bg-cyan-300 bg-gradient-to-r from-cyan-300 to-cyan-500',
  dragon: 'bg-indigo-700 bg-gradient-to-r from-indigo-500 to-red-700',
  dark: 'bg-gray-800 bg-gradient-to-r from-gray-600 to-gray-800',
  fairy: 'bg-pink-200 bg-gradient-to-r from-pink-100 to-pink-200',
  normal: 'bg-gray-300 bg-gradient-to-r from-gray-100 to-gray-300',
  fighting: 'bg-orange-600 bg-gradient-to-r from-orange-400 to-orange-600',
  flying: 'bg-indigo-400 bg-gradient-to-r from-indigo-200 to-indigo-400',
  poison: 'bg-purple-500 bg-gradient-to-r from-purple-300 to-purple-500',
  ground: 'bg-yellow-600 bg-gradient-to-r from-yellow-400 to-yellow-600',
  rock: 'bg-yellow-800 bg-gradient-to-r from-yellow-600 to-yellow-800',
  bug: 'bg-lime-500 bg-gradient-to-r from-lime-300 to-lime-500',
  ghost: 'bg-purple-900 bg-gradient-to-r from-purple-700 to-purple-900',
  steel: 'bg-gray-400 bg-gradient-to-r from-gray-200 to-gray-400',
};

// Fetch Pokémon details
const fetchPokemonDetails = async () => {
  const { id } = route.params;
  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
  pokemon.value = {
    id: res.data.id,
    name: res.data.name,
    image: res.data.sprites.other["official-artwork"].front_default,
    gif: res.data.sprites.other["showdown"].front_default,
    weight: res.data.weight / 10,
    height: res.data.height / 10,
    types: res.data.types.map((t) => t.type.name),
  };
  abilities.value = res.data.abilities.map((a) => a.ability.name);
  types.value = pokemon.value.types.join(", ");
};

const getTypeColor = (type) => typeColorMap[type] || 'bg-gray-100';

const getTypeImage = (type) => {
  try {
    return new URL(`../assets/types/${type}.png`, import.meta.url).href;
  } catch (e) {
    return '';
  }
};

const checkAllImagesLoaded = async () => {
  const imageElements = Array.from(document.querySelectorAll("img"));
  await Promise.all(
    imageElements.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) {
            resolve();
          } else {
            img.onload = resolve;
            img.onerror = resolve; 
          }
        })
    )
  );
  setLoaderFalse();
};

const setLoaderFalse = () => {
  loading.value = false;
};

const goBack = () => {
  router.back();
};

onMounted(() => {
  fetchPokemonDetails().then(() => {
    checkAllImagesLoaded();
  });
});

</script>