---
name: my-app-standards
description: 配置、文書、リポジトリ、実行環境、品質保証、設計、画面の文言、配信、運用の、全アプリに共通する決まりとひな形を参照し、新しいアプリへ当てはめる、既存アプリを点検する、決まりを変えるときに使う。
---

# アプリの共通の決まり

## 目的

全アプリに共通する決まりとひな形を1か所に保ち、新しいアプリの初期構築と既存アプリの点検を、同じ基準で行えるようにする。

## 原則

| 項目 | 決定 |
| --- | --- |
| 版 | ツール、ライブラリ、アクションは、作る時点の安定版の最新。Node は Active LTS のメジャー版 |
| 版の範囲 | 使うツールどうし、フレームワーク、配信先が対応している範囲に収め、最新が外れるときは一つ前の版にする。依存の宣言の外でも、sandbox で動作を確かめた組み合わせは使ってよい |
| pnpm の待ち期間 | `minimumReleaseAge` の待ち期間に入る版は使わず、過ぎた最新を使う。待ち期間を外す設定は足さない |
| 版の固定 | Node は engines、pnpm は packageManager、GitHub のアクションはメジャー版で指定する |
| 版を上げる | Dependabot の提案を人が確かめて上げる |
| パッケージの管理 | pnpm |
| スタック | React の Next.js と Vite。ルーターは Next.js が App Router、Vite が TanStack Router |
| 言語 | 文書、コミット、PR、画面の文言は日本語。技術名と識別子は元の表記を保つ |
| アプリごとに違う値 | バンドルサイズの上限、Lighthouse の基準値と計測する画面、外部 API のオリジンは、ドラフトの非機能要件で決め、references には書かない |
| ひな形の置き換え | ひな形の山括弧の値を、アプリの値に置き換える。アプリ名、リポジトリ名、版、外部 API のオリジンなど |
| 参照の書き方 | ほかのスキルと Issue からは記号で、人が読む一覧では記号を頭に付けた名前で参照する |

## 書き方

| 対象 | 決まり |
| --- | --- |
| references | グループごとに1ファイル。見出しは記号と名前にし、直下に説明文を書かない。決まりは表と図と手順で書く |
| 表 | 1行は項目と決定の対応づけにし、決定、理由の順に書く。セルに動作を順に並べず、丸括弧の補足を使わない。置き換える値は `<アプリ名>` の形で書く |
| 手順 | 順のある手順は、決まりの中の `### <名前>の手順` に番号付きで書く。前に1文の前提、後にコマンドを置いてよい |
| 行の順 | ひな形、版、決まり、足す時期、スタック固有のこと、上げるときと失敗したとき |
| 書かないもの | ひな形から読める値、ほかの決まりと同じこと、原則と同じこと、ほかのスキルが受け持つこと。決まりどうしは「つながり」で結ぶ |
| 参照 | references の中でほかの決まりを参照しない |
| スタック固有 | ひな形のある設定は references に、ひな形のない作るときの配置と書き方は my-app-pr のスタックの references に書く |
| ひな形 | templates に実際のファイルで置き、表の「ひな形」の行からパスで示す。コメントは、.env.example の機密レベルのように決まりで求めるものだけにする |
| 記録 | ひな形を確かめたときと決まりを変えたときに、records に日付の名前で残す。目的、環境、結果、見つかった問題と直し、残りを表で書く |

## 一覧

| グループ | 記号と名前 | ファイル |
| --- | --- | --- |
| 配置 | PF01 配置と公開範囲、PF02 外部 API の扱い | references/PF-配置.md |
| 文書 | DC01 README、DC02 LICENSE、DC03 第三者ライセンス、DC04 ADR | references/DC-文書.md |
| Git と GitHub | GH01 リポジトリ設定、GH02 .gitignore、GH03 ブランチとコミット、GH04 PR テンプレート、GH05 Dependabot、GH06 Issue 設定 | references/GH-Git.md |
| 実行環境 | RT01 実行環境、RT02 コマンド、RT03 環境変数 | references/RT-実行環境.md |
| 品質保証 | QL01 TypeScript、QL02 ESLint、QL03 Prettier、QL04 EditorConfig、QL05 husky、QL06 Vitest、QL07 Playwright、QL08 CI、QL09 完了の確かめ方 | references/QL-品質保証.md |
| 設計 | DE01 命名と書き方、DE02 配置と責務、DE03 ルーティング、DE04 API 設計、DE05 API のモック、DE06 スタイリング | references/DE-設計.md |
| 画面の文言 | UX01 文言 | references/UX-画面の文言.md |
| 配信 | HS01 Vercel | references/HS-配信.md |
| 運用 | OP01 定期の確かめ、OP02 攻撃時の対応 | references/OP-運用.md |

