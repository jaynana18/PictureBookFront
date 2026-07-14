<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { BabyProfile } from '../../entities/profile/model'
import { babyProfileRepository } from '../../services/storage/baby-profile-repository'
import { getStoredTheme, saveTheme, themeOptions, type AppTheme } from '../../services/preferences/theme-preference'

const router = useRouter()
const profile = ref<BabyProfile>()
const saving = ref(false)
const saved = ref(false)
const selectedTheme = ref<AppTheme>('dopamine')

onMounted(async () => {
  profile.value = await babyProfileRepository.getDefault()
  selectedTheme.value = getStoredTheme()
})

async function saveProfile() {
  if (!profile.value) return
  saving.value = true
  saved.value = false
  await babyProfileRepository.save(profile.value)
  profile.value = await babyProfileRepository.getDefault()
  saving.value = false
  saved.value = true
}

async function saveAndCreate() {
  await saveProfile()
  await router.push('/create/routine')
}

function chooseTheme(theme: AppTheme) {
  selectedTheme.value = theme
  saveTheme(theme)
}
</script>

<template>
  <section class="narrow-page">
    <div class="eyebrow">SETTINGS</div>
    <h1>设置</h1>
    <p class="intro">先把影响体验的偏好放在本机：宝宝档案负责生成内容，视觉风格负责整个 App 的气质。</p>

    <section class="form-card">
      <div>
        <div class="eyebrow">APP STYLE</div>
        <h2>视觉风格</h2>
        <p class="settings-hint">参考儿童绘本和玩具的高饱和颜色，也保留一个更温柔的莫兰迪选择。</p>
      </div>

      <div class="theme-grid">
        <button
          v-for="theme in themeOptions"
          :key="theme.value"
          class="theme-card"
          :class="{ active: selectedTheme === theme.value }"
          type="button"
          @click="chooseTheme(theme.value)"
        >
          <span class="theme-card-title">{{ theme.label }}</span>
          <span class="theme-card-desc">{{ theme.description }}</span>
          <span class="theme-palette" aria-hidden="true">
            <i v-for="chip in theme.chips" :key="chip" :title="chip"></i>
          </span>
          <span class="theme-card-state">{{ selectedTheme === theme.value ? '正在使用' : '点击切换' }}</span>
        </button>
      </div>
    </section>

    <form v-if="profile" class="form-card" @submit.prevent="saveProfile">
      <div>
        <div class="eyebrow">BABY PROFILE</div>
        <h2>宝宝档案</h2>
        <p class="settings-hint">用来帮助 AI 控制句子长度、语气和英语难度。</p>
      </div>

      <label for="nickname">宝宝昵称（可选）</label>
      <input id="nickname" v-model="profile.nickname" placeholder="例如：小桃子" />

      <label for="ageRange">年龄段</label>
      <select id="ageRange" v-model="profile.ageRange">
        <option>1-2 岁</option>
        <option>2-3 岁</option>
        <option>3-5 岁</option>
        <option>5-7 岁</option>
      </select>

      <label for="englishLevel">英语基础</label>
      <select id="englishLevel" v-model="profile.englishLevel">
        <option>零基础</option>
        <option>听过一些</option>
        <option>能说简单词</option>
      </select>

      <label for="gender">性别</label>
      <select id="gender" v-model="profile.gender">
        <option>不设置</option>
        <option>男孩</option>
        <option>女孩</option>
      </select>

      <p v-if="saved" class="form-success">已保存宝宝档案。</p>

      <div class="form-actions">
        <button class="primary-button" type="submit" :disabled="saving">
          {{ saving ? '正在保存…' : '保存档案' }}
        </button>
        <button class="secondary-button" type="button" :disabled="saving" @click="saveAndCreate">
          保存并去生成
        </button>
      </div>
    </form>
  </section>
</template>
