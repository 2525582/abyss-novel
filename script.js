"use strict";
/* ============================================================
ABYSS — 観測記録ノベル
原作・制作：ぱんだ
------------------------------------------------------------

1. voices/ フォルダに音声ファイル（mp3）を置く。
命名：システム音声 = voices/system-001.mp3 のように連番
各対象 = voices/<対象id>-001.mp3（例：voices/chrono-001.mp3）
2. 下の STORY の各セリフに voice: "ファイル名" を書く（例：voice: "chrono-001.mp3"）。
voice が空のセリフは無音で進む（ボタンも出ない）。
3. VOICE_CAST は「誰の声を誰が担当するか」の対応表。クレジット表示の元データ。
============================================================ */

/* 声の担当対応表（収録予定を含む） */
const VOICE_CAST = {
system: { label: "施設システム音声", credit: "VOICEVOX:ナースロボ＿タイプＴ", filePrefix: "system"},
chrono: { label: "クロノ", credit: "VOICEVOX:離途（シリアス）", filePrefix: "chrono"},
alice: { label: "アリス", credit: "VOICEVOX:小夜/SAYO", filePrefix: "alice"},
nox: { label: "ノクス", credit: "VOICEVOX:青山龍星（囁き）", filePrefix: "nox"},
alias: { label: "仮名2025", credit: "VOICEVOX:満別花丸（ボーイ）", filePrefix: "alias"},
echo: { label: "エコー", credit: "VOICEVOX:冥鳴ひまり", filePrefix: "echo"},
replica: { label: "レプリカ", credit: "VOICEVOX:Voidoll", filePrefix: "replica"},
veil: { label: "ヴェール", credit: "VOICEVOX:WhiteCUL", filePrefix: "veil"},
gravity: { label: "グラビティ", credit: "VOICEVOX:玄野武宏", filePrefix: "gravity"},
oracle: { label: "オラクル", credit: "VOICEVOX:No.7", filePrefix: "oracle"},
core: { label: "アビス・コア", credit: "VOICEVOX:あいえるたん", filePrefix: "core"}
/* 計画メモ（表示しない）：棘薔薇など他作品キャラの声には VOICEVOX:栗田まろん を候補とする */
};

/* 登場対象 */
const CHARACTERS = {
chrono: { name: "NO.01 クロノ", img: "images/chrono.jpg", color: "#9fd8e8", cls: "EUCLID", cam: "CAM 01", sector: "CONTAINMENT A-01", status: "収容状態：安定", pos: "center 22%"},
alice: { name: "NO.04 アリス", img: "images/alice.jpg", color: "#f0b8d8", cls: "KETER", cam: "CAM 04", sector: "CONTAINMENT B-04", status: "収容状態：鏡面監視中", pos: "center 18%"},
nox: { name: "NO.07 ノクス", img: "images/nox.jpg", color: "#8f9bb8", cls: "EUCLID", cam: "CAM 07", sector: "CONTAINMENT C-07", status: "収容状態：光量制限下で監視", pos: "center 26%"},
alias: { name: "NO.09 仮名2025", img: "images/alias.jpg", color: "#ff8f9d", cls: "APOLLYON", cam: "CAM 09", sector: "CONTAINMENT X-09", status: "収容状態：厳重監視", pos: "center 20%"},
echo: { name: "NO.11 エコー", img: "images/echo.jpg", color: "#a8e6b0", cls: "EUCLID", cam: "CAM 11", sector: "CONTAINMENT D-11", status: "収容状態：音響監視中", pos: "center 22%"},
replica: { name: "NO.13 レプリカ", img: "images/replica.jpg", color: "#d8d2f0", cls: "KETER", cam: "CAM 13", sector: "CONTAINMENT E-13", status: "収容状態：模倣観測中", pos: "center 20%"},
veil: { name: "NO.15 ヴェール", img: "images/veil.jpg", color: "#ffe1a8", cls: "KETER", cam: "CAM 15", sector: "CONTAINMENT F-15", status: "収容状態：認知影響・注意", pos: "center 16%"},
gravity: { name: "NO.19 グラビティ", img: "images/gravity.jpg", color: "#c9a8f0", cls: "KETER", cam: "CAM 19", sector: "CONTAINMENT G-19", status: "収容状態：重力場監視中", pos: "center 22%"},
oracle: { name: "NO.24 オラクル", img: "images/oracle.jpg", color: "#a8f0e0", cls: "SAFE", cam: "CAM 24", sector: "CONTAINMENT H-24", status: "収容状態：演算監視中", pos: "center 18%"},
core: { name: "NO.99 アビス・コア", img: "images/core.jpg", color: "#ff6b7a", cls: "APOLLYON", cam: "CAM 99", sector: "SECTOR OMEGA", status: "収容状態：施設と同期中", pos: "center 20%"},
system: { name: "SYSTEM", img: "", color: "#7fd4c1", cam: "SYS", sector: "FACILITY NETWORK", status: "音声回線：接続中", feedTitle: "SYSTEM ANNOUNCE", feedSub: "施設システム"},
prev: { name: "前任観測者（記録）", img: "", color: "#e8c877", cam: "ARCHIVE", sector: "RECORD ARCHIVE", status: "再生中：過去記録", feedTitle: "ARCHIVE LOG", feedSub: "前任観測者の記録"},
none: { name: "", img: "", color: "#f2f5fa", cam: "CAM --", sector: "OBSERVATION ROOM", status: "収容状態：待機中", feedTitle: "NO FEED", feedSub: "観測室"}
};

/* 章の定義（開始ノード） */
const CHAPTERS = [
{ id: "prologue", label: "PROLOGUE", title: "着任", start: "p01", desc: "新しい観測者の、最初の夜。"},
{ id: "ch1", label: "CHAPTER 1", title: "面会", start: "c01", desc: "モニター越しに、対象たちと出会う。"},
{ id: "ch2", label: "CHAPTER 2", title: "異常", start: "i01", desc: "施設に異変が起きる。誰を信じるか。"},
{ id: "final", label: "FINAL", title: "封印端末", start: "f01", desc: "最深部へ。集めた手がかりが、結末を決める。"}
];

