import { createDefaultBabyProfile, defaultBabyProfileId, type BabyProfile, babyProfileSchema } from '../../entities/profile/model'
import { database } from './database'

export const babyProfileRepository = {
  async getDefault(): Promise<BabyProfile> {
    const profile = await database.babyProfiles.get(defaultBabyProfileId)
    return profile ? babyProfileSchema.parse(profile) : createDefaultBabyProfile()
  },

  async save(profile: BabyProfile): Promise<void> {
    const now = new Date().toISOString()
    await database.babyProfiles.put(
      babyProfileSchema.parse({
        ...profile,
        id: defaultBabyProfileId,
        updatedAt: now,
        createdAt: profile.createdAt || now,
      }),
    )
  },
}
