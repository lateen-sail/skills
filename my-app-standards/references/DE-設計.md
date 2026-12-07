---
title: 設計
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-11-07
---

# 設計

## DE01 命名と書き方

### ひな形

```mermaid
treeView-beta
    templates/
        nextjs/
            eslint.config.mjs ## Next.js の命名とコード規則
        vite/
            eslint.config.mjs ## Vite の命名とコード規則
        examples/
            UserCard.tsx ## Props・イベント・ファイル名・export の書き方の見本
```

- コンポーネントの Props・イベント・ファイル名・export は `UserCard.tsx` の形式にそろえる。

### 命名

| 対象 | 命名規則 |
| --- | --- |
| カスタム Hook | `use` に `PascalCase` を続ける |
| モジュールの定数 | 変えない値は `UPPER_SNAKE_CASE` |
| エラーのクラス | 名前の末尾に `Error` を付ける |
| その他のコードのファイル | 主に export する関数、型、クラスの名前に合わせる |
| テストファイル | 対象のファイル名に `.test` を足す |

### ルール

- 型の定義は `type` を使う。`interface` は宣言のマージが要るときだけ使う。
- ファイルと関数は責務ごとに分け、関連する引数はオブジェクトにまとめる。
- テストは対象ファイルの隣に置く。
- 動作の違いは、名前の付いた値や関数・子コンポーネントの分離で表す。`disabled` のような自然な二値は Props でよい。
- 名前には単位や状態を含め、意味のある数値には定数名を付ける。コメントはコードから読めない理由を補う。
- default export はフレームワークが求める場合に限る。
- import は実際のファイルを指し、`index.ts` の再 export を通さない。
- 投げるエラーは `Error` を継承したクラスにし、種類を判別できるプロパティを持たせる。
- 取得時のエラーは取得ライブラリへそのまま渡し、画面はライブラリのエラー状態に応じて表示する。

## DE02 配置と責務

### 配置

```mermaid
treeView-beta
    src/
        features/
            <機能>/ ## 1つの機能だけが使うコード
                components/ ## コンポーネント
                hooks/ ## カスタム Hook
                services/ ## 外部通信と保存
                types/ ## 型
                utils/ ## 業務上の判断をする関数と定数
        components/
            ui/ ## shadcn/ui の部品
            my/ ## 複数の機能で使うコンポーネント
        hooks/ ## 複数の機能で使う Hook
        lib/ ## 複数の機能で使う関数、外部通信と保存の部品
        types/ ## 複数の機能で使う型
        styles/ ## 全体のスタイル
        test/ ## 単体テストの補助
        mocks/ ## API のモック
    e2e/
        support/ ## E2E の補助
    fixtures/ ## 見本のデータ
```

### ルール

- 共有のフォルダには、2つ以上の機能で実際に使うものを置く。1つの機能だけが使う間は機能内に置く。
- 機能からの import は、その機能内と共有のフォルダに限定する。

### 責務とデータの流れ

| 層 | 担うこと |
| --- | --- |
| UI | 表示と、操作を Hook や関数へつなぐこと |
| Hook | React の状態と副作用、取得ライブラリの呼び出し |
| 通常の関数 | React に依存しない純粋な関数による業務上の判断 |
| service | 外部 API と保存先との通信、応答の検証・変換 |

```mermaid
flowchart LR
    api[(外部API)] -->|応答の JSON| service
    subgraph service[service]
        schema[Zod のスキーマで検証する] --> map[自分の型へ変える]
    end
    map -->|自分の型| hook[Hook] --> ui[UI]
```

- 外部 API の応答スキーマは `types/<API>Api.ts` に置き、型は `z.infer` で作る。アプリの処理では service 内で扱う。
- 自分の型は `types/<名前>.ts` に置き、service の変換結果を Hook と UI に渡す。
- 変換は検証と同じ service 内の純粋な関数にし、見本のデータを入力にした単体テストを書く。
- 検証に通らない応答は、応答の誤りを判別できるエラーとして投げる。

## DE03 ルーティング

### ひな形

```mermaid
treeView-beta
    templates/vite/
        vite.config.ts ## ルーターのプラグイン
        src/
            main.tsx ## アプリの起動
            router.tsx ## ルーターの作成
            routes/ ## ルートと検索条件の定義
            pages/
                NotFoundPage.tsx ## 存在しない URL の画面
            components/my/navigation/
                RootLayout.tsx ## 共通の画面枠
```

### ルール

