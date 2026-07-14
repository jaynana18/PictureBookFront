<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { BabyProfile } from '../../entities/profile/model'
import { generateRoutineWork } from '../../services/api/routine-api'
import { babyProfileRepository } from '../../services/storage/baby-profile-repository'
import { workRepository } from '../../services/storage/work-repository'

const router = useRouter()
const scene = ref('宝宝准备刷牙')
const saving = ref(false)
const error = ref('')
const profile = ref<BabyProfile>()

onMounted(async () => {
  profile.value = await babyProfileRepository.getDefault()
})

function estimateCardCount(text: string): number {
  const normalizedText = text.replace(/\s+/g, '')
  const lengthScore = normalizedText.length >= 90 ? 3 : normalizedText.length >= 52 ? 2 : normalizedText.length >= 24 ? 1 : 0
  const sceneScore = ['然后', '接着', '最后', '因为', '但是', '不愿意', '害怕', '哭', '出门', '旅行', '露营', '医院', '洗澡', '睡觉']
    .filter((keyword) => text.includes(keyword)).length
  return Math.min(8, Math.max(4, 4 + lengthScore + Math.min(2, sceneScore)))
}

async function createRoutine() {
  const trimmedScene = scene.value.trim()
  if (!trimmedScene) {
    error.value = '请先描述一个生活场景。'
    return
  }

  saving.value = true
  error.value = ''
  try {
    const cardCount = estimateCardCount(trimmedScene)
    const work = await generateRoutineWork({
      scene: trimmedScene,
      cardCount,
      childAge: profile.value?.ageRange ?? '2-5 岁',
      childProfile: profile.value
        ? {
            nickname: profile.value.nickname,
            ageRange: profile.value.ageRange,
            gender: profile.value.gender,
            englishLevel: profile.value.englishLevel,
          }
        : undefined,
    })
    await workRepository.save(work)
    await router.push(`/works/${work.id}`)
  } catch (caughtError) {
    error.value = caughtError instanceof Error ? caughtError.message : '生成失败，请稍后再试。'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="narrow-page">
    <div class="eyebrow">ROUTINE CARDS</div>
    <h1>创建日常情景卡</h1>
    <p class="intro">输入一个真实生活场景，AI 会根据内容复杂度生成 4-8 张中英文点读卡片，并自动保存到绘本库。</p>

    <div class="profile-summary">
      <span>当前宝宝档案：</span>
      <strong>{{ profile?.nickname || '未设置昵称' }}</strong>
      <span>{{ profile?.ageRange || '2-5 岁' }} · {{ profile?.englishLevel || '零基础' }} · {{ profile?.gender || '不设置' }}</span>
      <RouterLink to="/settings/profile">修改</RouterLink>
    </div>

    <form class="form-card" @submit.prevent="createRoutine">
      <label for="scene">描述生活场景</label>
      <textarea id="scene" v-model="scene" rows="4" placeholder="例如：宝宝不愿意刷牙，我想温柔地引导她"></textarea>
      <p v-if="error" class="form-error">{{ error }}</p>
      <button class="primary-button" type="submit" :disabled="saving">
        {{ saving ? '正在生成…' : '生成并保存卡片' }}
      </button>
    </form>
  </section>
</template>