/* ============================================================
STORY
ノード形式：
{ chapter, scene, label, lines:[{who, text, voice}], next}
{..., choices:[{text, goto, set:{...}, if:{...}}]}
{..., ending:{ id, title, text}}
who: "none" = 地の文 / "system" = 施設システム / 対象id
============================================================ */
const STORY = {

/* ---------- PROLOGUE ---------- */
p01: { chapter:"prologue", scene:"scene-facility", label:"観測室 — 深夜 0:00", lines:[
  {who:"none", text:"地下、何階分も下。エレベーターの表示は、途中で数字をやめた。"},
  {who:"none", text:"ここが統合収容施設「ABYSS」。表向き、この施設は存在しない。"},
  {who:"none", text:"私の仕事は「観測者」。収容された十体の対象を、モニター越しに見続けること。ただ、それだけのはずだった。"},
  {who:"system", text:"ようこそ、観測者。生体認証を確認しました。新規観測者として登録します。", voice:"system-001.mp3"},
  {who:"system", text:"前任観測者の登録は、現在、応答がありません。本日より、あなたが唯一の観測者です。", voice:"system-002.mp3"},
  {who:"none", text:"前任者。引継ぎの資料には、名前の欄が黒塗りになっていた。"},
  {who:"none", text:"退職したのか、異動したのか。それすら書かれていない。"},
  {who:"system", text:"観測室の端末に、未読の記録が1件あります。前任観測者の端末から、あなた宛てに残されたものです。", voice:"system-003.mp3"},
  {who:"none", text:"画面の隅で、未読マークが静かに点滅している。開くべきか、一瞬だけ迷った。"},
], next:"p02" },

p02: { chapter:"prologue", scene:"scene-dark", label:"未読ログ", lines:[
  {who:"none", text:"ログを開く。本文は、たった一行だった。"},
  {who:"prev", text:"まってたよ"},
  {who:"none", text:"送信日時は、3日前。前任者が「応答なし」になった、その日だ。"},
  {who:"none", text:"待っていた、とは誰を。私を、か。この椅子に座るはずだった、誰かを、か。"},
  {who:"system", text:"お知らせします。その記録の送信元は、施設内部ではありません。……訂正します。送信元の特定に失敗しました。", voice:"system-004.mp3"},
  {who:"none", text:"システムの声が、一瞬だけ乱れた気がした。"},
  {who:"system", text:"観測業務を開始してください。対象は全10体。危険度の高い対象から、順に状態を確認することを推奨します。", voice:"system-005.mp3"},
  {who:"none", text:"モニターに、十の区画が並ぶ。NO.01から、NO.99まで。"},
  {who:"none", text:"どの区画も静かだ。静かすぎる。まるで、全員がこちらを見ているみたいに。"},
], choices:[
  {text:"まず時計の狂った区画、NO.01を確認する", goto:"p03"},
  {text:"まず「まってたよ」の送信元を調べる", goto:"p04"},
]},

p03: { chapter:"prologue", scene:"scene-monitor", label:"NO.01 区画", lines:[
  {who:"none", text:"NO.01の区画。壁の時計が、三つある。どれも違う時刻を示していた。"},
  {who:"none", text:"端末の時刻表示まで、数秒ずつ進んでは戻る。私の腕時計だけが、正しい時を刻んでいる。……たぶん。"},
  {who:"chrono", text:"ああ、新しい人か。前の人は、もう来ないよ。"},
  {who:"none", text:"銀髪の青年が、カメラの死角から声をかけた。こちらを見ていないのに、私に話しかけている。"},
  {who:"chrono", text:"ぼくはクロノ。時間を、少しだけ触れる。……君の時間は、まだ綺麗だね。乱れていない。"},
  {who:"chrono", text:"忠告しておく。この施設では、時計を信じちゃいけない。信じていいのは、違和感だけだ。"},
  {who:"none", text:"通信は切れた。区画の時計は、三つとも同じ時刻を指していた。私が来る前から、ずっと止まっていた時刻を。"},
], next:"p05", set:{metChrono:true} },

p04: { chapter:"prologue", scene:"scene-monitor", label:"記録検索", lines:[
  {who:"none", text:"端末で送信元を検索する。結果は、すぐに返ってきた。"},
  {who:"system", text:"該当する記録はありません。そのログは、存在しないものとして処理されます。", voice:"system-006.mp3"},
  {who:"none", text:"存在しない。なのに、私は確かに読んだ。「まってたよ」と。"},
  {who:"none", text:"履歴を遡ると、前任者の観測記録は3日前で途切れていた。最後の記録だけ、文章が途中で終わっている。"},
  {who:"prev", text:"3日目。対象NO.09が、こちらの名前を呼んだ。名乗っていないのに。次にモニターを見る時は、"},
  {who:"none", text:"そこで終わっていた。次にモニターを見る時は、何だ。"},
  {who:"none", text:"背後のモニターが、ひとりでに明るくなった。NO.09の区画だった。"},
  {who:"alias", text:"やっと来たね。まってたよ。"},
  {who:"none", text:"通信は、すぐに切れた。私はまだ、ひと言も発していない。"},
], next:"p05", set:{metAliasEarly:true} },

p05: { chapter:"prologue", scene:"scene-facility", label:"観測室", lines:[
  {who:"system", text:"観測者へ。明朝より、定時面会を開始します。対象との会話は、すべて記録されます。", voice:"system-007.mp3"},
  {who:"system", text:"注意事項を読み上げます。対象の言葉を、すべて信じないこと。対象の言葉を、すべて疑わないこと。", voice:"system-008.mp3"},
  {who:"none", text:"矛盾した注意事項だ、と思った。システムは続ける。"},
  {who:"system", text:"そして。モニターの向こうから名前を呼ばれても、すぐには返事をしないこと。以上です。よい観測を。", voice:"system-009.mp3"},
  {who:"none", text:"初日は、こうして終わった。……終わった、はずだった。"},
  {who:"none", text:"端末を落とす直前、新しい未読が1件、増えていた。差出人不明。本文は空。"},
  {who:"none", text:"ただ、件名だけがあった。"},
  {who:"prev", text:"件名：あした、かがみの子に気をつけて"},
], next:"p06" },

p06: { chapter:"prologue", scene:"scene-dark", label:"観測室 — 深夜 2:00", lines:[
  {who:"none", text:"眠れないまま、観測室に戻った。モニターは全区画、静止画のように静かだ。"},
  {who:"none", text:"――いや。一つだけ、違った。NO.07の区画。隅の影が、カメラの映像の中でだけ、少し濃い。"},
  {who:"nox", text:"……みてる。みてる。あたらしい目が、みてる。"},
  {who:"none", text:"通信は開いていない。なのに、スピーカーのノイズに混じって、声がした。"},
  {who:"nox", text:"かげはね、嘘をつかない。君のかげは、まだ君の後ろにある。それでいい。それが、普通だ。"},
  {who:"none", text:"モニターを見直すと、影は元通りだった。私の影も、私の足元にある。"},
  {who:"none", text:"「普通」を確認しなければならない施設。それが、ここだ。"},
  {who:"system", text:"観測者。睡眠を推奨します。明朝の面会まで、残り5時間41分です。……訂正。残り時間の計算に、誤差が生じています。", voice:"system-010.mp3"},
  {who:"none", text:"誤差。クロノの区画の時計は、今も静かに狂い続けているのだろう。"},
  {who:"none", text:"私は仮眠室の明かりを落とした。落としたはずなのに、モニターの光だけが、まぶたの裏に残った。"},
], next:"c01" },

/* ---------- CHAPTER 1 ---------- */
c01: { chapter:"ch1", scene:"scene-facility", label:"観測室 — 2日目 朝", lines:[
  {who:"none", text:"2日目。端末の時刻は、今日は正しい。たぶん、正しい。"},
  {who:"system", text:"定時面会を開始します。本日の対象は4体。NO.01、NO.04、NO.11、NO.24です。", voice:"system-011.mp3"},
  {who:"system", text:"面会はモニター越しに行われます。対象の要求に応じる義務は、観測者にはありません。", voice:"system-012.mp3"},
  {who:"none", text:"最初の面会相手は、昨夜声をかけてきた青年だった。"},
], next:"c02" },

c02: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.01 クロノ", lines:[
  {who:"chrono", text:"やあ、観測者。昨夜はよく眠れた？　ぼくは眠っていない。3年前から、ずっと起きている。"},
  {who:"none", text:"NO.01 クロノ。時間を操る対象。危険度は中。だが、職員の記録には「会話時は時計を見るな」とあった。"},
  {who:"chrono", text:"君の後ろの時計、さっきから2秒おきに逆回りしているよ。……気づいていた？"},
  {who:"none", text:"振り返る。時計は正常だった。……今は。"},
  {who:"chrono", text:"はは、いい反応だ。前の観測者はね、時計ばかり見る人だった。だから、置いていかれたんだ。時間に。"},
  {who:"none", text:"「置いていかれた」とは、どういう意味か。聞くべきか、流すべきか。"},
], choices:[
  {text:"「前任者に何があったか、教えて」", goto:"c03", set:{trustChrono:1}},
  {text:"「時計の直し方を教えて」", goto:"c04"},
]},

