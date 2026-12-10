<script setup>
import ProjectArt from './ProjectArt.vue'

defineProps({
  project: { type: Object, required: true },
  saved: Boolean,
  showSave: Boolean,
})
const emit = defineEmits(['view-detail', 'toggle-save'])
</script>

<template>
  <article class="project-card">
    <ProjectArt :project="project" />
    <div class="project-copy">
      <p class="category">{{ project.category }}</p>
      <h3>{{ project.title }}</h3>
      <p>{{ project.summary }}</p>
      <div class="project-actions">
        <button class="text-button" @click="emit('view-detail', project.id)">查看作品 <span aria-hidden="true">↗</span></button>
        <button v-if="showSave" class="save-button" :aria-pressed="saved"
          :aria-label="`收藏${project.title}`" @click="emit('toggle-save', project.id)">
          <span aria-hidden="true">{{ saved ? '♥' : '♡' }}</span>
        </button>
      </div>
    </div>
  </article>
</template>