- Next.js は App Router、Vite は TanStack Router のファイルルーティングを使う。
- Vite の `src/routes` はルートの定義に限定し、画面の部品は `pages` や `components` から import する。
- 検索条件は Zod で検証し、画面からは `getRouteApi` で読む。
- 非同期のルート表示は、表示されるまで待ってテストする。

## DE04 API 設計

| 手本 | 使うところ |
| --- | --- |
| [Azure REST API Guidelines](https://github.com/microsoft/api-guidelines/blob/vNext/azure/Guidelines.md) | 設計 |
| [RFC 9457 Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html) | エラー |
| [OWASP API Security Top 10 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/) | セキュリティ |
| [Supabase の Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) | データベース |

### ひな形

```mermaid
treeView-beta
    templates/api/
        openapi.yaml ## 一覧・作成・更新・削除・操作依頼とエラーの見本
        problem-example.json ## エラー応答の例
```

### ルール

- 自分で持つ API と、その契約・データベースに適用する。外部 API を呼ぶだけのアプリは、型定義と見本のデータを契約の代わりにする。
- パス、データ形式、メソッド、ステータス、エラー本文、応答ヘッダーはひな形にそろえ、必要な操作と失敗応答を選ぶ。
- パスと項目名は略さず、集まりは小文字のケバブケースの複数形、JSON の項目名は略語も含めてキャメルケースにする。
- 値がない項目は `null` を返す代わりに省く。リクエストの未知の項目やクエリは 400 にする。

### 契約

- リポジトリのルートの `openapi.yaml` を正本にする。
- API の一覧は `AR01-全体設計.md` に置き、契約・実装と合わせる。

```mermaid
flowchart LR
    contract[openapi.yaml を更新する] --> implement[実装と Zod のスキーマを合わせる]
    implement --> verify[examples を Zod で検証する単体テストを書く]
```

### セキュリティ

- 認証・認可
  - 認証は portfolio のセッションか Supabase Auth を使う。認証内のログインは portfolio が確かめる。
  - 各 Route Handler で、呼ぶ人が対象と操作を許されているかを確かめる。
  - 対象の存在自体を隠す場合は、403 の代わりに 404 を返す。
- 入出力
  - 入力は Zod で検証し、許す項目だけを受け取る。出力は画面に要る項目だけを返す。
  - スタックトレース、SQL、外部 API の応答本文は利用者向けのエラーに含めず、ログに残す。
- 利用制限
  - 本文の大きさ、一覧の件数、外部 API を呼ぶ回数の上限をアプリごとに決める。
  - 外へ公開する書き込み API には回数制限を付け、制限を行う場所を手元の `documents` に書く。
  - 送信やアカウント作成など、まとめて使われると困る操作には、回数制限か確認の手順を付ける。
- 外部通信
  - サーバーからの外部 API の呼び先は、決めたオリジンに限定する。利用者が指定した任意の URL への取得は行わない。
  - CORS のヘッダーは、ほかのオリジンから呼ばせる API に付ける。
- 秘密の値は環境変数に置き、サーバーのコードからだけ読む。

### データベース

- RLS：Supabase の public のすべての表で有効にし、表ごとにポリシーを書く。
- キー：ブラウザでは publishable key だけを使う。secret key は RLS を通らないため、認可を確かめたサーバーのコードからだけ使う。
- 変更：表やポリシーの変更は `supabase/migrations` のマイグレーションにし、コミットしてから反映する。管理画面で直接変えない。
- 個人情報：保存する項目と保持期間を、`AR01-全体設計.md` のデータモデルとデータフローに書く。

## DE05 API のモック

### ひな形

```mermaid
treeView-beta
    templates/
        api/
            package.json ## モックで起動するコマンド
            src/
                main.tsx ## 開発時のモック起動
                mocks/
                    handlers.ts ## 成功の応答
                    scenarios.ts ## 0件・エラー・通信失敗・遅い応答
                    browser.ts ## ブラウザのモック
                    server.ts ## 単体テストのモック
            vitest.setup.additions.ts ## 単体テストの起動・リセット・終了処理
        common/
            e2e/support/test.ts ## E2E の見本の応答と外部通信の制限
        examples/
            mockApi.test.ts ## 単体テストで場面を切り替える見本
```

### 使用環境

| 用途 | 起動・実行 | 応答元 |
| --- | --- | --- |
| モックで画面を開発 | `pnpm dev:mock` | MSW |
| 単体テスト | `pnpm test` | 通信を伴うテストは MSW |
| E2E | `pnpm test:e2e` | `page.route` で返す見本の応答 |
| 実データとの接続確認 | `pnpm dev`・Preview | API または配置に応じた配信用データ |

### ルール

- モックは通信の境界で差し替え、service の呼び出し方をそろえる。
- Production ではモックを有効にしない。
- 外部 API の応答は `fixtures` の見本、自分の API の応答は `openapi.yaml` の `examples` を正本にする。
- 単体テストでの場面の切り替えは `mockApi.test.ts` を見本にする。API のパスと環境変数をアプリに合わせる。
- ブラウザ用に生成する `public/mockServiceWorker.js` はコミットする。モックのための CSP の変更は行わない。
- ブラウザの起動例は Vite 向け。Next.js のサーバー側は、導入時の MSW の公式手順に合わせる。

### 通信の流れ

```mermaid
sequenceDiagram
    participant ui as 画面・テスト
    participant service as service
    participant mock as MSW
    participant api as API
    ui->>service: データを要求する
    alt MSW を有効にした環境
        service->>mock: リクエスト
        mock-->>service: 場面に応じた見本の応答
    else API に接続する環境
        service->>api: リクエスト
        api-->>service: 実際の応答
    end
    service-->>ui: 検証・変換したデータ
```

## DE06 スタイリング

### ひな形

```mermaid
treeView-beta
    templates/
        shadcn/
            common/src/
                styles/
                    styles.css ## CSS の入口、独自のユーティリティとバリアント
                    variables.css ## デザイン値と意味・部品ごとのトークン
                    theme.css ## トークンと Tailwind のクラスの対応
                components/my/action/
                    Button.tsx ## ラッパー、cn、className の見本
                lib/
                    utils.ts ## クラスの結合と競合の解決
            nextjs/
                components.json ## Next.js の shadcn 設定
            vite/
                components.json ## Vite の shadcn 設定
        examples/
            VariantButton.tsx ## cva と variant・size による種類の追加
```

### ルール

- Tailwind の設定と拡張は [公式のテーマ設定](https://tailwindcss.com/docs/theme)と[カスタムスタイル](https://tailwindcss.com/docs/adding-custom-styles)に従う。
- トークンの定義・命名・クラスへの対応と独自ユーティリティは CSS のひな形に、ラッパーの実装は `Button.tsx` と `VariantButton.tsx` の見本にそろえる。
- デザイン値は `DESIGN.md` を正本とし、`variables.css` と `theme.css` に反映する。この2ファイルをクラスとの対応表とする。
- 色は意味を表すトークンのクラスを使い、部品にカラーコードを直接書く代わりにトークンで調整する。
- トークン名は略さず、色の段階は50〜950にそろえる。
- 部品専用のトークンは、意味を表す共通トークンで表せない場合に追加し、値は既存トークンを参照する。名前は部品・要素・性質・種類・状態の順にし、不要な段を省く。
- プリミティブの参照先は、トークン定義と `theme.css` に限定する。
- ダークモードは `DESIGN.md` に定義した場合に使い、`.dark` で意味を表すトークンの値を置き換える。
- WCAG AA に届かない色の組み合わせは、`variables.css` に使う場所を記録する。
- 文字スタイルのトークン名は `DESIGN.md` にそろえる。
- 単位は `rem`、線の太さは `px` にする。余白・大きさ・画面幅の区切りは Tailwind の既定値を使う。
- CSS の入口は `styles.css` に統一し、Next.js は `src/app/layout.tsx`、Vite は `src/main.tsx` から読み込む。
- shadcn はひな形から導入し、部品を `add` で追加する。`init` は使わない。
- `add` が `styles.css` に追加した変数は、既存と重複するものを除き、`variables.css` と `theme.css` に集約する。
- `components/ui` は生成されたまま保ち、アプリからは `components/my` のラッパーを使う。アプリ固有の文言はラッパーで決める。
- 呼び出し側の `className` は、余白や幅などの配置調整に使う。
- 3か所以上で繰り返す見た目は部品化する。
- `@apply` は使わない。
- アイコンは `lucide-react` を使い、アイコンだけのボタンには `aria-label` を付ける。アイコンの自作は行わない。

### 部品の分類

| フォルダ | 役割 | 例 |
| --- | --- | --- |
| `action` | 操作の実行 | Button、Link |
| `input` | 値の入力・選択 | TextField、Select |
| `display` | 情報の表示 | Card、Table |
| `navigation` | 画面や位置の移動 | Header、Tab |
| `feedback` | 状態や結果の通知 | Alert、Spinner |
| `overlay` | 重ねて表示する UI | Dialog、Popover |

- 一覧にない部品と複合部品は、主な役割に最も近い分類に置く。
