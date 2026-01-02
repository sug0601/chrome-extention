# Dummy Image Generator

ダミー画像・GIFをランダム生成するChrome拡張機能。

## 機能

### 静止画モード (LoremFlickr)
- カテゴリ選択（自然、動物、食べ物、都市など）
- サイズプリセット（128x128〜1920x1080）+ カスタムサイズ
- 画質選択（低/中/高/PNG）

### GIFモード (Klipy)
- カテゴリ選択
- サイズ選択（XS/S/M/HD）

### 共通機能
- 画像保存
- HTMLタグをコピー（GitHub等に貼り付け可能）

## セットアップ

```bash
npm install
cp .env.example .env
```

`.env` に Klipy API キーを設定:
```
PLASMO_PUBLIC_KLIPY_API_KEY=your_api_key_here
```

## 開発

```bash
npm run dev
```

1. Chromeで `chrome://extensions/` を開く
2. 「デベロッパーモード」をON
3. 「パッケージ化されていない拡張機能を読み込む」
4. `build/chrome-mv3-dev` フォルダを選択

## ビルド

```bash
npm run build
```

`build/chrome-mv3-prod` が生成されます。

## パッケージ化

```bash
npm run package
```

`build/chrome-mv3-prod.zip` が生成されます。Chrome Web Storeへのアップロードに使用。

## 技術スタック

- [Plasmo](https://docs.plasmo.com/) - Chrome拡張フレームワーク
- [LoremFlickr](https://loremflickr.com/) - ランダム静止画API
- [Klipy](https://klipy.com/) - GIF API

## ライセンス

MIT
