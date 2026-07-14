<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import type { Work } from '../../entities/work/model'
import { getWorkExpiryText } from '../../entities/work/model'
import { webDeviceService } from '../../services/device/web-device-service'
import { workRepository } from '../../services/storage/work-repository'

const route = useRoute()
const work = ref<Work>()
const loading = ref(true)
const activePage = ref(0)

const page = computed(() => work.value?.pages[activePage.value])

async function speakEnglish(text: string) {
  await webDeviceService.speak(text, { language: 'en-US', rate: 0.9 })
}

async function toggleFavorite() {
  if (!work.value) return
  await workRepository.toggleFavorite(work.value.id)
  work.value = await workRepository.get(work.value.id)
}

onMounted(async () => {
  work.value = await workRepository.get(String(route.params.id))
  if (work.value) {
    await workRepository.markRead(work.value.id)
    work.value = await workRepository.get(work.value.id)
  }
  loading.value = false
})
</script>

<template>
  <section v-if="loading" class="empty-state">正在加载作品…</section>
  <section v-else-if="!work" class="empty-state">
    <h2>没有找到这个作品</h2>
    <RouterLink to="/library">返回绘本库</RouterLink>
  </section>
  <section v-else class="reader-page">
    <header class="reader-header">
      <div>
        <div class="eyebrow">{{ work.type === 'routine' ? 'ROUTINE CARDS' : 'STORY' }}</div>
        <h1>{{ work.title }}</h1>
        <p class="expiry-note reader-expiry">{{ getWorkExpiryText(work) }}</p>
      </div>
      <div class="reader-actions">
        <button class="text-button" type="button" @click="toggleFavorite">
          {{ work.isFavorite ? '取消收藏' : '收藏' }}
        </button>
        <RouterLink class="text-button" to="/library">返回绘本库</RouterLink>
      </div>
    </header>

    <article v-if="page" class="reading-card">
      <div class="reading-illustration">{{ work.type === 'routine' ? '💬' : '📖' }}</div>
      <button
        v-for="sentence in page.sentences"
        :key="sentence.id"
        class="sentence-button"
        type="button"
        @click="speakEnglish(sentence.english)"
      >
        <strong>{{ sentence.english }}</strong>
        <span>{{ sentence.chinese }}</span>
        <small>点击播放英文</small>
      </button>
    </article>

    <footer class="reader-controls">
      <button type="button" :disabled="activePage === 0" @click="activePage--">上一张</button>
      <span>{{ activePage + 1 }} / {{ work.pages.length }}</span>
      <button type="button" :disabled="activePage === work.pages.length - 1" @click="activePage++">下一张</button>
    </footer>
  </section>
</template>
