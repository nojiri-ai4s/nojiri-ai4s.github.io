# 個人ページ Markdown 対応

前回の news 対応版をベースにしています。既存サイトをバックアップしてから、index.html, app.js, style.css を上書きし、profile-markdown.js, vendor/, profiles/ を追加してください。data/ は含まないため、論文・講演・ニュース・メンバー情報は維持されます。既存の profiles/ がある場合は空ファイルで上書きしないでください。

## 編集

各人の profiles/<ID>/ja.md と en.md を直接編集します。空の場合は他方の言語を使用し、両方空なら領域を非表示にします。既存の bio は従来どおり表示されます。プロフィール内の画像は同じ人の images/ に置き、Markdown から `![説明](images/figure.png)` で参照します。保存後、ブラウザを再読み込みします。Python変換は不要です。

例（コピーして編集）：

```markdown
## Research interests

Write your research interests here.

## Current projects

- Project A
- Project B

[Research materials](https://example.org/)

$$E=mc^2$$
```

Markdown・表・画像・基本的なLaTeX数式に対応する実装です。HTMLは許可リストによる制限があります。Marked と MathJax のファイルを同梱しているため、CDNへの接続は不要です。数式は基本的なTeXを想定しています。

## 確認

サイトフォルダで `python3 -m http.server 8001 --bind 127.0.0.1` を実行し、http://localhost:8001/ を開きます。個人ページを開き、言語切り替えと論文・講演一覧を確認してください。サーバーが既に起動していれば再起動は不要です。Firefoxなら Command+Shift+R で再読み込みできます。

JS構文チェック済み。ブラウザ実行は環境のHTTPアクセス制限により未確認です。
