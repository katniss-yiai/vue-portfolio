<script setup>
import SkillCard from '../components/SkillCard.vue'
import { skills } from '../data.js'
</script>

<template>
  <section>
    <header class="page-heading"><h1>我的技能</h1><p>我用這些工具製作網頁與練習互動。</p></header>
    <div class="card-grid">
      <SkillCard v-for="skill in skills" :key="skill.name" :skill="skill" />
    </div>
  </section>
</template>
