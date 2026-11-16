import { describe, expect, it } from 'vitest'
import { HOME_PRESETS } from '../src/shared/home-presets'

describe('Virello Home screen presets', () => {
  it('offers no more than ten distinct choices', () => {
    expect(HOME_PRESETS).toHaveLength(10)
    expect(new Set(HOME_PRESETS.map((preset) => preset.id)).size).toBe(10)
    expect(new Set(HOME_PRESETS.map((preset) => preset.name)).size).toBe(10)
  })

  it('leaves installed apps, wallpaper, security and remote assignments untouched', () => {
    const protectedKeys = new Set([
      'rows', 'folders', 'order', 'hidden', 'wallpaper_from', 'wallpaper_dim', 'background', 'lock_on', 'lock_apps',
      'lock_system', 'lock_for', 'lock_show', 'buttons', 'buttons_on', 'stock_redirect'
    ])
    for (const preset of HOME_PRESETS) {
      expect(Object.keys(preset.settings).some((key) => protectedKeys.has(key))).toBe(false)
      expect(preset.settings.layout).toMatch(/^(shelf|split|rail)$/)
      expect(preset.settings.sections?.length).toBeGreaterThan(0)
    }
  })
})
