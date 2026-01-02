import { useState, useCallback } from "react"
import {
  KLIPY_API_KEY,
  SIZE_PRESETS,
  QUALITY_PRESETS,
  GIF_SIZE_PRESETS,
  type Mode
} from "../constants"

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`
  } else if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  } else {
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }
}

export function useImageGenerator() {
  const [mode, setMode] = useState<Mode>("image")
  const [category, setCategory] = useState("")
  const [grayscale, setGrayscale] = useState(false)
  const [sizePreset, setSizePreset] = useState(0)
  const [gifSizePreset, setGifSizePreset] = useState(2)
  const [customWidth, setCustomWidth] = useState(128)
  const [customHeight, setCustomHeight] = useState(128)
  const [qualityPreset, setQualityPreset] = useState(3)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [sourceUrl, setSourceUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [savedUrl, setSavedUrl] = useState<string | null>(null)
  const [fileSize, setFileSize] = useState<string | null>(null)

  const isCustomSize = sizePreset === SIZE_PRESETS.length - 1
  const width = isCustomSize ? customWidth : SIZE_PRESETS[sizePreset].width
  const height = isCustomSize ? customHeight : SIZE_PRESETS[sizePreset].height

  const generateGif = useCallback(async (searchCategory: string) => {
    const searchQuery = searchCategory || "funny"
    const randomPage = Math.floor(Math.random() * 10) + 1
    const url = `https://api.klipy.com/api/v1/${KLIPY_API_KEY}/gifs/search?q=${searchQuery}&page=${randomPage}&per_page=20`

    const response = await fetch(url)
    const json = await response.json()

    const gifs = json.data?.data
    if (gifs && gifs.length > 0) {
      const randomIndex = Math.floor(Math.random() * gifs.length)
      const gif = gifs[randomIndex]
      const selectedSize = GIF_SIZE_PRESETS[gifSizePreset].value
      const gifUrl = gif.file?.[selectedSize]?.gif?.url || gif.file?.md?.gif?.url || gif.file?.sm?.gif?.url || gif.file?.hd?.gif?.url

      if (gifUrl) {
        setImageUrl(gifUrl)
        setSourceUrl(gifUrl)

        const gifResponse = await fetch(gifUrl)
        const blob = await gifResponse.blob()
        setSavedUrl(URL.createObjectURL(blob))
        setFileSize(formatFileSize(blob.size))
      }
    }
  }, [gifSizePreset])

  const generateStaticImage = useCallback(async (
    searchCategory: string,
    imgWidth: number,
    imgHeight: number,
    isGrayscale: boolean,
    qualityIndex: number
  ) => {
    const cacheBuster = Math.random().toString(36).substring(7)
    let url = `https://loremflickr.com/${imgWidth}/${imgHeight}`
    if (searchCategory) url += `/${searchCategory}`
    url += "?lock=" + cacheBuster

    setSourceUrl(url)

    const response = await fetch(url)
    const blob = await response.blob()
    const objectUrl = URL.createObjectURL(blob)
    setImageUrl(objectUrl)

    return new Promise<void>((resolve) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        const canvas = document.createElement("canvas")
        canvas.width = imgWidth
        canvas.height = imgHeight
        const ctx = canvas.getContext("2d")
        if (ctx) {
          if (isGrayscale) {
            ctx.filter = "grayscale(100%)"
          }
          ctx.drawImage(img, 0, 0, imgWidth, imgHeight)
          ctx.filter = "none"

          const { quality, format } = QUALITY_PRESETS[qualityIndex]
          const mimeType = format === "png" ? "image/png" : "image/jpeg"
          const dataUrl = canvas.toDataURL(mimeType, quality)
          setSavedUrl(dataUrl)

          const base64 = dataUrl.split(",")[1]
          const bytes = Math.round((base64.length * 3) / 4)
          setFileSize(formatFileSize(bytes))
        }
        resolve()
      }
      img.onerror = () => resolve()
      img.src = objectUrl
    })
  }, [])

  const generateImage = useCallback(async () => {
    setLoading(true)
    setSavedUrl(null)
    setSourceUrl(null)
    setFileSize(null)

    try {
      if (mode === "gif") {
        await generateGif(category)
      } else {
        await generateStaticImage(category, width, height, grayscale, qualityPreset)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [mode, category, grayscale, width, height, qualityPreset, generateGif, generateStaticImage])

  const saveImage = useCallback(() => {
    if (!savedUrl) return
    const catName = category || "random"
    const link = document.createElement("a")

    if (mode === "gif") {
      link.download = `dummy-${catName}.gif`
    } else {
      const { format } = QUALITY_PRESETS[qualityPreset]
      const ext = format === "png" ? "png" : "jpg"
      link.download = `dummy-${catName}-${width}x${height}.${ext}`
    }
    link.href = savedUrl
    link.click()
  }, [savedUrl, category, mode, qualityPreset, width, height])

  const copyHtmlTag = useCallback(async () => {
    if (!sourceUrl) return false

    let htmlTag: string
    if (mode === "gif") {
      htmlTag = `<img src="${sourceUrl}" alt="dummy gif">`
    } else {
      htmlTag = `<img src="${sourceUrl}" width="${width}" height="${height}" alt="dummy image">`
    }

    try {
      await navigator.clipboard.writeText(htmlTag)
      return true
    } catch {
      return false
    }
  }, [sourceUrl, mode, width, height])

  return {
    // State
    mode,
    category,
    grayscale,
    sizePreset,
    gifSizePreset,
    customWidth,
    customHeight,
    qualityPreset,
    imageUrl,
    sourceUrl,
    loading,
    savedUrl,
    fileSize,
    isCustomSize,
    width,
    height,

    // Setters
    setMode,
    setCategory,
    setGrayscale,
    setSizePreset,
    setGifSizePreset,
    setCustomWidth,
    setCustomHeight,
    setQualityPreset,

    // Actions
    generateImage,
    saveImage,
    copyHtmlTag,
  }
}
