# AI4S — Nojiri Group

Public website: https://nojiri-ai4s.github.io/

## Quick guide for members

Edit the relevant source file on GitHub (pencil icon), then select **Commit changes**. Changes committed to `main` automatically trigger the GitHub Actions build and deployment. Check the Actions tab for the result, then refresh the public website. No local Python installation is required for online editing.

**Do not edit `data/members.json`, `data/publications.json`, or `data/talks.json` directly.** These files are generated from CSV during deployment. The generated copies are not committed back to the repository.

| What to update | Source file |
|---|---|
| Publications | `data/publications.csv` |
| Talks | `data/talks.csv` |
| Name, affiliation, personal website | `data/members.csv` |
| Personal research page | `profiles/<id>/en.md` or `ja.md` |
| Portrait | `images/members/<id>.jpg` |
| Announcements | `data/news.json` |
| Detailed announcements | `announcements/<id>/en.md` or `ja.md` |
| Main page description | `data/site.json` |

## Publications and talks

Add one CSV row per publication or talk. Keep the existing header and column order. Use UTF-8 CSV, dates in `YYYY-MM-DD` format, and quote any field containing commas, double quotes or line breaks according to CSV rules. Double a literal double quote inside a quoted field. Spreadsheet software can handle quoting automatically; check that exported dates retain the required format.

### Publications

Required header fields (keep any additional existing columns):

```csv
date,title,authors,members,venue,arxiv,doi,url
2026-12-01,Example paper,"A. Author, M. Nojiri",nojiri,Example Journal,,,
```

The example is fictional. Use `members` to identify participating group members, not the full author list. Separate multiple IDs with semicolons, e.g. `nojiri;hammad`. Use the IDs in `data/members.csv`. arXiv IDs and DOI identifiers are converted to links automatically; other links must be complete HTTP(S) URLs.

### Talks

```csv
date,title,members,speakers,venue,url,slides,video,title_ja,title_en,venue_ja,venue_en
2026-12-01,Example talk,nojiri,nojiri,Example Workshop,,,,,,,
```

This is a fictional example. `members` controls which personal pages list the talk; `speakers` contains the actual speaker IDs and must be a nonempty subset of `members`. Multiple IDs are separated by semicolons. Do not enter full names in these ID fields. The `title` field is required even when translated titles are provided. Optional `title_ja`, `title_en`, `venue_ja`, `venue_en` fields provide bilingual labels; keep the existing header. Slides, video and event URLs may be blank.

Publications and talks automatically appear in the group lists and the corresponding personal pages, with recent entries also shown on the home page. Do not register the same item separately for each author or speaker.

## Personal pages

Edit `profiles/<id>/en.md` and/or `profiles/<id>/ja.md`. Markdown supports headings, lists, tables, links, images and basic LaTeX equations. If only one language has content, it is used as a fallback; if both are empty, the Markdown section is hidden. Publications and talks are generated separately below the profile.

```markdown
## Research interests

Describe your research here.

## Current projects

- Project A
- Project B

![Research figure](images/figure.png)

$$E=mc^2$$
```

Place profile figures in `profiles/<id>/images/`. For portraits use `images/members/<id>.jpg`. Only upload images suitable for public distribution. Keep member IDs unique and stable; changing an ID requires updating references in the CSV files and associated directories and images. For longer biographies, use Markdown rather than the legacy `bio_ja` and `bio_en` CSV fields.

## Announcements

Add an object to the array in `data/news.json`. For example (inactive template):

```json
{
  "date": "2026-12-06",
  "end_date": "",
  "title": {"ja": "お知らせ", "en": "Announcement"},
  "description": {"ja": "概要", "en": "Summary"},
  "path": "announcements/example/",
  "url": "",
  "active": false
}
```

For a detailed announcement, create `announcements/example/ja.md` and `en.md`. Set `path` to that folder (use letters, digits, hyphens or underscores for its ID). A short announcement can omit `path`; `url` can link to an external page. Set `active` to `true` when ready, and specify the publication start date and optional end date (blank means no end date). Separate JSON objects with commas and do not add a trailing comma. Use Markdown for lengthy text, such as job advertisements.

An inactive or expired announcement is hidden by the website, not made private. Never upload confidential drafts to this public repository.

## Local preview (optional)

Use an up-to-date local copy of the repository. From its root directory:

```bash
python3 convert_members.py
python3 convert_csv.py publications
python3 convert_csv.py talks
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/ in a browser. Stop the server with Ctrl+C. After editing CSV, run the corresponding conversion again; Markdown and ordinary JSON changes only require a browser refresh. Do not open `index.html` directly via `file://`. The local server need not be restarted for edits. Do not commit generated JSON or backup files as part of routine content updates.

## Deployment and troubleshooting

GitHub Pages uses GitHub Actions as its publishing source. `.github/workflows/deploy.yml` converts the three CSV files, prepares the site and deploys it on pushes to `main`. A manual run is also available in Actions. Generated JSON in the published site can differ from the JSON checked into this repository.

If an update does not appear, check **Actions → Build and deploy AI4S website**. If the build fails, inspect the conversion step for missing columns, invalid dates, unknown member IDs, speaker mismatches or malformed URLs. Fix the source file and commit again. If deployment succeeds, refresh the browser (on Mac: Command+Shift+R).

Routine contributors should not modify the workflow, HTML, JavaScript, CSS, conversion scripts or bundled libraries. Repository administrators manage access; write access is not restricted to an individual member's folder.

## Public information only

This is a public repository and website. Do not upload unpublished or confidential material, private personal information, passwords or tokens. Files and deleted content may remain accessible through Git history. Check permissions before uploading photographs, slides or other third-party material.

---

## 日本語：更新方法の要点

GitHub上で対象ファイルを開き、鉛筆アイコンから編集して **Commit changes** を押すと自動公開されます。通常はPythonの実行は不要です。

- 論文：`data/publications.csv`
- 講演：`data/talks.csv`
- 氏名・所属：`data/members.csv`
- 個人の研究紹介：`profiles/各ID/ja.md` と `en.md`
- 写真：`images/members/各ID.jpg`
- お知らせ：`data/news.json`、詳細文書：`announcements/各ID/ja.md` と `en.md`

**members.json、publications.json、talks.json は直接編集しないでください。** 公開時にCSVから自動生成されます。日付は YYYY-MM-DD、複数のメンバーIDはセミコロン区切りです。講演の speakers 欄も氏名ではなくIDを使用します。CSVはUTF-8で保存し、列名を変更しないでください。

更新に失敗した場合は Actions の実行ログを確認してください。ローカルで確認する場合のみ、上記 Local preview の変換コマンドを使用します。公開リポジトリですので、非公開資料や個人情報を登録しないでください。
