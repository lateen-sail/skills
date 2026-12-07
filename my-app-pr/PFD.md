```mermaid
swimlane-beta TD
  subgraph USER[ユーザー]
    A[対象Issueを指定]
    K[PRをレビュー]
  end
  subgraph AGENT[エージェント]
    C[目的・設計・完了条件・依存関係・粒度を確認]
    E[ブランチを作り、実装。初期構築では共通の決まりのひな形を当てはめる]
    F[QL09の順に確かめる]
    H[作業対象をコミット]
    G[mainとの差分をレビュー]
    J[結果を報告]
  end
  subgraph GITHUB[GitHub]
    B[Issueを取得]
    I[GH04の範囲を確かめ、pushしてPRを作成]
    L[CIとVercelのプレビューを見届ける]
  end
  A --> B --> C --> E --> F --> H --> G --> I --> L --> J --> K
  L -- 失敗 --> E
```
