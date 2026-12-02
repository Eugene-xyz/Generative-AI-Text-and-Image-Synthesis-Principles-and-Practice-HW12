# HW12｜統一風格圖像 Agent 專案

## 最新作業入口

目前僅保留 **JoJo 全畫面風格、每張不同原創人物** 的最新三件作品。完整工具名稱、專案指示、實際流程、六份提示詞與修正說明見 [製作紀錄](notes/process/sports-series-v2.md)。

| 作品 | 筆記 | 靜態 HTML 構圖 | 正式 PNG |
| --- | --- | --- | --- |
| 排球入門 | [筆記](notes/001-volleyball-basics.md) | [HTML](html/001-volleyball-basics-v2.html) | [PNG](png/001-volleyball-basics-v2.png) |
| 籃球入門 | [筆記](notes/002-basketball-basics.md) | [HTML](html/002-basketball-basics-v2.html) | [PNG](png/002-basketball-basics-v2.png) |
| 足球入門 | [筆記](notes/003-football-basics.md) | [HTML](html/003-football-basics-v2.html) | [PNG](png/003-football-basics-v2.png) |

PNG 實際尺寸：排球 1055 × 1491 px，籃球與足球 1054 × 1492 px，均接近直式 A4。不是 300 ppi 圖片。詳見 [輸出清單](notes/process/outputs-v2.json)。

## 專案規則

製作或修改筆記、HTML、PNG 與風格設定時，一律使用 [jojo-learning-cards skill](.agents/skills/jojo-learning-cards/SKILL.md)。

- **全畫面畫法**：`jojo-sc-full-frame-v2`。人物、球具、場地、標題、內文、數字、箭頭、計分板與框線都依 [風格規則](.agents/skills/jojo-learning-cards/references/style-guide.md) 使用同一墨線、方向性排線、硬邊陰影及紫金冷暖配色。遮住人物後，其餘元素仍應呈現共同風格。
- **每張不同人物**：採 [random-cast-v1](.agents/skills/jojo-learning-cards/references/character.md)，每件重新設計原創角色；不固定臉型、髮型、膚色或球衣，同張內保持人物與動作連續性。
- **文字生成**：新圖依 skill 與當次筆記寫成自足提示，不附其他作品、角色表、官方劇照或 HTML 截圖。當張草稿需要修正時可輸入該草稿，記錄真實編修方法。
- **教學與版面**：繁體中文、初學者、插畫為主、少量文字、直式 A4。HTML 以 CSS／SVG 製作純靜態圖解，採 `static-manga-html-v2`；PNG 由圖像模型繪製。

## 保留檔案

```text
HW12/
├─ README.md                         作品展示與資料導覽
├─ AGENTS.md                         Codex 入口
├─ AGEND.md                          專案約定
├─ .agents/skills/jojo-learning-cards/
│  ├─ SKILL.md
│  ├─ agents/openai.yaml
│  └─ references/                    全畫面畫風與角色規則
├─ notes/                            三份主題筆記與官方來源
│  └─ process/
│     ├─ sports-series-v2.md          唯一製作紀錄
│     ├─ outputs-v2.json              成品尺寸與雜湊
│     └─ prompts-v2/                 六次實際生成／編修提示
├─ html/                             三份最新 -v2.html
├─ png/                              三張最新 -v2.png
└─ scripts/render-html.cjs            可重用的渲染與版面檢查工具
```

2026-12-02 依使用者要求移除舊版成品、舊 HTML、舊製作紀錄及可重新產生的 HTML 檢查截圖。保留當前作品的原始完整提示詞、實際圖片輸入用途、修正原因、官方來源及檢查結果。三張成品初始生成均未附圖片，後續各使用自己的草稿編修一次。

所有成品放於 HW12；圖像工具預設輸出在專案外時，複製選定成品回來。只要求討論或指定階段時，完成指定範圍。不要把未生成、未檢查、未上傳或未繳交的項目寫成已完成。

## 作業與 GitHub

- GitHub 專案：[Generative-AI-Text-and-Image-Synthesis-Principles-and-Practice-HW12](https://github.com/Eugene-xyz/Generative-AI-Text-and-Image-Synthesis-Principles-and-Practice-HW12)；作品從 README 的三張最新版圖片進入。
- 至少三件不同主題或用途的作品，風格明顯一致；同件的 HTML、PNG 與修訂不重複計件。
- 保存工具名稱、對應作品的專案指示、流程、三張圖片及一致性說明。
- 9～10 分另有不同用途或尺寸要求；目前三張皆為 A4 教學圖卡，這一項尚未另作擴充。
- 標題：學校 學號 系級 姓名 主題，主題可省略；個人資料由使用者提供。
- 截止：12/07 23:59；遲交：12/08 16:00。依教授要求在文字輸入區貼文字與圖片，或老師可存取的圖片連結。

本專案未代為繳交課程平台。只有使用者要求時才整理提交稿或執行提交。
