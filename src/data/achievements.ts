export interface AchievementFocus {
  /** CSS object-position inside the frame, so faces (and certificates) stay visible. */
  position: string
  /** Tall photos get a narrower frame, which shows more of their height. */
  portrait?: boolean
}

// Key = the first characters of the file name in src/assets/achievements/.
// New photos fall back to the default below (landscape frame, anchored toward the top where heads usually are).
export const achievementFocus: Record<string, AchievementFocus> = {
  '1d6391dd': { position: '50% 20%' },
  '2b8a91e6': { position: '50% 20%', portrait: true },
  '4c4c0937': { position: '50% 8%' },
  '535dbc36': { position: '50% 80%', portrait: true },
  '6e86cd5d': { position: '50% 55%', portrait: true },
}

const defaultFocus: AchievementFocus = { position: '50% 25%' }

export function focusFor(fileName: string): AchievementFocus {
  const match = Object.keys(achievementFocus).find((prefix) => fileName.startsWith(prefix))
  return match ? achievementFocus[match] : defaultFocus
}
