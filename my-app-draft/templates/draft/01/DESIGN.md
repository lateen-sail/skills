---
version: alpha
name: 
description: 

colors:
  primary: 
  foreground: 
  border: 
  shadow: 

typography:
  font-family:
    japanese: "Noto Sans JP"
    english: 
---

## 1. 背景


## 2. デザインコンセプト

### 「」


## 3. ビジュアルテーマ

### 「」


## 4. デザイン原則

- （方針を端的に）

## 5. ビジュアル方針


### 5-1. カラー

- トークンは、my-app-standards の DE06 に合わせて、プリミティブ、セマンティック、部品の3段に分ける。値はプリミティブにだけ書き、セマンティックはプリミティブを参照する
- セマンティックは shadcn/ui の名前を使う。shadcn/ui にない意味の色は、同じ形（面と `-foreground`）で名前を付ける
- 部品のトークンは、セマンティックで表せないときだけ足す
- Figma の変数は、同じ名前で Primitives と Semantic のコレクションに置く
- （方針を端的に）

#### プリミティブ

| トークン | 値 | 主な用途 |
| --- | --- | --- |
| `--ref-color-white` | `#FFFFFF` | |
| `--ref-color-<色>-<段階>` | | |

#### セマンティック

| トークン | 参照 | 使う場所 |
| --- | --- | --- |
| `--background` | `white` | |
| `--foreground` | | |
| `--primary` | | |
| `--primary-foreground` | | |
| `--secondary` | | |
| `--secondary-foreground` | | |
| `--muted` | | |
| `--muted-foreground` | | |
| `--accent` | | |
| `--accent-foreground` | | |
| `--destructive` | | |
| `--border` | | |
| `--input` | | |
| `--ring` | | |

`--card`、`--popover`、`--chart-*`、`--sidebar-*` は、使うときに同じ表へ足す。

#### アプリに固有のセマンティック

| トークン | 参照 | 使う場所 |
| --- | --- | --- |
| `--<意味の名前>` | | |

### 5-2. タイポグラフィ

| トークン | 値 | 用途 |
| --- | --- | --- |
| `--ref-font-family-jp` → `--font-sans` | Noto Sans JP | |
| `--ref-font-family-en` → `--font-en` | | |

| トークン | 大きさ | 行の高さ | 太さ | 用途 |
| --- | --- | --- | --- | --- |
| `--text-heading-1` | | | | |
| `--text-body` | | | | |

### 5-3. 形状

| トークン | 値 |
| --- | --- |
| `--ref-radius-sm` → `--radius-sm` | |
| `--ref-radius-md` → `--radius-md` | |
| `--ref-radius-lg` → `--radius-lg` | |
| `--ref-shadow-sm` → `--shadow-sm` | |
| `--ref-shadow-md` → `--shadow-md` | |
| `--ref-shadow-lg` → `--shadow-lg` | |

| 要素 | 角丸 | 影 |
| --- | --- | --- |
| | | |

### 5-4. スペーシング・レイアウト

- 余白と大きさは Tailwind の既定の目盛りを使い、独自の目盛りを作らない
- （方針を端的に）

### 5-5. アイコン

（一旦空白）

## 6. UI原則

### 6-1. フォーム

- （方針を端的に）

### 6-2. データ表示

- （方針を端的に）

### 6-3. ナビゲーション

- （方針を端的に）

### 6-4. フィードバック

- （方針を端的に）

### 6-5. アクセシビリティ

- （方針を端的に）

## 7. 推奨事項

（一旦空白）

## 8. 避けること

（一旦空白）

## 9. 参考

| サイト | 参考にした観点 |
| --- | --- |
| [<サイト名>](https://example.com/) | （色、余白 など） |
