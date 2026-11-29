// Visual Novel scenes & script data for Guinea-Bissau VN Presentation
// - Full Japanese Furigana (<ruby>) across all locations, speakers, dialogues, scripts, badges, and Polaroid captions!
// - Bust-Up 2.5D BJD portraits (assets/sprites/bust_<char>.png) with automatic transparent WebM video upgrade (assets/sprites/video/<char>.webm)
window.VN_MEDIA = {
  introVideo: 'assets/videos/intro_story.mp4',
  outroVideo: 'assets/videos/outro_story.mp4'
};

window.VN_SCENES = [
  {
    id: 1,
    chapter: 'Scene 01',
    locationJa: 'オスヴァルド・ヴィエイラ<ruby>国際空港<rt>こくさいくうこう</rt></ruby>',
    locationPlain: 'オスヴァルド・ヴィエイラ国際空港',
    locationTh: 'สนามบินนานาชาติบิสเซา • ก้าวแรกสู่กินี-บิสเซา',
    bg: 'assets/photos/airport.jpg',
    audio: 'assets/audio/mixed/scene_01_mix.mp3',
    transitionAfter: 'assets/videos/trans_01.mp4',
    leftSprite: { char: 'kenji', bust: 'assets/sprites/bust_kenji.png', video: 'assets/sprites/video/scene_01_kenji.webm', alt: 'Kenji arriving in Bissau', active: true },
    rightSprite: null,
    speaker: 'ケンジ（<ruby>旅人<rt>たびびと</rt></ruby>）',
    speakerTh: 'เคนจิ (นักเดินทาง)',
    speakerColor: 'gold',
    dialogueJa: 'わぁ、ついに<ruby>西<rt>にし</rt></ruby>アフリカのギニアビサウに<ruby>到着<rt>とうちゃく</rt></ruby>したぞ！カメラも<ruby>準備<rt>じゅんび</rt></ruby>バッチリ！まずは<ruby>街<rt>まち</rt></ruby>へ<ruby>出<rt>で</rt></ruby>て、<ruby>地元<rt>じもと</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いてみよう！',
    dialogueTh: 'ว้าว ในที่สุดก็มาถึง “กินี-บิสเซา” ที่แอฟริกาตะวันตกแล้ว! กล้องก็พร้อมสุดๆ ออกไปเดินคุยกับชาวบ้านในเมืองกันเลย!',
    scriptJa: 'おはようございます。<ruby>今回<rt>こんかい</rt></ruby>はギニアビサウについてプレゼンします。では、ケンジくんと<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>きましょう。まず、みんなの<ruby>会話<rt>かいわ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いて、<ruby>私<rt>わたし</rt></ruby>が<ruby>簡単<rt>かんたん</rt></ruby>に<ruby>説明<rt>せつめい</rt></ruby>します。',
    scriptTh: 'อรุณสวัสดิ์ครับ ครั้งนี้ผมจะมานำเสนอเรื่องประเทศกินี-บิสเซาครับ งั้นไปพร้อมกับเคนจิคุงกันเลย ก่อนอื่นมาฟังบทสนทนาของทุกคน แล้วผมจะอธิบายสั้นๆ นะครับ',
    badges: [
      { icon: '✈️', ja: '<ruby>西<rt>にし</rt></ruby>アフリカ<ruby>到着<rt>とうちゃく</rt></ruby>！', th: 'แลนดิ้งถึงแอฟริกาตะวันตก' },
      { icon: '📷', ja: '<ruby>旅<rt>たび</rt></ruby>のスタート', th: 'เริ่มต้นการเดินทาง' }
    ],
    cards: [
      { img: 'assets/photos/airport.jpg', labelJa: 'ビサウ<ruby>国際空港<rt>こくさいくうこう</rt></ruby>', labelPlain: 'ビサウ国際空港', labelTh: 'สนามบินนานาชาติบิสเซา' },
      { img: 'assets/photos/map.png', labelJa: 'ギニアビサウの<ruby>位置<rt>いち</rt></ruby>', labelPlain: 'ギニアビサウの位置', labelTh: 'พิกัดประเทศกินี-บิสเซา', contain: true }
    ]
  },
  {
    id: 2,
    chapter: 'Scene 02',
    locationJa: '<ruby>空港<rt>くうこう</rt></ruby>の<ruby>外<rt>そと</rt></ruby>・<ruby>街<rt>まち</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>',
    locationPlain: '空港の外・街の入り口',
    locationTh: 'หน้าสนามบิน • พบมาเตอุส ไกด์ท้องถิ่น',
    bg: 'assets/photos/bissau_view.jpg',
    audio: 'assets/audio/mixed/scene_02_mix.mp3',
    transitionAfter: 'assets/videos/trans_02.mp4',
    leftSprite: { char: 'kenji', bust: 'assets/sprites/bust_kenji.png', video: 'assets/sprites/video/scene_02_kenji.webm', alt: 'Kenji listening curiously', active: false },
    rightSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_02_mateus.webm', alt: 'Mateus welcoming Kenji', active: true },
    speaker: 'マテウス（<ruby>地元<rt>じもと</rt></ruby>のガイド）',
    speakerTh: 'มาเตอุส (ชาวท้องถิ่น • ญี่ปุ่นติดสำเนียง)',
    speakerColor: 'green',
    dialogueJa: 'やあ、<ruby>日本<rt>にほん</rt></ruby>の<ruby>旅人<rt>たびびと</rt></ruby>さん、ようこそ！ギニアビサウはね… <ruby>地図<rt>ちず</rt></ruby>で<ruby>見<rt>み</rt></ruby>るとちいさな<ruby>国<rt>くに</rt></ruby>だけど、<ruby>人口<rt>じんこう</rt></ruby>は210<ruby>万人<rt>まんにん</rt></ruby>から220<ruby>万人<rt>まんにん</rt></ruby>くらいなんだよ！みんな<ruby>仲良<rt>なかよ</rt></ruby>しさ！',
    dialogueTh: 'เฮ้ นักเดินทางจากญี่ปุ่น ยินดีต้อนรับ! กินี-บิสเซาในแผนที่ดูเป็นประเทศเล็กๆ แต่มีประชากรราว 2.1–2.2 ล้านคนนะ ทุกคนเป็นกันเองมาก!',
    scriptJa: 'ケンジくんはギニアビサウ<ruby>人<rt>じん</rt></ruby>の<ruby>友達<rt>ともだち</rt></ruby>と<ruby>会<rt>あ</rt></ruby>いました。<ruby>彼<rt>かれ</rt></ruby>はマテウスです。マテウスは「ギニアビサウは<ruby>小<rt>ちい</rt></ruby>さな<ruby>国<rt>くに</rt></ruby>で、<ruby>人口<rt>じんこう</rt></ruby>は210<ruby>万<rt>まん</rt></ruby>〜220<ruby>万人<rt>まんにん</rt></ruby>くらいです」と<ruby>言<rt>い</rt></ruby>っています。',
    scriptTh: 'เคนจิคุงได้พบกับเพื่อนชาวกินี-บิสเซา เขาชื่อมาเตอุสครับ มาเตอุสบอกว่า "กินี-บิสเซาเป็นประเทศเล็กๆ มีประชากรประมาณ 2.1–2.2 ล้านคนครับ"',
    badges: [
      { icon: '🗺️', ja: '<ruby>小<rt>ちい</rt></ruby>さな<ruby>国<rt>くに</rt></ruby>', th: 'ประเทศขนาดเล็ก' },
      { icon: '👥', ja: '<ruby>人口<rt>じんこう</rt></ruby> 210<ruby>万<rt>まん</rt></ruby>〜220<ruby>万人<rt>まんにん</rt></ruby>', th: 'ประชากร 2.1–2.2 ล้านคน' }
    ],
    cards: [
      { img: 'assets/photos/map.png', labelJa: '<ruby>西<rt>にし</rt></ruby>アフリカの<ruby>小<rt>ちい</rt></ruby>さな<ruby>国<rt>くに</rt></ruby>', labelPlain: '西アフリカの小さな国', labelTh: 'แผนที่กินี-บิสเซา', contain: true },
      { img: 'assets/photos/polaroids/bissau_market.jpg', labelJa: '<ruby>街<rt>まち</rt></ruby>のにぎわい', labelPlain: '街のにぎわい', labelTh: 'วิถีชีวิตผู้คนในบิสเซา' }
    ]
  },
  {
    id: 3,
    chapter: 'Scene 03',
    locationJa: '<ruby>首都<rt>しゅと</rt></ruby>ビサウの<ruby>中心部<rt>ちゅうしんぶ</rt></ruby>',
    locationPlain: '首都ビサウの中心部',
    locationTh: 'ใจกลางเมืองหลวงบิสเซา • ท่าเรือและอาสนวิหาร',
    bg: 'assets/photos/bissau_view.jpg',
    audio: 'assets/audio/mixed/scene_03_mix.mp3',
    transitionAfter: 'assets/videos/trans_03.mp4',
    leftSprite: { char: 'kenji', bust: 'assets/sprites/bust_kenji.png', video: 'assets/sprites/video/scene_03_kenji.webm', alt: 'Kenji admiring Bissau', active: false },
    rightSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_03_mateus.webm', alt: 'Mateus introducing Bissau', active: true },
    speaker: 'マテウス（<ruby>地元<rt>じもと</rt></ruby>のガイド）',
    speakerTh: 'มาเตอุส (ชาวท้องถิ่น • ญี่ปุ่นติดสำเนียง)',
    speakerColor: 'green',
    dialogueJa: 'ここが<ruby>首都<rt>しゅと</rt></ruby>の「ビサウ」だよ！カラフルな<ruby>建物<rt>たてもの</rt></ruby>と<ruby>港<rt>みなと</rt></ruby>があってね… <ruby>時間<rt>じかん</rt></ruby>がゆっくり<ruby>流<rt>なが</rt></ruby>れる、<ruby>素敵<rt>すてき</rt></ruby>な<ruby>街<rt>まち</rt></ruby>なんだ！',
    dialogueTh: 'นี่แหละเมืองหลวง “บิสเซา”! มีตึกสีสันสดใสกับท่าเรือด้วย… เป็นเมืองน่ารักที่เวลาเดินไปอย่างช้าๆ สบายๆ เลย!',
    scriptJa: 'それから、<ruby>首都<rt>しゅと</rt></ruby>はビサウです。では、<ruby>次<rt>つぎ</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>きましょう。',
    scriptTh: 'แล้วก็ เมืองหลวงคือบิสเซาครับ งั้นไปสถานที่ถัดไปกันเลยครับ',
    badges: [
      { icon: '🏛️', ja: '<ruby>首都<rt>しゅと</rt></ruby>：ビサウ (Bissau)', th: 'เมืองหลวง: บิสเซา' },
      { icon: '⚓', ja: 'のんびりした<ruby>港町<rt>みなとまち</rt></ruby>', th: 'เมืองท่าริมทะเลสบายๆ' }
    ],
    cards: [
      { img: 'assets/photos/polaroids/bissau_harbor.jpg', labelJa: 'ビサウ<ruby>港<rt>こう</rt></ruby>', labelPlain: 'ビサウ港', labelTh: 'ท่าเรือบิสเซา (ภาพจริง)' },
      { img: 'assets/photos/polaroids/bissau_cathedral.jpg', labelJa: 'ビサウ<ruby>大聖堂<rt>だいせいどう</rt></ruby>', labelPlain: 'ビサウ大聖堂', labelTh: 'อาสนวิหารบิสเซา (ภาพจริง)' },
      { img: 'assets/photos/bissau_velho.jpg', labelJa: '<ruby>街並<rt>まちな</rt></ruby>みの<ruby>風景<rt>ふうけい</rt></ruby>', labelPlain: '街並みの風景', labelTh: 'บรรยากาศเมืองบิสเซา' }
    ]
  },
  {
    id: 4,
    chapter: 'Scene 04',
    locationJa: 'ビサウの<ruby>街角<rt>まちかど</rt></ruby>・<ruby>昼下<rt>ひるさ</rt></ruby>がり',
    locationPlain: 'ビサウの街角・昼下がり',
    locationTh: 'บ่ายวันหนึ่งในบิสเซา • อมาเรียพูดภาษาท้องถิ่น & มาเตอุสแปลให้',
    bg: 'assets/photos/bissau_velho.jpg',
    audio: 'assets/audio/mixed/scene_04_mix.mp3',
    transitionAfter: 'assets/videos/trans_04.mp4',
    handoff: { atSec: 11.45, leftActive: true, rightActive: false },
    leftSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_04_mateus.webm', alt: 'Mateus translating for Kenji', active: false },
    rightSprite: { char: 'amalia', bust: 'assets/sprites/bust_amalia.png', video: 'assets/sprites/video/scene_04_amalia.webm', alt: 'Amalia speaking local Portuguese', active: true },
    speaker: 'アマリア（<ruby>現地語<rt>げんちご</rt></ruby>）→ マテウス<ruby>通訳<rt>つうやく</rt></ruby>',
    speakerTh: 'อมาเรีย (โปรตุเกสท้องถิ่น) → มาเตอุสช่วยแปล',
    speakerColor: 'pink',
    dialogueJa: '【アマリア】“Ai, está muito quente e húmido hoje!” ／ 【マテウス<ruby>訳<rt>やく</rt></ruby>】「<ruby>今日<rt>きょう</rt></ruby>はすごく<ruby>蒸<rt>む</rt></ruby>し<ruby>暑<rt>あつ</rt></ruby>いね！ビサウは6<ruby>月<rt>がつ</rt></ruby>〜11<ruby>月<rt>がつ</rt></ruby>が<ruby>雨季<rt>うき</rt></ruby>で、12<ruby>月<rt>がつ</rt></ruby>〜5<ruby>月<rt>がつ</rt></ruby>が<ruby>乾季<rt>かんき</rt></ruby>なんだよ」ってさ！',
    dialogueTh: '【อมาเรียพูดภาษาท้องถิ่น】“โอ๊ย วันนี้ร้อนชื้นจังเลย!” ／ 【มาเตอุสแปลให้】“อมาเรียบอกว่าที่บิสเซา มิ.ย.–พ.ย. เป็นฤดูฝน ส่วน ธ.ค.–พ.ค. เป็นฤดูแล้งนะ!”',
    scriptJa: '<ruby>右<rt>みぎ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>はマテウスの<ruby>妹<rt>いもうと</rt></ruby>のアマリアさんです。アマリアは「この<ruby>国<rt>くに</rt></ruby>の<ruby>気候<rt>きこう</rt></ruby>は<ruby>蒸<rt>む</rt></ruby>し<ruby>暑<rt>あつ</rt></ruby>くて、6<ruby>月<rt>がつ</rt></ruby>〜11<ruby>月<rt>がつ</rt></ruby>は<ruby>雨季<rt>うき</rt></ruby>、12<ruby>月<rt>がつ</rt></ruby>〜5<ruby>月<rt>がつ</rt></ruby>は<ruby>乾季<rt>かんき</rt></ruby>です」と<ruby>言<rt>い</rt></ruby>っています。',
    scriptTh: 'คนทางขวาคือคุณอมาเรีย น้องสาวของมาเตอุสครับ อมาเรียบอกว่า "อากาศประเทศนี้ร้อนชื้น เดือน 6–11 เป็นฤดูฝน และเดือน 12–5 เป็นฤดูแล้งค่ะ"',
    badges: [
      { icon: '💦', ja: '<ruby>蒸<rt>む</rt></ruby>し<ruby>暑<rt>あつ</rt></ruby>い<ruby>気候<rt>きこう</rt></ruby>', th: 'อากาศร้อนชื้น' },
      { icon: '☔', ja: '<ruby>雨季<rt>うき</rt></ruby>：6<ruby>月<rt>がつ</rt></ruby>〜11<ruby>月<rt>がつ</rt></ruby>', th: 'ฤดูฝน: มิ.ย.–พ.ย.' },
      { icon: '☀️', ja: '<ruby>乾季<rt>かんき</rt></ruby>：12<ruby>月<rt>がつ</rt></ruby>〜5<ruby>月<rt>がつ</rt></ruby>', th: 'ฤดูแล้ง: ธ.ค.–พ.ค.' }
    ],
    cards: [
      { img: 'assets/photos/bissau_view.jpg', labelJa: '<ruby>太陽輝<rt>たいようかがや</rt></ruby>く<ruby>乾季<rt>かんき</rt></ruby>', labelPlain: '太陽輝く乾季', labelTh: 'แดดจ้าช่วงฤดูแล้ง' },
      { img: 'assets/photos/mansoa_nature.jpg', labelJa: '<ruby>雨季<rt>うき</rt></ruby>の<ruby>豊<rt>ゆた</rt></ruby>かな<ruby>緑<rt>みどり</rt></ruby>', labelPlain: '雨季の豊かな緑', labelTh: 'เขียวชอุ่มช่วงฤดูฝน' }
    ]
  },
  {
    id: 5,
    chapter: 'Scene 05',
    locationJa: '<ruby>市場<rt>いちば</rt></ruby>のローカル<ruby>食堂<rt>しょくどう</rt></ruby>',
    locationPlain: '市場のローカル食堂',
    locationTh: 'ตลาดท้องถิ่น • คุณแม่ชวนชิมอาหารพื้นเมือง & มาเตอุสแปลให้',
    bg: 'assets/photos/polaroids/bissau_market.jpg',
    audio: 'assets/audio/mixed/scene_05_mix.mp3',
    transitionAfter: 'assets/videos/trans_05.mp4',
    handoff: { atSec: 9.15, leftActive: true, rightActive: false },
    leftSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_05_mateus.webm', alt: 'Mateus translating food menu', active: false },
    rightSprite: { char: 'mother', bust: 'assets/sprites/bust_mother.png', video: 'assets/sprites/video/scene_05_mother.webm', alt: 'Market Mother speaking Portuguese', active: true },
    speaker: '<ruby>市場<rt>いちば</rt></ruby>のお<ruby>母<rt>かあ</rt></ruby>さん（<ruby>現地語<rt>げんちご</rt></ruby>）→ マテウス<ruby>通訳<rt>つうやく</rt></ruby>',
    speakerTh: 'คุณแม่ร้านอาหาร (โปรตุเกสท้องถิ่น) → มาเตอุสช่วยแปล',
    speakerColor: 'pink',
    dialogueJa: '【お<ruby>母<rt>かあ</rt></ruby>さん】“Olá, querido! Prova o Caldo de Mancarra e Caldo de Chabeu!” ／ 【マテウス<ruby>訳<rt>やく</rt></ruby>】「ピーナッツの『カルド・デ・マンカラ』とヤシの<ruby>実<rt>み</rt></ruby>の『カルド・デ・シャベウ』ができたてだよ！いっぱい<ruby>食<rt>た</rt></ruby>べてね」って！',
    dialogueTh: '【คุณแม่พูดภาษาท้องถิ่น】“สวัสดีจ้ะลูก ลองชิมคาลโด เด มังคารา กับคาลโด เด ชาเบวสิ!” ／ 【มาเตอุสแปลให้】“สตูถั่วลิสงกับสตูผลปาล์มเพิ่งทำเสร็จร้อนๆ เลย กินเยอะๆ นะ!”',
    scriptJa: '<ruby>次<rt>つぎ</rt></ruby>に、マテウスはケンジくんをお<ruby>母<rt>かあ</rt></ruby>さんのレストランへ<ruby>連<rt>つ</rt></ruby>れて<ruby>行<rt>い</rt></ruby>きます。マテウスのお<ruby>母<rt>かあ</rt></ruby>さんは、レストランの<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>を<ruby>勧<rt>すす</rt></ruby>めてくれます。ギニアビサウの<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>は、<ruby>例<rt>たと</rt></ruby>えばカルド・デ・マンカラやカルド・デ・シャベウなどがあります。',
    scriptTh: 'ต่อมามาเตอุสพาเคนจิคุงไปที่ร้านอาหารของคุณแม่ คุณแม่ของมาเตอุสแนะนำเมนูขึ้นชื่อของร้านครับ อาหารขึ้นชื่อของกินี-บิสเซาก็มีอย่างเช่น คาลโด เด มังคารา และคาลโด เด ชาเบว ครับ',
    badges: [
      { icon: '🥜', ja: 'カルド・デ・マンカラ', th: 'สตูถั่วลิสงเข้มข้น' },
      { icon: '🌴', ja: 'カルド・デ・シャベウ', th: 'สตูผลปาล์มแดง' }
    ],
    cards: [
      { img: 'assets/photos/mancarra.jpg', labelJa: 'カルド・デ・マンカラ', labelPlain: 'カルド・デ・マンカラ', labelTh: 'สตูถั่วลิสง (ภาพจริง)' },
      { img: 'assets/photos/chabeu.jpg', labelJa: 'カルド・デ・シャベウ', labelPlain: 'カルド・デ・シャベウ', labelTh: 'สตูผลปาล์ม (ภาพจริง)' },
      { img: 'assets/photos/polaroids/cashew_gb.jpg', labelJa: '<ruby>名産<rt>めいさん</rt></ruby>カシューナッツ', labelPlain: '名産カシューナッツ', labelTh: 'มะม่วงหิมพานต์ของขึ้นชื่อ' }
    ]
  },
  {
    id: 6,
    chapter: 'Scene 06',
    locationJa: '<ruby>旅<rt>たび</rt></ruby>の<ruby>案内所<rt>あんないじょ</rt></ruby>・おすすめスポット',
    locationPlain: '旅の案内所・おすすめスポット',
    locationTh: 'แนะนำที่เที่ยวห้ามพลาด • หมู่เกาะบิฌาโกส & ย่านเมืองเก่า',
    bg: 'assets/photos/bijagos_beach.jpg',
    audio: 'assets/audio/mixed/scene_06_mix.mp3',
    transitionAfter: 'assets/videos/trans_06.mp4',
    leftSprite: { char: 'kenji', bust: 'assets/sprites/bust_kenji.png', video: 'assets/sprites/video/scene_06_kenji.webm', alt: 'Kenji excited about sightseeing', active: false },
    rightSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_06_mateus.webm', alt: 'Mateus recommending famous spots', active: true },
    speaker: 'マテウス（<ruby>地元<rt>じもと</rt></ruby>のガイド）',
    speakerTh: 'มาเตอุส (ชาวท้องถิ่น • ญี่ปุ่นติดสำเนียง)',
    speakerColor: 'green',
    dialogueJa: '<ruby>絶景<rt>ぜっけい</rt></ruby>を<ruby>見<rt>み</rt></ruby>るなら、<ruby>海<rt>うみ</rt></ruby>がきれいな「ビジャゴ<ruby>諸島<rt>しょとう</rt></ruby>」と、<ruby>歴史<rt>れきし</rt></ruby>ある<ruby>旧市街<rt>きゅうしがい</rt></ruby>「ビサウ・ヴェーリョ」が<ruby>最高<rt>さいこう</rt></ruby>だよ！<ruby>写真<rt>しゃしん</rt></ruby>、たくさん<ruby>撮<rt>と</rt></ruby>ってね！',
    dialogueTh: 'ถ้าอยากดูวิวสวยสุดๆ ต้องไปทะเลใสๆ ที่ “หมู่เกาะบิฌาโกส” กับย่านเมืองเก่าประวัติศาสตร์ “บิสเซา-เวลโย” เลย ถ่ายรูปเยอะๆ นะ!',
    scriptJa: 'それから、<ruby>二人<rt>ふたり</rt></ruby>は<ruby>船<rt>ふね</rt></ruby>に<ruby>乗<rt>の</rt></ruby>って、ビジャゴ<ruby>諸島<rt>しょとう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。ギニアビサウの<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>場所<rt>ばしょ</rt></ruby>は、<ruby>例<rt>たと</rt></ruby>えばビジャゴ<ruby>諸島<rt>しょとう</rt></ruby>やビサウ・ヴェーリョなどです。',
    scriptTh: 'จากนั้นทั้งสองคนก็นั่งเรือไปที่หมู่เกาะบิฌาโกสครับ สถานที่ที่มีชื่อเสียงของกินี-บิสเซาก็มีอย่างเช่น หมู่เกาะบิฌาโกส และย่านเมืองเก่าบิสเซา-เวลโย ครับ',
    badges: [
      { icon: '🏝️', ja: 'ビジャゴ<ruby>諸島<rt>しょとう</rt></ruby>', th: 'หมู่เกาะบิฌาโกส' },
      { icon: '🏘️', ja: 'ビサウ・ヴェーリョ', th: 'ย่านเมืองเก่าบิสเซา' }
    ],
    cards: [
      { img: 'assets/photos/polaroids/bijagos_island.jpg', labelJa: 'ビジャゴ<ruby>諸島<rt>しょとう</rt></ruby>', labelPlain: 'ビジャゴ諸島', labelTh: 'หมู่เกาะบิฌาโกส (ภาพจริง)' },
      { img: 'assets/photos/polaroids/fortaleza_amura.jpg', labelJa: 'アムラ<ruby>要塞<rt>ようさい</rt></ruby>・<ruby>旧市街<rt>きゅうしがい</rt></ruby>', labelPlain: 'アムラ要塞・旧市街', labelTh: 'ป้อมปราการย่านเมืองเก่า' },
      { img: 'assets/photos/bissau_velho.jpg', labelJa: 'ビサウ・ヴェーリョ', labelPlain: 'ビサウ・ヴェーリョ', labelTh: 'สถาปัตยกรรมเมืองเก่า' }
    ]
  },
  {
    id: 7,
    chapter: 'Scene 07 • Ending',
    locationJa: '<ruby>静<rt>しず</rt></ruby>かな<ruby>川辺<rt>かわべ</rt></ruby>と<ruby>豊<rt>ゆた</rt></ruby>かな<ruby>自然<rt>しぜん</rt></ruby>',
    locationPlain: '静かな川辺と豊かな自然',
    locationTh: 'ธรรมชาติอันสงบไร้ผู้คน • บทส่งท้าย',
    bg: 'assets/photos/mansoa_nature.jpg',
    audio: 'assets/audio/mixed/scene_07_mix.mp3',
    transitionAfter: 'assets/videos/outro_story.mp4',
    handoff: { atSec: 8.6, leftActive: false, rightActive: true },
    leftSprite: { char: 'kenji', bust: 'assets/sprites/bust_kenji.png', video: 'assets/sprites/video/scene_07_kenji.webm', alt: 'Kenji farewell', active: true },
    rightSprite: { char: 'mateus', bust: 'assets/sprites/bust_mateus.png', video: 'assets/sprites/video/scene_07_mateus.webm', alt: 'Mateus farewell', active: false },
    speaker: 'ケンジ ＆ マテウス',
    speakerTh: 'เคนจิ & มาเตอุส',
    speakerColor: 'gold',
    dialogueJa: '【ケンジ】<ruby>道<rt>みち</rt></ruby>や<ruby>施設<rt>しせつ</rt></ruby>の<ruby>整備<rt>せいび</rt></ruby>はまだこれからだけど、<ruby>手<rt>て</rt></ruby>つかずの<ruby>自然<rt>しぜん</rt></ruby>がいっぱいで<ruby>人混<rt>ひとご</rt></ruby>みもない<ruby>穴場<rt>あなば</rt></ruby>の<ruby>楽園<rt>らくえん</rt></ruby>だね！ ／ 【マテウス】また<ruby>遊<rt>あそ</rt></ruby>びに<ruby>来<rt>き</rt></ruby>てね！ご<ruby>清聴<rt>せいちょう</rt></ruby>ありがとうございました！',
    dialogueTh: '【เคนจิ】แม้สาธารณูปโภคจะยังไม่ค่อยพัฒนา แต่ธรรมชาติยังสมบูรณ์มากและคนไม่พลุกพล่านเลย เป็นสวรรค์ลับที่แท้จริง! ／ 【มาเตอุส】แวะมาเที่ยวอีกนะ ขอบคุณที่รับฟังครับ!',
    scriptJa: '<ruby>最後<rt>さいご</rt></ruby>に、ギニアビサウについてコメントします。<ruby>国<rt>くに</rt></ruby>の<ruby>整備<rt>せいび</rt></ruby>はあまり<ruby>良<rt>よ</rt></ruby>くないけど、<ruby>自然<rt>しぜん</rt></ruby>がたくさん<ruby>残<rt>のこ</rt></ruby>っているし、<ruby>観光地<rt>かんこうち</rt></ruby>としてもあまり<ruby>知<rt>し</rt></ruby>られていないから<ruby>人混<rt>ひとご</rt></ruby>みもないですよ。ご<ruby>清聴<rt>せいちょう</rt></ruby>ありがとうございました！',
    scriptTh: 'สุดท้ายนี้ขอฝากคอมเมนต์เกี่ยวกับกินี-บิสเซาครับ แม้การพัฒนาประเทศจะยังไม่ค่อยดีนัก แต่ก็ยังมีธรรมชาติเหลืออยู่มากมาย และยังไม่ค่อยเป็นที่รู้จักในฐานะแหล่งท่องเที่ยวจึงไม่มีคนพลุกพล่านเลยครับ ขอบคุณที่รับฟังครับ!',
    badges: [
      { icon: '🌿', ja: '<ruby>手<rt>て</rt></ruby>つかずの<ruby>自然<rt>しぜん</rt></ruby>', th: 'ธรรมชาติอุดมสมบูรณ์' },
      { icon: '🕊️', ja: '<ruby>人混<rt>ひとご</rt></ruby>みなし・<ruby>穴場<rt>あなば</rt></ruby>', th: 'เงียบสงบ ไร้คนพลุกพล่าน' }
    ],
    cards: [
      { img: 'assets/photos/bijagos_tide.jpg', labelJa: '<ruby>静<rt>しず</rt></ruby>かな<ruby>海辺<rt>うみべ</rt></ruby>', labelPlain: '静かな海辺', labelTh: 'ชายฝั่งอันเงียบสงบ' },
      { img: 'assets/photos/mansoa_nature.jpg', labelJa: '<ruby>豊<rt>ゆた</rt></ruby>かな<ruby>自然<rt>しぜん</rt></ruby>', labelPlain: '豊かな自然', labelTh: 'ผืนป่าและสายน้ำ' }
    ]
  }
];
