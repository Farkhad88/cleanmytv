import type { HomeConfig } from './api'

export interface HomePreset {
  id: string
  name: string
  description: string
  accent: string
  settings: Partial<HomeConfig>
}

/** Ten reversible starting points. They only change presentation settings, never apps, wallpaper, or remote mappings. */
export const HOME_PRESETS: readonly HomePreset[] = [
  {
    id: 'horizon', name: 'Horizon', description: 'Open shelf with a calm, spacious top bar.', accent: '#73C8B4',
    settings: { layout: 'shelf', sections: ['nowplaying', 'dock', 'rows', 'grid'], top_space: 30, clock: 'time_date', show_names: true, focus: 'lift', accent: '#73C8B4' }
  },
  {
    id: 'cinema', name: 'Cinema', description: 'A split view that puts your watchlist up front.', accent: '#D6A66D',
    settings: { layout: 'split', sections: ['recent', 'nowplaying', 'dock', 'rows', 'grid'], clock: 'time', show_names: true, focus: 'glow', accent: '#D6A66D' }
  },
  {
    id: 'focus-rail', name: 'Focus Rail', description: 'Compact navigation with apps in a wide canvas.', accent: '#78A9FF',
    settings: { layout: 'rail', sections: ['dock', 'recent', 'grid'], quick: ['inputs', 'wifi', 'settings'], clock: 'time_date', show_names: true, focus: 'outline', accent: '#78A9FF', columns: 6 }
  },
  {
    id: 'minimal', name: 'Minimal', description: 'A quiet screen with just the apps you need.', accent: '#D3D7D8',
    settings: { layout: 'shelf', sections: ['dock', 'grid'], quick: ['settings', 'wifi'], top_space: 8, clock: 'off', show_names: false, focus: 'none', accent: '#D3D7D8' }
  },
  {
    id: 'watch-next', name: 'Watch Next', description: 'Recently used and now-playing sections lead.', accent: '#F28C73',
    settings: { layout: 'shelf', sections: ['recent', 'nowplaying', 'dock', 'grid'], top_space: 18, clock: 'time', show_names: true, name_focus: true, focus: 'lift', accent: '#F28C73' }
  },
  {
    id: 'music-flow', name: 'Music Flow', description: 'A media-first layout with a flowing audio visualiser.', accent: '#B38CFF',
    settings: { layout: 'split', sections: ['nowplaying', 'dock', 'rows', 'grid'], clock: 'time_date', show_names: true, focus: 'glow', accent: '#B38CFF', visualiser: true, viz_style: 'wave', viz_colour: 'accent' }
  },
  {
    id: 'family', name: 'Family Hub', description: 'Readable names and a balanced mix of apps and rows.', accent: '#F0BE65',
    settings: { layout: 'shelf', sections: ['dock', 'rows', 'folders', 'grid'], top_space: 14, clock: 'time_date', show_names: true, name_focus: false, focus: 'outline', accent: '#F0BE65', columns: 5 }
  },
  {
    id: 'night', name: 'Night Mode', description: 'A subdued, media-first layout with a low-distraction focus.', accent: '#8B9AFF',
    settings: { layout: 'shelf', sections: ['nowplaying', 'dock', 'recent', 'grid'], top_space: 20, clock: 'time', show_names: true, focus: 'glow', accent: '#8B9AFF' }
  },
  {
    id: 'gallery', name: 'Gallery', description: 'Wallpaper-led shelf with a clock for the idle screen.', accent: '#83C7E8',
    settings: { layout: 'shelf', sections: ['dock', 'rows', 'grid'], top_space: 36, clock: 'time_date', show_names: true, focus: 'lift', accent: '#83C7E8', idle_minutes: 5, idle_style: 'photos' }
  },
  {
    id: 'arcade', name: 'Arcade', description: 'A vivid rail with compact, rounded app tiles.', accent: '#F06FC6',
    settings: { layout: 'rail', sections: ['dock', 'recent', 'grid'], clock: 'time', show_names: true, focus: 'glow', accent: '#F06FC6', icon_style: 'colour', tile_shape: 'round', columns: 7 }
  }
]
