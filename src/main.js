import { createRouter, createWebHistory } from "vue-router";
import { createApp } from 'vue';
import './assets/base.css'; 
import VueAwesomePaginate from "vue-awesome-paginate";
import "vue-awesome-paginate/dist/style.css";
import PokemonList from "../src/views/PokemonList.vue";
import PokemonDetails from "../src/views/PokemonDetails.vue";
import App from "./App.vue";

const routes = [
  { path: "/", name: "PokemonList", component: PokemonList },
  { path: "/pokemon/:id", name: "Details", component: PokemonDetails },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

const app = createApp(App);
app.use(router);
app.use(VueAwesomePaginate);
app.mount('#app');