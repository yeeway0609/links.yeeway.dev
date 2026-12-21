import { parse } from 'yaml'
import raw from './profile.yaml?raw'

export interface Link {
  label: string
  url: string
  subtitle?: string
  icon: string
}

export interface Profile {
  name: string
  bio: string
  avatar: string
  contact: {
    firstName: string
    lastName: string
    nickname?: string
    email?: string
    organization?: string
    role?: string
    url?: string
  }
  links: Link[]
}

export const profile = parse(raw) as Profile

// avatar 路徑寫在 YAML 裡，透過 glob 對應到實際圖片，讓 Astro 能最佳化它
const images = import.meta.glob<{ default: ImageMetadata }>('./assets/*.{jpg,jpeg,png,webp}', { eager: true })

export function getAvatar(): ImageMetadata {
  const key = `./${profile.avatar.replace(/^\.\//, '')}`
  const image = images[key]
  if (!image) throw new Error(`profile.yaml: 找不到 avatar 圖片 ${profile.avatar}（要放在 src/assets/）`)
  return image.default
}