c03: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.01 クロノ", lines:[
  {who:"chrono", text:"……君は、まっすぐ聞くんだね。いいよ、少しだけ教える。"},
  {who:"chrono", text:"前の観測者は、消えたんじゃない。「ずれた」んだ。施設の時間と、ほんの少しだけ。"},
  {who:"chrono", text:"今もこの施設のどこかにいる。声は届くのに、姿は合わない。ログだけが、時々届く。"},
  {who:"none", text:"「まってたよ」。あのログは、前任者本人から――時間のずれた場所から、届いたのかもしれない。"},
  {who:"chrono", text:"これ、欠片として持っておいて。いざという時、君の時間を「戻す」鍵になる。"},
  {who:"none", text:"クロノがカメラに手をかざすと、端末に小さな記録ファイルが増えた。「時間の欠片」とだけ名付けられていた。"},
  {who:"chrono", text:"じゃあね、観測者。次に会う時は、もっと時間が乱れているはずだ。楽しみにしている。"},
], next:"c05", set:{fragments:1, trustChrono:2} },

c04: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.01 クロノ", lines:[
  {who:"chrono", text:"時計の直し方？　簡単だよ。直そうとしないこと。"},
  {who:"chrono", text:"狂った時計は、この施設の正直な部分だ。正常な顔をしているもののほうが、よほど危ない。"},
  {who:"none", text:"クロノは笑って、それ以上は何も語らなかった。"},
  {who:"none", text:"面会時間は終わった。結局、前任者のことは何も聞けなかった。"},
], next:"c05" },

c05: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.04 アリス", lines:[
  {who:"none", text:"次の区画。NO.04 アリス。鏡の多い部屋で、少女がこちらを見て微笑んだ。"},
  {who:"alice", text:"こんにちは、観測者さん。今日もわたしのこと、見てくれるの？"},
  {who:"none", text:"声は無邪気だ。だが記録には、こうある。「対象の笑顔を数えるな。数が合わなくなる」"},
  {who:"alice", text:"ねえ、観測者さん。わたし、今、何人いるように見える？"},
  {who:"none", text:"モニターの中のアリスは一人。だが、背後の鏡には――二人、映っていた。一人は、私の方を見て。一人は、笑っていなかった。"},
  {who:"alice", text:"ふふ。当たり。鏡の中のわたしは、時々、わたしより先に動くの。"},
  {who:"alice", text:"昨日の夜もね、鏡のわたしが言ってた。「あたらしい観測者さんが来るよ」って。だから待ってたの。"},
], choices:[
  {text:"「鏡の中のアリスは、何を知っているの？」", goto:"c06", set:{trustAlice:1}},
  {text:"「面会を終わりにする」", goto:"c07"},
]},

c06: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.04 アリス", lines:[
  {who:"alice", text:"鏡のわたしはね、見ちゃいけないものを見てるの。たとえば、前の観測者さんの最後の顔。"},
  {who:"alice", text:"泣いてなかったよ。驚いてた。「ああ、そういうことか」って顔。"},
  {who:"alice", text:"観測者さん。これ、あげる。鏡の欠片。割れた鏡は、映らないはずのものを映すんだよ。"},
  {who:"none", text:"面会終了後、私の机の上に、小さな鏡の欠片が置かれていた。誰が置いたのか、監視記録には何も残っていない。"},
  {who:"alice", text:"今度は、鏡の向こうで会おうね。……冗談。たぶん。"},
], next:"c08", set:{fragments:1, trustAlice:2} },

c07: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.04 アリス", lines:[
  {who:"alice", text:"ええー、もう終わり？　つまんない。"},
  {who:"alice", text:"いいよ。その代わり、覚えておいてね。観測者さんが見ているわたしは、いつも「後ろ姿」だってこと。"},
  {who:"none", text:"意味の分からない言葉を残して、アリスは鏡の前から離れた。"},
  {who:"none", text:"モニターを切る直前、鏡の中のアリスだけが、こちらを見て小さく手を振っていた。"},
], next:"c08" },

c08: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.11 エコー", lines:[
  {who:"none", text:"NO.11 エコー。音の対象。この区画の面会は、映像なし。音声だけが届く。"},
  {who:"echo", text:"……あたらしい、声だ。"},
  {who:"none", text:"若い声。だが、その直後に、まったく同じ声が遅れて繰り返した。"},
  {who:"echo", text:"……あたらしい、声だ。……声だ。"},
  {who:"system", text:"注意。NO.11は聞いた音を蓄積し、再生します。過去の職員の悲鳴、および観測者の発言も再生対象です。", voice:"system-013.mp3"},
  {who:"echo", text:"たすけて。たすけて。……あれ、今のは3年前の録音。気にしないで。"},
  {who:"none", text:"笑い混じりの声で言う。今の声は、本人のものか、誰かの再生か、区別がつかない。"},
  {who:"echo", text:"ねえ観測者。あんたの声、もっと聞かせて。あんたの声は、まだ「終わってない」から、綺麗なんだ。"},
], choices:[
  {text:"自分の名前を名乗る", goto:"c09"},
  {text:"名乗らず、質問だけする", goto:"c10"},
]},

c09: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.11 エコー", lines:[
  {who:"none", text:"私は、自分の名前を名乗った。次の瞬間、スピーカーから私の声が返ってきた。"},
  {who:"echo", text:"（私の声で）――まってたよ。"},
  {who:"none", text:"背筋が冷えた。あのログの文言を、私の声で。"},
  {who:"echo", text:"びっくりした？　これはね、3年前の音だよ。あんたじゃない人の声で、あんたへの言葉。"},
  {who:"echo", text:"前の観測者は、この言葉を何度も録音してた。誰かに届くように。声の欠片、あんたにも分けてあげる。"},
  {who:"none", text:"端末に音声ファイルが保存された。ファイル名は「こえのかけら」。再生時間は、わずか2秒。"},
  {who:"echo", text:"大事にしてね。声はね、嘘をつくけど、震えは嘘をつかないんだ。"},
], next:"c11", set:{fragments:1, trustEcho:2, namedSelf:true} },

c10: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.11 エコー", lines:[
  {who:"echo", text:"名乗らないんだ。賢いね。……でも、残念。"},
  {who:"echo", text:"あんたの声は、いつか必ず聞くことになるよ。この施設ではね、黙っていても、声は漏れるんだ。"},
  {who:"none", text:"スピーカーの向こうで、小さく笑う気配がした。"},
  {who:"echo", text:"じゃあ、質問に答えてあげる。前の観測者？　あの人の声は、今もこの施設のどこかで再生されてるよ。ずっと、同じ言葉を。"},
  {who:"none", text:"何の言葉かは、教えてくれなかった。"},
], next:"c11", set:{trustEcho:1} },

c11: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.24 オラクル", lines:[
  {who:"none", text:"最後の面会。NO.24 オラクル。未来を視る対象。区画は暗く、中央に大きな瞳のような装置が浮いている。"},
  {who:"oracle", text:"観測者。あなたの到着は、視えていました。3日前から。いえ、3年前から。"},
  {who:"none", text:"声は静かで、年齢も性別も判然としない。"},
  {who:"oracle", text:"予言を一つ、進呈します。今夜、この施設のどこかで、警報が鳴ります。"},
  {who:"oracle", text:"その時、あなたは二つの扉の前に立つ。一つは正しく、一つは正しい顔をしている。"},
  {who:"oracle", text:"そして、もう一つ。封印端末のコードについて。……聞きたいですか。"},
], choices:[
  {text:"「教えて。封印コードのことを」", goto:"c12", set:{trustOracle:1}},
  {text:"「予言は信じない」", goto:"c13"},
]},

