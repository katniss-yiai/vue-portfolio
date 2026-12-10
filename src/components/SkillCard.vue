<script setup>
defineProps({ skill: { type: Object, required: true } })
</script>

<template>
  <article class="skill-card">
    <span class="skill-mark" :class="skill.theme" aria-hidden="true">{{ skill.mark }}</span>
    <h2>{{ skill.name }}</h2>
    <p>{{ skill.detail }}</p>
  </article>
</template>
