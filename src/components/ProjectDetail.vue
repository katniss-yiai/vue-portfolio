<script setup>
import ProjectArt from './ProjectArt.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article>
    <header class="page-heading">
      <p class="category">{{ project.category }}</p>
      <h1>{{ project.title }}</h1>
      <p>{{ project.summary }}</p>
    </header>
    <div class="detail-grid">
      <ProjectArt :project="project" />
      <section class="detail-copy">
        <h2>作品介紹</h2>
        <p>{{ project.description }}</p>
        <h2>使用技術</h2>
        <ul class="tags"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
        <a v-if="project.demo" class="button primary demo-button" :href="project.demo">開啟作品 <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  </article>
</template>
