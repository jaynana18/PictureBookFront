<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { Work } from '../../entities/work/model'
import { getWorkExpiryText } from '../../entities/work/model'
import { workRepository } from '../../services/storage/work-repository'

const works = ref<Work[]>([])
const loading = ref(true)

async function refresh() {
  loading.value = true
  works.value = await workRepository.list()
  loading.value = false
}

async function removeWork(work: Work) {
  if (!window.confirm(`确定删除“${work.title}”吗？删除后会先从绘本库隐藏。`)) return
  await workRepository.remove(work.id)
  await refresh()
}

async function toggleFavorite(work: Work) {
  await workRepository.toggleFavorite(work.id)
  await refresh()
}

onMounted(refresh)
</script>

<template>
  <section>
    <header class="page-heading">
      <div class="eyebrow">MY LIBRARY</div>
      <h1>我的绘本库</h1>
    </header>
    <div v-if="loading" class="empty-state">正在读取本地绘本库…</div>
    <div v-else-if="works.length === 0" class="empty-state">
      <h2>还没有保存的作品</h2>
      <p>完成第一个绘本或情景卡后，它会出现在这里。</p>
      <RouterLink class="primary-button inline-action" to="/create/routine">创建第一组情景卡</RouterLink>
    </div>
    <div v-else class="library-grid">
      <article v-for="work in works" :key="work.id" class="library-card">
        <RouterLink class="library-card-link" :to="`/works/${work.id}`">
          <div class="library-cover">{{ work.type === 'routine' ? '💬' : '📖' }}</div>
          <div>
            <span class="work-type">{{ work.type === 'routine' ? '日常情景卡' : '照片绘本' }}</span>
            <h2>{{ work.title }}</h2>
            <p>{{ work.pages.length }} 张卡片 · {{ new Date(work.updatedAt).toLocaleDateString() }}</p>
            <p class="expiry-note">{{ getWorkExpiryText(work) }}</p>
          </div>
        </RouterLink>
        <button class="text-button" type="button" @click="toggleFavorite(work)">
          {{ work.isFavorite ? '取消收藏' : '收藏' }}
        </button>
        <button class="text-button danger" type="button" @click="removeWork(work)">删除</button>
      </article>
    </div>
  </section>
</template>