## ひな形

```mermaid
treeView-beta
    templates/
        common/ ## どちらのスタックでも使う。リポジトリと同じ置き場所
        nextjs/ ## Next.js の設定ファイル、tsconfig に足すもの、描画の補助
        vite/ ## Vite の設定ファイル、tsconfig、TanStack Router の画面の移動、描画の補助
        in-auth/ ## 認証内のアプリに足すもの。portfolio に足すものを含む
        out-auth/ ## 認証外のアプリに足すもの
        shadcn/ ## Tailwind と shadcn/ui のスタイル、cn、ラッパーの見本、components.json
        api/ ## 外部 API や自分の API を使うアプリに足すもの
        scripts/ ## リポジトリを作ったときに1回だけ実行するコマンド
        draft/ ## ドラフトに置くひな形
        examples/ ## 書き方の見本。構築時に一括コピーせず、必要な部分を参照する
```

| 当てはめ方 | 決まり |
| --- | --- |
| 置き場所 | common、スタック、shadcn のフォルダの中身を、同じ置き場所でリポジトリに写す |
| 途中の段階 | ひな形はできあがりの形。初期構築では、後の Issue で入る道具を前提にする部分を外して写し、その道具を入れる Issue で足す。対象は、コマンド、tsconfig の型、Prettier のプラグイン、Git のフック。外すものと足す Issue は、my-app-issue の初期構築の定型 Issue に書く |
| 足すもの | nextjs/tsconfig.compilerOptions.json、vitest.setup.additions.ts、in-auth と out-auth と api の package.json と vercel.json は、リポジトリの同じ名前のファイルに足す |
| 選ぶもの | in-auth と out-auth は配置で、api は API を使うかで選ぶ |

## つながり