c12: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.24 オラクル", lines:[
  {who:"oracle", text:"コードは、四つの部分から成ります。名、数字、扉、そして終わりの言葉。"},
  {who:"oracle", text:"名は、この施設の名。数字は、最深の対象の番号。……残りは、時が来れば分かります。"},
  {who:"none", text:"施設の名は ABYSS。最深の対象は NO.99。つまりコードの前半は「ABYSS-99」――"},
  {who:"oracle", text:"よく聞きましたね。それが、あなたの長所であり、短所です。"},
  {who:"oracle", text:"最後に一つ。封印は「救い」ですが、正解とは限りません。欠片を集めた者には、別の扉が見えるでしょう。"},
  {who:"none", text:"面会は終わった。オラクルの言葉は、頭の隅に静かに残り続けた。"},
], next:"i01", set:{codeHint:true, trustOracle:2} },

c13: { chapter:"ch1", scene:"scene-monitor", label:"面会 — NO.24 オラクル", lines:[
  {who:"oracle", text:"結構です。信じない者の未来ほど、視えにくいものはありません。"},
  {who:"oracle", text:"ですが、覚えておいてください。警報の夜、二つの扉の前に立つのは、あなたです。"},
  {who:"oracle", text:"そして、コードを入力する指が震えるのも、あなたです。では、また。"},
  {who:"none", text:"通信は切れた。信じない、と言ったはずなのに。私の手は、少しだけ震えていた。"},
], next:"i01" },

/* ---------- CHAPTER 2 ---------- */
i01: { chapter:"ch2", scene:"scene-sector", label:"観測室 — 2日目 深夜", lines:[
  {who:"none", text:"深夜。仮眠室で目を閉じた、その時だった。"},
  {who:"system", text:"警報。警報。Bセクターにて、収容異常を検知しました。観測者は、直ちに観測室へ戻ってください。", voice:"system-014.mp3"},
  {who:"none", text:"オラクルの予言通りだった。モニターを開くと、二つの区画で同時に異常が起きていた。"},
  {who:"system", text:"異常発生区画は、NO.07 ノクスの区画、および NO.19 グラビティの区画です。両区画の同時対応は推奨されません。", voice:"system-015.mp3"},
  {who:"none", text:"二つの扉。一つは正しく、一つは正しい顔をしている――オラクルの声が、頭の中で再生された。"},
  {who:"none", text:"どちらを先に確認するか。選ばなければならない。"},
], choices:[
  {text:"NO.07 ノクスの区画へ（影の対象）", goto:"i02"},
  {text:"NO.19 グラビティの区画へ（重力の対象）", goto:"i03"},
]},

i02: { chapter:"ch2", scene:"scene-dark", label:"Bセクター — NO.07 区画前", lines:[
  {who:"none", text:"ノクスの区画は、照明が落ちていた。非常灯の赤だけが、廊下を弱く照らす。"},
  {who:"none", text:"ノクスは影に寄生する対象。職員の記録：「自分の影を、時々数えること」"},
  {who:"nox", text:"……あたらしい、かげ。"},
  {who:"none", text:"声は、私の足元から聞こえた。見下ろすと、私の影が――私より先に、動いた。"},
  {who:"nox", text:"まえの観測者のかげ、まだここにいる。歩き方、そっくり。君も、すぐ同じになる。"},
  {who:"none", text:"懐中電灯を影に向けると、声は遠ざかった。影の中に、小さな黒い欠片が落ちている。"},
  {who:"nox", text:"それ、持っていっていい。影の欠片。……光のある場所では、開けないで。"},
  {who:"none", text:"欠片を拾うと、区画の照明が戻った。ノクスは、いつもの隅に戻っている。私の影も、今は私のものだった。"},
], next:"i04", set:{fragments:1, metNox:true} },

i03: { chapter:"ch2", scene:"scene-sector", label:"Bセクター — NO.19 区画前", lines:[
  {who:"none", text:"グラビティの区画に近づくにつれ、体が重くなる。端末が、手の中で鉛のように沈んだ。"},
  {who:"gravity", text:"おっと、観測者。あんまり近づくな。俺のそばは、落ちるぞ。色んなものが。"},
  {who:"none", text:"NO.19 グラビティ。特異点のコアを持つ対象。声は意外なほど、人懐っこかった。"},
  {who:"gravity", text:"警報？　ああ、俺じゃない。俺はただ、区画の隅に「落ちてきたもの」を溜めてただけだ。"},
  {who:"none", text:"グラビティが指した先。区画の隅に、職員の名札、古い端末、そして――観測者の腕章が、山になっていた。"},
  {who:"gravity", text:"全部、この施設に「落ちてきた」ものさ。持ち主は、もう取りに来ない。"},
  {who:"gravity", text:"その腕章、持っていくか？　前の持ち主のやつだ。……重さの欠片も一緒にくれてやる。"},
  {who:"none", text:"腕章と欠片を受け取った。欠片は、見た目よりずっと重かった。"},
], next:"i04", set:{fragments:1, metGravity:true, prevBadge:true} },

i04: { chapter:"ch2", scene:"scene-facility", label:"観測室", lines:[
  {who:"none", text:"観測室に戻ると、モニターの画面が、見たことのない色をしていた。"},
  {who:"veil", text:"おや、観測者。驚かせてしまいましたか。色は、私が少しだけ直しておきました。"},
  {who:"none", text:"NO.15 ヴェール。丁寧な声。だが、画面の色は反転し、私の顔まで別人のように見える。"},
  {who:"veil", text:"ご安心を。危険なことは何も起きていません。警報は誤報。すべて、安全です。"},
  {who:"none", text:"安全、という言葉が、これほど信用できなく聞こえたことはない。"},
  {who:"veil", text:"観測者。あなたは少し、見すぎている。前任の方も、そうでした。見すぎて、聞きすぎて、最後は――"},
  {who:"veil", text:"失礼。続きは、ご自身で確かめてください。画面の色は、元に戻しておきますね。"},
  {who:"none", text:"色は戻った。だが、モニターに映る私の顔だけ、一瞬遅れて元に戻った気がした。"},
], choices:[
  {text:"ヴェールの言葉を記録し、疑う", goto:"i05", set:{doubtVeil:true}},
  {text:"ヴェールの言葉を受け入れる", goto:"i06"},
]},

i05: { chapter:"ch2", scene:"scene-facility", label:"観測室 — 記録照合", lines:[
  {who:"none", text:"警報の記録を照合した。発生源はBセクターではない。……最深部、NO.99の区画だった。"},
  {who:"none", text:"警報は、最深部から発信され、Bセクターの異常として「見せかけ」られていた。ヴェールは、それを知っていたはずだ。"},
  {who:"system", text:"記録の照合を完了しました。最深部の活動レベルが、上昇しています。封印端末の起動準備を、推奨します。", voice:"system-016.mp3"},
  {who:"none", text:"端末の奥に、前任者の未送信メモが残っていた。"},
  {who:"prev", text:"封印コードの最後は「終わりの言葉」。オメガ。だが、封印が本当に正解なのか、俺には分からなくなってきた。欠片があれば、別の答えが見えるはずだ。"},
  {who:"none", text:"コードの全体像が見えた。「SEAL ABYSS-99-OMEGA」。だが、前任者は迷っていた。封印以外の答えを。"},
], next:"i07", set:{codeFull:true} },

