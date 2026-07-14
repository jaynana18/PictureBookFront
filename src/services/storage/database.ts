import Dexie, { type EntityTable } from 'dexie'
import type { Work } from '../../entities/work/model'
import type { BabyProfile } from '../../entities/profile/model'

export const database = new Dexie('bilingual-family-reader') as Dexie & {
  works: EntityTable<Work, 'id'>
  babyProfiles: EntityTable<BabyProfile, 'id'>
}

database.version(1).stores({
  works: 'id, type, status, createdAt, updatedAt',
})

database.version(2).stores({
  works: 'id, type, status, createdAt, updatedAt',
  babyProfiles: 'id, updatedAt',
})
