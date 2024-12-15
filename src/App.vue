<template>
  <header class="bg-red-800 text-white">
    <div class="flex flex-col lg:flex-row ml-20 mr-20 p-4 justify-between items-center">
      <img @click="backHome" alt="Pokedex Logo" class="w-52 h-30 custom-cursor" src="./assets/logo.svg"/>
      <p class="text-2xl font-bold text-center mt-4 sm:text-3xl lg:text-4xl capitalize slogan">
        catch 'em if you can!
      </p>
    </div>
  </header>

  <main class="p-4">
    <router-view/>
  </main>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const backHome = () => {
  router.push("/");
};

</script>