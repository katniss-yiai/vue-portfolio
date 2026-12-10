<script setup>
import { useRouter } from 'vue-router'
import ProfileCard from '../components/ProfileCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { profile, projects } from '../data.js'

const featuredProjects = projects.slice(0, 3)
const router = useRouter()
function openProject(id) {
  router.push({ name: 'project-detail', params: { id } })
}
</script>

<template>
  <ProfileCard :profile="profile" />
  <section class="featured" aria-labelledby="featured-title">
    <div class="section-heading">
      <h2 id="featured-title">精選作品</h2>
      <RouterLink class="text-button" to="/projects">全部作品 ↗</RouterLink>
    </div>
    <div class="card-grid">
      <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" @view-detail="openProject" />
    </div>
  </section>
</template>
