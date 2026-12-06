# お知らせ詳細ページの追加
前提：前回の個人ページMarkdown対応版を導入済みであること。
1. app.js と profile-markdown.js を既存サイトに上書き（事前バックアップ推奨）。
2. announcements/ をサイト直下へコピー。
3. news-example.json の配列内のオブジェクトを既存 data/news.json の配列に追加する。既存の公募項目を使う場合は path を追加するだけでよい。項目間はカンマで区切る。
4. announcements/postdoc-2026/ja.md と en.md を編集し、掲載日・終了日・active を設定する。初期例は非掲載。試すには active を true にする。
5. HTTPサーバーで再読み込み。トップのお知らせの「詳細を読む」から詳細へ。言語切り替え、ホームへの戻りを確認する。
既存の data/、profiles/、index.html、style.css、vendor/ は変更しない。Python変換不要。
path は announcements/英数字・ハイフン・アンダースコアのID/ の形式。画像は images/ に置き、Markdownから相対参照できる。url は従来通り外部リンクとして併用可能。掲載期間外は詳細ページも表示しない。ただし公開リポジトリのMarkdown自体は公開されるため、非公開情報を保存しないこと。
