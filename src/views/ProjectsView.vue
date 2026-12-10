<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data.js'

const router = useRouter()
const storageKey = 'katniss-portfolio-favorites'
function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? projects.map(project => project.id).filter(id => saved.includes(id)) : []
  } catch {
    return []
  }
}

const favorites = ref(readFavorites())
function openProject(id) {
  router.push({ name: 'project-detail', params: { id } })
}
function toggleFavorite(id) {
  favorites.value = favorites.value.includes(id)
    ? favorites.value.filter(savedId => savedId !== id)
    : [...favorites.value, id]
  try {
    localStorage.setItem(storageKey, JSON.stringify(favorites.value))
  } catch {
    // 瀏覽器限制儲存時，仍可在此頁面操作收藏。
  }
}
</script>

<template>
  <section>
    <header class="page-heading">
      <h1>我的作品</h1>
      <p>收錄互動遊戲、Vue 元件練習、插畫與平面設計。</p>
    </header>
    <p class="favorite-count" aria-live="polite">♥ 已收藏 {{ favorites.length }} 件</p>
    <div class="card-grid">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project"
        :saved="favorites.includes(project.id)" show-save
        @view-detail="openProject" @toggle-save="toggleFavorite" />
    </div>
  </section>
</template>
