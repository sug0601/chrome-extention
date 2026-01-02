import { useState } from "react"
import { CATEGORIES, SIZE_PRESETS, QUALITY_PRESETS, GIF_SIZE_PRESETS } from "./constants"
import { useImageGenerator } from "./hooks/useImageGenerator"

function IndexPopup() {
  const {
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
    setMode,
    setCategory,
    setGrayscale,
    setSizePreset,
    setGifSizePreset,
    setCustomWidth,
    setCustomHeight,
    setQualityPreset,
    generateImage,
    saveImage,
    copyHtmlTag,
  } = useImageGenerator()

  const [copied, setCopied] = useState(false)

  const handleCopyHtml = async () => {
    const success = await copyHtmlTag()
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ width: 300, padding: 16, fontFamily: "system-ui" }}>
      <h2 style={{ margin: "0 0 12px", fontSize: 16 }}>Dummy Image Generator</h2>

      {/* モード切替 */}
      <div style={{ marginBottom: 10, display: "flex", gap: 4 }}>
        <button
          onClick={() => setMode("image")}
          style={{
            flex: 1,
            padding: 8,
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            background: mode === "image" ? "#007bff" : "#ddd",
            color: mode === "image" ? "#fff" : "#333"
          }}
        >
          📷 静止画
        </button>
        <button
          onClick={() => setMode("gif")}
          style={{
            flex: 1,
            padding: 8,
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            background: mode === "gif" ? "#007bff" : "#ddd",
            color: mode === "gif" ? "#fff" : "#333"
          }}
        >
          🎬 GIF
        </button>
      </div>

      {/* カテゴリ選択 */}
      <div style={{ marginBottom: 10, padding: 10, background: "#f5f5f5", borderRadius: 6 }}>
        <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 6 }}>カテゴリ</div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              style={{
                padding: "4px 8px",
                fontSize: 11,
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
                background: category === c.value ? "#007bff" : "#ddd",
                color: category === c.value ? "#fff" : "#333"
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* 静止画用オプション */}
      {mode === "image" && (
        <>
          {/* サイズ選択 */}
          <div style={{ marginBottom: 10, padding: 10, background: "#f5f5f5", borderRadius: 6 }}>
            <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 6 }}>サイズ</div>
            <select
              value={sizePreset}
              onChange={e => setSizePreset(Number(e.target.value))}
              style={{ width: "100%", padding: 6, fontSize: 13, marginBottom: isCustomSize ? 8 : 0 }}
            >
              {SIZE_PRESETS.map((s, i) => (
                <option key={i} value={i}>{s.label}</option>
              ))}
            </select>
            {isCustomSize && (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="number"
                  value={customWidth}
                  onChange={e => setCustomWidth(Math.max(1, Number(e.target.value)))}
                  style={{ width: 70, padding: 4, fontSize: 13 }}
                  min={1}
                  max={4096}
                />
                <span>x</span>
                <input
                  type="number"
                  value={customHeight}
                  onChange={e => setCustomHeight(Math.max(1, Number(e.target.value)))}
                  style={{ width: 70, padding: 4, fontSize: 13 }}
                  min={1}
                  max={4096}
                />
                <span style={{ fontSize: 11, color: "#666" }}>px</span>
              </div>
            )}
          </div>

          {/* 画質・エフェクト */}
          <div style={{ marginBottom: 10, padding: 10, background: "#f5f5f5", borderRadius: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 4 }}>画質</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {QUALITY_PRESETS.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => setQualityPreset(i)}
                      style={{
                        padding: "3px 6px",
                        fontSize: 10,
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                        background: qualityPreset === i ? "#007bff" : "#ddd",
                        color: qualityPreset === i ? "#fff" : "#333"
                      }}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
              <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={e => setGrayscale(e.target.checked)}
                  style={{ marginRight: 4 }}
                />
                <span style={{ fontSize: 11 }}>白黒</span>
              </label>
            </div>
          </div>
        </>
      )}

      {/* GIF用オプション */}
      {mode === "gif" && (
        <div style={{ marginBottom: 10, padding: 10, background: "#f5f5f5", borderRadius: 6 }}>
          <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 6 }}>GIFサイズ</div>
          <div style={{ display: "flex", gap: 4 }}>
            {GIF_SIZE_PRESETS.map((s, i) => (
              <button
                key={s.value}
                onClick={() => setGifSizePreset(i)}
                style={{
                  flex: 1,
                  padding: "4px 6px",
                  fontSize: 10,
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  background: gifSizePreset === i ? "#007bff" : "#ddd",
                  color: gifSizePreset === i ? "#fff" : "#333"
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: "#0066cc" }}>
            Klipyからランダム GIFを取得します
          </div>
        </div>
      )}

      {/* 生成ボタン */}
      <button
        onClick={generateImage}
        disabled={loading}
        style={{
          width: "100%",
          padding: 12,
          fontSize: 15,
          fontWeight: "bold",
          border: "none",
          borderRadius: 6,
          cursor: loading ? "wait" : "pointer",
          background: loading ? "#ccc" : "#28a745",
          color: "#fff",
          marginBottom: 10
        }}
      >
        {loading ? "生成中..." : "🎲 ランダム生成"}
      </button>

      {/* プレビュー */}
      {imageUrl && (
        <div style={{ textAlign: "center", padding: 12, background: "#f9f9f9", borderRadius: 6 }}>
          <img
            src={imageUrl}
            alt="Generated"
            style={{
              maxWidth: "100%",
              maxHeight: 150,
              border: "1px solid #ddd",
              borderRadius: 4,
              display: "block",
              margin: "0 auto 8px"
            }}
          />
          <div style={{ fontSize: 11, color: "#666", marginBottom: 8 }}>
            {mode === "gif" ? `GIF / ${GIF_SIZE_PRESETS[gifSizePreset].label}` : `${width}x${height} / ${QUALITY_PRESETS[qualityPreset].format.toUpperCase()}`}
            {fileSize && ` / ${fileSize}`}
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <button
              onClick={saveImage}
              disabled={!savedUrl}
              style={{
                padding: "8px 16px",
                fontSize: 13,
                border: "none",
                borderRadius: 6,
                cursor: savedUrl ? "pointer" : "not-allowed",
                background: savedUrl ? "#007bff" : "#ccc",
                color: "#fff"
              }}
            >
              💾 保存
            </button>
            <button
              onClick={handleCopyHtml}
              disabled={!sourceUrl}
              style={{
                padding: "8px 16px",
                fontSize: 13,
                border: "none",
                borderRadius: 6,
                cursor: sourceUrl ? "pointer" : "not-allowed",
                background: sourceUrl ? "#6c757d" : "#ccc",
                color: "#fff"
              }}
            >
              {copied ? "✓ コピー済" : "🏷️ HTML"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default IndexPopup
