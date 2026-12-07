---
title: Git と GitHub
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-12-04
---

# Git と GitHub

## GH01 リポジトリ設定

```mermaid
treeView-beta
    templates/scripts/
        github-setup.sh ## すべてのリポジトリのマージ方法と依存関係の警告を設定する
        github-setup-public.sh ## Public の main の保護と秘密情報の検出を設定する
        github-setup-public-ci.sh ## Public の必須 CI と CodeQL を設定する。対象の CI ジョブができてから実行する
```

### 設定

| 項目 | 有効 |
| --- | --- |
| Keep my email addresses private | ◯ |
| Block command line pushes that expose my email | ◯ |

### ローカル開発手順


1. `git init -b main` で作り、`git remote add origin https://github.com/lateen-sail/<repo>.git` でつなぐ
2. 最初のコミットの前に、コミットの作者を noreply にする。`<ID>` は `gh api user --jq .id` で調べる
3. `git fetch origin` し、リモートに `main` があれば `git checkout -t origin/main` する

```sh
git init -b main
git remote add origin https://github.com/lateen-sail/<repo>.git
git config user.email "$(gh api user --jq .id)+lateen-sail@users.noreply.github.com"
git fetch origin
git ls-remote --exit-code --heads origin main && git checkout -t origin/main
```

## GH02 .gitignore

ひな形 : `templates/common/.gitignore`

## GH03 ブランチとコミット

ひな形 : `templates/common/commitlint.config.mjs`

### ルール

- 変更は作業ブランチで行い、PR 経由で CI 通過後に `main` へスカッシュマージする。
  ```mermaid
  gitGraph
      commit id: "開始"
      branch feature/22-theme-search
      checkout feature/22-theme-search
      commit id: "実装"
      commit id: "検証・修正"
      checkout main
      merge feature/22-theme-search id: "PR の取り込み"
  ```
- ブランチ名 ： `<種別>/<Issue 番号>-<英語のケバブケースの作業概要>`
- スコープは、変更した機能や画面の英名にする。
- タスクID : `[<Issue 番号><2桁の連番>]`
  - コミット、PR のタイトル、PR の本文のどこでも角括弧ごと書く。
- PR のタイトルは、コミットと同じ形にする。

### ブランチ種別

| 種別 | 用途 |
| --- | --- |
| `feature` | 機能の追加 |
| `fix` | 不具合の修正 |
| `hotfix` | 緊急の不具合修正 |
| `refactor` | 動作を変えずにコードを整理 |
| `chore` | 設定や保守の作業 |
| `docs` | 文書の更新 |
| `test` | テストの追加・修正 |

## GH04 PR テンプレート
ひな形 : `templates/common/.github/PULL_REQUEST_TEMPLATE.md`

### ルール

- 認証の経路や回数制限の位置など、防御の仕組みの詳細は、Git から外した手元の `documents` に置く。Issue と PR からはファイル名で参照する。
- 配信環境の環境変数の値は Vercel の環境変数に設定する。
- Preview 環境の URL は Vercel の管理画面で確認する。

## GH05 Dependabot

ひな形 : `templates/common/.github/dependabot.yml`

### ルール

- Dependabot の PR を `lateen-sail` にアサインし、作られたことを通知で受け取る。
- メジャー版への更新で設定やコードの修正が必要な場合は、提案の PR を閉じる。修正は別の PR でマージし、次回の定期提案を待つ。
- 依存、ビルド、設定を変える PR をマージしたら、開いている Dependabot の PR に `@dependabot rebase` とコメントする。

## GH06 Issue 設定

ひな形 : `templates/scripts/github-milestones.sh`

### ルール

- すべての Issue を `lateen-sail` にアサインする。

### ラベル

| ラベル | 用途 |
| --- | --- |
| `enhancement` | 機能に加え、設定、配信、確かめなど、新しく作るか良くする作業 |
| `documentation` | 文書だけを変える作業 |
| `question` | 作業ではなく、決めるための問い |

### マイルストーン

- リリースの版ごとに、Semantic Versioning の `v0.1.0` の形の名前で作る。
- 同じグループの Issue は同じマイルストーンにし、分かれるときはグループを分ける。
- 説明には、その版で利用者ができるようになることを1文で書く。
- 入っている Issue がすべて閉じたときに、マイルストーンを閉じる。

| 名前 | 版 | 判断基準 |
| --- | --- | --- |
| 最初の動作版 | `v0.1.0` | 初期構築が済み、少なくとも1つのユースケースを Production で最後まで使える |
| 正式版 | `v1.0.0` | ドラフトの範囲をすべて満たし、性能と対応環境の検証が完了している |
| マイナー版 | `v1.x.0` | 正式版に、既存の使い方を保った機能を追加する |
| パッチ版 | `v1.x.y` | 正式版の機能を追加せず、既存の使い方を保った不具合修正を行う |
