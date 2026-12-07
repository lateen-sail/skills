```mermaid
swimlane-beta TD
  subgraph USER[ユーザー]
    A[目的を指定]
    H[結果を確認]
  end
  subgraph AGENT[エージェント]
    B[当てはめる・点検する・変えるのどれかを確かめる]
    C[配置と公開範囲を確かめ、ひな形を当てはめる]
    D[現状とreferencesを比べ、差分を一覧にする]
    E[referencesを直し、参照するスキルを直す]
    G[結果を報告]
  end
  subgraph REPO[リポジトリ]
    F[設定とファイルの変更]
  end
  A --> B
  B -- 当てはめる --> C --> F --> G
  B -- 点検する --> D --> G
  B -- 変える --> E --> G
  G --> H
```
