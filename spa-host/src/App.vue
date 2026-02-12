<script setup lang="ts">
import NavBar from './components/NavBar.vue';

</script>

<template>
  <NavBar />
  <div class="container mt-4">
    <router-view />
    <div id="microfrontend-container" class="container mt-4"></div>
  </div>
</template>

<style scoped></style>
