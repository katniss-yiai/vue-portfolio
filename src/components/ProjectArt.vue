<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <div v-if="project.image" class="project-art image-art">
    <img :src="project.image" :alt="project.imageAlt">
  </div>
  <div v-else class="project-art" :class="project.theme" aria-hidden="true">
    <div class="art-layout" :class="project.id">
      <span v-for="(tile, index) in project.art" :key="index">{{ tile }}</span>
    </div>
  </div>
</template>
