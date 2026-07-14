import type { Work } from '../../entities/work/model'
import { createWorkExpiryDate } from '../../entities/work/model'
import type { BabyProfile } from '../../entities/profile/model'

type GenerateRoutineResponse = {
  title: string
  pages: Array<{
    sentences: Array<{
      english: string
      chinese: string
      speaker?: 'narrator' | 'parent' | 'child'
    }>
  }>
}

type GenerateRoutineParams = {
  scene: string
  cardCount?: number
  childAge?: string
  childProfile?: Pick<BabyProfile, 'nickname' | 'ageRange' | 'gender' | 'englishLevel'>
}

export async function generateRoutineWork(params: GenerateRoutineParams): Promise<Work> {
  const response = await fetch('/api/routines/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => undefined)
    throw new Error(errorBody?.message ?? '生成失败，请稍后再试。')
  }

  const data = (await response.json()) as GenerateRoutineResponse
  const now = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    type: 'routine',
    title: data.title || params.scene,
    status: 'completed',
    isFavorite: false,
    expiresAt: createWorkExpiryDate(),
    createdAt: now,
    updatedAt: now,
    pages: data.pages.map((page) => ({
      id: crypto.randomUUID(),
      sentences: page.sentences.map((sentence) => ({
        id: crypto.randomUUID(),
        english: sentence.english,
        chinese: sentence.chinese,
        speaker: sentence.speaker ?? 'parent',
      })),
    })),
  }
}
