import './styles.css';

const rooms = [
  {
    id: 'foyer',
    name: '玄関ホール',
    subtitle: '雨音と古いシャンデリア',
    threat: 18,
    clue: '黒い封蝋の手紙',
    art: '⛓️',
    story: '扉は背後で錆びた悲鳴をあげて閉じた。大理石の床には、濡れていない足跡が二階へ続いている。',
    choices: [
      { text: '足跡を追って階段へ', next: 'gallery', sanity: -9, fear: 14, item: '銀の鍵' },
      { text: '封蝋の手紙を読む', next: 'study', sanity: -5, fear: 9, item: '館の見取り図' },
      { text: '暖炉の火を調べる', next: 'dining', sanity: 4, fear: 6, item: '煤けたマッチ' },
    ],
  },
  {
    id: 'gallery',
    name: '肖像画の回廊',
    subtitle: '視線だけが動く廊下',
    threat: 34,
    clue: '逆さに掛けられた家系図',
    art: '🖼️',
    story: '壁一面の肖像画があなたを見下ろす。ひび割れた額縁から、誰かの爪が内側を引っ掻く音がする。',
    choices: [
      { text: '目を合わせず進む', next: 'nursery', sanity: -8, fear: 11, item: '子守唄の楽譜' },
      { text: '家系図を正しい向きに戻す', next: 'chapel', sanity: 3, fear: 10, item: '白骨のロザリオ' },
      { text: '銀の鍵で奥の扉を開ける', next: 'observatory', sanity: -7, fear: 16, requires: '銀の鍵', item: '星詠みのレンズ' },
    ],
  },
  {
    id: 'study',
    name: '書斎',
    subtitle: 'インクがまだ乾かない机',
    threat: 28,
    clue: '十三時を示す懐中時計',
    art: '🕯️',
    story: '日記にはあなたの名前と、まだ起きていない出来事が書かれている。最後の行だけ、震える赤字だ。',
    choices: [
      { text: '日記の最後の行を破る', next: 'cellar', sanity: -12, fear: 12, item: '血染めのページ' },
      { text: '見取り図の隠し部屋へ向かう', next: 'chapel', sanity: 2, fear: 8, requires: '館の見取り図', item: '聖水の小瓶' },
      { text: '懐中時計を止める', next: 'foyer', sanity: 8, fear: -4, item: '止まった時計' },
    ],
  },
  {
    id: 'dining',
    name: '晩餐室',
    subtitle: '十二人分の席と十三枚目の皿',
    threat: 31,
    clue: '湯気の立つ空席',
    art: '🍷',
    story: '銀食器が一斉に鳴り、見えない客たちが着席する。あなたの席札だけが新しい血で書かれている。',
    choices: [
      { text: '席札を燃やす', next: 'kitchen', sanity: 5, fear: 8, requires: '煤けたマッチ', item: '焦げた席札' },
      { text: '十三枚目の皿を割る', next: 'cellar', sanity: -9, fear: 15, item: '陶器の破片' },
      { text: '乾杯の杯を掲げる', next: 'gallery', sanity: -15, fear: 20, item: '赤いワイン' },
    ],
  },
  {
    id: 'nursery',
    name: '子供部屋',
    subtitle: '止まらないオルゴール',
    threat: 47,
    clue: '片目のない人形',
    art: '🧸',
    story: '小さなベッドが三つ。毛布の下で何かが息をしている。子守唄は、あなたの声で歌われている。',
    choices: [
      { text: '楽譜通りに歌う', next: 'chapel', sanity: 4, fear: 14, requires: '子守唄の楽譜', item: '人形の瞳' },
      { text: '毛布を一気に剥がす', next: 'attic', sanity: -16, fear: 19, item: '小さな骨' },
      { text: '人形を抱いて謝る', next: 'observatory', sanity: -4, fear: 9, item: '冷たいリボン' },
    ],
  },
  {
    id: 'kitchen',
    name: '厨房',
    subtitle: '刃物が自分で研がれる部屋',
    threat: 42,
    clue: '井戸へ続く床下扉',
    art: '🔪',
    story: '吊るされた鍋から白い指がこぼれ落ちる。床下からは、水底で鈴を鳴らすような音がする。',
    choices: [
      { text: '床下扉を開ける', next: 'cellar', sanity: -10, fear: 16, item: '井戸の鎖' },
      { text: '包丁を塩で清める', next: 'chapel', sanity: 6, fear: 6, item: '清めた刃' },
      { text: '勝手口から外を覗く', next: 'greenhouse', sanity: -6, fear: 13, item: '濡れた土' },
    ],
  },
  {
    id: 'cellar',
    name: '地下室',
    subtitle: '壁の向こうから数える声',
    threat: 61,
    clue: '赤錆びた排水溝',
    art: '🕳️',
    story: '石壁の隙間から冷たい息が漏れる。「ひとり、ふたり」と数える声は、あなたを数に入れたところで止まった。',
    choices: [
      { text: '排水溝へ血染めのページを流す', next: 'chapel', sanity: 7, fear: 12, requires: '血染めのページ', item: '地下の印章' },
      { text: '井戸の鎖を引く', next: 'greenhouse', sanity: -13, fear: 21, requires: '井戸の鎖', item: '泥の心臓' },
      { text: '暗闇へ名前を呼ぶ', next: 'attic', sanity: -20, fear: 24, item: '呼び返す声' },
    ],
  },
  {
    id: 'chapel',
    name: '朽ちた礼拝堂',
    subtitle: '祈りが天井で腐る場所',
    threat: 52,
    clue: '割れたステンドグラス',
    art: '⛪',
    story: '祭壇の影があなたより先に跪いた。鐘は鳴っていないのに、胸骨の内側で低く響く。',
    choices: [
      { text: '聖水で祭壇を清める', next: 'observatory', sanity: 10, fear: 8, requires: '聖水の小瓶', item: '月蝕の聖印' },
      { text: 'ロザリオを影に掛ける', next: 'attic', sanity: 2, fear: 15, requires: '白骨のロザリオ', item: '影の欠片' },
      { text: '鐘楼へ続く階段を上る', next: 'attic', sanity: -11, fear: 18, item: '鐘楼の縄' },
    ],
  },
  {
    id: 'greenhouse',
    name: '温室',
    subtitle: 'ガラスに映らない月',
    threat: 58,
    clue: '脈打つ黒百合',
    art: '🥀',
    story: '植物の蔓が天井から垂れ、誰かの髪のように頬を撫でる。土の中から複数の心音が聞こえる。',
    choices: [
      { text: '黒百合に泥の心臓を埋める', next: 'observatory', sanity: -4, fear: 17, requires: '泥の心臓', item: '開花した呪種' },
      { text: '濡れた土で扉に印を描く', next: 'chapel', sanity: 8, fear: 9, requires: '濡れた土', item: '土の護符' },
      { text: '蔓を断ち切って走る', next: 'attic', sanity: -12, fear: 22, requires: '清めた刃', item: '切れた蔓' },
    ],
  },
  {
    id: 'observatory',
    name: '天文台',
    subtitle: '星座があなたを囲む',
    threat: 70,
    clue: '赤い月蝕',
    art: '🔭',
    story: '望遠鏡の向こうに、館の屋根裏で立つあなたが見えた。星々はまばたきではなく、合図をしている。',
    choices: [
      { text: '星詠みのレンズで月蝕を見る', next: 'attic', sanity: 6, fear: 18, requires: '星詠みのレンズ', item: '星の告解' },
      { text: '月蝕の聖印を掲げる', next: 'ending_good', sanity: 14, fear: 6, requires: '月蝕の聖印', item: '夜明けの欠片' },
      { text: '窓を割って屋根へ逃げる', next: 'attic', sanity: -18, fear: 28, item: '割れた星図' },
    ],
  },
  {
    id: 'attic',
    name: '屋根裏',
    subtitle: '館が呼吸する最上階',
    threat: 82,
    clue: 'あなたに似た棺',
    art: '⚰️',
    story: '梁から吊られた布の下に、無数の鏡が隠れている。どの鏡にも、あなたの少し後ろに立つものが映る。',
    choices: [
      { text: '夜明けの欠片で棺を開ける', next: 'ending_good', sanity: 12, fear: 5, requires: '夜明けの欠片' },
      { text: '影の欠片を鏡に押し当てる', next: 'ending_secret', sanity: -8, fear: 12, requires: '影の欠片' },
      { text: '棺の中へ隠れる', next: 'ending_bad', sanity: -30, fear: 30 },
    ],
  },
];

