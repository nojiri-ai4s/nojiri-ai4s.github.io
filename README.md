# AI4S ウェブサイトテンプレート

日英対応の静的サイト。外部ライブラリ、Hugo、ビルド処理は不要です。

## GitHub Pages で公開
1. GitHubで新しい公開リポジトリ（例 `ai4s`）を作成する。研究グループのOrganizationを使うと引き継ぎに便利です。
2. ZIPを展開し、このフォルダの中身（index.html、style.css、app.js、data、README.md、.nojekyll）をリポジトリのルートにアップロードしてコミットする。GitHubの Add file → Upload files を利用できます。隠しファイルがアップロードできない場合は、Add file → Create new file で `.nojekyll` を作成してください。
3. Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save。
4. Pages設定画面に表示される公開URLを開く（通常 https://ユーザー名.github.io/ai4s/）。公開反映には時間がかかる場合があります。
5. Settings → Collaborators（Organizationではアクセス管理）から共同編集者を招待する。書き込み権限を付与すると全データを編集できます。個人別の厳密な書き込み制限はありません。

## 更新方法
GitHubで data 内のファイルを開き、鉛筆アイコンで編集し Commit changes。JSONは末尾の余分なカンマを付けないこと。公開情報のみ登録してください。

- `data/site.json`: トップページ説明（日英）
- `data/members.json`: 7人分の氏名、所属、紹介文、個人URL。IDは重複させず、成果登録後は変更しない。
- `data/publications.json`: 論文（初期状態は空）
- `data/talks.json`: 講演（初期状態は空）

### 論文登録例（架空の記入例）
```json
[
  {
    "date": "2026-11-24",
    "title": "Example paper title",
    "authors": "A. Author, B. Author",
    "members": ["member1", "member2"],
    "venue": "Journal name",
    "arxiv": "",
    "doi": "",
    "url": ""
  }
]
```

### 講演登録例（架空の記入例）
```json
[
  {
    "date": "2026-11-24",
    "title": {"ja": "講演タイトル", "en": "Talk title"},
    "members": ["member1"],
    "speakers": ["member1"],
    "venue": {"ja": "研究会名", "en": "Workshop name"},
    "url": "",
    "slides": "",
    "video": ""
  }
]
```
`members` は個人ページへの紐付け用、`speakers` は実際の講演者ID。URLは https:// から始まる完全なURLを入力。論文の DOI も https://doi.org/... の形式。タイトルや会議名は文字列一つでも日英オブジェクトでも可。日付は YYYY-MM-DD。複数登録時はオブジェクトをカンマで区切る。個人ページ・全体一覧・トップページが同じデータから更新されます。

## Macで確認する方法
ターミナルで展開したフォルダに移動し、`python3 -m http.server 8000` を実行。ブラウザで http://localhost:8000/ を開く。終了は Ctrl+C。index.html の直接ダブルクリックではJSON取得が制限される場合があります。

## 注意
GitHub Pages は公開サイトです。未公開論文、非公開スライド、個人情報、認証情報を登録しないでください。削除後もGit履歴に残る可能性があります。スライドは公開済みの外部URLを登録できます。共同編集者には他のメンバーの成果も代理登録できる権限があります。Google Sheets連携は含まれていません。