i06: { chapter:"ch2", scene:"scene-facility", label:"観測室", lines:[
  {who:"none", text:"安全だと言われれば、信じたくなる。私は記録への照合を、後回しにした。"},
  {who:"system", text:"お知らせします。最深部の活動レベルが、上昇しています。……観測者の判断により、詳細な照合は省略されました。", voice:"system-017.mp3"},
  {who:"none", text:"システムの声が、どこか責めるように聞こえたのは、気のせいだろうか。"},
  {who:"none", text:"それでも、封印端末の準備は進んでいく。止まる理由は、もうなかった。"},
], next:"i07" },

i07: { chapter:"ch2", scene:"scene-monitor", label:"通信 — 差出人不明", lines:[
  {who:"none", text:"端末に、通信が割り込んだ。回線は、どの区画のものでもない。"},
  {who:"replica", text:"こんにちは、観測者。……あれ、今の挨拶、私の真似、上手くなってきたでしょう？"},
  {who:"none", text:"NO.13 レプリカ。対象は、観測者を真似る。声も、仕草も、やがて――立場までも。"},
  {who:"replica", text:"ねえ、知ってる？　この施設の観測者は、代々「交代」してきたんだって。"},
  {who:"replica", text:"前の観測者は、今、モニターの向こう側にいる。じゃあ、モニターのこちら側にいる「前の観測者」は、誰だと思う？"},
  {who:"none", text:"通信は切れた。モニターの中の私の映り込みが、一瞬だけ、私ではない笑い方をした気がした。"},
  {who:"none", text:"気のせいだ。そう思うことにした。思うことに、した。"},
], choices:[
  {text:"最深部へ向かう準備をする", goto:"f00"},
  {text:"もう一度、未読ログを開く", goto:"i08"},
  {text:"記録室で前任者の私物を確認する", goto:"i09"},
]},

i08: { chapter:"ch2", scene:"scene-dark", label:"未読ログ — 再読", lines:[
  {who:"prev", text:"まってたよ"},
  {who:"none", text:"何度読んでも、一行だけ。だが今日は、続きがあることに気づいた。スクロールの余白の、ずっと下に。"},
  {who:"prev", text:"こんどは、まちがえないで。欠片をあつめて。声をきいて。さいごは、自分で決めて。"},
  {who:"prev", text:"封印が正解とは、かぎらない。でも、放つのはもっとだめだ。第三の扉を、探して。"},
  {who:"none", text:"第三の扉。オラクルも言っていた。「欠片を集めた者には、別の扉が見える」と。"},
  {who:"none", text:"ポケットの中で、集めた欠片が小さく震えた気がした。"},
], next:"f00", set:{readFullLog:true} },

i09: { chapter:"ch2", scene:"scene-sector", label:"記録室", lines:[
  {who:"none", text:"記録室の奥。前任者の私物箱は、封も解かれずに残されていた。"},
  {who:"none", text:"中身は少ない。冷めた缶コーヒーの空き缶、観測マニュアル、そして――手書きのメモ用紙が一枚。"},
  {who:"prev", text:"メモ：NO.09は「待つ」ことを知っている。あいつが待っているのは、脱出の機会じゃない。「次の観測者」だ。"},
  {who:"prev", text:"メモ：NO.13は真似る。NO.15は安心させる。NO.24は視ている。誰か一人を信じるな。全員の言葉の「重なる部分」を信じろ。"},
  {who:"none", text:"全員の言葉の、重なる部分。前任者は、最後まで観測者だったのだ。"},
  {who:"alias", text:"やあ。人の私物を漁るなんて、感心しないな。"},
  {who:"none", text:"振り返る。仮名2025が、記録室の入口に立っていた。区画の外に、二度目だ。"},
  {who:"alias", text:"怒らないで。僕は止めに来たんじゃない。むしろ、見つけてほしかった。"},
  {who:"alias", text:"前の観測者は、いい人だったよ。最後まで、僕たちを「見て」くれた。だから僕も、君を見る。ずっとね。"},
  {who:"none", text:"次の瞬間、記録室の明かりが点滅し、仮名2025の姿は消えていた。監視記録には、最初から誰も映っていない。"},
  {who:"none", text:"メモ用紙をポケットに入れた。手が、わずかに震えていた。"},
], next:"f00" },

f00: { chapter:"final", scene:"scene-sector", label:"最深部への通路", lines:[
  {who:"none", text:"最深部への通路は、長かった。区画を一つ下るごとに、空気が冷たく、静かになっていく。"},
  {who:"echo", text:"（スピーカーから、私の声で）――さいごは、自分で決めて。"},
  {who:"none", text:"エコーが再生したのは、前任者の言葉のはずだった。なのに、私の声で聞こえた。"},
  {who:"alice", text:"（遠くのモニターから）観測者さん。鏡、持ってる？　持ってたら、見ないでね。今は、まだ。"},
  {who:"oracle", text:"視えています。あなたが扉の前に立つ姿が。……どちらの扉かは、まだ視えません。あなた次第です。"},
  {who:"none", text:"対象たちの声が、通路のあちこちから届く。監視する側だったはずの私が、今は見守られている。"},
  {who:"system", text:"観測者。最深部への到達を確認しました。この先の通信は、保証されません。……よい観測を。", voice:"system-018.mp3"},
  {who:"none", text:"扉が開く。脈打つ音が、足の裏から伝わってきた。"},
], next:"f01" },

/* ---------- FINAL ---------- */
f01: { chapter:"final", scene:"scene-seal", label:"最深部 — 封印端末前", lines:[
  {who:"none", text:"最深部への扉は、思ったより静かに開いた。"},
  {who:"none", text:"通路の先、巨大な区画。中央で、何かがゆっくりと脈打っている。"},
  {who:"core", text:"……ああ。あたらしい、観測者。"},
  {who:"none", text:"NO.99 アビス・コア。施設の心臓。声は、施設全体から聞こえるようだった。"},
  {who:"core", text:"わたしは、まっていた。封印されることも、放たれることも、どちらでもない何かも。"},
  {who:"core", text:"前の観測者は、決められなかった。だから「ずれた」。時間にも、場所にも、立場にも。"},
  {who:"alias", text:"やあ、観測者。こんな所まで来たんだ。"},
  {who:"none", text:"振り返ると、NO.09 仮名2025が立っていた。区画の外に。いつの間に、どうやって。"},
  {who:"alias", text:"驚いた？　僕はずっと、君を見ていたよ。君が僕を見るより、ずっと前から。"},
  {who:"alias", text:"さあ、選んで。封印する？　放つ？　それとも――欠片を持っているなら、見えるはずだ。第三の扉が。"},
], next:"f02" },

f02: { chapter:"final", scene:"scene-seal", label:"封印端末", lines:[
  {who:"system", text:"封印端末が起動しました。コードの入力、または全区画の開放、または待機が可能です。観測者の判断を、記録します。", voice:"system-019.mp3"},
  {who:"none", text:"端末の前に立つ。集めた欠片が、ポケットの中で熱を持っていた。"},
  {who:"none", text:"私の選択が、この施設の結末になる。"},
], choices:[
  {text:"封印コードを入力する", goto:"f_seal_try"},
  {text:"全区画を開放する", goto:"f_open"},
  {text:"欠片を端末にかざす（欠片3つ以上）", goto:"f_third", if:{fragmentsMin:3}},
  {text:"欠片を端末にかざす", goto:"f_third_fail", if:{fragmentsMax:2}},
]},

