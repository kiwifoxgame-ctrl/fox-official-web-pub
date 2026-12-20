// Game list for the official site. Text order: [zh-Hant, zh-Hans, en, ja].
// To add a game: put icon-<id>.webp and icon-<id>-192.webp in img/, then add one entry here.
window.SITE_BASE = 'https://kiwifoxgame-ctrl.github.io/';
window.GAMES = [
  {
    id: 'foxtd', path: 'fox-td-pub/',
    name: ['仙狐御界', '仙狐御界', 'Fox Realm Guardians', '仙狐御界'],
    sub: 'Fox Realm Guardians',
    tags: [['塔防', '養成', '直式'], ['塔防', '养成', '竖屏'], ['Tower defense', 'Collection', 'Portrait'], ['タワーディフェンス', '育成', '縦画面']],
    desc: [
      '在靈穴佈下七族靈狐，利用五行相剋擋住沿路湧來的異獸。關卡之外還能召喚與培養狐族、經營狐丘與家園，一路從青丘打到第二十章。',
      '在灵穴布下七族灵狐，利用五行相克挡住沿路涌来的异兽。关卡之外还能召唤与培养狐族、经营狐丘与家园，一路从青丘打到第二十章。',
      'Place spirit foxes of seven tribes on the spirit nodes and use the five-element cycle to stop the beasts marching down the path. Between battles, summon and raise your foxes and build up your den and homestead across twenty chapters.',
      '霊穴に七つの族の霊狐を配置し、五行の相性を活かして押し寄せる異獣を食い止めるタワーディフェンス。戦いの合間には狐の召喚と育成、狐丘と家園の経営も楽しめます。全二十章。',
    ],
    how: [
      ['點靈穴放置靈狐，花靈氣升級或更換', '看清異獸的五行屬性，用相剋的狐族應對', '守住路線終點，撐過所有波次就過關'],
      ['点灵穴放置灵狐，花灵气升级或更换', '看清异兽的五行属性，用相克的狐族应对', '守住路线终点，撑过所有波次就过关'],
      ['Tap a spirit node to place a fox; spend spirit energy to upgrade or swap it', 'Check each beast\'s element and answer with the tribe that counters it', 'Hold the end of the path through every wave to clear the stage'],
      ['霊穴をタップして霊狐を配置し、霊気で強化・入れ替え', '異獣の五行属性を見て、有利な族で迎え撃つ', '全ウェーブを守り切ればステージクリア'],
    ],
    feats: [
      ['20 章 100 關，雙路線地圖與首領戰', '7 族靈狐、60 種異獸', '仙狐擂台、鎮妖塔、世界首領', '雲端存檔，換裝置也能接著玩'],
      ['20 章 100 关，双路线地图与首领战', '7 族灵狐、60 种异兽', '仙狐擂台、镇妖塔、世界首领', '云端存档，换设备也能接着玩'],
      ['20 chapters, 100 stages, twin-path maps and boss fights', '7 fox tribes and 60 kinds of beasts', 'Arena, Demon-Sealing Tower and world boss', 'Cloud saves — carry on from another device'],
      ['全 20 章 100 ステージ、二ルートのマップとボス戦', '7 族の霊狐、60 種の異獣', '仙狐闘技場・鎮妖塔・ワールドボス', 'クラウドセーブ対応、別の端末でも続きから'],
    ],
  },
  {
    id: 'foxsurvive', path: 'fox-survive-pub/',
    name: ['仙狐倖存者', '仙狐幸存者', 'Fox Survivors', '仙狐サバイバー'],
    sub: 'Fox Survivors',
    tags: [['割草生存', '動作', '雙人共玩'], ['割草生存', '动作', '双人共玩'], ['Survivors-like', 'Action', '2-player co-op'], ['サバイバー系', 'アクション', '2人協力']],
    desc: [
      '只要移動，攻擊全自動。在鋪天蓋地的異獸群裡撿靈珠、升級選技能，撐過十五分鐘並打倒三個首領。可以找朋友兩個人一起玩。',
      '只要移动，攻击全自动。在铺天盖地的异兽群里捡灵珠、升级选技能，撑过十五分钟并打倒三个首领。可以找朋友两个人一起玩。',
      'You only move — attacks fire on their own. Wade through swarms of beasts, collect spirit orbs, pick skills on level-up, and survive fifteen minutes with three bosses on the way. Bring a friend for two-player co-op.',
      '操作は移動だけ、攻撃はすべて自動。押し寄せる異獣の群れの中で霊珠を集め、レベルアップでスキルを選び、三体のボスを倒して十五分を生き延びましょう。友だちと二人で遊べます。',
    ],
    how: [
      ['按住畫面拖曳移動（電腦用 WASD 或方向鍵）', '撿靈珠升級，從三張卡裡選一個技能或強化', '5、10、15 分鐘各有一個首領，打倒最後一個就通關'],
      ['按住画面拖动移动（电脑用 WASD 或方向键）', '捡灵珠升级，从三张卡里选一个技能或强化', '5、10、15 分钟各有一个首领，打倒最后一个就通关'],
      ['Drag anywhere to move (WASD or arrow keys on PC)', 'Collect orbs to level up and pick one of three cards', 'A boss arrives at 5, 10 and 15 minutes — beat the last one to clear the stage'],
      ['画面をドラッグして移動（PC は WASD／矢印キー）', '霊珠を集めてレベルアップ、三枚のカードから一つ選ぶ', '5・10・15 分にボスが出現、最後の一体を倒せばクリア'],
    ],
    feats: [
      ['12 個關卡，各有寒冰、天雷、流沙等地形機制', '12 位狐仙、18 種主動技能', '雙人共玩：同機、區網或線上房號', '通關後開放無盡荒淵'],
      ['12 个关卡，各有寒冰、天雷、流沙等地形机制', '12 位狐仙、18 种主动技能', '双人共玩：同机、局域网或线上房号', '通关后开放无尽荒渊'],
      ['12 stages with terrain hazards such as ice, lightning and quicksand', '12 fox heroes and 18 active skills', 'Two-player co-op: same device, LAN, or online room code', 'Endless Abyss unlocks after the final stage'],
      ['全 12 ステージ、氷・雷・流砂などの地形ギミック', '12 人の狐仙、18 種のアクティブスキル', '2 人協力：同じ端末・LAN・オンラインルーム', 'クリア後は無限モード「無尽荒淵」が解放'],
    ],
  },
  {
    id: 'foxtower', path: 'fox-tower-pub/',
    name: ['狐火鎮淵', '狐火镇渊', 'Fox Tower', '狐火鎮淵'],
    sub: 'Fox Tower',
    tags: [['放置', '單塔防守', '直式'], ['放置', '单塔防守', '竖屏'], ['Idle', 'Single-tower defense', 'Portrait'], ['放置', '一塔防衛', '縦画面']],
    desc: [
      '鎮淵碑立在畫面正中央，異獸從四面八方湧來，守護靈狐自動吐出狐火。你只需要決定靈氣要花在哪一項強化上，看看能撐到第幾波。',
      '镇渊碑立在画面正中央，异兽从四面八方涌来，守护灵狐自动吐出狐火。你只需要决定灵气要花在哪一项强化上，看看能撑到第几波。',
      'A stone stele stands at the centre of the screen while beasts close in from every side and the guardian fox breathes foxfire on its own. All you decide is where to spend your spirit energy — then see how many waves you can last.',
      '画面中央に立つ鎮淵碑へ、四方から異獣が押し寄せます。守護の霊狐は自動で狐火を放つので、あなたが決めるのは霊気をどの強化に使うかだけ。何ウェーブまで耐えられるか挑戦しましょう。',
    ],
    how: [
      ['擊退異獸得到靈氣，在下方面板購買狐火／護碑／聚靈強化', '每 5 波一隻精英、每 10 波一隻界主，打倒後三選一覺醒尾術', '碑的生命歸零就結算，拿靈玉回去做永久修煉'],
      ['击退异兽得到灵气，在下方面板购买狐火／护碑／聚灵强化', '每 5 波一只精英、每 10 波一只界主，打倒后三选一觉醒尾术', '碑的生命归零就结算，拿灵玉回去做永久修炼'],
      ['Defeated beasts drop spirit energy; spend it on attack, defence or income upgrades in the bottom panel', 'An elite every 5 waves and a realm lord every 10 — beat one to awaken a tail art from three choices', 'The run ends when the stele falls; take the jade you earned into permanent training'],
      ['異獣を倒して得た霊気で、下のパネルから攻撃・防御・収入の強化を購入', '5 ウェーブごとに精鋭、10 ウェーブごとに界主。倒すと三択で尾術が覚醒', '碑の体力が尽きたら終了。獲得した霊玉で永久強化'],
    ],
    feats: [
      ['九種尾術：天雷、霜華、環火等，每種最多三階', '6 個境界，撐到第 30 波解鎖下一個', '一到三倍速，離線時也會積靈玉（最多 12 小時）'],
      ['九种尾术：天雷、霜华、环火等，每种最多三阶', '6 个境界，撑到第 30 波解锁下一个', '一到三倍速，离线时也会积灵玉（最多 12 小时）'],
      ['Nine tail arts — thunder, frost, ring of fire and more — each up to three tiers', '6 realms; reach wave 30 to unlock the next', '1× to 3× speed; the stele keeps collecting jade while you are away (up to 12 hours)'],
      ['九種の尾術（天雷・霜華・環火など）、それぞれ最大三段階', '6 つの境界、30 ウェーブ到達で次を解放', '1〜3 倍速、オフライン中も霊玉が貯まる（最大 12 時間）'],
    ],
    event: ['聖誕雪夜活動（12/20～12/26）：雪夜標題與庭院、每日雪夜賀禮、局內禮盒妖，打開得靈氣與額外靈玉', '圣诞雪夜活动（12/20～12/26）：雪夜标题与庭院、每日雪夜贺礼、局内礼盒妖，打开得灵气与额外灵玉', 'Christmas Snow Night event (Dec 20–26): snowy title and courtyard, a daily gift of free jade, and gift-box beasts that give spirit energy and bonus jade', 'クリスマス雪夜イベント（12/20〜12/26）：雪夜のタイトルと庭、毎日の雪夜ギフト、霊気と追加の霊玉をくれるギフトボックス妖'],
  },
  {
    id: 'foxrush', path: 'fox-rush-pub/',
    name: ['仙狐疾行', '仙狐疾行', 'Fox Rush', '仙狐疾走'],
    sub: 'Fox Rush',
    tags: [['跑酷', '選門', '休閒'], ['跑酷', '选门', '休闲'], ['Runner', 'Gate picker', 'Casual'], ['ランゲーム', 'ゲート選択', 'カジュアル']],
    desc: [
      '狐仙自動往前跑，你只管左右移動選門：加、乘讓狐靈分身變多，減、除會變少。帶著一大群分身衝到終點，合力打倒首領。',
      '狐仙自动往前跑，你只管左右移动选门：加、乘让狐灵分身变多，减、除会变少。带着一大群分身冲到终点，合力打倒首领。',
      'Your fox runs forward on its own; you just steer left and right to pick gates. Plus and times gates grow your squad of fox spirits, minus and divide shrink it. Reach the end with a crowd and take down the boss together.',
      '狐仙は自動で前へ走ります。あなたは左右に動いてゲートを選ぶだけ。足し算・掛け算で分身が増え、引き算・割り算で減ります。大勢の分身を連れてゴールへ駆け込み、ボスを倒しましょう。',
    ],
    how: [
      ['手機拖曳、電腦用 ← → 或 A D 左右移動', '藍門增加、紅門減少、金門換武器、紫門要人數夠才有獎勵', '閃開岩石與異獸，首領戰避開亮紅的落雷區'],
      ['手机拖动、电脑用 ← → 或 A D 左右移动', '蓝门增加、红门减少、金门换武器、紫门要人数够才有奖励', '闪开岩石与异兽，首领战避开亮红的落雷区'],
      ['Drag on a phone, or use ← → / A D on PC', 'Blue gates add, red gates subtract, gold gates give weapons, purple gates reward you only if your squad is big enough', 'Dodge rocks and beasts; in the boss fight, stay out of the red lightning zones'],
      ['スマホはドラッグ、PC は ← →／A D で左右移動', '青は増加、赤は減少、金は武器、紫は人数が足りれば報酬', '岩と異獣を避け、ボス戦では赤く光る落雷ゾーンから離れる'],
    ],
    feats: [
      ['關卡無限，十二種場景輪替、各有天氣', '八位狐仙，各有專長與專屬武器', '手機與電腦都能玩'],
      ['关卡无限，十二种场景轮替、各有天气', '八位狐仙，各有专长与专属武器', '手机与电脑都能玩'],
      ['Endless stages across twelve rotating lands, each with its own weather', 'Eight fox heroes, each with a specialty and signature weapon', 'Plays on phone and PC'],
      ['ステージは無限、天気付きの十二の景色が入れ替わり', '八人の狐仙、それぞれに得意分野と専用武器', 'スマホでも PC でも遊べます'],
    ],
  },
  {
    id: 'dualseal', path: 'dual-seal-pub/',
    name: ['雙璽：共治天下', '双玺：共治天下', 'Dual Seal', '双璽：共治天下'],
    sub: 'Dual Seal',
    tags: [['雙人合作', '策略', '非對稱'], ['双人合作', '策略', '非对称'], ['2-player co-op', 'Strategy', 'Asymmetric'], ['2人協力', 'ストラテジー', '非対称']],
    desc: [
      '先王崩逝，留下幼主與兩枚玉璽。一人當相國管內政，一人當大將軍管軍事，看到的情報各不相同；政令要兩枚玉璽都蓋下去才算數，兩個人得商量著把國家撐下去。',
      '先王崩逝，留下幼主与两枚玉玺。一人当相国管内政，一人当大将军管军事，看到的情报各不相同；政令要两枚玉玺都盖下去才算数，两个人得商量着把国家撑下去。',
      'The old king is dead, leaving a child heir and two royal seals. One player is the Chancellor running the state, the other the Grand General commanding the armies, and each sees different information. No decree counts until both seals are stamped — so you have to talk it through to keep the kingdom standing.',
      '先王が崩じ、幼い君主と二つの玉璽が残されました。一人は相国として内政を、もう一人は大将軍として軍事を担い、見える情報もそれぞれ違います。政令は二つの璽が揃って初めて有効。二人で話し合いながら国を支えていきましょう。',
    ],
    how: [
      ['選職位：相國或大將軍，各自處理自己的政務與軍務', '重大決策要兩人都用印才會生效', '沒有搭檔也能玩：AI 搭檔有忠臣、保守、激進三種'],
      ['选职位：相国或大将军，各自处理自己的政务与军务', '重大决策要两人都用印才会生效', '没有搭档也能玩：AI 搭档有忠臣、保守、激进三种'],
      ['Pick a seat — Chancellor or Grand General — and handle your own side of government', 'Major decisions take effect only when both players stamp their seal', 'No partner? Play solo with an AI partner in one of three temperaments'],
      ['相国か大将軍を選び、それぞれの政務・軍務を担当', '重要な決定は二人とも押印して初めて発効', '相手がいなくても AI パートナー（三タイプ）と遊べます'],
    ],
    feats: [
      ['三種玩法：同屏雙人、單人配 AI、連線雙人（房號或邀請連結）', '內政、外交、征戰、家族與群英', '第一次玩建議先看新手教學'],
      ['三种玩法：同屏双人、单人配 AI、联机双人（房号或邀请链接）', '内政、外交、征战、家族与群英', '第一次玩建议先看新手教学'],
      ['Three ways to play: shared screen, solo with AI, or online with a room code or invite link', 'Governance, diplomacy, warfare, family and heroes', 'New players should start with the tutorial'],
      ['三つの遊び方：同じ画面で二人、AI と一人、オンラインで二人（ルーム番号・招待リンク）', '内政・外交・戦争・家族・群英', '初めての方はチュートリアルからどうぞ'],
    ],
    note: ['', '', 'This game is currently available in Traditional and Simplified Chinese only.', 'このゲームは現在、繁体字・簡体字中国語のみ対応です。'],
  },
];
