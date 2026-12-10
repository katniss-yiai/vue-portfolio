<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProjectDetail from '../components/ProjectDetail.vue'
import { projects } from '../data.js'

const route = useRoute()
const project = computed(() => projects.find(item => item.id === route.params.id))
</script>

<template>
  <RouterLink class="back-link" to="/projects">← 回作品列表</RouterLink>
  <ProjectDetail v-if="project" :project="project" />
  <section v-else class="page-heading">
    <h1>找不到這件作品</h1>
    <p>你可以回到作品列表選擇其他作品。</p>
  </section>
</template>
