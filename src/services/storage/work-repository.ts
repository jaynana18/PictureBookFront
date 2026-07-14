import type { Work } from '../../entities/work/model'
import { deletedWorkRetentionDays, workSchema } from '../../entities/work/model'
import { database } from './database'

function isExpired(work: Work): boolean {
  return !work.isFavorite && !!work.expiresAt && new Date(work.expiresAt).getTime() <= Date.now()
}

function shouldPermanentlyDelete(work: Work): boolean {
  if (!work.deletedAt) return false
  const deleteAfter = new Date(work.deletedAt)
  deleteAfter.setDate(deleteAfter.getDate() + deletedWorkRetentionDays)
  return deleteAfter.getTime() <= Date.now()
}

async function cleanup(): Promise<void> {
  const works = (await database.works.toArray()).map((work) => workSchema.parse(work))
  const now = new Date().toISOString()

  await Promise.all(
    works.map(async (work) => {
      if (shouldPermanentlyDelete(work)) {
        await database.works.delete(work.id)
        return
      }
      if (isExpired(work) && !work.deletedAt) {
        await database.works.put({ ...work, deletedAt: now, updatedAt: now })
      }
    }),
  )
}

export const workRepository = {
  async list(): Promise<Work[]> {
    await cleanup()
    const works = await database.works.orderBy('updatedAt').reverse().toArray()
    return works
      .map((work) => workSchema.parse(work))
      .filter((work) => !work.deletedAt && !isExpired(work))
  },

  async get(id: string): Promise<Work | undefined> {
    await cleanup()
    const work = await database.works.get(id)
    if (!work) return undefined
    const parsedWork = workSchema.parse(work)
    if (parsedWork.deletedAt || isExpired(parsedWork)) return undefined
    return parsedWork
  },

  async save(work: Work): Promise<void> {
    await database.works.put(workSchema.parse(work))
  },

  async remove(id: string): Promise<void> {
    const work = await this.get(id)
    if (!work) return
    const now = new Date().toISOString()
    await database.works.put({ ...work, deletedAt: now, updatedAt: now })
  },

  async toggleFavorite(id: string): Promise<void> {
    const work = await this.get(id)
    if (!work) return
    const now = new Date().toISOString()
    await database.works.put({
      ...work,
      isFavorite: !work.isFavorite,
      updatedAt: now,
    })
  },

  async markRead(id: string): Promise<void> {
    const work = await this.get(id)
    if (!work) return
    const now = new Date().toISOString()
    await database.works.put({
      ...work,
      lastReadAt: now,
      updatedAt: now,
    })
  },
}
