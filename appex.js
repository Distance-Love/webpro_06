"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 本来はDBMSを使用するが，今回は以下の変数（配列）にデータを保存する

// システム1：アークナイツ国別情勢集
let nation = [
  { id:1, name:"ウルサス", feature:"北方にある大帝国．強い軍事力を持ち，感染者に対して厳しい政策をとっている．", situation:"チェルノボーグ事件の後も，国内ではさまざまな勢力の対立が続いている．" },
  { id:2, name:"ヴィクトリア", feature:"西方にある大国．長い間国王の座が空いたままで，大公爵たちが力を持っている．", situation:"首都ロンディニウムをめぐって，サルカズの軍勢とヴィクトリアの各勢力が争っている．" },
  { id:3, name:"炎国", feature:"東方にある大国．龍門は炎国と深いつながりを持つ都市である．", situation:"龍門をはじめとする各地の都市を通じて，周辺の国々にも影響を与えている．" },
  { id:4, name:"クルビア", feature:"ヴィクトリアから独立してできた比較的新しい国．科学技術が発達しており，ライン生命などの企業が拠点を置いている．", situation:"技術開発や開拓が進む一方で，企業と政府の思惑が絡み合い，さまざまな事件が起きている．" },
  { id:5, name:"ラテラーノ", feature:"サンクタが暮らす宗教国家．ラテラーノ教会と教皇が国を治めており，銃を扱う人が多い．", situation:"平和で豊かな国に見えるが，教会の内部やほかの国との関係ではさまざまな問題を抱えている．" },
];

// システム2：インターステラー意味不明単語集
let interstellar = [
  { id:1, word:"ワームホール", category:"物理用語", meaning:"離れた2つの場所をつなぐ，時空のトンネルのようなもの．", scene:"土星の近くに現れ，別の銀河へ移動するために使われる．" },
  { id:2, word:"ガルガンチュア", category:"作中の天体", meaning:"ワームホールの先にある，巨大な回転するブラックホール．", scene:"ミラーの惑星などが，このブラックホールの周りを回っている．" },
  { id:3, word:"重力による時間の遅れ", category:"物理用語", meaning:"重力が強い場所ほど，時間の進み方が遅くなる現象．", scene:"ミラーの惑星での1時間が，地球の7年に相当する．" },
  { id:4, word:"ラザロ計画", category:"作中の計画", meaning:"人類が移住できる惑星を探すため，ワームホールの先へ12人の科学者を送り込んだ計画．", scene:"クーパーたちは，この計画で送られた科学者たちの惑星を調べに行く．" },
  { id:5, word:"テサラクト", category:"作中の空間", meaning:"ブラックホールの中に作られた，時間を空間のように見ることができる立体的な空間．", scene:"クーパーが本棚の裏側から，娘のマーフに信号を送る．" },
];

// システム3：アークナイツコミケ109おすすめ作家集
let comiket = [
  { id:1, author:"mepl", circle:"はるゆうべ", space:"1日目 東2ニ15ab", item:"アークナイツグッズ，イラスト", comment:"新刊セット4000円は他と比べて良心的．アクリルスタンドはリスカムを選んでいるが，リスカム単推しはかなり珍しいと個人的に思う．なんで今？" },
  { id:2, author:"Fude", circle:"Fude", space:"1日目 東2ニ20b", item:"イラスト集，アクリルスタンド，イラストカード", comment:"確実に安い．涙が出てくる．絶対美味しいものが出てくるからとんでもない安心感がある．" },
  { id:3, author:"蔵元かぷすけ", circle:"秘密結社ちょんまげ", space:"1日目 東2ニ09b", item:"イラストカード，ステッカー，トートバッグ", comment:"とにかく新刊セットが安くお買い得だが，トートバッグのデザインがかなり攻めている為に，使いづらく困惑している．" },
  { id:4, author:"壱珂", circle:"NANATAKARA", space:"1日目 東2ニ12ab", item:"イラスト集（詳細不明）", comment:"絵が非常に上手いのだが，コミケにあるまじき情報の無さ．webカタログにはXのリンク貼って下さい...." },
  { id:5, author:"幻雀", circle:"りしーりぇす", space:"1日目 東2ヌ27b", item:"イラスト集，グッズ", comment:"ススーロは精神を安定させ，孤独への耐性をつけさせてくれる素晴らしいキャラクターである．色紙欲しいから真っ先にいきたいよ．" },
];

// 新しいidを決める（配列の最後のデータのid + 1．データが0件なら1）
function nextId( array ) {
  if( array.length == 0 ) return 1;
  return array[ array.length - 1 ].id + 1;
}