const endings = {
  ending_good: {
    name: '夜明けの脱出',
    tone: 'survive',
    text: '棺の内側で朝日が割れ、館は湿った灰になって崩れた。あなたは門の外で目覚める。ポケットには、もう温かくない鍵が残っていた。',
  },
  ending_secret: {
    name: '影との契約',
    tone: 'secret',
    text: '鏡の奥のあなたが微笑み、こちら側へ手を伸ばす。館はあなたを逃がした。ただし、帰ったあなたの影だけは、いつも一拍遅れて動く。',
  },
  ending_bad: {
    name: '十三人目の客',
    tone: 'doom',
    text: '棺の蓋が閉じる。遠くで晩餐の鐘が鳴り、あなたの席札が新しく置かれる。館はまた、次の雨を待つ。',
  },
};

const state = {
  room: 'foyer',
  sanity: 74,
  fear: 18,
  turns: 0,
  inventory: [],
  log: ['22:13｜山道で迷い、灯りのある館へ入った。'],
};

const $app = document.querySelector('#app');

function roomById(id) {
  return rooms.find((room) => room.id === id);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function addItem(item) {
  if (item && !state.inventory.includes(item)) {
    state.inventory.push(item);
    state.log.unshift(`入手｜${item}`);
  }
}

function selectChoice(choice) {
  if (choice.requires && !state.inventory.includes(choice.requires)) {
    state.fear = clamp(state.fear + 7, 0, 100);
    state.sanity = clamp(state.sanity - 4, 0, 100);
    state.log.unshift(`拒絶｜${choice.requires} がない。扉の向こうで笑い声が増えた。`);
    render();
    return;
  }

  state.turns += 1;
  state.sanity = clamp(state.sanity + choice.sanity, 0, 100);
  state.fear = clamp(state.fear + choice.fear, 0, 100);
  addItem(choice.item);
  state.room = choice.next;
  state.log.unshift(`${String(22 + Math.floor(state.turns / 3)).padStart(2, '0')}:${String(13 + state.turns * 7).slice(-2)}｜${choice.text}`);

  if (state.sanity <= 0 || state.fear >= 100) {
    state.room = 'ending_bad';
  }

  render();
}

function restart() {
  state.room = 'foyer';
  state.sanity = 74;
  state.fear = 18;
  state.turns = 0;
  state.inventory = [];
  state.log = ['22:13｜山道で迷い、灯りのある館へ入った。'];
  render();
}

function renderMeters() {
  return `
    <section class="meters" aria-label="プレイヤー状態">
      <div class="meter">
        <span>正気度</span>
        <strong>${state.sanity}%</strong>
        <i><b style="width: ${state.sanity}%"></b></i>
      </div>
      <div class="meter danger">
        <span>恐怖</span>
        <strong>${state.fear}%</strong>
        <i><b style="width: ${state.fear}%"></b></i>
      </div>
      <div class="clock">
        <span>深夜</span>
        <strong>${String(22 + Math.floor(state.turns / 3)).padStart(2, '0')}:${String(13 + state.turns * 7).slice(-2)}</strong>
      </div>
    </section>
  `;
}

function renderInventory() {
  const items = state.inventory.length
    ? state.inventory.map((item) => `<li>${item}</li>`).join('')
    : '<li class="empty">まだ何も持っていない</li>';

  return `
    <aside class="panel inventory">
      <h2>所持品</h2>
      <ul>${items}</ul>
    </aside>
  `;
}

function renderLog() {
  return `
    <aside class="panel logbook">
      <h2>記録</h2>
      <ol>${state.log.slice(0, 6).map((entry) => `<li>${entry}</li>`).join('')}</ol>
    </aside>
  `;
}

function renderRoom(room) {
  const locked = (choice) => choice.requires && !state.inventory.includes(choice.requires);
  const choices = room.choices.map((choice) => `
    <button class="choice ${locked(choice) ? 'locked' : ''}" data-choice="${room.choices.indexOf(choice)}">
      <span>${choice.text}</span>
      ${choice.requires ? `<small>${locked(choice) ? '必要' : '使用'}：${choice.requires}</small>` : '<small>危険を冒す</small>'}
    </button>
  `).join('');

  return `
    <main class="game-card">
      <div class="scene-head">
        <div>
          <p class="eyebrow">${room.subtitle}</p>
          <h1>${room.name}</h1>
        </div>
        <div class="sigil" aria-hidden="true">${room.art}</div>
      </div>
      <div class="threat">
        <span>霊圧 ${room.threat + Math.floor(state.turns * 3.5)}</span>
        <i><b style="width: ${clamp(room.threat + state.turns * 3, 0, 100)}%"></b></i>
      </div>
      <p class="story">${room.story}</p>
      <div class="clue"><span>手掛かり</span>${room.clue}</div>
      <div class="choices">${choices}</div>
    </main>
  `;
}

function renderEnding(ending) {
  return `
    <main class="game-card ending ${ending.tone}">
      <p class="eyebrow">結末</p>
      <h1>${ending.name}</h1>
      <p class="story">${ending.text}</p>
      <div class="score-grid">
        <div><span>探索回数</span><strong>${state.turns}</strong></div>
        <div><span>正気度</span><strong>${state.sanity}%</strong></div>
        <div><span>恐怖</span><strong>${state.fear}%</strong></div>
      </div>
      <button class="restart">もう一度、館へ入る</button>
    </main>
  `;
}

function render() {
  const ending = endings[state.room];
  const room = roomById(state.room);

  $app.innerHTML = `
    <div class="fog"></div>
    <div class="grain"></div>
    <div class="shell">
      <header class="hero">
        <div>
          <p class="kicker">interactive horror</p>
          <h1>影棲む館</h1>
          <p>選択で変化する恐怖、所持品による分岐、正気度と恐怖ゲージを備えた短編ホラーゲーム。</p>
        </div>
        ${renderMeters()}
      </header>
      <section class="layout">
        ${renderInventory()}
        ${ending ? renderEnding(ending) : renderRoom(room)}
        ${renderLog()}
      </section>
    </div>
  `;

  document.querySelectorAll('[data-choice]').forEach((button) => {
    button.addEventListener('click', () => selectChoice(room.choices[Number(button.dataset.choice)]));
  });

  document.querySelector('.restart')?.addEventListener('click', restart);
}

render();
