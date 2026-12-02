# HW12｜三種運動圖卡：作業資料與製作紀錄

作品完成：2026-12-01。資料整理：2026-12-02。尚未代為繳交。

本檔集中保留教授要求的工具名稱、實際採用的風格設定、製作流程、三件作品與一致性說明，末尾附正式作品的完整提示詞。

**版本說明：**以下三張作品實際使用「固定原創主角＋圖片參考」。後續專案已改為每張新作品隨機人物、文字生成；尚未以新規則重製。本檔記錄當時做法，不將舊圖改稱純文字生成。

## 1. AI 工具與這批作品使用的專案指示

AI 工具為 **Codex 專案與內建 imagegen**。HTML 使用 CSS／內嵌 SVG 製作，以 Playwright／Chrome 檢查版面。圖像生成未使用外部 API 或 CLI。

以下是依當時實際設定及原始提示整理的核心指示，供作業說明使用；不是現在隨機角色版 skill 的全文。

> 製作給沒有相關背景者閱讀的運動入門教學圖卡。採繁體中文、直式 A4 比例，插畫為主、文字精簡。
>
> 畫風參考《JoJo 的奇妙冒險》電視動畫《星塵遠征軍》方向。眉骨、鼻樑、顴骨、下顎與嘴唇有清楚分面；外輪廓較粗、內部線條較細，在臉部轉折、手臂及衣褶使用局部短排線。採平塗及硬邊陰影，避免柔焦或 3D 質感。
>
> 深墨 #20202C 作輪廓與文字，深紫 #4F325F、灰青藍 #42576A 作冷陰影，金黃 #D7A34D 作暖光與重點，紙白 #F5ECDD 作標籤底板。主光由左上方照入；背景、人物與球具採一致畫法。
>
> 本批使用原創主角「澄」：年輕成人、栗棕色側分波浪短髮、琥珀棕眼、麥色膚色與修長運動體格。穿無字無號碼的紫色金邊短袖運動服；需要多人合作時，加入外觀可辨識的隊友。
>
> 上方標題與人物像，中段主要教學圖解，下方補充規則與結語。以深色標題帶、斜角分格、紙白標籤與金色數字統一視覺。文字與圖表必須正確，動作不能妨礙教學。
>
> 先整理筆記與少量定稿文字，製作並檢查 HTML 構圖，再將 HTML 截圖、角色表與畫風參考交給圖像模型。生成後檢查繁體字、數量、動作、箭頭與人物一致性，修正明確問題並保存提示詞。

## 2. 實際製作流程

1. 由 AI 整理入門筆記。排球內容先經使用者確認；籃球與足球參考官方規則，將必要條文改寫成白話，完整來源保留在各篇筆記。
2. 選出圖卡短句，用 HTML/CSS/SVG 規劃人數、得分、動作與閱讀順序。實際瀏覽器渲染後，檢查數量、字型、溢出與箭頭。
3. 比較畫風後選定 JoJo 方向，另生成原創角色「澄」的參考表，避免沿用先前忍者造型。
4. 排球正式圖使用角色表、HTML 截圖、已選定試作及官方劇照。籃球與足球使用同一角色表、各自 HTML 截圖，以及完成的排球圖作系列畫法參考。
5. 逐張檢查並修正。籃球經一次局部編修，統一投籃分格的球衣；排球及足球正式圖第一次生成後採用。
6. 將正式 PNG 複製到本專案，驗證格式與實際像素。保留筆記、HTML 原檔與本紀錄；本次整理未改動三張正式 PNG 的像素或 HTML 原檔。

下指令時，把共同畫風規則與當次主題內容放在同一份提示中。排球重點是六人、三次內合作回擊、順時針輪轉及局分；籃球比較 1／2／3 分；足球說明整球越線、用手範圍與時間。完整實際提示見後面的附錄。

## 3. 三件正式作品