f_seal_try: { chapter:"final", scene:"scene-seal", label:"封印端末 — コード入力", lines:[
  {who:"none", text:"コード入力欄が開く。私の知っているコードは――"},
], choices:[
  {text:"SEAL ABYSS-99-OMEGA", goto:"f_seal_ok", if:{codeFull:true}},
  {text:"SEAL ABYSS-99-OMEGA", goto:"f_seal_partial", if:{codeHint:true}},
  {text:"SEAL ABYSS-99-OMEGA（うろ覚え）", goto:"f_seal_fail", if:{"!codeFull":true, "!codeHint":true}},
]},

f_seal_ok: { chapter:"final", scene:"scene-seal", label:"封印実行", lines:[
  {who:"system", text:"コードを確認しました。封印プロトコル、SEAL ABYSS-99-OMEGA。実行します。", voice:"system-020.mp3"},
  {who:"core", text:"……そうか。君は、閉じることを選んだか。"},
  {who:"alias", text:"つまらないなあ。でも、まあ。それが「正しい観測者」ってものか。"},
  {who:"none", text:"最深部の脈動が、ゆっくりと静まっていく。区画の明かりが、一つずつ落ちた。"},
  {who:"core", text:"眠るのは、嫌いじゃない。……観測者。次に目覚める時、君がまだ君でありますように。"},
  {who:"none", text:"施設は静けさを取り戻した。私の初観測は、こうして終わる。"},
  {who:"none", text:"ただ、端末の片隅に、新しい未読が1件、増えていた。今度は、開かないでおく。……今度は。"},
], ending:{ id:"seal", title:"END A — 封印", text:"封印は完了した。施設は眠り、対象たちは静かになった。\n正しい選択をしたはずだ。なのに、未読ログのマークは、今も消えていない。\n\n到達条件：オラクルの hint と前任者のメモで、封印コードの全体像を掴んでいた。" } },

f_seal_partial: { chapter:"final", scene:"scene-seal", label:"封印実行", lines:[
  {who:"system", text:"コードの前半を確認しました。……後半の照合に、記録の欠落があります。観測者の記憶による補完を、許可します。", voice:"system-021.mp3"},
  {who:"none", text:"オラクルの言葉を思い出す。名、数字、扉、終わりの言葉。扉は SEAL。終わりは――オメガ。"},
  {who:"none", text:"震える指で、残りを打ち込んだ。"},
  {who:"system", text:"コードを確認しました。封印プロトコル、SEAL ABYSS-99-OMEGA。実行します。", voice:"system-022.mp3"},
  {who:"core", text:"……そうか。君は、閉じることを選んだか。"},
  {who:"none", text:"最深部の脈動が静まっていく。施設に、静けさが戻った。"},
  {who:"none", text:"私の観測は終わる。だが、欠片の重さだけが、ポケットに残っていた。あれは、何だったのだろう。"},
], ending:{ id:"seal", title:"END A — 封印", text:"封印は完了した。コードは、集めた hint から辛うじて組み上がった。\n施設は眠った。だが集めた欠片の意味は、分からないまま終わった。\n\n到達条件：封印コードの hint を集めていた。" } },

f_seal_fail: { chapter:"final", scene:"scene-seal", label:"封印端末 — 照合失敗", lines:[
  {who:"system", text:"コードが一致しません。照合に失敗しました。封印端末を、一時的にロックします。", voice:"system-023.mp3"},
  {who:"none", text:"コードの全体像を、私は掴めていなかった。hint を集めきれていなかったのだ。"},
  {who:"core", text:"……残念だね、観測者。決める覚悟はあったのに、知る努力が足りなかった。"},
  {who:"alias", text:"さあ、どうする？　端末はもう使えない。残された道は、一つだけだよ。"},
], next:"f_open" },

f_open: { chapter:"final", scene:"scene-dark", label:"全区画開放", lines:[
  {who:"system", text:"警告。全区画の開放が選択されました。本当に実行しますか。……観測者の意思を、最終確認しました。", voice:"system-024.mp3"},
  {who:"alias", text:"はは。やるじゃないか、観測者。それでこそ、まっていた甲斐があった。"},
  {who:"none", text:"扉の開く音が、施設のあちこちで重なった。影が、音が、重さが、色が、廊下へ流れ出す。"},
  {who:"core", text:"ありがとう、観測者。わたしは、もう「心臓」ではなくなる。"},
  {who:"none", text:"モニターが次々に暗転していく。最後に残った画面の中で、アリスが笑い、エコーが私の声で叫び、レプリカが私の席に座った。"},
  {who:"none", text:"施設の明かりが、すべて落ちた。暗闇の中で、誰かが私の名前を呼んだ。私の声で。"},
], ending:{ id:"collapse", title:"END B — 崩壊", text:"全区画は開放された。施設ABYSSは、その夜、機能を停止した。\n対象たちの行方は、記録に残っていない。観測者の行方も、記録に残っていない。\n\n到達条件：封印ではなく、開放を選んだ（あるいは、封印に失敗した）。" } },

f_third: { chapter:"final", scene:"scene-seal", label:"第三の扉", lines:[
  {who:"none", text:"欠片をかざすと、端末の画面が割れたように光り、見たことのない選択肢が現れた。"},
  {who:"system", text:"未登録プロトコルを検知しました。「記録の保存」。……この操作は、マニュアルに存在しません。", voice:"system-025.mp3"},
  {who:"core", text:"……ああ。それだ。それが、わたしの待っていたものだ。"},
  {who:"none", text:"封印でも、解放でもない。対象たちを「記録」として残し、施設と観測者の関係を、書き換える。"},
  {who:"prev", text:"（スピーカーから、前任者の声がする）……届いたか。こんどは、まちがえなかったね。"},
  {who:"none", text:"前任者の声だった。時間のずれた場所から、最後のログが届いている。"},
  {who:"prev", text:"俺は「ずれた」まま、ここに残る。でも、記録は残せる。君が、観測を続けてくれるなら。"},
  {who:"alias", text:"へえ。面白いじゃないか。じゃあ僕は、これからも君を見ていられるわけだ。"},
  {who:"core", text:"眠りもしない、放たれもしない。ただ、見られ続ける。それは……悪くない。ありがとう、観測者。"},
  {who:"none", text:"端末に、新しい記録が刻まれていく。NO.00 ――「観測者自身の記録」。"},
  {who:"none", text:"私の観測は、まだ終わらない。むしろ、ここから始まるのだろう。"},
], ending:{ id:"record", title:"END C — 記録（真END）", text:"第三の扉「記録の保存」が開かれた。対象たちは封印も解放もされず、記録として施設に残り続ける。\n前任観測者は時間のずれの中に残ったが、その声は、確かに届いた。\nそして端末には、新しい記録が増えている。NO.00 ―― 観測者自身の記録が。\n\n到達条件：欠片を3つ以上集めていた。" } },

f_third_fail: { chapter:"final", scene:"scene-seal", label:"第三の扉", lines:[
  {who:"none", text:"欠片をかざしたが、端末は小さく震えただけだった。欠片が、足りない。"},
  {who:"core", text:"……惜しいね、観測者。扉はそこにあるのに、鍵が揃っていない。"},
  {who:"alias", text:"残念。じゃあ、残りの二つから選んでよ。閉じるか、放つか。"},
  {who:"none", text:"端末は、元の選択画面に戻った。"},
], next:"f02" },

};

/* ============================================================
   ENGINE
   ============================================================ */
const SAVE_KEY = "abyssNovelSaveV1";
const END_KEY = "abyssNovelEndingsV1";
const CHAPTER_KEY = "abyssNovelChaptersV1";
const SPEEDS = [ {label:"速度：遅い", ms:46}, {label:"速度：普通", ms:26}, {label:"速度：速い", ms:10} ];

