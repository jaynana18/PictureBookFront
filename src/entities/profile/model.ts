import { z } from 'zod'

export const defaultBabyProfileId = 'default'

export const babyProfileSchema = z.object({
  id: z.string(),
  nickname: z.string().default(''),
  ageRange: z.string().default('2-5 岁'),
  gender: z.enum(['不设置', '男孩', '女孩']).default('不设置'),
  englishLevel: z.enum(['零基础', '听过一些', '能说简单词']).default('零基础'),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type BabyProfile = z.infer<typeof babyProfileSchema>

export function createDefaultBabyProfile(): BabyProfile {
  const now = new Date().toISOString()
  return {
    id: defaultBabyProfileId,
    nickname: '',
    ageRange: '2-5 岁',
    gender: '不设置',
    englishLevel: '零基础',
    createdAt: now,
    updatedAt: now,
  }
}
