<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section>
    <div class="eyebrow">CREATE TOGETHER</div>
    <h1>把日常，变成宝宝的双语故事</h1>
    <p class="intro">上传家庭照片编绘本，或根据吃饭、洗漱、睡觉等场景生成可点读的亲子对话卡。</p>

    <div class="mode-grid">
      <article class="mode-card">
        <div class="mode-icon">🖼️</div>
        <h2>看图编绘本</h2>
        <p>选择照片，生成适龄的中英文绘本，并支持逐句点读。</p>
        <button class="primary-button" type="button" disabled title="下一阶段实现照片绘本生成">下一阶段开放</button>
      </article>

      <article class="mode-card">
        <div class="mode-icon">💬</div>
        <h2>日常情景卡</h2>
        <p>描述一个生活场景，获得家长和宝宝都能使用的简短对话。</p>
        <RouterLink class="primary-button" to="/create/routine">选择场景</RouterLink>
      </article>

      <article class="mode-card">
        <div class="mode-icon">👶</div>
        <h2>宝宝档案</h2>
        <p>设置年龄段和英语基础，让生成的句子更贴合你家宝宝。</p>
        <RouterLink class="primary-button" to="/settings/profile">去设置</RouterLink>
      </article>
    </div>
  </section>
</template>
