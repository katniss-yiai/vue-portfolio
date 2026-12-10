<script setup>
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">{{ profile.role }}</p>
      <h1>你好，我是<br><span>{{ profile.name }}</span></h1>
      <p class="intro">{{ profile.bio }}</p>
      <div class="actions">
        <RouterLink class="button primary" to="/projects">瀏覽作品 <span aria-hidden="true">↗</span></RouterLink>
        <RouterLink class="button secondary" to="/skills">探索技能</RouterLink>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
      <span class="star star-top">✦</span><span class="star star-bottom">✧</span>
      <span class="code-card">&lt;/&gt;</span>
    </div>
  </section>
</template>
