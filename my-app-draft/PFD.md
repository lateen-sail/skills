```mermaid
swimlane-beta TD
  subgraph USER[ユーザー]
    A([スキルの起動])
    C[アプリの内容・利用者・コンセプトを回答]
    H[作る文書に合意]
    I[報告を確認]
  end
  subgraph AGENT[エージェント]
    B[ユーザーにヒアリング]
    D[アプリ名を3案提案]
    E[アプリ名に沿って ~/App/アプリ を作成]
    F[ドラフトの一覧から作る文書を選んで示す]
    J[合意した文書を生成。プロトタイプは my-app-prototype で作る]
    G[結果を報告]
  end
  A --> B --> C --> D --> E --> F --> H --> J --> G --> I
```
