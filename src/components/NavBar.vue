<script setup>
function skipToContent() { document.getElementById("content").focus() }
const links = [
  { to: '/', label: '首頁' },
  { to: '/skills', label: '技能' },
  { to: '/projects', label: '作品' },
]
</script>

<template>
  <a class="skip" href="#content" @click.prevent="skipToContent">跳到主要內容</a>
  <header class="site-header">
    <nav class="shell nav" aria-label="主要導覽">
      <RouterLink class="brand" to="/"><span aria-hidden="true">✦</span> katniss-yiai</RouterLink>
      <div class="nav-links">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </div>
    </nav>
  </header>
</template>
