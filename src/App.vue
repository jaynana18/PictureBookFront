<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <RouterLink class="brand" to="/">亲子双语绘本</RouterLink>
      <nav aria-label="主导航">
        <RouterLink to="/">创作</RouterLink>
        <RouterLink to="/library">我的绘本库</RouterLink>
        <RouterLink to="/settings/profile">设置</RouterLink>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>