| 作品 | 教學內容 | 筆記與來源 | HTML 原檔 | 正式 PNG |
| --- | --- | --- | --- | --- |
| 排球入門 | 六人制、合作回擊、輪轉、局分 | [筆記](../001-volleyball-basics.md) | [HTML](../../html/001-volleyball-basics.html) | [PNG](../../png/001-volleyball-basics.png) |
| 籃球入門 | 罰球／兩分／三分、運球、時間 | [筆記](../002-basketball-basics.md) | [HTML](../../html/002-basketball-basics.html) | [PNG](../../png/002-basketball-basics.png) |
| 足球入門 | 十一人制、進球、手球與時間 | [筆記](../003-football-basics.md) | [HTML](../../html/003-football-basics.html) | [PNG](../../png/003-football-basics.png) |

三張均為 1054 × 1492 px 的 PNG，接近直式 A4 比例，比例誤差約 0.09%；按 A4 幅面約 128 ppi，並非 300 ppi。提示中的 2480 × 3508 是目標，不是實際輸出。

每個主題算一件作品，HTML、PNG 及修訂不重複計件。繳交平台請直接貼三張圖，或改用老師能開啟的雲端連結；本檔的相對連結只在此資料夾中使用。

## 4. 風格一致性與修正

- **人物與畫法**：同一原創主角、立體五官、粗細有別的墨線、局部短排線及硬邊陰影。配角不同，但繪製方式相同。
- **配色與光線**：紫／灰青冷陰影、金色暖光、紙白標籤與深色文字；足球保留自然綠色草地，仍維持相同冷暖關係。
- **構圖**：大標題、右上人物像、分鏡與下方補充資訊相近。排球與足球呈現合作流程，籃球用獨立分格比較得分。
- **排球修正**：舊試作的非擊球手與網重疊，正式提示明定另一手收在胸前、與網保留明顯間距；正式圖已清楚避開。六人配置、六點順時針輪轉、25／15 分與勝負條件均檢查過。
- **籃球修正**：初稿三個投籃分格多出球衣號碼與無袖造型。一次局部編修移除號碼、改回短袖，保留人物、1／2／3 分圖解、每隊五人及四節各十分鐘。
- **足球修正**：HTML 階段把進球小圖由斜視改為俯視，讓整球越線可辨。正式圖有一名守門員加十名球員，保留用手範圍、各半場 45 分鐘與補時。

## 檢查紀錄與參考素材

HTML 原稿均為 794 × 1123 CSS px，當時以 2 倍像素輸出 1588 × 2246 px 截圖；字型載入後檢查無頁面溢出或瀏覽器錯誤。截圖是生成時的內容參考，不是最終作業 PNG。

角色表當時為 1536 × 1024 px，含正面、四分之三全身及臉部特寫；提示要求的小眉缺口不夠穩定，沒有列為後續必須重現的身分特徵。

