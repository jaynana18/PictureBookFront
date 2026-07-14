import { z } from 'zod'

export const sentenceSchema = z.object({
  id: z.string(),
  english: z.string().min(1),
  chinese: z.string().min(1),
  speaker: z.enum(['narrator', 'parent', 'child']).default('narrator'),
  audioPath: z.string().optional(),
})

export const pageSchema = z.object({
  id: z.string(),
  imagePath: z.string().optional(),
  sentences: z.array(sentenceSchema).min(1),
})

export const workSchema = z.object({
  id: z.string(),
  type: z.enum(['story', 'routine']),
  title: z.string().min(1),
  coverPath: z.string().optional(),
  status: z.enum(['draft', 'generating', 'completed', 'failed']),
  isFavorite: z.boolean().default(false),
  expiresAt: z.string().optional(),
  deletedAt: z.string().optional(),
  lastReadAt: z.string().optional(),
  pages: z.array(pageSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type Work = z.infer<typeof workSchema>

export const defaultWorkRetentionDays = 7
export const deletedWorkRetentionDays = 7

export function createWorkExpiryDate(days = defaultWorkRetentionDays): string {
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + days)
  return expiresAt.toISOString()
}

export function getWorkDaysLeft(work: Pick<Work, 'isFavorite' | 'expiresAt'>): number | undefined {
  if (work.isFavorite || !work.expiresAt) return undefined
  const msLeft = new Date(work.expiresAt).getTime() - Date.now()
  return Math.max(0, Math.ceil(msLeft / 86_400_000))
}

export function getWorkExpiryText(work: Pick<Work, 'isFavorite' | 'expiresAt'>): string {
  if (work.isFavorite) return '已收藏 · 永久保存'
  const daysLeft = getWorkDaysLeft(work)
  if (daysLeft === undefined) return '默认保存 7 天'
  if (daysLeft <= 0) return '今天就要收进回忆盒啦'
  if (daysLeft === 1) return '还有 1 天就要收进回忆盒啦'
  if (daysLeft <= 2) return `还有 ${daysLeft} 天就要收进回忆盒啦`
  return `还会保存 ${daysLeft} 天`
}