// パスパラメータが配列の添字として正しければその数値を，正しくなければ-1を返す
function toIndex( array, param ) {
  const number = Number( param );
  if( Number.isInteger( number ) && number >= 0 && number < array.length ) return number;
  return -1;
}

// トップページ
app.get("/", (req, res) => {
  res.redirect('/public/index.html');
});

// ===== システム1：アークナイツ国別情勢集 =====

// 一覧表示
app.get("/nation", (req, res) => {
  res.render('nation', { data: nation });
});

// 追加画面（/nation/:number より前に書く）
app.get("/nation/create", (req, res) => {
  res.redirect('/public/nation_new.html');
});

// 詳細表示
app.get("/nation/:number", (req, res) => {
  const number = toIndex( nation, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('nation_detail', { number: number, data: nation[number] });
});

// 登録処理
app.post("/nation", (req, res) => {
  nation.push({
    id: nextId( nation ),
    name: req.body.name,
    feature: req.body.feature,
    situation: req.body.situation
  });
  res.redirect('/nation');
});

// 編集画面
app.get("/nation/edit/:number", (req, res) => {
  const number = toIndex( nation, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('nation_edit', { number: number, data: nation[number] });
});

// 更新処理
app.post("/nation/update/:number", (req, res) => {
  const number = toIndex( nation, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  nation[number].name = req.body.name;
  nation[number].feature = req.body.feature;
  nation[number].situation = req.body.situation;
  res.redirect('/nation');
});

// 削除処理
app.get("/nation/delete/:number", (req, res) => {
  const number = toIndex( nation, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  nation.splice( number, 1 );
  res.redirect('/nation');
});

// ===== システム2：インターステラー意味不明単語集 =====

// 一覧表示
app.get("/interstellar", (req, res) => {
  res.render('interstellar', { data: interstellar });
});

// 追加画面（/interstellar/:number より前に書く）
app.get("/interstellar/create", (req, res) => {
  res.redirect('/public/interstellar_new.html');
});

// 詳細表示
app.get("/interstellar/:number", (req, res) => {
  const number = toIndex( interstellar, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('interstellar_detail', { number: number, data: interstellar[number] });
});

// 登録処理
app.post("/interstellar", (req, res) => {
  interstellar.push({
    id: nextId( interstellar ),
    word: req.body.word,
    category: req.body.category,
    meaning: req.body.meaning,
    scene: req.body.scene
  });
  res.redirect('/interstellar');
});

// 編集画面
app.get("/interstellar/edit/:number", (req, res) => {
  const number = toIndex( interstellar, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('interstellar_edit', { number: number, data: interstellar[number] });
});

// 更新処理
app.post("/interstellar/update/:number", (req, res) => {
  const number = toIndex( interstellar, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  interstellar[number].word = req.body.word;
  interstellar[number].category = req.body.category;
  interstellar[number].meaning = req.body.meaning;
  interstellar[number].scene = req.body.scene;
  res.redirect('/interstellar');
});

// 削除処理
app.get("/interstellar/delete/:number", (req, res) => {
  const number = toIndex( interstellar, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  interstellar.splice( number, 1 );
  res.redirect('/interstellar');
});

// ===== システム3：アークナイツコミケ109おすすめ作家集 =====

// 一覧表示
app.get("/comiket", (req, res) => {
  res.render('comiket', { data: comiket });
});

// 追加画面（/comiket/:number より前に書く）
app.get("/comiket/create", (req, res) => {
  res.redirect('/public/comiket_new.html');
});

// 詳細表示
app.get("/comiket/:number", (req, res) => {
  const number = toIndex( comiket, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('comiket_detail', { number: number, data: comiket[number] });
});

// 登録処理
app.post("/comiket", (req, res) => {
  comiket.push({
    id: nextId( comiket ),
    author: req.body.author,
    circle: req.body.circle,
    space: req.body.space,
    item: req.body.item,
    comment: req.body.comment
  });
  res.redirect('/comiket');
});

// 編集画面
app.get("/comiket/edit/:number", (req, res) => {
  const number = toIndex( comiket, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  res.render('comiket_edit', { number: number, data: comiket[number] });
});

// 更新処理
app.post("/comiket/update/:number", (req, res) => {
  const number = toIndex( comiket, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  comiket[number].author = req.body.author;
  comiket[number].circle = req.body.circle;
  comiket[number].space = req.body.space;
  comiket[number].item = req.body.item;
  comiket[number].comment = req.body.comment;
  res.redirect('/comiket');
});

// 削除処理
app.get("/comiket/delete/:number", (req, res) => {
  const number = toIndex( comiket, req.params.number );
  if( number < 0 ) return res.status(404).send('データが見つかりません');
  comiket.splice( number, 1 );
  res.redirect('/comiket');
});

// どのリソースにも当てはまらない場合
app.use( (req, res) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
