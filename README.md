# ABYSS — 観測記録ノベル

ABYSS組（全10体）を題材にした、ブラウザで遊べるノベルゲーム。
原作・制作：ぱんだ

公開予定URL（GitHub Pages、リポジトリ名 abyss-novel を想定）：未公開（準備中）

## ファイル構成

| ファイル | 内容 |
|---|---|
| `index.html` | 画面（タイトル／ゲーム／LOG／CHAPTER／CREDITS／ENDING） |
| `style.css` | デザイン（`index.html` から `style.css?v=1` で読み込み） |
| `script.js` | 物語データ（STORY）とノベルエンジン（`script.js?v=1`） |
| `images/` | 対象10体の立ち絵（chrono / alice / nox / alias / echo / replica / veil / gravity / oracle / core） |
| `voices/` | 音声ファイル置き場（現在は空。README.txt あり） |

※ `style.css` / `script.js` を更新したら、`index.html` の `?v=` 番号も一緒に上げること（古いキャッシュ対策）。

## 遊び方

- タップ／クリック（または Space / Enter）でセリフ送り。タイプ途中で押すと全文表示。
- 選択肢で分岐。集めた「欠片」と hint が結末を変える。
- LOG：読み返し / AUTO：自動再生 / VOICE：音声 ON・OFF / 速度：文字表示速度（遅い・普通・速い）
- SAVE：今いる場面の先頭から再開できる形で保存（ブラウザに保存）。タイトルに CONTINUE が出る。
- CHAPTER：到達した章から開始できる。END COLLECTION：到達したエンディングがタイトルに記録される。

## 声キャスティング（決定済み・全員「収録予定」）

音声ファイルはまだ入っていません。`script.js` の各セリフの `voice` は空で、無音で進みます。

| 役 | 声 | クレジット表記 |
|---|---|---|
| 施設システム音声 | ナースロボ＿タイプＴ | VOICEVOX:ナースロボ＿タイプＴ |
| NO.01 クロノ | 離途（シリアス） | VOICEVOX:離途（シリアス） |
| NO.04 アリス | 小夜/SAYO | VOICEVOX:小夜/SAYO |
| NO.07 ノクス | 青山龍星（囁き） | VOICEVOX:青山龍星（囁き） |
| NO.09 仮名2025 | 満別花丸（ボーイ） | VOICEVOX:満別花丸（ボーイ） |
| NO.11 エコー | 冥鳴ひまり | VOICEVOX:冥鳴ひまり |
| NO.13 レプリカ | Voidoll | VOICEVOX:Voidoll |
| NO.15 ヴェール | WhiteCUL | VOICEVOX:WhiteCUL |
| NO.19 グラビティ | 玄野武宏 | VOICEVOX:玄野武宏 |
| NO.24 オラクル | No.7 | VOICEVOX:No.7 |
| NO.99 アビス・コア | あいえるたん | VOICEVOX:あいえるたん |

ゲーム内の CREDITS 画面にも、上記を「収録予定」として全員分表示しています。
`script.js` 冒頭の `VOICE_CAST` が対応表の元データです。

（計画メモ：他作品キャラの声候補として VOICEVOX:栗田まろん があるが、本作のクレジットには表示しない。）

## 音声ファイルの追加方法

1. VOICEVOX（Web版またはPC版）でセリフ音声を作り、mp3（または wav を mp3 化）で書き出す。
2. `voices/` フォルダに、命名ルールで置く（詳細は `voices/README.txt`）。
   - システム音声：`system-001.mp3`〜 / 各対象：`<対象id>-001.mp3`〜（例：`chrono-001.mp3`）
3. `script.js` の `STORY` の該当セリフに `voice: "chrono-001.mp3"` とファイル名を書く。
4. セリフ表示時に自動再生され、VOICE ボタンで再生し直せる。ファイルが無い・読み込めない場合は静かに無音で進む。
5. `index.html` の `script.js?v=` 番号を上げて公開する。

## 物語あらすじ

新任観測者として地下収容施設ABYSSに着任した「あなた」。前任観測者は行方不明で、未読ログには「まってたよ」の一行だけ。
面会で対象たちと出会い、警報の夜を経て、最深部の封印端末で最後の選択をするまでの一夜〜二日の物語。

- PROLOGUE「着任」 / CHAPTER 1「面会」（クロノ・アリス・エコー・オラクル） / CHAPTER 2「異常」（ノクス or グラビティ、ヴェール、レプリカ、仮名2025） / FINAL「封印端末」（アビス・コア）

## エンディング（ネタバレ）

| END | 条件 |
|---|---|
| END A — 封印 | 封印コード `SEAL ABYSS-99-OMEGA` を入力する。コードの全体像（前任者メモで codeFull）か、前半の hint（オラクル面会で codeHint）を掴んでいる必要がある。どちらも無いとうろ覚え入力になり照合失敗 → 開放ルートへ流れる。 |
| END B — 崩壊 | 最終選択で「全区画を開放する」を選ぶ。または封印コード照合に失敗した後、開放へ進む。 |
| END C — 記録（真END） | 最終選択で「欠片を端末にかざす」を選ぶ時点で、欠片（flags の fragments）が3つ以上。欠片は各面会・事件の選択で最大4つ（クロノ／アリス／エコー／ノクス or グラビティ）手に入る。欠片が2つ以下だと扉は開かず、選択画面に戻る。 |

## 検証メモ（公開前）

- `node --check script.js`：構文OK。
- 物語ノード38個・セリフ250行、全ノード到達可能、next / choices の接続先欠け無しを確認済み。
- 分岐シミュレーションで END A（2経路）／END B／END C の到達を確認済み。