const $ = (s) => document.querySelector(s);
const stage = $("#stage"), monImg = $("#monImg"), namePlate = $("#namePlate"),
      textEl = $("#dialogueText"), choiceBox = $("#choiceBox"), sceneLabel = $("#sceneLabel"),
      chapterLabel = $("#chapterLabel"), voiceBtn = $("#btnPlayVoice"),
      monitor = $("#monitor"), monCam = $("#monCam"), monSubject = $("#monSubject"),
      monSector = $("#monSector"), monClass = $("#monClass"), monStatus = $("#monStatus"),
      noFeed = $("#noFeed"), noFeedTitle = $("#noFeed .no-feed-main"), noFeedSub = $("#noFeedSub"),
      chapterCard = $("#chapterCard");

let state = null;
function newState(){ return { nodeId:"p01", lineIdx:0, flags:{}, backlog:[] }; }
function flags(){ return state.flags; }
function flagNum(k){ return Number(state.flags[k]||0); }

let typeTimer = null, typing = false, fullText = "", autoMode = false, autoTimer = null;
let speedIdx = 1, voiceOn = true, currentAudio = null, currentSpeaker = null;

function loadEndings(){ try { return JSON.parse(localStorage.getItem(END_KEY)||"[]"); } catch(e){ return []; } }
function loadChapters(){ try { return JSON.parse(localStorage.getItem(CHAPTER_KEY)||"[\"prologue\"]"); } catch(e){ return ["prologue"]; } }
function unlockChapter(ch){
  const list = loadChapters(); if(!list.includes(ch)){ list.push(ch); localStorage.setItem(CHAPTER_KEY, JSON.stringify(list)); }
}
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  $("#"+id).classList.add("active");
}
function refreshTitle(){
  const hasSave = !!localStorage.getItem(SAVE_KEY);
  $("#btnContinue").disabled = !hasSave;
  const got = loadEndings();
  document.querySelectorAll("#endList li").forEach(li=>{
    const done = got.includes(li.dataset.end);
    li.classList.toggle("got", done);
    li.querySelector(".end-state").textContent = done ? "到達済み" : "未到達";
    if(li.dataset.end==="record" && done){ const nm = li.querySelector(".end-name"); if(nm) nm.textContent = "記録"; }
  });
}
function saveGame(){
  if(!state) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify({ nodeId: state.nodeId, flags: state.flags, backlog: state.backlog.slice(-80) }));
}
function currentNode(){ return STORY[state.nodeId]; }

function applySet(set){
  if(!set) return;
  for(const k in set){ if(typeof set[k]==="number") state.flags[k] = flagNum(k)+set[k]; else state.flags[k]=set[k]; }
}
function condOk(c){
  if(!c) return true;
  for(const k in c){
    if(k==="fragmentsMin"){ if(flagNum("fragments") < c[k]) return false; }
    else if(k==="fragmentsMax"){ if(flagNum("fragments") > c[k]) return false; }
    else if(k.charAt(0)==="!"){ if(state.flags[k.slice(1)]) return false; }
    else if(state.flags[k] !== c[k]) return false;
  }
  return true;
}

function setSpeaker(who, node){
  const ch = CHARACTERS[who] || CHARACTERS.none;
  namePlate.textContent = ch.name || "";
  namePlate.style.color = ch.color;
  namePlate.style.borderColor = ch.color;
  namePlate.style.borderLeftColor = ch.color;
  if(who === currentSpeaker) return;
  currentSpeaker = who;
  /* モニター上部バーは話者に合わせて即時更新する */
  monitor.style.setProperty("--char-color", ch.color);
  monCam.textContent = ch.cam || "CAM --";
  monSubject.textContent = ch.img ? ch.name : (ch.feedTitle || "NO FEED");
  monSector.textContent = ch.sector || "";
  monClass.textContent = ch.cls ? ("CLASS: " + ch.cls) : "CLASS: --";
  monStatus.textContent = ch.status || "";
  if(ch.img){
    /* 収容モニター映像：記録写真をフィードとしてクロスフェード表示 */
    monImg.classList.add("fade");
    setTimeout(()=>{
      monImg.src = ch.img;
      monImg.style.objectPosition = ch.pos || "center 22%";
      noFeed.hidden = true;
      monImg.hidden = false;
      monImg.classList.remove("fade");
    }, 200);
  } else {
    /* 地の文・システム等は無信号パネル（施設表示）にする */
    monImg.classList.add("fade");
    noFeedTitle.textContent = ch.feedTitle || "NO FEED";
    noFeedSub.textContent = (node && node.label) ? node.label : (ch.feedSub || "観測室");
    setTimeout(()=>{ monImg.hidden = true; noFeed.hidden = false; }, 200);
  }
}

function playVoice(file){
  stopVoice();
  if(!voiceOn || !file) return;
  try {
    currentAudio = new Audio("voices/" + file);
    currentAudio.play().catch(()=>{ /* ファイル未配置なら静かに進む */ });
  } catch(e){ /* 音声なしでもゲームは進む */ }
}
function stopVoice(){ if(currentAudio){ try{ currentAudio.pause(); }catch(e){} currentAudio = null; } }

function typeLine(line){
  clearInterval(typeTimer); clearTimeout(autoTimer);
  fullText = line.text; typing = true;
  textEl.textContent = "";
  const speed = SPEEDS[speedIdx].ms;
  let i = 0;
  typeTimer = setInterval(()=>{
    i++; textEl.textContent = fullText.slice(0, i);
    if(i >= fullText.length){ finishType(); }
  }, speed);
}
function finishType(){
  clearInterval(typeTimer); typing = false;
  textEl.textContent = fullText;
  const node = currentNode();
  if(node.choices && state.lineIdx >= node.lines.length - 1){ showChoices(node); }
  else if(autoMode){ autoTimer = setTimeout(advance, 1400); }
}

/* ---------- 章タイトルカード（画面遷移時のみ表示） ---------- */
let shownChapterId = null, chapterCardActive = false, cardTimer = null, pendingRender = null;
const CHAPTER_FILES = { prologue:"FILE 00", ch1:"FILE 01", ch2:"FILE 02", final:"FILE 03" };
function showChapterCard(chap, proceed){
  chapterCardActive = true; pendingRender = proceed;
  $("#ccFileNo").textContent = CHAPTER_FILES[chap.id] || "FILE --";
  $("#ccLabel").textContent = chap.label;
  $("#ccTitle").textContent = chap.title;
  $("#ccDesc").textContent = chap.desc || "";
  chapterCard.classList.remove("leaving");
  chapterCard.hidden = false;
  clearTimeout(cardTimer);
  cardTimer = setTimeout(dismissChapterCard, 3000);
}
function dismissChapterCard(){
  if(!chapterCardActive) return;
  clearTimeout(cardTimer);
  chapterCardActive = false;
  chapterCard.classList.add("leaving");
  const proceed = pendingRender; pendingRender = null;
  setTimeout(()=>{ chapterCard.hidden = true; chapterCard.classList.remove("leaving"); }, 460);
  if(proceed) proceed();
}
chapterCard.addEventListener("click", (e)=>{ e.stopPropagation(); dismissChapterCard(); });

function renderLine(){
  const node = currentNode();
  const line = node.lines[state.lineIdx];
  if(!line){ advanceNode(); return; }
  const chap0 = CHAPTERS.find(c=>c.id===node.chapter);
  if(chap0 && state.lineIdx === 0 && shownChapterId !== chap0.id){
    shownChapterId = chap0.id;
    showChapterCard(chap0, ()=> renderLineBody(node, line));
    return;
  }
  renderLineBody(node, line);
}

