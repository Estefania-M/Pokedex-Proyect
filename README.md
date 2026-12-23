# Pokédex

Una aplicación web para explorar los **primeros 150 Pokémon**, desde Bulbasaur hasta Mewtwo. Puedes buscar por nombre y abrir una tarjeta para conocer los tipos, las habilidades, el peso y la altura de cada Pokémon.

**Vue 3 · JavaScript · Tailwind CSS · Vue Router · Axios · Vite**

![Catálogo de la Pokédex con las primeras diez tarjetas y sus iconos de tipo](docs/img/catalogo.png)

## Del catálogo a la ficha

El catálogo muestra **30 Pokémon por página**. Cada tarjeta incluye el número, la ilustración y un ícono que identifica el tipo principal. El color de fondo también cambia según el tipo.

### Buscar por nombre

Escribe `char` y presiona **Enter** o **Search**. Aparecerán Charmander, Charmeleon y Charizard. La búsqueda reconoce el inicio del nombre sin distinguir mayúsculas de minúsculas. Para volver a la primera página del catálogo, selecciona **Clear Filter**.

![Búsqueda de char con tres resultados en el catálogo](docs/img/busqueda.png)

### Abrir una ficha

Al seleccionar a Charizard puedes ver sus dos tipos, fuego y volador, junto con sus habilidades y medidas. La ficha incluye una ilustración y un sprite animado. Usa **Back** para volver al listado.

![Ficha de Charizard con sus tipos, peso, altura y habilidades](docs/img/detalle.png)

### Vista móvil

En pantallas pequeñas, las tarjetas se ordenan en una columna y los datos de la ficha aparecen debajo de la ilustración.

<p align="center">
  <a href="docs/img/busqueda-movil.png"><img src="docs/img/busqueda-movil.png" width="32%" alt="Resultados de la búsqueda en una pantalla de celular"></a>
  <a href="docs/img/detalle-movil.png"><img src="docs/img/detalle-movil.png" width="32%" alt="Ficha completa de Charizard en una pantalla de celular"></a>
</p>

## Cómo funciona

- [PokemonList.vue](src/views/PokemonList.vue) consulta los primeros 150 Pokémon en [PokéAPI](https://pokeapi.co/) con Axios. Una vez cargados los datos, la búsqueda y la paginación se resuelven en el navegador.
- [PokemonDetails.vue](src/views/PokemonDetails.vue) consulta el Pokémon seleccionado por su identificador y convierte el peso a kilogramos y la altura a metros.
- [Vue Router](src/main.js) gestiona el catálogo y las fichas individuales. Por ejemplo, `/pokemon/6` abre la ficha de Charizard.

## Ejecución local

Necesitas Git, Node.js y npm. La aplicación requiere conexión a internet para consultar PokéAPI y cargar las imágenes.

```bash
git clone https://github.com/Estefania-M/Pokedex-Proyect.git
cd Pokedex-Proyect
npm ci
npm run dev
```

Abre la dirección que muestra Vite en la terminal. Para probar la versión de producción, ejecuta `npm run build` y luego `npm run preview`.

## Lo que aprendí

Desarrollé este proyecto en 2024, cuando aún estaba aprendiendo sobre desarrollo web y dando mis primeros pasos con Vue 3 y la Composition API. Aprendí a separar los datos del catálogo de los resultados de búsqueda y a calcular qué tarjetas mostrar en cada página. Con Tailwind CSS adapté la cuadrícula al ancho de la pantalla y combiné colores e íconos para distinguir los tipos de Pokémon.

Al revisar este proyecto con los conocimientos y la experiencia que tengo actualmente, reconozco que aún hay varios aspectos que podría mejorar. Hoy tomaría decisiones diferentes tanto en la estructura y organización del código como en el diseño de la interfaz y la experiencia de usuario.

Sin embargo, quise conservar esta versión como parte de mi portafolio, ya que refleja una etapa importante de mi aprendizaje y me permite ver cuánto he avanzado como desarrolladora desde entonces. 🌱

Las ilustraciones y los sprites provienen de [PokéAPI Sprites](https://github.com/PokeAPI/sprites).