| 決まり | 関わる決まり | 関わり |
| --- | --- | --- |
| PF01 | GH01、HS01、QL07、PF02、OP01、OP02 | 公開範囲で GitHub の機能が変わる。認証内の Vite は vercel.json の書き換えを置き換え、E2E の URL に配信のパスを足す。認証外のデータは配信のときに取得し、攻撃は Vercel の Firewall で受ける。配置で外部 API の呼び方が決まる。使用量を定期に確かめる |
| PF02 | DE02、QL06、QL07、DE05、OP01 | 呼び出しの部品は外との境界に従う。見本のデータをモックと単体テストで使い、応答の形を定期に確かめる |
| DC01 | RT01、RT02、RT03 | 必要な環境は版のファイルを指し、コマンドと環境変数を合わせる |
| DC03 | RT02、GH02、QL08、HS01、GH01 | ライセンスの一覧を作るコマンド、Git から外す行、CI のライセンスの許可、Vercel のインストール、Private での確かめ方 |
| DC04 | GH04 | 戻せる決定は PR の本文に書く |
| GH01 | PF01、QL08、GH02、GH03、GH06、DC03 | 公開範囲の振り分け、必須の CI のジョブとジョブができてから必須にする時期、最初のコミットの前の作者の設定、PR のタイトル、Issue の設定、ライセンスの確かめ |
| GH02 | RT03、DC03、GH04 | 環境変数のファイル、ライセンスの一覧、手元だけの文書を Git から外す |
| GH03 | QL05、QL08、GH05 | commitlint をコミットするときと CI で動かす。Dependabot の PR は対象外 |
| GH05 | RT01、QL08、GH01 | Node のメジャー版は実行環境と一緒に上げる。CI の commitlint の対象外。修正 PR はリポジトリの設定で有効にする |
| GH06 | GH05、GH01 | Dependabot のラベルを使う。Projects は閉じる |
| RT01 | QL08、HS01、GH05 | CI と Vercel が Node の版を読む |
| RT02 | DC03、QL05、DE03、QL07、QL08、DE05、OP01 | ライセンス、husky、E2E と a11y と VRT、CI、モック、定期の確かめのコマンドの名前。husky とルートの一覧を作るコマンドを足す時期 |
| RT03 | GH02、DC01、HS01 | 環境変数のファイルを外し、README と Vercel の設定を合わせる |
| QL01 | QL02、QL06 | ESLint の対応する版、テストの別名 |
| QL02 | QL03、DE01、DE02、DE06 | 書式は Prettier に任せる。命名、読みやすさ、境界、shadcn/ui の部品の決まりを検査する |
| QL03 | QL02、QL04、DE06 | ESLint の書式のルールを切る。EditorConfig を読む。入口の CSS を指す |
| QL05 | GH03、RT02、QL06、QL08 | commitlint を動かす。prepare で有効にする。push 前の単体テストは Vitest を入れるときに足す。重い検査は CI に任せる |
| QL06 | QL01、QL07、QL09、DE01、DE05 | 別名、E2E との分担、テストの名前、テストの置き場所、MSW のモック |
| QL07 | PF01、PF02、RT02、QL08、QL09、DE02、DE05 | 配信のパス、見本のデータ、コマンド、CI での扱い、テストの名前、補助の置き場所、モック |
| QL08 | GH01、GH03、GH05、RT01、RT02、QL07、DC03、DE04 | 必須のジョブ、commitlint、Dependabot、Node の版、コマンド、E2E と a11y と VRT、ライセンス、openapi.yaml |
| QL09 | RT02、QL06、QL07、QL08、QL03、GH04 | 確かめのコマンド、テストの名前、CI、書式、PR の確認方法と検証結果 |
| DE01 | QL02、QL06 | 命名と読みやすさを ESLint で検査する。テストのファイル名 |
| DE02 | QL02、DE06、PF02、QL06、DE05 | 境界を ESLint で検査する。部品の置き場所。外との境界。テストの補助とモックの置き場所 |
| DE03 | QL01、QL02、QL03、GH02、QL06、PF01、RT02 | ルートの一覧を作ってから型検査する。生成されるファイルを lint、Prettier、Git から外す。テストの描画の補助。配信のパス。ルートの一覧を作るコマンドを足す時期 |
| DE04 | QL08、DE05、UX01、PF01、PF02、HS01、RT03 | openapi.yaml の検査とモック。detail の文。認証内の認可。外部 API の検証。ヘッダー。秘密の値 |
| DE05 | PF02、DE04、QL06、QL07、HS01 | 見本のデータ、自分の API の examples、単体テストと E2E、CSP |
| DE06 | QL02、QL03、DE02、QL07 | ラッパーだけを使わせる検査。クラスの並び。部品の置き場所。スタイルの確かめ方 |
| UX01 | DE04 | API の detail の文 |
| HS01 | DC03、PF01、RT01、RT03 | ライセンスの一覧、配置ごとの配信と認証外のデータの取得、Node の版、環境変数 |
| OP01 | DE02、PF02、GH05、HS01、QL08、QL01 | スキーマ、呼ぶ間隔、依存の更新、使用量、アクションの版、型検査の対象 |
| OP02 | PF01 | 配信先の Firewall で攻撃に対応する |

## ワークフロー

1. 目的を、新しいアプリへ当てはめる、既存アプリを点検する、決まりを変える、のいずれかに決める。
2. 当てはめる場合は、PF01 で配置とリポジトリの公開範囲を決め、記号の順に templates のひな形を写す。Issue にする場合は my-app-issue の初期構築の定型 Issue を使う。
3. 点検する場合は、リポジトリの現状を references と templates と比べ、記号ごとの差分を一覧にする。Issue にする場合は my-app-issue に渡す。
4. 変える場合は、sandbox でひな形を確かめてから references と templates を直し、「つながり」の関わる決まりと、my-app-issue の初期構築の定型 Issue など参照しているスキルを合わせて直す。

## 出力

- 当てはめる：リポジトリへの変更。通常は my-app-pr の PR
- 点検する：記号ごとの差分の表
- 変える：変更した references と templates、合わせて直したスキル、records の記録

## 検証

- 当てはめたひな形が templates と一致している。
- 点検の差分が、記号ごとに漏れなく並んでいる。
- 決まりを変えたとき、「つながり」の関わる決まりと、参照しているスキルも更新されている。
- references と templates が「書き方」に沿っている。
- 確かめと変更の記録が records にある。