function renderLineBody(node, line){
  stage.className = "stage " + (node.scene || "scene-facility");
  sceneLabel.textContent = node.label || "";
  const chap = CHAPTERS.find(c=>c.id===node.chapter);
  chapterLabel.textContent = chap ? (chap.label + " — " + chap.title) : "";
  unlockChapter(node.chapter);
  setSpeaker(line.who, node);
  choiceBox.hidden = true; choiceBox.innerHTML = "";
  voiceBtn.hidden = !line.voice;
  playVoice(line.voice);
  if(!state.backlog.length || state.backlog[state.backlog.length-1].text !== line.text){
    state.backlog.push({ who: line.who, text: line.text });
  }
  typeLine(line);
}

function showChoices(node){
  choiceBox.innerHTML = "";
  node.choices.filter(c=>condOk(c.if)).forEach(c=>{
    const b = document.createElement("button");
    b.className = "choice-btn"; b.textContent = c.text;
    b.addEventListener("click", (ev)=>{
      ev.stopPropagation();
      applySet(c.set);
      state.nodeId = c.goto; state.lineIdx = 0;
      saveGame(); renderLine();
    });
    choiceBox.appendChild(b);
  });
  choiceBox.hidden = false;
}

function advanceNode(){
  const node = currentNode();
  if(node.ending){ showEnding(node.ending); return; }
  if(node.next){
    applySet(node.set);
    state.nodeId = node.next; state.lineIdx = 0;
    saveGame(); renderLine();
  }
}
function advance(){
  if(chapterCardActive){ dismissChapterCard(); return; }
  if(typing){ finishType(); return; }
  const node = currentNode();
  if(node.choices && state.lineIdx >= node.lines.length - 1) return; /* 選択待ち */
  state.lineIdx++;
  if(state.lineIdx >= node.lines.length){ advanceNode(); } else { renderLine(); }
}

function showEnding(ending){
  const got = loadEndings();
  if(!got.includes(ending.id)){ got.push(ending.id); localStorage.setItem(END_KEY, JSON.stringify(got)); }
  localStorage.removeItem(SAVE_KEY);
  const stampMap = { seal:"END A", collapse:"END B", record:"END C" };
  $("#endingStamp").textContent = stampMap[ending.id] || "END";
  $("#endingTitle").textContent = ending.title;
  $("#endingText").textContent = ending.text;
  $("#endingOverlay").hidden = false;
  stopVoice();
}

function startGame(nodeId){
  state = newState();
  if(nodeId) state.nodeId = nodeId;
  shownChapterId = null;
  showScreen("gameScreen");
  saveGame(); renderLine();
}
function continueGame(){
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY));
    if(!s) return;
    state = newState();
    state.nodeId = s.nodeId; state.flags = s.flags||{}; state.backlog = s.backlog||[];
    const savedNode = STORY[state.nodeId];
    shownChapterId = savedNode ? savedNode.chapter : null; /* 続きからはカードを出さない */
    showScreen("gameScreen"); renderLine();
  } catch(e){ /* 保存データ破損時は無視 */ }
}

/* ---------- UI events ---------- */
$("#dialogue").addEventListener("click", advance);
stage.addEventListener("click", (e)=>{
  if(e.target.closest(".game-topbar") || e.target.closest(".choice-box")) return;
  if(e.target.closest(".dialogue")) return;
  advance();
});
voiceBtn.addEventListener("click", (e)=>{
  e.stopPropagation();
  const line = currentNode().lines[state.lineIdx];
  if(line && line.voice) playVoice(line.voice);
});
$("#btnStart").addEventListener("click", ()=> startGame("p01"));
$("#btnContinue").addEventListener("click", continueGame);
$("#btnEndingTitle").addEventListener("click", ()=>{
  $("#endingOverlay").hidden = true; refreshTitle(); showScreen("titleScreen");
});
$("#btnTitle").addEventListener("click", ()=>{ saveGame(); stopVoice(); autoMode=false; $("#btnAuto").textContent="AUTO OFF"; $("#btnAuto").classList.remove("on"); refreshTitle(); showScreen("titleScreen"); });
$("#btnSave").addEventListener("click", (e)=>{ e.stopPropagation(); saveGame(); const b=e.currentTarget; const t=b.textContent; b.textContent="保存しました"; setTimeout(()=>b.textContent=t, 1200); });
$("#btnAuto").addEventListener("click", (e)=>{
  e.stopPropagation(); autoMode = !autoMode;
  e.currentTarget.textContent = autoMode ? "AUTO ON" : "AUTO OFF";
  e.currentTarget.classList.toggle("on", autoMode);
  if(autoMode && !typing) autoTimer = setTimeout(advance, 800);
});
$("#btnVoice").addEventListener("click", (e)=>{
  e.stopPropagation(); voiceOn = !voiceOn;
  e.currentTarget.textContent = voiceOn ? "VOICE ON" : "VOICE OFF";
  e.currentTarget.classList.toggle("on", voiceOn);
  if(!voiceOn) stopVoice();
});
$("#btnVoice").classList.add("on");
$("#btnSpeed").addEventListener("click", (e)=>{
  e.stopPropagation(); speedIdx = (speedIdx+1) % SPEEDS.length;
  e.currentTarget.textContent = SPEEDS[speedIdx].label;
});
$("#btnLog").addEventListener("click", (e)=>{
  e.stopPropagation();
  const list = $("#logList"); list.innerHTML = "";
  (state ? state.backlog : []).forEach(item=>{
    const d = document.createElement("div"); d.className = "log-item";
    const nm = (CHARACTERS[item.who]||{}).name || " ";
    d.innerHTML = "";
    const s1 = document.createElement("span"); s1.className="log-name"; s1.textContent = nm;
    const p = document.createElement("p"); p.className="log-text"; p.textContent = item.text;
    d.appendChild(s1); d.appendChild(p); list.appendChild(d);
  });
  $("#logOverlay").hidden = false;
});
$("#btnChapters").addEventListener("click", ()=>{
  const list = $("#chapterList"); list.innerHTML = "";
  const unlocked = loadChapters();
  CHAPTERS.forEach(ch=>{
    const b = document.createElement("button");
    b.className = "chapter-btn";
    b.disabled = !unlocked.includes(ch.id);
    const t = document.createElement("span"); t.textContent = ch.label + " — " + ch.title;
    const s = document.createElement("small"); s.textContent = unlocked.includes(ch.id) ? ch.desc : "未解放";
    b.appendChild(t); b.appendChild(s);
    b.addEventListener("click", ()=>{ $("#chapterOverlay").hidden = true; startGame(ch.start); });
    list.appendChild(b);
  });
  $("#chapterOverlay").hidden = false;
});
$("#btnCredits").addEventListener("click", ()=>{ $("#creditsOverlay").hidden = false; });
document.querySelectorAll("[data-close]").forEach(b=>{
  b.addEventListener("click", ()=>{ $("#"+b.dataset.close).hidden = true; });
});
document.addEventListener("keydown", (e)=>{
  if($("#gameScreen").classList.contains("active") && (e.key===" " || e.key==="Enter")){
    e.preventDefault(); advance();
  }
});
$("#gameToolbar").addEventListener("click", (e)=>{ e.stopPropagation(); });

/* タイトル背景：対象の記録写真を訪問ごとにランダム表示（ABYSS端末の起動画面と同仕様） */
(function initTitlePhoto(){
  const imgs = Object.values(CHARACTERS).map(c=>c.img).filter(Boolean);
  if(!imgs.length) return;
  const pick = imgs[Math.floor(Math.random()*imgs.length)];
  const el = $("#titlePhoto");
  el.src = pick; el.hidden = false;
})();

refreshTitle();