| 當時使用的素材 | 用途 | 整理後狀態 |
| --- | --- | --- |
| 三張 HTML 截圖 | 文字、數量、幾何關係與讀序 | 已清理截圖，保留三份 HTML，可用渲染腳本重新輸出 |
| original-guide-v1.png | 原創角色身分 | 已清理中間圖片；保留實際外觀說明及建立提示詞 |
| 001-volleyball-basics-jojo-v1.png | 正式排球的畫法與版型參考 | 已清理舊忍者試作；保留採用畫法與修正原因的紀錄 |
| jojo-sc-jotaro-official.png | 角色表的身體、衣褶與墨線參考 | 已清理下載副本；[官方角色頁](https://jojo-portal.com/en/anime/sc/character/01/) |
| jojo-sc-ep02-official.jpg | 角色表及正式排球的臉部與陰影參考 | 已清理下載副本；[官方各集介紹](https://jojo-portal.com/en/anime/sc/story/) |
| 排球正式 PNG | 籃球與足球的系列畫法參考 | 保留於 png/，同時是三件作業之一 |

外部動畫素材是畫法參考，不是本專案自行生成的作品。以下原始提示中的舊檔名保留當時輸入關係，**不代表這些中間圖片仍存在或新圖仍須使用它們**。本資料夾保留完整的繳交證據文字與成品，但不是保留所有歷史圖片輸入的重現封存包。

## 對照作業要求與尚待填寫事項

四項內容在上方均有對應：工具及風格設定、流程、三件 PNG、風格一致性與修正說明。繳交前填入學校、學號、系級、姓名；標題格式為「學校 學號 系級 姓名 主題」，主題可省略。期限依公告為 12/07 23:59，遲交 12/08 16:00。

三件目前都是 A4 教學圖卡；換運動主題不等同已達 9～10 分標準的「不同用途或尺寸」。若日後要補強，仍可另做海報或封面；本次資料夾整理沒有新增作品，也不保證分數。

## 後續專案規則

現行 [skill](../../.agents/skills/jojo-learning-cards/SKILL.md) 與 [角色規則](../../.agents/skills/jojo-learning-cards/references/character.md) 採 random-cast-v1，供未來新作品使用。不得用它們冒充這批圖片的原始生成設定。專案入口為 [AGEND.md](../../AGEND.md)；可重用的 HTML 檢查工具為 [render-html.cjs](../../scripts/render-html.cjs)。

## 附錄：實際生成提示詞

以下五段從既有製作紀錄逐字保留，順序為角色建立、排球、籃球、籃球局部修正、足球。中間圖片已清理，文字仍記錄當時的實際用法。

### 角色建立

```text
Create a NEW original recurring educational sports character reference sheet for three beginner sports posters, in the recognizable drawing style of the JoJo's Bizarre Adventure: Stardust Crusaders television anime. Use the two supplied official images ONLY as art-style references: sculpted brow, nose, cheek, lip and jaw planes, strong ink outlines, controlled small hatching clusters, clearly bounded cel shadows and athletic anatomical construction. Do not copy either existing character's identity, hairstyle, hat or costume.

The new original guide is named Cheng (澄), a friendly focused young ADULT athlete around 20, slightly androgynous, lean athletic shoulders and arms, not a bodybuilder. Approximately seven-head natural athletic proportions, an angular but approachable face, warm wheat-tan skin, amber-brown eyes with an intent gaze. Short DARK CHESTNUT BROWN hair, LEFT side part, a compact wavy quiff sweeping to the RIGHT, neatly short sides. Keep one small natural notch in the OUTER end of the LEFT eyebrow as a subtle identity cue. No facial hair. No large scars, tattoos, accessories, hats, bandanas, forehead plates, capes, scarves or ninja clothing.
Outfit: simple unbranded deep purple short-sleeve athletic jersey, narrow GOLD V-neck trim and two slim gold side panels, matching purple athletic shorts with gold side piping; off-white sports socks and ivory indoor athletic shoes with dark purple accents. No letters, no team logo, no jersey number. Face, hair, body and outfit remain exactly the same in every view.
Show THREE clear consistent views on a clean warm ivory background: full-body front, full-body three-quarter, and a large head-and-shoulders close-up. Full feet visible in the first two views. No sports equipment or background scene. No labels, no text, no watermarks.
Style: bold but precise 2D anime ink, sculpted facial planes, fine hatching concentrated at plane turns, planar hard cel shadows with upper-left warm light and violet/cool-blue shadow accents. Friendly determined expression with closed mouth or a very slight confident smile, not sinister or aggressive. Keep facial anatomy, chestnut side-part quiff and gold-trimmed purple jersey especially recognizable for future matching. This is an original everyday athlete in JoJo TV-anime drawing language, not a JoJo canon character or a ninja.
Landscape reference sheet, desired 1536 x 1024 pixels, opaque background.
```

### 排球正式圖

```text
Use case: scientific-educational.
Create a NEW finished beginner volleyball teaching illustration, portrait A4 aspect ratio 210:297, target 2480 x 3508 px (or highest supported near-A4 portrait resolution). Opaque PNG. Illustration-dominant, highly readable Traditional Chinese, no watermark.

INPUT ROLES:
1. original-guide-v1.png is the ONLY identity reference for the recurring main character Cheng: original adult athlete, sculpted angular friendly face, amber eyes, chestnut short wavy side-part hair, purple short-sleeve sports jersey with narrow gold V-neck and gold side stripes, matching shorts. Reproduce this identity faithfully.
2. HTML screenshot is the exact educational structure, labels, counts and reading order. Turn its stick figures into real anime illustration; do not use the screenshot as the finished image.
3. Previous JoJo volleyball sample is STYLE AND PAGE DESIGN ONLY: inking, facial plane shading, fine hatching, violet gym with warm gold window light, ivory caption panels, striking slanted action panels. Replace ALL old people. Never copy its ninja clothing, headband, orange scarf or hair.
4. Official episode portrait is face/ink/shadow STYLE ONLY, not character identity.

DRAWING STYLE: recognizably JoJo's Bizarre Adventure: Stardust Crusaders television anime throughout the entire image, including background and sports objects. Sculpted eyebrows, nose bridge, cheek and jaw planes; substantial clean contours and fine controlled hatching; flat colors and sharply bounded cel shadows; anatomical athletic shoulders and hands; dramatic but educationally readable poses. Deep violet #4F325F and gray-blue #42576A shadows, gold #D7A34D light from upper left, dark ink #20202C, warm ivory #F5ECDD text panels. No soft airbrushed game art, chibi, 3D, photorealism or random sound-effect lettering. Spacious indoor volleyball gym, timber flooring and high windows.

LAYOUT: close to reference 3, with generous edges and a large title top-left plus a portrait of the NEW chestnut-haired guide top-right. Top ivory teaching strip: left top-down court with EXACTLY six dark filled dots on the left and six outlined dots on the right, separated by net; right small volleyball landing icon and +1. Main middle sequence is the largest illustration area: three separate slanted panels for three DIFFERENT teammates playing one rally.
- Panel 1 接球: Cheng from identity reference bends knees and joins straight forearms into a clear platform under a descending volleyball. Bare wrists, no bandages.
- Panel 2 舉球: a clearly different teammate with short straight black hair sets the ball above forehead using both open hands. Matching team purple-gold sports kit.
- Panel 3 攻擊: a different teammate with a dark auburn ponytail jumps and contacts ball with raised hitting hand, ball clearly ABOVE the net. The NON-HITTING forearm is folded across the torso on the side AWAY FROM THE NET. Both hands and body have a large unmistakable gap from the net; nobody grips or touches the net. No overlapping net-hand silhouettes. Clear five-finger hands where visible.
Connect panels with warm gold rightward arrows and small 1/2/3 numbers.
Lower-left: rotation diagram has EXACTLY six dots, three along top, three along bottom. Arrows form one clockwise cycle: top-left -> top-middle -> top-right -> bottom-right -> bottom-middle -> bottom-left -> top-left. Net across top.
Lower-right: clear 25 and 15 score tiles plus win-by-two and first-to-three-sets conditions. Bottom ivory ribbon conclusion.

TEXT: Render exactly the following Traditional Chinese strings, in clear bold sans-serif-like lettering, with strong contrast. Include all, no invented commentary:
排球入門
室內六人制
每隊 6 人
球落對方場內，得 1 分
3 次內回擊，攔網不計
接球
舉球
攻擊
接發球方得分，順時針輪轉
25 分一局
第 5 局 15 分
須領先 2 分
先贏 3 局獲勝
一起讓球不落地！
Optional numeric panel labels 1, 2, 3 and +1 are allowed, no other text. Preserve exact rules, correct diagram counts and clockwise arrows. The short wording about landing is one example of scoring, not a complete list. This is a friendly teaching poster, no combat or ninja accessories. Keep substantial illustrated characters and gym atmosphere, not just a text-heavy infographic.
```

### 籃球正式圖與球衣修正

原始生成：

```text
Use case: scientific-educational. Create one NEW finished beginner sports teaching illustration as opaque PNG, portrait A4 aspect 210:297, desired 2480 x 3508 pixels or highest supported near-A4 portrait size. Large, clear Traditional Chinese type. Illustration-dominant with real athletic action poses and hand-drawn environmental depth, not a plain vector diagram or screenshot.
The recurring original adult athlete Cheng must precisely match original-guide-v1.png: amber eyes, sculpted friendly angular face, short chestnut brown wavy side-part quiff, purple short-sleeve athletic jersey with a narrow gold V-neck and two slim gold side panels, matching shorts. Ivory sports shoes with purple accents. Preserve the same face, hair, age and build in every appearance. No canonical anime characters, ninja clothes, headbands, hats, capes or scarves.
STYLE MUST MATCH the supplied finished volleyball poster: recognizable JoJo's Bizarre Adventure: Stardust Crusaders TV-anime drawing language on faces, bodies, clothes, objects and scenery. Defined eyebrow/nose/cheek/jaw/lip planes; substantial clean contours, precise thin inner lines and concentrated fine hatching; strongly bounded flat cel shadows, clearly modeled anatomy. Dramatic readable poses, upper-left warm gold light with violet/cool-blue shadows. Dark ink #20202C, violet #4F325F, gray blue #42576A, gold #D7A34D, ivory #F5ECDD. Make a consistent companion poster in the same series, same bold title scale, upper-right character portrait, dark blue-violet section bands, slanted cream caption labels, warm gold highlighted numbers and ivory lower teaching panels. No random decorative sound effects, watermarks, branding, soft airbrush, 3D or photorealism.

INPUT ROLES:
1 original-guide-v1.png: ONLY recurring character identity.
2 002-basketball-basics HTML screenshot: EXACT basketball facts, layout reading order, diagram geometry and text.
3 finished 001-volleyball-basics.png: STYLE AND SERIES DESIGN only. Do not include volleyball facts, volleyball balls, volleyball nets or volleyball-specific action poses.

BASKETBALL CONTENT AND COMPOSITION:
A spacious indoor basketball gym with timber floor, hoop/backboard and high windows, violet architectural shadows and warm gold sunlight.
Top: large title left, new portrait of Cheng right (same identity, different friendly focused expression). Under it ivory strip with 每隊 5 人 and a top-down court showing EXACTLY five filled dots on left and five differently colored dots on right, separated by halfcourt line and center circle. No court net.
Center: dark band 投進得幾分？ then THREE LARGE independent slanted illustrated comparison panels, not a time sequence; NO connecting arrows. Each has a substantial full or three-quarter athlete action scene and a SMALL simple top-down court inset matching the reference diagram for unambiguous shot location. All three examples may use Cheng because they are separate scoring situations.
- LEFT: FREE THROW. Cheng set-shooting calmly from behind the free throw line, no opponent touching him, ball above head with fingers in a correct shooting release toward a visibly positioned hoop. Show his feet behind the straight free-throw line. The inset shows shot marker just behind the free throw line and INSIDE the three-point arc. Caption 罰球 1 分.
- MIDDLE: TWO-POINT shot. Cheng making a jump shot nearer the basket within the three-point arc. Clear hoop and court depth. The small court inset shows one dot well INSIDE the arc, not on or beyond it. Caption 兩分區 2 分.
- RIGHT: THREE-POINT shot. Cheng taking a longer shot, both feet clearly BEYOND the three-point arc and behind it before release. Ball travels in an arc toward a farther hoop. The small court inset shows one dot far OUTSIDE the arc, away from basket. Caption 三分線外 3 分.
No dunks counted as 3, no 1-point ordinary shot. Basketballs are orange with black seams, never volleyball panels.
Lower-left: illustration of Cheng bending slightly while dribbling ONE ball with ONE hand, ball near floor, other hand naturally separate. Two short captions 帶球前進要運球 and 停球後，傳球或投籃. His feet, floor and ball must read correctly; no carrying the ball while running.
Lower-right: four separate small clock tiles each labeled 10; header 4 節，每節 10 分鐘, followed by 平手再打延長賽 and 總分較高者獲勝. It is FIBA, not NBA; no 12-minute quarters.
Bottom ribbon: 用傳球創造得分機會！

EXACT Traditional Chinese text to include, all readable:
籃球入門
FIBA 五人制
每隊 5 人
投進得幾分？
罰球 1 分
兩分區 2 分
三分線外 3 分
帶球前進要運球
停球後，傳球或投籃
4 節，每節 10 分鐘
平手再打延長賽
總分較高者獲勝
用傳球創造得分機會！
Four additional 10 numerals in clock tiles are allowed. Do not add other wording or a large table of rules. Prioritize correct court geometry, same character and clear Traditional Chinese while retaining the rich anime illustration of the volleyball reference.
```

局部修正：

```text
Edit the first supplied image, the finished basketball teaching poster, with ONLY one localized uniform-consistency correction. Preserve all text, title, diagrams, numbers, faces, hairstyles, poses, court layout, lighting, hatching, framing and pixel dimensions exactly.
In the THREE CENTRAL SHOOTING PANELS ONLY, change the basketball player's jersey to the plain SHORT-SLEEVE purple-gold athletic jersey from the second image (original-guide-v1.png) and from the large header portrait/lower dribbling illustration already on the poster:
- Remove ALL black jersey numbers/letters/logos from the backs and shorts. Fill those small areas with correctly shaded unmarked purple fabric.
- Add the same modest short purple sleeves ending at the upper arms; preserve the arm positions and athletic anatomy. Retain the gold V-neck and gold side stripes.
The jersey must be the same unnumbered short-sleeve sports outfit in all three shooting panels, the header portrait, and the lower-left dribbling illustration.
Do not change or remove ANY teaching numerals: five players per side, 罰球 1 分, 兩分區 2 分, 三分線外 3 分, four 10-minute clocks, the title and every Traditional Chinese sentence must be untouched. Keep all current court insets, basketballs, shooting geometry and arrows.
Keep the same original chestnut-haired Cheng identity and JoJo: Stardust Crusaders anime style everywhere. No new numbers, no new writing, no redesign, no cropping, no transparent background. Return the whole corrected portrait A4-proportion poster.
```

### 足球正式圖

```text
Use case: scientific-educational. Create one NEW finished beginner sports teaching illustration as opaque PNG, portrait A4 aspect 210:297, desired 2480 x 3508 pixels or highest supported near-A4 portrait size. Large, clear Traditional Chinese type. Illustration-dominant with real athletic action poses and hand-drawn environmental depth, not a plain vector diagram or screenshot.
The recurring original adult athlete Cheng must precisely match original-guide-v1.png: amber eyes, sculpted friendly angular face, short chestnut brown wavy side-part quiff, purple short-sleeve athletic jersey with a narrow gold V-neck and two slim gold side panels, matching shorts. Ivory sports shoes with purple accents. Preserve the same face, hair, age and build in every appearance. No canonical anime characters, ninja clothes, headbands, hats, capes or scarves.
STYLE MUST MATCH the supplied finished volleyball poster: recognizable JoJo's Bizarre Adventure: Stardust Crusaders TV-anime drawing language on faces, bodies, clothes, objects and scenery. Defined eyebrow/nose/cheek/jaw/lip planes; substantial clean contours, precise thin inner lines and concentrated fine hatching; strongly bounded flat cel shadows, clearly modeled anatomy. Dramatic readable poses, upper-left warm gold light with violet/cool-blue shadows. Dark ink #20202C, violet #4F325F, gray blue #42576A, gold #D7A34D, ivory #F5ECDD. Make a consistent companion poster in the same series, same bold title scale, upper-right character portrait, dark blue-violet section bands, slanted cream caption labels, warm gold highlighted numbers and ivory lower teaching panels. No random decorative sound effects, watermarks, branding, soft airbrush, 3D or photorealism.

INPUT ROLES:
1 original-guide-v1.png: ONLY recurring character identity.
2 003-football-basics HTML screenshot: EXACT soccer facts, diagram counts, layout and short captions.
3 finished 001-volleyball-basics.png: STYLE AND SERIES DESIGN only. Replace the gym by an OUTDOOR ASSOCIATION FOOTBALL pitch. No volleyball facts, basketball objects or American football.

FOOTBALL CONTENT AND COMPOSITION:
An outdoor stadium with green grass and clearly marked white lines, distant stands with violet/cool gray-blue shadows, golden sunlight from upper-left. Retain the same inking, face style, hatching and purple-gold palette balance as the volleyball companion. Soccer balls have black/white patches. Cheng retains purple-gold jersey and shorts; use appropriate ivory-purple soccer boots and socks.
Top-left large title 足球入門, subtitle 十一人制, upper-right portrait of Cheng with the same chestnut wavy quiff and amber eyes.
Upper ivory teaching strip has two parts:
LEFT: 每隊 11 人（含守門員） above a small TOP-DOWN one-team diagram. EXACTLY ELEVEN circular player markers total: one GOLD goalkeeper near left goal, then four dark dots in a vertical column, another four dark dots in a vertical column, then two dark dots near right side. 1 + 4 + 4 + 2 = 11. No extra ornamental circles that look like players.
RIGHT: a clear small TOP-DOWN goal diagram, accurately following the HTML: goal line vertical, field to left, goal net to right, two posts at ends of the goal mouth. One soccer ball FULLY beyond the goal line on the net side, between the two posts; a visible large gap at least one ball radius separates the ball's left edge from the line. One arrow from field into goal. Do not put ball on/straddling the line. Caption 整顆球進入球門，才算進球. This is a schematic view from above, not the perspective of the main action scene.
Large middle sequence: three slanted anime action panels labelled 控球, 傳球, 射門 with gold arrows left to right, similar graphic language to volleyball. First: Cheng gently dribbles a ball close to his foot on the grass, never using hands. Second: Cheng uses inside of foot to pass to a clearly different black-haired teammate. Third: that different teammate shoots toward a goal; plant foot beside ball, striking leg follows through, goal ahead. Proper soccer kicks, anatomy and foot contact. This sequence illustrates a common cooperative option, not a mandatory rule. No fighting or magical attacks.
Lower-left teaching area: include a compact hand/ball prohibition symbol near 一般球員不可故意用手碰球; below, a simple half-pitch inset highlights ONLY the goalkeeper's own penalty area in transparent gold. A different goalkeeper in gray-teal shirt and goalkeeper gloves catches an OPPONENT'S shot safely inside that area in an adjacent small illustration. No teammate back-pass by hand. Use caption 守門員在己方罰球區內，可依規則用手, split into two readable lines. Keep goalkeeper visually different from purple-gold outfield Cheng.
Lower-right: paired time tiles for 上半場 and 下半場, each 45, header 上、下半場各 45 分鐘. Then 另有補時 and 進球較多者獲勝.
Bottom ivory ribbon: 用傳球找到射門空間！

EXACT Traditional Chinese text, include all and no invented wording:
足球入門
十一人制
每隊 11 人（含守門員）
整顆球進入球門，才算進球
控球
傳球
射門
一般球員不可故意用手碰球
守門員在己方罰球區內，可依規則用手
上、下半場各 45 分鐘
上半場
下半場
45
45
另有補時
進球較多者獲勝
用傳球找到射門空間！
Clear bold Traditional Chinese and numbers, strong contrast, comfortable margins. Teach with substantial illustrations, not tiny densely packed words. Match the volleyball companion poster's overall visual voice precisely.
```

