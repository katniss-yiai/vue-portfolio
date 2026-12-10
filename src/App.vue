<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <NavBar />
  <main id="content" tabindex="-1" class="shell"><RouterView /></main>
  <footer class="shell footer">
    <span>© katniss-yiai</span>
    <a href="https://github.com/katniss-yiai">GitHub ↗</a>
  </footer>
</template>
