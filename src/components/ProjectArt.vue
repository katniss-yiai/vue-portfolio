<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <div class="project-art" :class="project.theme" aria-hidden="true">
    <div class="art-layout" :class="project.id">
      <span v-for="(tile, index) in project.art" :key="index">{{ tile }}</span>
    </div>
  </div>
</template>
