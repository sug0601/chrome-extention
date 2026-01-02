export const KLIPY_API_KEY = process.env.PLASMO_PUBLIC_KLIPY_API_KEY

export const CATEGORIES = [
  { label: "ランダム", value: "" },
  { label: "自然", value: "nature" },
  { label: "動物", value: "animal" },
  { label: "食べ物", value: "food" },
  { label: "都市", value: "city" },
  { label: "テクノロジー", value: "technology" },
  { label: "人物", value: "people" },
  { label: "抽象", value: "abstract" },
  { label: "ビジネス", value: "business" },
  { label: "スポーツ", value: "sports" },
] as const

export const SIZE_PRESETS = [
  { label: "128x128 (Slack)", width: 128, height: 128 },
  { label: "256x256", width: 256, height: 256 },
  { label: "512x512", width: 512, height: 512 },
  { label: "1024x1024", width: 1024, height: 1024 },
  { label: "1920x1080 (FHD)", width: 1920, height: 1080 },
  { label: "カスタム", width: 0, height: 0 },
] as const

export const QUALITY_PRESETS = [
  { label: "低", quality: 0.3, format: "jpeg" as const },
  { label: "中", quality: 0.6, format: "jpeg" as const },
  { label: "高", quality: 0.85, format: "jpeg" as const },
  { label: "PNG", quality: 1, format: "png" as const },
]

export const GIF_SIZE_PRESETS = [
  { label: "XS (~100px)", value: "xs" },
  { label: "S (~200px)", value: "sm" },
  { label: "M (~500px)", value: "md" },
  { label: "HD (~640px)", value: "hd" },
] as const

export type Mode = "image" | "gif"
export type ImageFormat = "jpeg" | "png"
