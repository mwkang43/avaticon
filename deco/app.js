/*
 * 아바티콘 무료 사꾸 편집기
 *  1단계 (2026-12-15) 뼈대
 *  - 캔버스 9:16 · 4:5 · 1:1, 단색 배경, 내 사진 넣기(기기 안에서만, 서버로 안 올림)
 *  - 끌기 · 두 손가락 확대/회전 · ⟳ 손잡이(한 손가락 회전+크기) · 0/90/180/270° 근처 맞춤
 *  - 고른 상자 안을 누르면 선택 유지, ✓로 선택 풀기 (앱 v18과 같음)
 *  - 삭제 · 복제 · 좌우 반전 · 레이어 순서, 되돌리기 30단계
 *  - 저장: 가로 1080px JPG (내려받기 / iPhone은 공유 시트)
 *  2단계 (2026-12-15) 재료
 *  - 무료 스티커: Storage deco/free/index.json (묶음 · 그림체 칩, 🕘 최근)
 *  - 특수문자: Storage deco/free/symbols.json (못 받으면 아래 기본 목록) → 흰 글자 + 검은 테두리 글자 항목
 *  - 글자 + 말풍선: 앱 DecoText와 같은 그리기 (글꼴 · 색 13 · 외곽선 · 라벨 · 말풍선 5종 · 꼬리 · 정렬)
 *  3a단계 (2026-12-16) 프레임 · 콜라주 (앱 DecoFrame과 같음, 그리기는 frame.js)
 *  - 프레임 모양 8 · 테두리 6종 · 색 13 · 두께 3 · 안 배경색, 빈 프레임을 누르면 사진/스티커, 조정(안 그림 옮기기·확대)
 *  - 콜라주 틀 9 · 간격 3 · 모서리 · 칸 배경색 → 사진 여러 장을 칸에 차례로
 *  3b단계 (2026-12-16) 뿌리기 · 필터 · 펜 (앱 DecoSprinkle · DecoFilter · DecoPen과 같음, 그리기는 fx.js)
 *  - 뿌리기 세트 6 + 고른 스티커(최대 6) · 색 6 · 빛 번짐 · 영역 · 양 · 크기 · 🎲
 *  - 필터 8종 + 강도: 고른 항목(사진 · 스티커 · 프레임 안 사진) 또는 캔버스 전체
 *  - 펜 4종 (펜 · 형광펜 · 네온 · 글리터) · 색 13 · 굵기 3. 펜을 켤 때마다 새 펜 레이어 1장
 *  4a단계 (2026-12-16) 내 캐릭터 불러오기 · 앱 받기 안내
 *  - 스티커 창 맨 앞 "내 캐릭터": 앱과 같은 Google 계정으로 로그인 → 앱이 백업한 이모티콘 · 얼굴 · 전신(의상)
 *  - 불러올 게 없으면 "앱에서 만드는 서비스예요. 앱을 받을까요?" → 기기에 맞는 스토어
 *  4b단계 (2026-12-16) 배경 지우기 (브라우저 안, bg.js): U²-Netp + 가장자리 다듬기 (사람 사진도 같음, 12-16 비교 후 결정)
 *  - 사진 · 스티커 · 프레임 안 그림에 "배경 지우기" ↔ "배경 되돌리기", 내 캐릭터 얼굴 · 전신 · 의상은 넣을 때 자동
 *  4c단계 (2026-12-16) 지우개 · 복원 · 처음으로 (항목마다 붓 획으로 기억 → 되돌리기 가벼움), 지우개 · 펜 중 확대 보기
 *  - 두 손가락 1~6배 확대 · 이동 (두 번째 손가락이 닿으면 방금 획 취소), PC는 휠로 확대, 1× 버튼으로 원래대로. 붓 굵기는 화면 크기 그대로
 *  4d단계 (2026-12-16) 앱과 같게: 배경 지우기 = 자동 지우개 판(it.cut, 원본은 그대로) → 복원 붓이 배경 지운 곳도 살림,
 *    처음으로 = 손 지우개 + 배경 지우기 모두 없앰, 배경 되돌리기 = 배경 지우기만. 프레임 안 사진은 예전처럼 사진을 바꿈
 *  - 스티커 테두리 (없음 · 흰색 · 검정 × 두께 3), 펜 14종 모두 (붓펜은 빠르기로 굵기)
 *  4e단계 (2026-12-16) 레이어 목록 창 (≡ 끌어서 순서 · 👁 숨김 · 🔒 잠금 · 눌러서 고르기), 위쪽 줄 🗂
 *  4f단계 (2026-12-16) ↗ 스토리 공유 (공유 시트, 1080×1920으로 맞춤, 공유 시트가 없는 PC는 숨김)
 *  - 인스타 · 페북 · 카톡 · 라인 · 네이버 앱 안 브라우저: 카톡 · 라인은 외부 브라우저로 바로, 안드로이드는 크롬으로 열기 버튼,
 *    아이폰은 "⋯ → 외부 브라우저" 안내. 앱 안 브라우저에서 저장하면 그림을 띄워 "길게 눌러 저장"
 *  5b (2026-12-17) 무료 스티커 그림은 Cloudflare Worker(cdn.avaticon.app)로 받음 — 캐시 30일 + 퍼 가기 차단
 *  - 실패하면 그 그림만 Firebase 다운로드 주소로 다시 받음. 3번 실패하면 이번 방문은 Firebase로만 받음
 *  - 썸네일 칸: 그림이 오기 전까지 반짝이는 자리 표시(.wait), 오면 페이드 인, 끝내 실패하면 흐린 ⚠(.bad)
 *  5단계 (2026-12-16) 공개 준비
 *  - GA4 (G-LERKS62W7X) 이벤트 8가지, 그림 내용은 절대 안 보냄. Consent Mode v2: EEA · 영국 · 스위스는 기본 거부 + 유럽 시간대면 동의 배너
 *  - 스토리 버튼 "인스타 스토리" (좁은 화면은 ↗만), 처음 누를 때 한 번 안내
 *  외부 라이브러리 없음 (캔버스 직접 그림, 배경 지우기만 처음 쓸 때 받음). Firebase는 fb.js(모듈)가 window.decoFB로 제공
 */
(() => {
  'use strict';

  // ---------- 문구 (ko · en · ja, 앱 strings와 같은 말) ----------
  const STR = {
    ko: {
      photo: '사진', ratio: '비율', bg: '배경', save: '저장', undo: '되돌리기', redo: '다시',
      del: '삭제', dup: '복제', flip: '반전', front: '맨 앞', forward: '앞으로', backward: '뒤로', back: '맨 뒤',
      ratioTitle: '캔버스 비율', bgTitle: '배경 색', emptyHint: '아래 📷 사진이나 🙂 스티커로 꾸미기를 시작하세요',
      saved: '저장했어요', saveFail: '저장하지 못했어요. 다시 시도해 주세요.', loadFail: '사진을 불러오지 못했어요',
      leave: '꾸민 내용이 사라져요. 나갈까요?', ratio916: '9:16 스토리', ratio45: '4:5 게시물', ratio11: '1:1 정사각형',
      sticker: '스티커', symbols: '특수문자', text: '텍스트', edit: '편집', all: '전체', recent: '최근',
      font: '글꼴', color: '색상', outline: '외곽선', background: '배경', tail: '꼬리', tailStyle: '꼬리 모양', fill: '채우기', align: '정렬',
      ok: '확인', textHint: '여기에 입력', loading: '불러오는 중…', stickerFail: '스티커를 불러오지 못했어요', retry: '다시 시도',
      frame: '프레임', collage: '콜라주', shape: '모양', border: '테두리', thickness: '두께', adjust: '조정', style: '스타일', done: '완료',
      gap: '간격', corner: '모서리',
      sprinkle: '뿌리기', set: '세트', glow: '글로우', area: '영역', amount: '양', size: '크기', shuffle: '🎲 랜덤 배치',
      filter: '필터', strength: '강도', filters: ['원본', '소프트 글로우', '흑백', '따뜻하게', '차갑게', '빈티지', '밝게', '핑크', '페이드'],
      pen: '펜', pens: ['펜', '형광펜', '네온', '점선', '외곽선', '그림자', '무지개', '스탬프 ♥', '스탬프 ★', '스탬프 ✦', '스탬프 ●', '글리터', '크레용', '붓펜'], border: '테두리', thickness2: '두께',
      my: '내 캐릭터', myLogin: '앱에서 만든 캐릭터와 이모티콘을 불러오려면 앱과 같은 계정으로 로그인하세요.', google: 'Google로 로그인',
      appleSoon: 'Apple 계정 로그인은 곧 지원돼요.', logout: '로그아웃', loginFail: '로그인하지 못했어요. 다시 시도해 주세요.',
      noBackup: '백업된 캐릭터가 없어요. 앱의 캐릭터 화면에서 백업하면 여기서 불러올 수 있어요.', noApp: '앱이 없나요?',
      appTitle: '앱에서 만드는 내 캐릭터', appMsg: '사진 한 장으로 나만의 AI 캐릭터와 이모티콘을 만드는 건 아바티콘 앱 서비스예요. 앱을 받을까요?',
      getApp: '앱 받기', close: '닫기', story: '스토리', storyBtn: '인스타 스토리', storyTip: '공유 창에서 Instagram의 \'스토리\'를 고르세요. 인스타그램이 꺼져 있었다면 한 번 더 시도해 주세요.', consentMsg: '더 나은 서비스를 위해 방문 통계(Google 애널리틱스) 쿠키를 써도 될까요? 사진은 어디에도 올라가지 않아요.', consentOk: '허용', consentNo: '거부', privacy: '개인정보처리방침', storyFail: '공유하지 못했어요. 저장한 뒤 인스타그램에서 올려 주세요.', inappIOS: '저장·공유가 잘 되려면 오른쪽 위 ⋯ 를 눌러 "외부 브라우저에서 열기"를 선택하세요.', inappAndroid: '이 앱 안에서는 저장·공유가 잘 안 될 수 있어요.', openChrome: 'Chrome으로 열기', longPress: '그림을 길게 눌러 저장하세요', layers: '레이어', kPhoto: '사진', kSticker: '스티커', kFrame: '프레임', kPen: '펜', kSprinkle: '뿌리기', noLayers: '아직 넣은 것이 없어요', eraser: '지우개', restore: '복원', reset: '처음으로', removeBg: '배경 지우기', undoBg: '배경 되돌리기', bgWorking: '배경 지우는 중…', bgPreparing: '처음 한 번 준비 중이에요 (잠시만요)…', bgFail: '배경을 지우지 못했어요', iosSoon: 'iOS 앱은 준비 중이에요. 곧 만나요!', emoticons: '이모티콘', face: '얼굴', body: '전신',
    },
    en: {
      photo: 'Photo', ratio: 'Ratio', bg: 'Background', save: 'Save', undo: 'Undo', redo: 'Redo',
      del: 'Delete', dup: 'Duplicate', flip: 'Flip', front: 'Front', forward: 'Forward', backward: 'Backward', back: 'Back',
      ratioTitle: 'Canvas ratio', bgTitle: 'Background color', emptyHint: 'Tap 📷 Photo or 🙂 Stickers below to start decorating',
      saved: 'Saved', saveFail: "Couldn't save. Please try again.", loadFail: "Couldn't load the photo",
      leave: 'Your design will be lost. Leave?', ratio916: '9:16 Story', ratio45: '4:5 Post', ratio11: '1:1 Square',
      sticker: 'Stickers', symbols: 'Symbols', text: 'Text', edit: 'Edit', all: 'All', recent: 'Recent',
      font: 'Font', color: 'Color', outline: 'Outline', background: 'Background', tail: 'Tail', tailStyle: 'Tail shape', fill: 'Fill', align: 'Align',
      ok: 'OK', textHint: 'Type here', loading: 'Loading…', stickerFail: "Couldn't load stickers", retry: 'Try again',
      frame: 'Frame', collage: 'Collage', shape: 'Shape', border: 'Border', thickness: 'Thickness', adjust: 'Adjust', style: 'Style', done: 'Done',
      gap: 'Spacing', corner: 'Corners',
      sprinkle: 'Sprinkle', set: 'Set', glow: 'Glow', area: 'Area', amount: 'Amount', size: 'Size', shuffle: '🎲 Shuffle',
      filter: 'Filter', strength: 'Strength', filters: ['Original', 'Soft glow', 'B&W', 'Warm', 'Cool', 'Vintage', 'Bright', 'Pink', 'Faded'],
      pen: 'Pen', pens: ['Pen', 'Highlighter', 'Neon', 'Dashed', 'Outline', 'Shadow', 'Rainbow', 'Stamp ♥', 'Stamp ★', 'Stamp ✦', 'Stamp ●', 'Glitter', 'Crayon', 'Brush pen'], border: 'Border', thickness2: 'Thickness',
      my: 'My characters', myLogin: 'Sign in with the same account you use in the app to load your characters and emoticons.', google: 'Sign in with Google',
      appleSoon: 'Sign in with Apple is coming soon.', logout: 'Sign out', loginFail: "Couldn't sign in. Please try again.",
      noBackup: 'No backed-up characters yet. Back them up on the character screen in the app to load them here.', noApp: "Don't have the app?",
      appTitle: 'Make your character in the app', appMsg: 'Creating your own AI character and emoticons from a single photo is an Avaticon app service. Get the app?',
      getApp: 'Get the app', close: 'Close', story: 'Story', storyBtn: 'IG Story', storyTip: 'In the share sheet, choose Instagram \'Stories\'. If Instagram wasn\'t open, you may need to try once more.', consentMsg: 'May we use analytics cookies (Google Analytics) to improve this service? Your photos are never uploaded.', consentOk: 'Accept', consentNo: 'Reject', privacy: 'Privacy Policy', storyFail: "Couldn't share. Save the image and post it from Instagram.", inappIOS: 'For saving and sharing, tap ⋯ at the top right and choose "Open in external browser".', inappAndroid: 'Saving and sharing may not work inside this app.', openChrome: 'Open in Chrome', longPress: 'Press and hold the image to save it', layers: 'Layers', kPhoto: 'Photo', kSticker: 'Sticker', kFrame: 'Frame', kPen: 'Pen', kSprinkle: 'Sprinkle', noLayers: 'Nothing added yet', eraser: 'Eraser', restore: 'Restore', reset: 'Reset', removeBg: 'Remove BG', undoBg: 'Undo BG', bgWorking: 'Removing background…', bgPreparing: 'Getting ready for the first time (just a moment)…', bgFail: "Couldn't remove the background", iosSoon: 'The iOS app is coming soon!', emoticons: 'Emoticons', face: 'Face', body: 'Full body',
    },
    ja: {
      photo: '写真', ratio: '比率', bg: '背景', save: '保存', undo: '元に戻す', redo: 'やり直し',
      del: '削除', dup: '複製', flip: '反転', front: '最前面', forward: '前へ', backward: '後ろへ', back: '最背面',
      ratioTitle: 'キャンバスの比率', bgTitle: '背景色', emptyHint: '下の 📷 写真 か 🙂 スタンプ からデコを始めましょう',
      saved: '保存しました', saveFail: '保存できませんでした。もう一度お試しください。', loadFail: '写真を読み込めませんでした',
      leave: 'デコした内容が消えます。移動しますか？', ratio916: '9:16 ストーリー', ratio45: '4:5 投稿', ratio11: '1:1 正方形',
      sticker: 'スタンプ', symbols: '記号', text: 'テキスト', edit: '編集', all: 'すべて', recent: '最近',
      font: 'フォント', color: 'カラー', outline: '枠線', background: '背景', tail: 'しっぽ', tailStyle: 'しっぽの形', fill: '塗りつぶし', align: '配置',
      ok: '確認', textHint: 'ここに入力', loading: '読み込み中…', stickerFail: 'スタンプを読み込めませんでした', retry: '再試行',
      frame: 'フレーム', collage: 'コラージュ', shape: '形', border: '枠線', thickness: '太さ', adjust: '調整', style: 'スタイル', done: '完了',
      gap: '間隔', corner: '角丸',
      sprinkle: 'ちりばめ', set: 'セット', glow: 'グロー', area: '範囲', amount: '量', size: 'サイズ', shuffle: '🎲 シャッフル',
      filter: 'フィルター', strength: '強さ', filters: ['オリジナル', 'ソフトグロー', 'モノクロ', 'ウォーム', 'クール', 'ヴィンテージ', 'ブライト', 'ピンク', 'フェード'],
      pen: 'ペン', pens: ['ペン', '蛍光ペン', 'ネオン', '破線', '枠線', 'シャドウ', 'レインボー', 'スタンプ ♥', 'スタンプ ★', 'スタンプ ✦', 'スタンプ ●', 'グリッター', 'クレヨン', '筆ペン'], border: '枠線', thickness2: '太さ',
      my: 'マイキャラ', myLogin: 'アプリで作ったキャラクターとスタンプを読み込むには、アプリと同じアカウントでログインしてください。', google: 'Googleでログイン',
      appleSoon: 'Appleでのログインはまもなく対応します。', logout: 'ログアウト', loginFail: 'ログインできませんでした。もう一度お試しください。',
      noBackup: 'バックアップされたキャラクターがありません。アプリのキャラクター画面でバックアップすると、ここで読み込めます。', noApp: 'アプリをお持ちでない方',
      appTitle: 'マイキャラはアプリで作成', appMsg: '写真1枚で自分だけのAIキャラクターとスタンプを作るのは、Avaticonアプリのサービスです。アプリを入手しますか？',
      getApp: 'アプリを入手', close: '閉じる', story: 'ストーリー', storyBtn: 'ストーリーズ', storyTip: '共有画面でInstagramの「ストーリーズ」を選んでください。Instagramを起動していなかった場合は、もう一度お試しください。', consentMsg: 'サービス改善のため、アクセス解析（Google アナリティクス）のCookieを使用してもよろしいですか？写真はどこにもアップロードされません。', consentOk: '許可', consentNo: '拒否', privacy: 'プライバシーポリシー', storyFail: '共有できませんでした。保存してからInstagramで投稿してください。', inappIOS: '保存・共有するには、右上の ⋯ から「外部ブラウザで開く」を選んでください。', inappAndroid: 'このアプリ内では保存・共有がうまくいかない場合があります。', openChrome: 'Chromeで開く', longPress: '画像を長押しして保存してください', layers: 'レイヤー', kPhoto: '写真', kSticker: 'スタンプ', kFrame: 'フレーム', kPen: 'ペン', kSprinkle: 'ちりばめ', noLayers: 'まだ何も追加されていません', eraser: '消しゴム', restore: '復元', reset: 'リセット', removeBg: '背景を消す', undoBg: '背景を戻す', bgWorking: '背景を消しています…', bgPreparing: '初回の準備中です（少々お待ちください）…', bgFail: '背景を消せませんでした', iosSoon: 'iOSアプリは準備中です。もうしばらくお待ちください！', emoticons: 'スタンプ', face: '顔', body: '全身',
    },
  };
  // 묶음 · 그림체 이름 (앱 deco_pack_* · deco_style_* 와 같음). 없는 묶음은 index.json의 name → id
  const PACKS = {
    ko: { heart: '하트', star: '별 & 반짝이', fruit: '과일', animal: '귀여운 동물', flower: '꽃 & 식물', dessert: '베이커리 & 디저트', drink: '음료 & 간식', doll: '봉제인형', balloon: '풍선', fashion: '패션', accessory: '액세서리', beauty: '뷰티', cozy: '포근한 일상', device: '기기 & 가젯', music: '음악', art: '미술용품', stationery: '책 & 문구', celebrate: '축하 & 편지', sea: '바다', jewel: '리본, 보석 & 왕관', wing: '날개 & 천사', sky: '하늘 & 날씨', face: '표정', life: '일상', bubble: '말풍선 & 라벨', season: '계절 & 기념일', vehicle: '탈것' },
    en: { heart: 'Hearts', star: 'Stars & Sparkles', fruit: 'Fruits', animal: 'Cute Animals', flower: 'Flowers & Plants', dessert: 'Bakery & Desserts', drink: 'Drinks & Snacks', doll: 'Plush Dolls', balloon: 'Balloons', fashion: 'Fashion', accessory: 'Accessories', beauty: 'Beauty', cozy: 'Cozy', device: 'Gadgets', music: 'Music', art: 'Art Supplies', stationery: 'Books & Stationery', celebrate: 'Celebrations & Letters', sea: 'Sea', jewel: 'Ribbons, Jewels & Crowns', wing: 'Wings & Angels', sky: 'Sky & Weather', face: 'Faces', life: 'Everyday', bubble: 'Speech Bubbles & Labels', season: 'Seasons & Holidays', vehicle: 'Vehicles' },
    ja: { heart: 'ハート', star: '星・キラキラ', fruit: 'フルーツ', animal: 'かわいい動物', flower: '花・植物', dessert: 'ベーカリー・スイーツ', drink: 'ドリンク・おやつ', doll: 'ぬいぐるみ', balloon: '風船', fashion: 'ファッション', accessory: 'アクセサリー', beauty: 'ビューティー', cozy: 'ほっこり', device: 'ガジェット', music: '音楽', art: '画材', stationery: '本・文房具', celebrate: 'お祝い・手紙', sea: '海', jewel: 'リボン・宝石・王冠', wing: '翼・天使', sky: '空・天気', face: 'フェイス', life: '日常', bubble: '吹き出し・ラベル', season: '季節・イベント', vehicle: '乗り物' },
  };
  const STYLES = {
    ko: { puffy: '퍼피', doodle: '두들', pixel: '픽셀', chrome: '크롬', neon: '네온', photo: '실사', opal: '오팔', gem: '젬', kawaii: '귀여운', flag_sticker: '스티커', flag_pin: '핀 배지', flag_button: '버튼 배지', flag_hand: '손깃발' },
    en: { puffy: 'Puffy', doodle: 'Doodle', pixel: 'Pixel', chrome: 'Chrome', neon: 'Neon', photo: 'Real', opal: 'Opal', gem: 'Gem', kawaii: 'Cute', flag_sticker: 'Sticker', flag_pin: 'Pin badge', flag_button: 'Button badge', flag_hand: 'Hand flag' },
    ja: { puffy: 'パフィー', doodle: 'ドゥードル', pixel: 'ピクセル', chrome: 'クローム', neon: 'ネオン', photo: 'リアル', opal: 'オパール', gem: 'ジェム', kawaii: 'かわいい', flag_sticker: 'ステッカー', flag_pin: 'ピンバッジ', flag_button: '缶バッジ', flag_hand: '手旗' },
  };
  const LANG = (document.documentElement.lang || 'en').slice(0, 2);
  const T = STR[LANG] || STR.en;

  // ---------- 상태 ----------
  const W = 1080;                                   // 저장 가로 크기 = 설계 단위
  const RATIOS = { '916': 1920, '45': 1350, '11': 1080 };
  const BG_COLORS = ['#ffffff', '#000000', '#ffe3f1', '#fff3c4', '#dff5e3', '#dceeff', '#eee3ff', '#ffd8cc'];
  const SNAP = 4 * Math.PI / 180;                   // 0/90/180/270° 근처 ±4°
  const MAX_HISTORY = 30;

  const st = { ratio: '916', bg: '#ffffff', items: [], sel: null, cf: 0, ck: 80 };   // cf · ck = 캔버스 전체 필터 · 강도
  let H = RATIOS[st.ratio];
  let undoStack = [], redoStack = [];

  // ---------- 화면 요소 ----------
  const $ = (id) => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d'), stage = $('stage');
  let view = { scale: 1, dpr: 1, z: 1, px: 0, py: 0 };   // 설계 단위 → 화면 픽셀. z · px · py = 지우개 · 펜 중 확대 (보이는 왼쪽 위)
  const es = () => view.scale * view.z;             // 지금 화면에서 설계 단위 1의 크기(px)

  // 문구 채우기 (data-t="키")
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t] || el.textContent; });
  document.querySelectorAll('[data-tt]').forEach((el) => { el.title = T[el.dataset.tt] || ''; el.setAttribute('aria-label', el.title); });

  // 기기 저장 (사생활 보호 창 등에서 막혀도 동작하게)
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 무시 */ } },
  };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  /** GA4 이벤트 (이름 · 짧은 값만. 사진 · 그림 · 글자 내용은 절대 안 보냄) */
  const tracked = new Set();
  function track(name, params, once) {
    if (once) { if (tracked.has(name)) return; tracked.add(name); }
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) { /* 무시 */ }
  }

  // ---------- 그리기 ----------
  function fit() {
    const r = stage.getBoundingClientRect();
    const pad = 16;
    const s = Math.min((r.width - pad * 2) / W, (r.height - pad * 2) / H);
    view.scale = s;
    view.dpr = Math.min(window.devicePixelRatio || 1, 3);
    cv.style.width = Math.round(W * s) + 'px';
    cv.style.height = Math.round(H * s) + 'px';
    cv.width = Math.round(W * s * view.dpr);
    cv.height = Math.round(H * s * view.dpr);
    draw();
  }

  function drawItem(c, it) {
    c.save();
    c.translate(it.x, it.y);
    c.rotate(it.r);
    c.scale(it.s * (it.flip ? -1 : 1), it.s);
    const im = maskedImg(it, it === eraseItem ? eraseLive : null);
    if (it.outline) {
      // 지우는 중에는 마지막 테두리를 그대로 (매 움직임마다 다시 만들면 무거움)
      if (!(it._ol && (eraseLive && it === eraseItem || (it._olSrc === im && it._olKey === it.outline * 10 + it.outlineW)))) {
        const ol = outlineOf(im, it.outline, it.outlineW);
        it._ol = ol; it._olSrc = im; it._olKey = it.outline * 10 + it.outlineW;
      }
      const k = it.w / im.width, pd = it._ol.pad * k;
      c.drawImage(it._ol.c, -it.w / 2 - pd, -it.h / 2 - pd, it.w + pd * 2, it.h + pd * 2);
    }
    c.drawImage(im, -it.w / 2, -it.h / 2, it.w, it.h);
    c.restore();
  }

  // ---------- 지우개 마스크 (획 목록 → 그림) ----------
  /** 지운 자리 판: 처음엔 모두 남김, 지우개 획은 빼고 복원 획은 다시 채움 */
  function maskOf(it, strokes) {
    const m = document.createElement('canvas'); m.width = it.img.width || it.w; m.height = it.img.height || it.h;
    const g2 = m.getContext('2d');
    // 시작 판: 배경 지우기를 했으면 그 결과(피사체만 남김), 아니면 모두 남김
    if (it.cut) g2.drawImage(it.cut, 0, 0, m.width, m.height); else { g2.fillStyle = '#000'; g2.fillRect(0, 0, m.width, m.height); }
    g2.lineCap = 'round'; g2.lineJoin = 'round'; g2.strokeStyle = '#000';
    for (const k of strokes) {
      g2.globalCompositeOperation = k.mode === 'r' ? 'source-over' : 'destination-out';
      g2.lineWidth = k.w;
      g2.beginPath();
      const q = k.pts;
      g2.moveTo(q[0], q[1]);
      if (q.length === 2) g2.lineTo(q[0] + 0.01, q[1]);
      for (let i = 2; i < q.length; i += 2) g2.lineTo(q[i], q[i + 1]);
      g2.stroke();
    }
    return m;
  }
  /** 지운 자리를 뺀 그림 (획이 없으면 원래 그림). 바뀌지 않으면 저장해 둔 것을 씀 */
  function maskedImg(it, live) {
    const strokes = it.erase || [];
    if (!strokes.length && !live && !it.cut) return it.img;
    if (!live && it._mk && it._mkImg === it.img && it._mkErase === strokes && it._mkCut === it.cut) return it._mk;
    const m = maskOf(it, live ? strokes.concat([live]) : strokes);
    const o = document.createElement('canvas'); o.width = m.width; o.height = m.height;
    const g2 = o.getContext('2d');
    g2.drawImage(it.img, 0, 0, o.width, o.height);
    g2.globalCompositeOperation = 'destination-in'; g2.drawImage(m, 0, 0);
    if (!live) { it._mk = o; it._mkImg = it.img; it._mkErase = strokes; it._mkCut = it.cut; }
    return o;
  }
  /** 스티커 테두리 그림 (지운 자리까지 반영한 모양 둘레, 그림보다 pad만큼 큼) — 앱 buildOutline과 같음 */
  function outlineOf(src, style, wi) {
    const w = src.width, h = src.height, r = Math.max(w, h) * [0.012, 0.022, 0.035][wi], pad = Math.ceil(r) + 2;
    const t = document.createElement('canvas'); t.width = w; t.height = h;
    const tg = t.getContext('2d'); tg.drawImage(src, 0, 0);
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = style === 1 ? '#ffffff' : '#000000'; tg.fillRect(0, 0, w, h);
    const o = document.createElement('canvas'); o.width = w + pad * 2; o.height = h + pad * 2;
    const og = o.getContext('2d');
    for (let i = 0; i < 24; i++) { const a = 2 * Math.PI * i / 24; og.drawImage(t, pad + r * Math.cos(a), pad + r * Math.sin(a)); }
    og.drawImage(t, pad, pad);
    return { c: o, pad };
  }

  function paint(c, exp) {                          // 화면 · 저장 공통 (설계 단위)
    c.fillStyle = st.bg;
    c.fillRect(0, 0, W, H);
    for (const it of st.items) {
      if (it.hidden) continue;                      // 레이어 목록에서 숨긴 항목은 화면 · 저장 모두 안 그림
      // 저장: 빈 프레임은 점선 · "+" 없이, 스타일(배경색 · 테두리 · 폴라로이드)이 있을 때만
      if (exp && it.frame && !it.frame.photo) {
        if (DF.hasStyle(it.frame)) drawItem(c, { ...it, img: DF.render(it.frame, true) });
        continue;
      }
      drawItem(c, it);
    }
  }

  function corners(it) {
    const cos = Math.cos(it.r), sin = Math.sin(it.r);
    const hw = it.w * it.s / 2, hh = it.h * it.s / 2;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [it.x + x * cos - y * sin, it.y + x * sin + y * cos]);
  }

  // ⟳ 손잡이 자리: 오른쪽 아래 꼭짓점. 캔버스 밖으로 나가면 안쪽으로 당겨서 항상 잡을 수 있게
  function handlePos(it) {
    const [x, y] = corners(it)[2], m = 24 / view.scale;
    return [Math.min(W - m, Math.max(m, x)), Math.min(H - m, Math.max(m, y))];
  }

  function draw() {
    const k = view.scale * view.dpr * view.z;
    const setT = () => ctx.setTransform(k, 0, 0, k, -view.px * k, -view.py * k);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#888'; ctx.fillRect(0, 0, cv.width, cv.height);
    setT();
    paint(ctx);
    if (st.cf) FX.filterCanvas(ctx, cv.width, cv.height, st.cf, st.ck);   // 전체 필터 (화면 픽셀 크기로)
    setT();
    if (penLive) FX.drawStroke(ctx, penLive, false);
    if (eraseItem) {
      // 지우개: 대상 항목 테두리(하늘색) + PC에서는 붓 크기 동그라미
      const p = corners(eraseItem);
      ctx.save(); ctx.lineWidth = 2 / es(); ctx.strokeStyle = '#26c6da'; ctx.setLineDash([8 / es(), 6 / es()]);
      ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
      if (hoverPt) { ctx.setLineDash([]); ctx.strokeStyle = '#333'; ctx.beginPath(); ctx.arc(hoverPt.x, hoverPt.y, ERASE_W[eraseSize] / 2 / es(), 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
    }
    const it = penItem || eraseItem ? null : st.sel;
    if (it) {
      const p = corners(it), lw = 2 / view.scale;
      ctx.save();
      ctx.lineWidth = lw;
      ctx.strokeStyle = adjustItem === it ? '#26c6da' : '#ff4fa3';
      ctx.setLineDash([8 / view.scale, 6 / view.scale]);
      ctx.beginPath();
      p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      // ⟳ 손잡이 (오른쪽 아래)
      const [hx, hy] = handlePos(it), hr = 16 / view.scale;
      ctx.fillStyle = '#ff4fa3';
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${20 / view.scale}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('⟳', hx, hy + 1 / view.scale);
      ctx.restore();
    }
    $('emptyHint').style.display = st.items.length ? 'none' : 'flex';
    const drawMode = !!(penItem || eraseItem);
    $('itembar').classList.toggle('hidden', !st.sel || drawMode);
    $('addbar').classList.toggle('hidden', !!st.sel || drawMode);
    $('penbar').classList.toggle('hidden', !penItem);
    $('erasebar').classList.toggle('hidden', !eraseItem);
    document.querySelectorAll('.zoom1').forEach((b) => { b.style.display = view.z > 1.01 ? '' : 'none'; });
    if (eraseItem) {
      $('btnEraseE').classList.toggle('on', eraseMode === 'e'); $('btnEraseR').classList.toggle('on', eraseMode === 'r');
      $('btnEraseSize').style.fontSize = [12, 18, 26][eraseSize] + 'px';
    }
    $('btnEdit').style.display = st.sel && (st.sel.spec || st.sel.sp) ? '' : 'none';
    const bgIt = st.sel && (st.sel.kind === 'photo' || st.sel.kind === 'sticker' || (st.sel.frame && st.sel.frame.photo));
    $('btnBgRemove').style.display = bgIt ? '' : 'none';
    if (bgIt) $('btnBgRemove').textContent = (st.sel.frame ? st.sel.frame.bgOrig : st.sel.cut) ? T.undoBg : T.removeBg;
    $('btnOutline').style.display = st.sel && (st.sel.kind === 'photo' || st.sel.kind === 'sticker') ? '' : 'none';
    $('btnItemFilter').style.display = st.sel && (st.sel.kind === 'photo' || st.sel.kind === 'sticker' || (st.sel.frame && st.sel.frame.photo)) ? '' : 'none';
    const fr = st.sel && st.sel.frame;
    ['btnFramePhoto', 'btnFrameSticker', 'btnFrameStyle'].forEach((id) => { $(id).style.display = fr ? '' : 'none'; });
    $('btnFrameAdjust').style.display = fr && fr.photo ? '' : 'none';
    $('btnFrameAdjust').textContent = adjustItem && adjustItem === st.sel ? T.done : T.adjust;
    if (adjustItem && (adjustItem !== st.sel || !st.items.includes(adjustItem))) adjustItem = null;
    $('btnUndo').disabled = !undoStack.length;
    $('btnRedo').disabled = !redoStack.length;
  }

  // ---------- 되돌리기 ----------
  /** 항목 복사: 프레임 · 뿌리기 · 펜 안 상태도 따로 (획 목록 · 스티커 목록은 바꿀 때마다 새 배열이라 그대로) */
  const copyItem = (it) => ({ ...it, frame: it.frame && { ...it.frame }, sp: it.sp && { ...it.sp }, pen: it.pen && { ...it.pen } });
  const snap = () => ({ ratio: st.ratio, bg: st.bg, cf: st.cf, ck: st.ck, items: st.items.map(copyItem), selIdx: st.items.indexOf(st.sel) });
  function restore(s) {
    const eIdx = eraseItem ? st.items.indexOf(eraseItem) : -1, eKind = eraseItem && eraseItem.kind;
    st.ratio = s.ratio; st.bg = s.bg; st.cf = s.cf; st.ck = s.ck; H = RATIOS[st.ratio];
    st.items = s.items.map(copyItem);
    st.items.forEach((it) => {
      if (it.frame) it.img = DF.render(it.frame);
      if (it.pen) it.img = FX.penRender(it.pen.strokes, it.w, it.h);
    });
    if (penItem) stopPen(true);
    if (eraseItem) {                                 // 되돌린 기록에서 같은 자리 · 같은 종류 항목으로 이어서 지우기
      const again = eIdx >= 0 ? st.items[eIdx] : null;
      eraseLive = null;
      if (again && again.kind === eKind) eraseItem = again; else { eraseItem = null; hoverPt = null; zoomReset(); }
    }
    adjustItem = null;
    st.sel = s.selIdx >= 0 ? st.items[s.selIdx] : null;
    fit();
  }
  function commit(before) {                         // 동작 한 번 = 한 단계
    undoStack.push(before);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
    if (st.items.length) track('deco_start', null, true);   // 처음 무언가를 넣은 순간 (한 번만)
    draw();
  }
  $('btnUndo').onclick = () => { if (!undoStack.length) return; redoStack.push(snap()); restore(undoStack.pop()); };
  $('btnRedo').onclick = () => { if (!redoStack.length) return; undoStack.push(snap()); restore(redoStack.pop()); };

  // ---------- 사진 넣기 ----------
  const fileIn = $('fileIn');
  let fileTarget = null;                            // null = 새 사진 항목 · [프레임 항목들] = 프레임/콜라주 칸에 차례로
  function pickPhotos(targets) { fileTarget = targets || null; fileIn.multiple = !targets || targets.length > 1; fileIn.click(); }
  $('btnPhoto').onclick = () => pickPhotos(null);
  fileIn.onchange = async () => {
    const files = [...fileIn.files], targets = fileTarget;
    fileIn.value = ''; fileTarget = null;
    if (targets) {
      // 프레임 · 콜라주: 다 받은 뒤 되돌리기 한 단계 (남는 칸은 빈 칸)
      const imgs = [];
      for (const f of files.slice(0, targets.length)) { try { imgs.push(await loadImage(f)); } catch (e) { imgs.push(null); toast(T.loadFail); } }
      const before = snap();
      imgs.forEach((im, i) => { const it = targets[i]; if (im && st.items.includes(it)) setFrameContent(it, im, false); });
      if (targets.length === 1 && st.items.includes(targets[0])) st.sel = targets[0];
      commit(before);
      return;
    }
    for (const f of files) {
      try { addImage(await loadImage(f), 'photo'); } catch (e) { toast(T.loadFail); }
    }
  };
  function loadImage(file) {                        // 긴 변 2048px로 줄여서 메모리 아낌
    return new Promise((ok, fail) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        URL.revokeObjectURL(url);
        const k = Math.min(1, 2048 / Math.max(im.naturalWidth, im.naturalHeight));
        if (k >= 1) return ok(im);
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        ok(c);
      };
      im.onerror = () => { URL.revokeObjectURL(url); fail(); };
      im.src = url;
    });
  }
  /** kind: photo · sticker · text (앱 addItem과 같은 처음 크기) */
  function addImage(img, kind, spec, frame, tag) {
    const before = snap();
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    const s = kind === 'photo' ? Math.min(W * 0.8 / w, H * 0.6 / h)
      : kind === 'text' ? Math.min(W * 0.7 / w, H * 0.3 / h)
      : kind === 'frame' ? W * 0.6 / Math.max(w, h)
      : W * 0.4 / Math.max(w, h);
    const off = kind === 'photo' ? 0 : (st.items.filter((x) => x.kind !== 'photo').length % 5) * 24;   // 연달아 넣으면 조금씩 비켜서
    const it = { img, w, h, x: W / 2 + off, y: H / 2 + off, s, r: 0, flip: false, kind };
    if (spec) it.spec = spec;
    if (frame) { it.frame = frame; it.pad = DF.PAD; }
    st.items.push(it);
    st.sel = it;
    commit(before);
    track('deco_add', { item: tag || kind });
  }

  // ---------- 터치 · 마우스 ----------
  const pts = new Map();                            // pointerId → {x, y} (설계 단위)
  let g = null;                                     // 진행 중인 동작

  function toDesign(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / es() + view.px, y: (e.clientY - r.top) / es() + view.py };
  }
  /** 화면 좌표(캔버스 안 px) */
  function toScreen(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  /** 확대 z, 화면 점 sp가 설계 점 dp를 가리키게. 캔버스 밖으로 나가지 않게 */
  function setZoom(z, sp, dp) {
    view.z = Math.min(6, Math.max(1, z));
    const vw = W / view.z, vh = H / view.z;
    view.px = Math.min(W - vw, Math.max(0, dp.x - sp.x / es()));
    view.py = Math.min(H - vh, Math.max(0, dp.y - sp.y / es()));
    if (view.z <= 1.001) { view.z = 1; view.px = 0; view.py = 0; }
  }
  function zoomReset() { view.z = 1; view.px = 0; view.py = 0; }
  function inside(it, p) {                          // 회전·반전을 풀어서 상자 안인지
    const dx = p.x - it.x, dy = p.y - it.y, cos = Math.cos(-it.r), sin = Math.sin(-it.r);
    const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
    const pad = it.pad || 0;                        // 프레임: 테두리 여백은 빼고 (콜라주 옆 칸을 잘못 잡지 않게)
    if (!(Math.abs(lx) <= (it.w / 2 - pad) * it.s && Math.abs(ly) <= (it.h / 2 - pad) * it.s)) return false;
    if (it.kind === 'pen' || it.kind === 'sprinkle') return alphaNear(it, lx, ly);   // 캔버스 크기 레이어: 그린 곳만 잡힘
    return true;
  }
  /** 누른 곳 근처(약 12px)에 그린 것이 있는지 */
  function alphaNear(it, lx, ly) {
    try {
      const ix = Math.round((it.flip ? -lx : lx) / it.s + it.w / 2), iy = Math.round(ly / it.s + it.h / 2);
      const r = Math.max(2, Math.round(12 / view.scale / it.s));
      const x0 = Math.max(0, ix - r), y0 = Math.max(0, iy - r), w = Math.min(it.w, ix + r) - x0, h = Math.min(it.h, iy + r) - y0;
      if (w <= 0 || h <= 0) return false;
      const d = it.img.getContext('2d').getImageData(x0, y0, w, h).data;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 20) return true;
      return false;
    } catch (e) { return true; }
  }
  function onHandle(it, p) {
    const [hx, hy] = handlePos(it);
    return Math.hypot(p.x - hx, p.y - hy) <= 28 / view.scale;
  }
  function snapAngle(r) {
    const q = Math.PI / 2, n = Math.round(r / q);
    return Math.abs(r - n * q) < SNAP ? n * q : r;
  }
  const minScale = (it) => 24 / Math.max(it.w, it.h);   // 너무 작아져서 못 잡는 일 방지

  const scr = new Map();                            // pointerId → 화면 좌표 (확대 손짓용)
  let zg = null, hoverPt = null;                    // 확대 손짓 · PC 붓 위치
  /** 설계 좌표 → 항목 그림 안 좌표 (회전 · 크기 · 반전을 풂) */
  function toLocal(it, p) {
    const dx = p.x - it.x, dy = p.y - it.y, cos = Math.cos(-it.r), sin = Math.sin(-it.r);
    let lx = (dx * cos - dy * sin) / it.s;
    const ly = (dx * sin + dy * cos) / it.s;
    if (it.flip) lx = -lx;
    return [lx + it.w / 2, ly + it.h / 2];
  }
  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId);
    const p = toDesign(e);
    pts.set(e.pointerId, p); scr.set(e.pointerId, toScreen(e));
    if (penItem || eraseItem) {
      // 펜 · 지우개: 한 손가락 = 그리기, 두 손가락 = 확대 · 이동 (방금 시작한 획은 취소)
      if (pts.size === 1) {
        if (penItem) {
          penLive = { type: penType, color: penColor, width: PEN_W[penSize] / es(), pts: [p.x, p.y], seed: (Math.random() * 1e9) | 0 };
          if (penType === FX.BRUSH) { penLive.ws = [1]; penLive.t = e.timeStamp; }
        }
        else { const [lx, ly] = toLocal(eraseItem, p); eraseLive = { mode: eraseMode, w: ERASE_W[eraseSize] / es() / eraseItem.s, pts: [lx, ly] }; }
        draw();
      } else if (pts.size === 2) {
        penLive = null; eraseLive = null;
        const sc = [...scr.values()], d = [...pts.values()];
        zg = { d0: Math.hypot(sc[1].x - sc[0].x, sc[1].y - sc[0].y), z0: view.z, dm: { x: (d[0].x + d[1].x) / 2, y: (d[0].y + d[1].y) / 2 } };
        draw();
      }
      return;
    }
    if (adjustItem) {
      // 조정 중: 프레임 안 그림 옮기기 · 두 손가락 확대. 프레임 밖을 누르면 조정 끝
      const a = adjustItem, f = a.frame;
      if (pts.size === 1) {
        if (!inside(a, p)) { adjustItem = null; draw(); }
        else { g = { mode: 'adj', it: a, before: snap(), px: p.x, py: p.y, fx: f.px, fy: f.py, moved: false }; return; }
      } else if (pts.size === 2 && g && g.mode === 'adj') {
        const [q1, q2] = [...pts.values()];
        g = { mode: 'adjPinch', it: a, before: g.before, d0: Math.hypot(q2.x - q1.x, q2.y - q1.y), ps0: f.ps,
              m0: { x: (q1.x + q2.x) / 2, y: (q1.y + q2.y) / 2 }, fx: f.px, fy: f.py, moved: g.moved };
        return;
      }
    }
    if (pts.size === 1) {
      const sel = st.sel;
      if (sel && !sel.locked && onHandle(sel, p)) {
        g = { mode: 'handle', it: sel, before: snap(), a0: Math.atan2(p.y - sel.y, p.x - sel.x), d0: Math.hypot(p.x - sel.x, p.y - sel.y), r0: sel.r, s0: sel.s };
      } else if (sel && !sel.locked && inside(sel, p)) {
        g = { mode: 'drag', it: sel, before: snap(), px: p.x, py: p.y, x0: sel.x, y0: sel.y };   // 선택 유지
      } else {
        const hit = [...st.items].reverse().find((it) => !it.hidden && !it.locked && inside(it, p));   // 숨김 · 잠금은 캔버스에서 안 잡힘
        if (st.sel && !hit) lastSelRect = rectNorm(st.sel);
        st.sel = hit || null;
        g = hit ? { mode: 'drag', it: hit, before: snap(), px: p.x, py: p.y, x0: hit.x, y0: hit.y } : null;
        draw();
      }
    } else if (pts.size === 2 && st.sel && !st.sel.locked) {
      const [a, b] = [...pts.values()], it = st.sel;
      g = { mode: 'pinch', it, before: g ? g.before : snap(), d0: Math.hypot(b.x - a.x, b.y - a.y), a0: Math.atan2(b.y - a.y, b.x - a.x),
            m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, s0: it.s, r0: it.r, x0: it.x, y0: it.y };
    }
    g && (g.moved = false);
    if (g) g.tapItem = st.sel;
  });
  /** 화면에서 움직인 만큼(설계 단위)을 프레임 안 좌표로 */
  function frameDelta(it, dx, dy) {
    const cos = Math.cos(-it.r), sin = Math.sin(-it.r);
    let lx = (dx * cos - dy * sin) / it.s;
    const ly = (dx * sin + dy * cos) / it.s;
    if (it.flip) lx = -lx;
    return [lx, ly];
  }
  function rerenderFrame(it) { it.img = DF.render(it.frame); it.w = it.img.width; it.h = it.img.height; }

  cv.addEventListener('pointermove', (e) => {
    if (eraseItem && e.pointerType === 'mouse') { hoverPt = toDesign(e); if (!pts.has(e.pointerId)) { draw(); return; } }
    if (!pts.has(e.pointerId)) return;
    const p = toDesign(e);
    pts.set(e.pointerId, p); scr.set(e.pointerId, toScreen(e));
    if (zg && pts.size >= 2) {
      const sc = [...scr.values()];
      const d = Math.hypot(sc[1].x - sc[0].x, sc[1].y - sc[0].y);
      setZoom(zg.z0 * d / Math.max(1, zg.d0), { x: (sc[0].x + sc[1].x) / 2, y: (sc[0].y + sc[1].y) / 2 }, zg.dm);
      draw();
      return;
    }
    if (penLive) {
      const q = penLive.pts, n = q.length;
      const dist = Math.hypot(p.x - q[n - 2], p.y - q[n - 1]) * es();   // 화면 px
      if (dist >= 2) {
        q.push(p.x, p.y);
        if (penLive.ws) {                          // 붓펜: 빠르면 가늘게, 느리면 굵게 (이전 값과 섞어 부드럽게)
          const speed = dist / Math.max(1, e.timeStamp - penLive.t), target = Math.min(1.4, Math.max(0.35, 1.4 - speed * 0.5));
          penLive.ws.push(penLive.ws[penLive.ws.length - 1] * 0.6 + target * 0.4); penLive.t = e.timeStamp;
        }
        draw();
      }
      return;
    }
    if (eraseLive) {
      const [lx, ly] = toLocal(eraseItem, p), q = eraseLive.pts, n = q.length;
      if (Math.hypot(lx - q[n - 2], ly - q[n - 1]) * eraseItem.s * es() >= 2) { q.push(lx, ly); draw(); }
      return;
    }
    if (!g) return;
    const it = g.it;
    if (g.mode === 'adj' && pts.size === 1) {
      const [lx, ly] = frameDelta(it, p.x - g.px, p.y - g.py);
      it.frame.px = g.fx + lx; it.frame.py = g.fy + ly;
      rerenderFrame(it);
    } else if (g.mode === 'adjPinch' && pts.size >= 2) {
      const [q1, q2] = [...pts.values()], f = it.frame;
      f.ps = Math.min(8, Math.max(f.fit ? 0.3 : 1, g.ps0 * Math.hypot(q2.x - q1.x, q2.y - q1.y) / Math.max(1, g.d0)));
      const [lx, ly] = frameDelta(it, (q1.x + q2.x) / 2 - g.m0.x, (q1.y + q2.y) / 2 - g.m0.y);
      f.px = g.fx + lx; f.py = g.fy + ly;
      rerenderFrame(it);
    } else if (g.mode === 'drag' && pts.size === 1) {
      it.x = g.x0 + p.x - g.px; it.y = g.y0 + p.y - g.py;
    } else if (g.mode === 'handle') {
      const a = Math.atan2(p.y - it.y, p.x - it.x), d = Math.hypot(p.x - it.x, p.y - it.y);
      it.r = snapAngle(g.r0 + a - g.a0);
      it.s = Math.max(minScale(it), g.s0 * d / Math.max(1, g.d0));
    } else if (g.mode === 'pinch' && pts.size >= 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(b.x - a.x, b.y - a.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
      const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      it.s = Math.max(minScale(it), g.s0 * d / Math.max(1, g.d0));
      it.r = snapAngle(g.r0 + ang - g.a0);
      it.x = g.x0 + m.x - g.m0.x; it.y = g.y0 + m.y - g.m0.y;
    } else return;
    g.moved = true;
    draw();
  });

  function end(e) {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId); scr.delete(e.pointerId);
    if (zg) { if (pts.size < 2) zg = null; if (pts.size === 0) draw(); return; }
    if (penLive && pts.size === 0) { finishStroke(); return; }
    if (eraseLive && pts.size === 0) { finishErase(); return; }
    if (penItem || eraseItem) return;
    if (!g) return;
    if (pts.size === 0) {
      const tapped = !g.moved && g.mode === 'drag' ? g.it : null;
      if (g.moved) commit(g.before);
      g = null;
      // 빈 프레임을 톡 누르면 사진 / 스티커 고르기
      if (tapped && tapped.frame && !tapped.frame.photo) pickForFrame(tapped);
    } else if (g.mode === 'adjPinch' && pts.size === 1) {
      const p = [...pts.values()][0], it = g.it;
      g = { mode: 'adj', it, before: g.before, moved: g.moved, px: p.x, py: p.y, fx: it.frame.px, fy: it.frame.py };
    } else if (g.mode === 'pinch' && pts.size === 1) {
      // 손가락 하나 남음 → 그 손가락으로 계속 끌기 (되돌리기는 손을 다 뗄 때 한 번)
      const p = [...pts.values()][0], it = g.it;
      g = { mode: 'drag', it, before: g.before, moved: g.moved, px: p.x, py: p.y, x0: it.x, y0: it.y };
    }
  }
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointerleave', () => { if (hoverPt) { hoverPt = null; draw(); } });
  cv.addEventListener('pointercancel', end);
  // 글자 항목을 두 번 누르면 편집
  cv.addEventListener('dblclick', () => { if (st.sel && st.sel.spec) openTextEditor(st.sel); });

  // 마우스 휠 = 확대/축소 (PC)
  cv.addEventListener('wheel', (e) => {
    if (penItem || eraseItem) {                      // 펜 · 지우개: 휠 = 화면 확대 (마우스 자리 기준)
      e.preventDefault();
      const sp = toScreen(e), dp = toDesign(e);
      setZoom(view.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), sp, dp);
      draw();
      return;
    }
    const it = st.sel;
    if (!it || it.locked) return;
    e.preventDefault();
    const before = snap();
    if (adjustItem === it) {
      const f = it.frame;
      f.ps = Math.min(8, Math.max(f.fit ? 0.3 : 1, f.ps * (e.deltaY < 0 ? 1.06 : 1 / 1.06)));
      rerenderFrame(it);
    } else it.s = Math.max(minScale(it), it.s * (e.deltaY < 0 ? 1.06 : 1 / 1.06));
    clearTimeout(cv._wheelT);
    if (!cv._wheelBefore) cv._wheelBefore = before;
    cv._wheelT = setTimeout(() => { commit(cv._wheelBefore); cv._wheelBefore = null; }, 400);
    draw();
  }, { passive: false });

  // ---------- 아래 도구줄 (고른 항목) ----------
  function act(fn) { return () => { if (!st.sel) return; const before = snap(); fn(st.sel); commit(before); }; }
  $('btnDone').onclick = () => { if (st.sel) lastSelRect = rectNorm(st.sel); st.sel = null; draw(); };
  $('btnEdit').onclick = () => { if (st.sel && st.sel.spec) openTextEditor(st.sel); else if (st.sel && st.sel.sp) openSprinkle(st.sel); };
  $('btnDel').onclick = act((it) => { st.items.splice(st.items.indexOf(it), 1); st.sel = null; });
  $('btnDup').onclick = act((it) => { const c = { ...copyItem(it), x: it.x + 40, y: it.y + 40 }; st.items.splice(st.items.indexOf(it) + 1, 0, c); st.sel = c; });
  $('btnFlip').onclick = act((it) => { it.flip = !it.flip; });
  const move = (to) => act((it) => {
    const a = st.items, i = a.indexOf(it), j = to(i, a.length);
    a.splice(i, 1); a.splice(j, 0, it);
  });
  $('btnFront').onclick = move((i, n) => n - 1);
  $('btnForward').onclick = move((i, n) => Math.min(n - 1, i + 1));
  $('btnBackward').onclick = move((i) => Math.max(0, i - 1));
  $('btnBack').onclick = move(() => 0);

  // ---------- 아래에서 올라오는 창 ----------
  const sheetBack = $('sheetBack'), sheet = $('sheet');
  /** build(row, sheet): row = 칩 줄. tall = 높이 고정(안에서 넘김) */
  let onSheetClose = null;                          // 창이 닫힐 때 한 번 (뿌리기: 되돌리기 한 단계로)
  function openSheet(title, build, tall, onClose) {
    if (onSheetClose) { const f = onSheetClose; onSheetClose = null; f(); }
    onSheetClose = onClose || null;
    sheet.innerHTML = '';
    sheet.className = 'sheet' + (tall ? ' tall' + (tall === 'short' ? ' short' : '') : '');
    if (title) sheet.appendChild(el('h3', null, title));
    const row = el('div', 'chips'); sheet.appendChild(row);
    build(row, sheet);
    enhanceRows(sheet);
    sheetBack.classList.add('open');
  }
  /**
   * 옆으로 넘기는 줄(.hrow): 폰은 손가락으로 넘기고, PC는 ‹ › 화살표 · 마우스로 끌기 · 휠로 넘김.
   * 줄 안의 칩이 나중에 바뀌어도(스티커 묶음 · 캐릭터) 화살표가 따라 보이고 숨음
   */
  function enhanceRows(root) {
    root.querySelectorAll('.hrow').forEach((r) => {
      if (r.parentElement && r.parentElement.classList.contains('hwrap')) return;
      const w = el('div', 'hwrap'), L = el('button', 'harr l', '‹'), Rt = el('button', 'harr r', '›');
      L.setAttribute('aria-label', 'previous'); Rt.setAttribute('aria-label', 'next');
      r.replaceWith(w); w.append(r, L, Rt);
      const upd = () => {
        w.classList.toggle('canL', r.scrollLeft > 2);
        w.classList.toggle('canR', r.scrollLeft + r.clientWidth < r.scrollWidth - 2);
      };
      const page = (d) => r.scrollBy({ left: d * Math.max(120, r.clientWidth * 0.8), behavior: 'smooth' });
      L.onclick = () => page(-1); Rt.onclick = () => page(1);
      r.addEventListener('scroll', upd, { passive: true });
      if (window.ResizeObserver) new ResizeObserver(upd).observe(r);
      new MutationObserver(() => requestAnimationFrame(upd)).observe(r, { childList: true });
      requestAnimationFrame(upd);
      // 휠: 더 넘길 수 있을 때만 옆으로 (끝이면 창 전체가 위아래로 넘어가게)
      r.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        const max = r.scrollWidth - r.clientWidth;
        if (max <= 0 || (e.deltaY < 0 && r.scrollLeft <= 0) || (e.deltaY > 0 && r.scrollLeft >= max - 1)) return;
        e.preventDefault(); r.scrollLeft += e.deltaY;
      }, { passive: false });
      // 마우스로 끌기 (5px 넘게 움직이면 끌기, 그때 칩은 눌리지 않음)
      let d0 = null;
      r.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) d0 = { x: e.clientX, s: r.scrollLeft, drag: false, id: e.pointerId }; });
      r.addEventListener('pointermove', (e) => {
        if (!d0 || e.pointerId !== d0.id) return;
        const dx = e.clientX - d0.x;
        if (!d0.drag && Math.abs(dx) > 5) { d0.drag = true; r.setPointerCapture(e.pointerId); r.classList.add('dragging'); }
        if (d0.drag) r.scrollLeft = d0.s - dx;
      });
      const stop = () => {
        if (d0 && d0.drag) {
          r.classList.remove('dragging');
          const eat = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
          r.addEventListener('click', eat, { capture: true, once: true });
          setTimeout(() => { r.removeEventListener('click', eat, { capture: true }); d0 = null; }, 50);
        } else d0 = null;
      };
      r.addEventListener('pointerup', stop); r.addEventListener('pointercancel', stop);
    });
  }
  const closeSheet = () => {
    sheetBack.classList.remove('open');
    if (onSheetClose) { const f = onSheetClose; onSheetClose = null; f(); }
  };
  sheetBack.onclick = (e) => { if (e.target === sheetBack) closeSheet(); };

  $('btnRatio').onclick = () => openSheet(T.ratioTitle, (row) => {
    [['916', T.ratio916], ['45', T.ratio45], ['11', T.ratio11]].forEach(([k, label]) => {
      const b = el('button', 'chip' + (st.ratio === k ? ' on' : ''), label);
      b.onclick = () => {
        closeSheet();
        if (st.ratio === k) return;
        const before = snap(), oldH = H;
        st.ratio = k; H = RATIOS[k];
        st.items.forEach((it) => { it.y = it.y * H / oldH; });   // 세로 위치 비율 유지
        fit(); commit(before);
      };
      row.appendChild(b);
    });
  });
  $('btnBg').onclick = () => openSheet(T.bgTitle, (row) => {
    BG_COLORS.forEach((c) => {
      const b = el('button', 'swatch' + (st.bg === c ? ' on' : '')); b.style.background = c; b.setAttribute('aria-label', c);
      b.onclick = () => { closeSheet(); if (st.bg === c) return; const before = snap(); st.bg = c; commit(before); };
      row.appendChild(b);
    });
  });

  // ---------- Firebase (fb.js가 준비되면) ----------
  const fbReady = new Promise((ok) => {
    if (window.decoFB) return ok(window.decoFB);
    window.addEventListener('decofb', () => ok(window.decoFB), { once: true });
  });
  /** fb.js를 못 불러오면(차단 · 오프라인) 기다리지 않고 실패 */
  const withFB = (ms) => Promise.race([fbReady, new Promise((_, no) => setTimeout(() => no(new Error('fb timeout')), ms))]);

  // ---------- 무료 스티커 ----------
  const RECENT_STK = 'deco_recent_stickers', MAX_RECENT_STK = 24;
  let stkIndex = null, stkLoading = null;
  let pickPack = null, pickStyle = null;
  const imgCache = new Map();                       // 스티커 id → 받은 그림

  function loadIndex() {
    if (stkIndex) return Promise.resolve(stkIndex);
    if (!stkLoading) {
      stkLoading = withFB(15000).then((fb) => fb.json('deco/free/index.json')).then((o) => {
        const items = (o.items || []).map((x) => ({ id: x.id, pack: x.p, style: x.s, tk: x.tk || '', tt: x.tt || '' }));
        stkIndex = { base: o.base, styles: o.styles || [], packs: o.packs || [], items, byId: new Map(items.map((x) => [x.id, x])) };
        return stkIndex;
      }).finally(() => { stkLoading = null; });
    }
    return stkLoading;
  }
  // Firebase 다운로드 주소 (대체용)
  const stkDirect = (ix, e) => `${ix.base}${encodeURIComponent(`deco/free/${e.pack}/${e.id}.webp`)}?alt=media&token=${e.tk}`;
  const thumbDirect = (ix, e) => `${ix.base}${encodeURIComponent(`deco/free/thumb/${e.id}.webp`)}?alt=media&token=${e.tt}`;
  // 🆕 5b: Cloudflare Worker 주소 (캐시 · 퍼 가기 차단). 토큰이 없거나 CDN을 끈 경우는 Firebase 주소
  const CDN = 'https://cdn.avaticon.app/';
  let cdnFails = 0;
  const cdnOn = () => cdnFails < 3;
  const cdnFailed = () => { cdnFails++; };
  /** 썸네일 칸 상태: 오는 중 → 도착(페이드 인) / 실패 */
  const cellWait = (cell, im) => {
    cell.classList.add('wait');
    im.addEventListener('load', () => { cell.classList.remove('wait'); im.classList.add('in'); });
  };
  const cellBad = (cell) => { cell.classList.remove('wait'); cell.classList.add('bad'); };
  const stkUrl = (ix, e) => (cdnOn() && e.tk ? `${CDN}${e.pack}/${e.id}.webp?t=${e.tk}` : stkDirect(ix, e));
  const thumbUrl = (ix, e) => (cdnOn() && e.tt ? `${CDN}thumb/${e.id}.webp?t=${e.tt}` : thumbDirect(ix, e));
  const packLabel = (p) => (PACKS[LANG] || PACKS.en)[p.id] || (p.name && (p.name[LANG] || p.name.en)) || p.id;
  const styleLabel = (s) => (STYLES[LANG] || STYLES.en)[s] || s;

  function loadRemote(url) {                        // 캔버스로 저장할 수 있게 CORS로 받음
    return new Promise((ok, fail) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => ok(im);
      im.onerror = fail;
      im.src = url;
    });
  }
  /** onPick 없으면 새 스티커 항목, 있으면 그 그림을 넘김 (프레임에 넣기) */
  async function addSticker(ix, e, onPick) {
    try {
      let im = imgCache.get(e.id);
      if (!im) {
        toast(T.loading);
        const url = stkUrl(ix, e);
        try { im = await loadRemote(url); }
        catch (err) { if (!url.startsWith(CDN)) throw err; cdnFailed(); im = await loadRemote(stkDirect(ix, e)); }   // 🆕 5b 대체
        imgCache.set(e.id, im);
      }
      if (onPick) onPick(im); else addImage(im, 'sticker');
      hideToast();
      store.set(RECENT_STK, [e.id, ...store.get(RECENT_STK, []).filter((x) => x !== e.id)].slice(0, MAX_RECENT_STK));
    } catch (err) { toast(T.stickerFail); }
  }

  $('btnSticker').onclick = () => openStickerPicker(null);
  function openStickerPicker(onPick) { openSheet(null, (row, sh) => {
    row.className = 'hrow';
    const styleRow = el('div', 'hrow'); sh.appendChild(styleRow);
    const grid = el('div', 'grid'); sh.appendChild(grid);
    grid.appendChild(el('p', 'note', T.loading));
    // 무료 스티커 목록을 못 받아도 "내 캐릭터" 탭은 보이게
    loadIndex().catch(() => null).then((ix) => {
      const RECENT = '__recent';
      const recent = ix ? store.get(RECENT_STK, []).map((id) => ix.byId.get(id)).filter(Boolean) : [];
      const packIds = ix ? ix.packs.map((p) => p.id).filter((id) => ix.items.some((e) => e.pack === id)) : [];
      const tabs = [MY].concat(recent.length ? [RECENT] : [], packIds);
      if (!tabs.includes(pickPack) || (pickPack === MY && !ix)) pickPack = recent.length ? RECENT : packIds[0] || MY;
      const show = () => {
        row.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.k === pickPack));
        if (pickPack === MY) { showMy(styleRow, grid, onPick); return; }
        if (!ix) {
          styleRow.innerHTML = ''; grid.innerHTML = '';
          grid.appendChild(el('p', 'note', T.stickerFail));
          const b = el('button', 'chip', T.retry); b.onclick = () => openStickerPicker(onPick);
          grid.appendChild(b);
          return;
        }
        const inPack = pickPack === RECENT ? recent : ix.items.filter((e) => e.pack === pickPack);
        const styles = pickPack === RECENT ? [] : ix.styles.filter((s) => inPack.some((e) => e.style === s));
        // 🆕 12-17 서버 그림체 목록에 없는 그림체(국기 모양 등)도 묶음에 나온 순서대로 칩으로
        if (pickPack !== RECENT) inPack.forEach((e) => { if (e.style && !styles.includes(e.style) && !ix.styles.includes(e.style)) styles.push(e.style); });
        if (pickStyle && !styles.includes(pickStyle)) pickStyle = null;
        styleRow.innerHTML = '';
        if (styles.length) {
          [[null, T.all], ...styles.map((s) => [s, styleLabel(s)])].forEach(([s, label]) => {
            const c = el('button', 'chip sm' + (pickStyle === s ? ' on' : ''), label);
            c.onclick = () => { pickStyle = s; show(); };
            styleRow.appendChild(c);
          });
        }
        grid.innerHTML = '';
        (pickStyle ? inPack.filter((e) => e.style === pickStyle) : inPack).forEach((e) => {
          const b = el('button', 'cell');
          const im = el('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = thumbUrl(ix, e);
          im.onerror = () => {   // 🆕 5b: CDN 실패 → 이 그림만 Firebase 주소로 한 번 더, 그래도 실패면 ⚠
            if (im.dataset.fb || !im.src.startsWith(CDN)) { cellBad(b); return; }
            im.dataset.fb = '1'; cdnFailed(); im.src = thumbDirect(ix, e);
          };
          cellWait(b, im);
          b.appendChild(im);
          b.onclick = () => { closeSheet(); addSticker(ix, e, onPick); };
          grid.appendChild(b);
        });
        grid.scrollTop = 0;
      };
      tabs.forEach((k) => {
        const label = k === MY ? '👤 ' + T.my : k === RECENT ? '🕘 ' + T.recent : packLabel(ix.packs.find((p) => p.id === k));
        const c = el('button', 'chip', label); c.dataset.k = k;
        c.onclick = () => { pickPack = k; show(); };
        row.appendChild(c);
      });
      show();
      const on = row.querySelector('.chip.on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest' });
    });
  }, true); }

  // ---------- 내 캐릭터 (앱 백업 불러오기) ----------
  const MY = '__my';
  let myChars = null, myPick = null;                // 불러온 캐릭터 목록 · 고른 캐릭터 id
  const myEmo = new Map();                          // 캐릭터 id → 이모티콘 경로 목록
  /** 스티커 창의 "내 캐릭터" 탭: 로그인 안내 → 캐릭터 칩 + 그림 목록 */
  function showMy(topRow, grid, onPick) {
    topRow.innerHTML = ''; grid.innerHTML = '';
    grid.appendChild(el('p', 'note', T.loading));
    const stillHere = () => pickPack === MY && grid.isConnected;
    withFB(15000).then(async (fb) => {
      await fb.ensureUser();
      if (!stillHere()) return;
      const acc = fb.account();
      track('deco_my_char_open', { login: acc ? 1 : 0 }, true);
      if (!acc) { loginPanel(grid, fb, () => showMy(topRow, grid, onPick)); return; }
      if (!myChars) myChars = await fb.myCharacters();
      if (!stillHere()) return;
      grid.innerHTML = '';
      if (!myChars.length) {
        // 계정은 있지만 백업된 캐릭터가 없음 → 백업 안내 + 앱 받기
        const box = el('div', 'mybox');
        box.append(el('p', null, T.noBackup), storeButtons(), logoutLink(fb, acc, topRow, grid, onPick));
        grid.appendChild(box);
        return;
      }
      if (!myChars.some((c) => c.id === myPick)) myPick = myChars[0].id;
      myChars.forEach((c) => {
        const b = el('button', 'chip sm mychip' + (c.id === myPick ? ' on' : ''));
        const im = el('img'); im.alt = ''; fb.imageUrl(c.face).then((u) => { im.src = u; }, () => {});
        b.append(im, el('span', null, c.name || '…'));
        b.onclick = () => { myPick = c.id; showMy(topRow, grid, onPick); };
        topRow.appendChild(b);
      });
      const ch = myChars.find((c) => c.id === myPick);
      if (!myEmo.has(ch.id)) myEmo.set(ch.id, await fb.myEmoticons(ch.id).catch(() => []));
      if (!stillHere() || myPick !== ch.id) return;
      // 앱 스티커 창과 같은 순서: 이모티콘(최근 것 먼저) → 얼굴 → 전신 · 의상
      const paths = [...myEmo.get(ch.id), ch.face, ...ch.bodies].filter((p, i, a) => p && a.indexOf(p) === i);
      lazyGrid(grid, paths, fb, onPick, new Set([ch.face, ...ch.bodies]));   // 얼굴 · 전신 · 의상은 넣을 때 배경 자동 지움
      grid.appendChild(logoutLink(fb, acc, topRow, grid, onPick));
    }).catch(() => {
      if (!stillHere()) return;
      grid.innerHTML = '';
      grid.appendChild(el('p', 'note', T.stickerFail));
      const b = el('button', 'chip', T.retry); b.onclick = () => { myChars = null; showMy(topRow, grid, onPick); };
      grid.appendChild(b);
    });
  }
  function loginPanel(grid, fb, after) {
    grid.innerHTML = '';
    const box = el('div', 'mybox');
    const g = el('button', 'loginbtn', T.google);
    g.onclick = async () => {
      g.disabled = true;
      try { await fb.googleLogin(); track('deco_login', { method: 'google' }); myChars = null; myEmo.clear(); after(); }
      catch (e) { g.disabled = false; if (!e || !/popup-closed|cancelled-popup/.test(e.code || '')) toast(T.loginFail); }
    };
    box.append(el('p', null, T.myLogin), g, el('p', 'small', T.appleSoon), el('p', 'small', T.noApp), storeButtons());
    grid.appendChild(box);
  }
  function logoutLink(fb, acc, topRow, grid, onPick) {
    const b = el('button', 'linkbtn small', `${T.logout} (${acc.email || acc.name})`);
    b.onclick = async () => { await fb.logout().catch(() => {}); myChars = null; myEmo.clear(); myPick = null; showMy(topRow, grid, onPick); };
    return b;
  }
  /** 보이는 칸만 그림을 받음 (이모티콘이 수백 개여도 가볍게) */
  function lazyGrid(grid, paths, fb, onPick, autoBg) {
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target); load(en.target);
    }), { root: grid, rootMargin: '200px' }) : null;
    const load = (cell) => fb.imageUrl(cell.dataset.p).then((u) => { cell.firstChild.src = u; }, () => { cellBad(cell); });
    paths.forEach((p) => {
      const b = el('button', 'cell'); b.dataset.p = p;
      const im = el('img'); im.alt = ''; b.appendChild(im);
      cellWait(b, im);
      im.onerror = () => cellBad(b);
      b.onclick = async () => {
        try {
          const u = await fb.imageUrl(p);
          let img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
          closeSheet();
          // 얼굴 · 전신 · 의상은 백업본에 배경이 있어서 넣을 때 자동으로 지움 (앱과 같음). 이미 투명하면 건너뜀, 실패하면 그대로
          if (autoBg && autoBg.has(p) && !hasAlphaCorner(img)) img = (await removeBgImage(img)) || img;
          if (onPick) onPick(img); else addImage(img, 'sticker', null, null, 'my_char');
        } catch (e) { toast(T.loadFail); }
      };
      grid.appendChild(b);
      io ? io.observe(b) : load(b);
    });
  }

  // ---------- 앱 받기 (스토어 바로 가기) ----------
  const PLAY_URL = `https://play.google.com/store/apps/details?id=com.mwkang43.meemoticon&referrer=${encodeURIComponent(`utm_source=web_deco&utm_medium=${LANG}`)}`;
  const IOS_APP_URL = '';                           // App Store 승인 후 주소를 넣으면 바로 이동 (그전에는 "준비 중")
  /** Google Play · App Store 버튼 두 개 (누르면 바로 이동) */
  function storeButtons() {
    const box = el('div', 'stores');
    const play = el('button', 'storebtn', '▶ Google Play');
    play.onclick = () => { track('deco_store_click', { store: 'play' }); window.open(PLAY_URL, '_blank', 'noopener'); };
    const ios = el('button', 'storebtn', 'App Store');
    ios.onclick = () => { track('deco_store_click', { store: 'ios' }); if (IOS_APP_URL) window.open(IOS_APP_URL, '_blank', 'noopener'); else toast(T.iosSoon); };
    box.append(play, ios);
    return box;
  }

  // ---------- 특수문자 ----------
  const SYMBOLS_DEFAULT = {"version":2,"cats":[{"id":"heart","icon":"♡","items":["♡","♥︎","❤︎","❥","ღ","ෆ","ʚ♡ɞ","꒰♡꒱","-ˋˏ♡ˎˊ-","♡゙","˚₊‧♡","♡‧₊˚","₊˚⊹♡","♡⸝⸝","ε♡з","⋆♡⋆","₍♡₎","⸜♡⸝","♡♥︎♡","♡＊*･"]},{"id":"star","icon":"☆","items":["☆","★","✦","✧","✩","✪","✫","✬","✮","✯","⋆","✶","✷","✺","⊹","˚₊‧✧","⋆｡°✩","✧˖°","☆⋆｡°‧★","✦ ✧ ✦"]},{"id":"nature","icon":"✿","items":["✿","❀","✾","❁","❃","☘︎","⚘","❦","☀︎","☼","☁︎","☂︎","❄︎","☃︎","☾","☽","ϟ","♪","♫","♬"]},{"id":"joy","icon":"(*´▽`*)","items":["(*´▽`*)","(≧▽≦)","(•ᴗ•)","٩(ˊᗜˋ*)و","(๑˃ᴗ˂)ﻭ","ヽ(*⌒▽⌒*)ﾉ","(ノ´ヮ`)ノ*: ･ﾟ","(｡•̀ᴗ-)✧","(≧◡≦)","＼(^o^)／","(✿◠‿◠)","(*^▽^*)"]},{"id":"love","icon":"(˘ ³˘)♡","items":["(˘ ³˘)♡","(˶ᵔᵕᵔ˶)♡","(づ｡◕‿‿◕｡)づ","(｡♥︎‿♥︎｡)","(♡˙︶˙♡)","(*˘︶˘*).｡*♡","(っ˘з(˘⌣˘ ) ♡","(´｡• ᵕ •｡`) ♡","( ˶ˆ꒳ˆ˵ )","(〃▽〃)","♡(>ᴗ•)","(ɔˆ ³(ˆ⌣ˆc)"]},{"id":"sad","icon":"(╥﹏╥)","items":["(╥﹏╥)","(´;ω;`)","(｡•́︿•̀｡)","(T_T)","(ಥ﹏ಥ)","(｡ŏ﹏ŏ)","(￣o￣) zzZ","(－_－) zzZ","(´-ω-`)","(ᴗ˳ᴗ) zZ"]},{"id":"oops","icon":"(°ロ°)!","items":["(°ロ°)!","(⊙_⊙;)","Σ(°△°|||)","(・_・;)","¯\\_(ツ)_/¯","(￣▽￣;)","(¬_¬)","(╬ Ò﹏Ó)","(｀へ´)","(ᗒᗣᗕ)՞"]},{"id":"animal","icon":"ʕ•ᴥ•ʔ","items":["ʕ•ᴥ•ʔ","ʕっ•ᴥ•ʔっ","(=^･ω･^=)","₍ᐢ. .ᐢ₎","૮ ˶ᵔᵕᵔ˶ ა","(ᵔᴥᵔ)","U・ᴥ・U","ฅ^•ﻌ•^ฅ","/ᐠ｡ꞈ｡ᐟ\\","(•ㅅ•)","₍ᐢ•ﻌ•ᐢ₎","૮₍ ˶•⤙•˶ ₎ა"]},{"id":"cheer","icon":"(ง •̀_•́)ง","items":["(ง •̀_•́)ง","( ´ ▽ ` )ノ","٩(๑•̀ω•́๑)۶","✧(˶ᵔᵕᵔ˶)✧","(*・ω・)ﾉ","ヾ(＾∇＾)","(๑•̀ㅂ•́)و✧","(*ˊᗜˋ)ﾉ"]},{"id":"deco","icon":"˚₊‧","items":["⋆｡˚","˚₊‧꒰ა ♡ ໒꒱ ‧₊˚","✧˖°.","⊹˚.","₊˚⊹","⋆⁺₊⋆ ☾⋆⁺₊⋆","⋆｡‧˚ʚ♡ɞ˚‧｡⋆","✩°｡⋆⸜ ✮ ⸝⋆｡°✩","‧₊˚✩彡","⋆.˚✮✮˚.⋆","꒰ঌ ໒꒱","⁺‧₊˚ ♡ ˚₊‧⁺","˗ˏˋ ★ ˎˊ˗","✶⋆.˚","୨୧"]},{"id":"line","icon":"─","items":["─── ⋆⋅☆⋅⋆ ───","✦ ──────── ✦","⊱ ──── ♡ ──── ⊰","•────────•","═══ ✧ ═══","┈┈┈┈┈┈┈┈","︶꒷꒦︶꒷꒦︶","▪︎▫︎▪︎▫︎▪︎▫︎","⋆ ˚｡⋆୨୧˚ ˚୨୧⋆｡˚ ⋆","・・・・・・・"]}]};          // Storage 파일과 같은 내용 (못 받을 때)
  const RECENT_SYM = 'deco_recent_symbols', MAX_RECENT_SYM = 12;
  let symCats = null;
  function loadSymbols() {
    if (symCats) return Promise.resolve(symCats);
    const parse = (o) => (o.cats || []).filter((c) => c.items && c.items.length).map((c) => ({ id: c.id, icon: c.icon || '★', items: c.items }));
    return withFB(8000).then((fb) => fb.json('deco/free/symbols.json', 1024 * 1024)).then((o) => {
      const cats = parse(o);
      if (!cats.length) throw new Error('empty');
      store.set('deco_symbols_cache', o);
      return cats;
    }).catch(() => parse(store.get('deco_symbols_cache', null) || SYMBOLS_DEFAULT)).then((c) => (symCats = c));
  }
  $('btnSymbol').onclick = () => openSheet(null, (row, sh) => {
    row.className = 'hrow';
    const list = el('div', 'symlist'); sh.appendChild(list);
    list.appendChild(el('p', 'note', T.loading));
    loadSymbols().then((cats) => {
      const recent = store.get(RECENT_SYM, []);
      const tabs = (recent.length ? [['🕘', recent]] : []).concat(cats.map((c) => [c.icon, c.items]));
      const show = (k) => {
        row.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('on', i === k));
        list.innerHTML = '';
        tabs[k][1].forEach((s) => {
          const b = el('button', 'sym', s);
          b.onclick = () => { closeSheet(); addSymbol(s); };
          list.appendChild(b);
        });
        list.scrollTop = 0;
      };
      tabs.forEach(([icon], i) => { const c = el('button', 'chip', icon); c.onclick = () => show(i); row.appendChild(c); });
      show(0);
    });
  }, 'short');
  /** 흰 글자 + 검은 테두리(어떤 사진 위에서도 보임), 기본 글꼴(특수문자가 가장 많이 들어 있음) — 앱과 같음 */
  function addSymbol(s) {
    store.set(RECENT_SYM, [s, ...store.get(RECENT_SYM, []).filter((x) => x !== s)].slice(0, MAX_RECENT_SYM));
    const spec = { ...BASE_SPEC, text: s, font: 0, color: '#ffffff', outline: 2 };
    addImage(renderText(spec), 'text', spec, null, 'symbol');
  }

  // ---------- 글자 · 말풍선 (앱 DecoText 그대로) ----------
  // [이름, 굵기, 언어, 칩 글자] — 웹은 한국어 · 일본어 · 영어 손글씨만
  const FONTS = [
    ['', 0, '*', 'Aa'],
    ['Bagel Fat One', 0, 'ko', '가나'], ['Jua', 0, 'ko', '가나'], ['Do Hyeon', 0, 'ko', '가나'], ['Dongle', 0, 'ko', '가나'],
    ['Gaegu', 0, 'ko', '가나'], ['Nanum Pen Script', 0, 'ko', '가나'], ['Gamja Flower', 0, 'ko', '가나'],
    ['Pacifico', 0, 'latin', 'Aa'], ['DotGothic16', 0, 'ja', 'あア'],
    ['Hachi Maru Pop', 0, 'ja', 'あア'], ['Yusei Magic', 0, 'ja', 'あア'], ['Mochiy Pop One', 0, 'ja', 'あア'], ['Kiwi Maru', 0, 'ja', 'あア'],
    ['Caveat', 600, 'latin', 'Aa'], ['Permanent Marker', 0, 'latin', 'Aa'], ['Lobster', 0, 'latin', 'Aa'], ['Press Start 2P', 0, 'latin', 'Aa'],
  ];
  const visibleFonts = () => [0, ...FONTS.map((f, i) => i).filter((i) => i && FONTS[i][2] === LANG), ...FONTS.map((f, i) => i).filter((i) => FONTS[i][2] === 'latin')];
  const SYS = 'system-ui, -apple-system, "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Hiragino Sans", "Noto Sans JP", sans-serif';
  const family = (i) => (i ? `"${FONTS[i][0]}", ${SYS}` : SYS);
  const weight = (i) => (i ? (FONTS[i][1] || 400) : 700);
  const fontReady = new Map();                      // 글꼴 번호 → Promise
  function loadFont(i) {
    if (!i) return Promise.resolve();
    if (!fontReady.has(i)) {
      const [name, wt] = FONTS[i];
      const p = new Promise((ok) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${name.replace(/ /g, '+')}${wt ? ':wght@' + wt : ''}&display=swap`;
        const done = () => {
          const t = setTimeout(ok, 8000);         // 느리면 기본 글꼴로
          document.fonts.load(`${weight(i)} 40px "${name}"`, 'Aa가あ').then(() => { clearTimeout(t); ok(); }, () => { clearTimeout(t); ok(); });
        };
        link.onload = done; link.onerror = () => ok();
        document.head.appendChild(link);
      });
      fontReady.set(i, p);
    }
    return fontReady.get(i);
  }

  const TEXT_COLORS = ['#000000', '#ffffff', '#ff4fa3', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#26c6da', '#42a5f5', '#1e3a8a', '#b39ddb', '#7e57c2', '#8d6e63'];
  const BASE_SPEC = { text: '', font: 0, color: '#000000', outline: 0, label: false, align: 1, bubble: 0, tail: 1, fill: '#ffffff', tailStyle: -1 };
  let lastSpec = { ...BASE_SPEC };                  // 새 글자는 마지막 설정을 이어 씀
  const dotsTail = (s) => (s.tailStyle < 0 ? s.bubble === 3 : s.tailStyle === 1);
  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
  }

  const SIZE = 160;                                 // 글자 크기(px) — 크게 키워도 깨지지 않게
  /** 여러 줄 글자 크기 재기 */
  function measure(spec) {
    const c = document.createElement('canvas').getContext('2d');
    c.font = `${weight(spec.font)} ${SIZE}px ${family(spec.font)}`;
    const lines = (spec.text || ' ').split('\n').map((l) => l || ' ');
    const widths = lines.map((l) => c.measureText(l).width);
    const m = c.measureText('Mg가あ');
    const asc = m.fontBoundingBoxAscent || SIZE * 0.95, desc = m.fontBoundingBoxDescent || SIZE * 0.25;
    const width = Math.ceil(Math.max(...widths)) + 2;
    return { lines, widths, asc, lineH: asc + desc, width, height: Math.ceil((asc + desc) * lines.length) };
  }
  /** 글자 그리기 (왼쪽 위 = 0,0, 크기 me.width × me.height) */
  function drawLines(c, spec, me, color, stroke, strokeColor) {
    c.font = `${weight(spec.font)} ${SIZE}px ${family(spec.font)}`;
    c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    me.lines.forEach((l, i) => {
      const x = spec.align === 0 ? 0 : spec.align === 2 ? me.width - me.widths[i] : (me.width - me.widths[i]) / 2;
      const y = i * me.lineH + me.asc;
      if (stroke) { c.lineJoin = 'round'; c.lineWidth = stroke; c.strokeStyle = strokeColor; c.strokeText(l, x, y); }
      c.fillStyle = color; c.fillText(l, x, y);
    });
  }

  /** 글자 → 투명 배경 그림 */
  function renderText(spec) {
    if (spec.bubble > 0) return renderBubble(spec);
    const me = measure(spec);
    const stroke = spec.outline > 0 && !spec.label ? SIZE * 0.16 : 0;
    const pad = (spec.label ? SIZE * 0.45 : 0) + stroke + 8;
    const cnv = document.createElement('canvas');
    cnv.width = Math.ceil(me.width + pad * 2); cnv.height = Math.ceil(me.height + pad * 2);
    const c = cnv.getContext('2d');
    if (spec.label) {
      c.fillStyle = spec.color;
      roundRect(c, 0, 0, cnv.width, cnv.height, SIZE * 0.45); c.fill();
    }
    c.translate(pad, pad);
    const color = spec.label ? (luminance(spec.color) > 0.6 ? '#000000' : '#ffffff') : spec.color;
    drawLines(c, spec, me, color, stroke, spec.outline === 1 ? '#ffffff' : '#000000');
    return cnv;
  }
  function roundRect(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  /** 모양 조각: Path2D + 바깥 상자(조절점 포함, 넉넉하게) */
  function shape() {
    const p = new Path2D(), b = [Infinity, Infinity, -Infinity, -Infinity];
    const pt = (x, y) => { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); };
    return {
      p, b,
      M(x, y) { pt(x, y); p.moveTo(x, y); }, L(x, y) { pt(x, y); p.lineTo(x, y); },
      C(a, b2, c2, d, e, f) { pt(a, b2); pt(c2, d); pt(e, f); p.bezierCurveTo(a, b2, c2, d, e, f); },
      Q(a, b2, c2, d) { pt(a, b2); pt(c2, d); p.quadraticCurveTo(a, b2, c2, d); },
      Z() { p.closePath(); },
      E(cx, cy, rx, ry) { pt(cx - rx, cy - ry); pt(cx + rx, cy + ry); p.moveTo(cx + rx, cy); p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); p.closePath(); },
      RR(l, t, r, bt, rad) {
        pt(l, t); pt(r, bt);
        p.moveTo(l + rad, t); p.arcTo(r, t, r, bt, rad); p.arcTo(r, bt, l, bt, rad); p.arcTo(l, bt, l, t, rad); p.arcTo(l, t, r, t, rad); p.closePath();
      },
    };
  }

  /** 글자 크기에 맞춘 말풍선 + 꼬리 + 가운데 글자 (앱 renderBubble과 같은 모양) */
  function renderBubble(spec) {
    const me = measure(spec);
    const tw = me.width, th = me.height, p = SIZE * 0.35;
    let textDy = 0, heartTail = false, heartBox = null;
    const body = shape(), pieces = [body];
    switch (spec.bubble) {
      case 1: body.E(0, 0, tw / 2 * 1.42 + p, th / 2 * 1.42 + p); break;
      case 2: { const hw = tw / 2 + p, hh = th / 2 + p * 0.8; body.RR(-hw, -hh, hw, hh, Math.min(hh, SIZE * 0.6)); break; }
      case 3: { // 생각 구름: 타원 둘레에 동그라미를 이어 붙임
        const rx = tw / 2 * 1.42 + p, ry = th / 2 * 1.42 + p;
        body.E(0, 0, rx, ry);
        const per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
        const n = Math.max(10, Math.floor(per / (SIZE * 0.9))), cr = per / n * 0.62;
        for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; body.E(rx * Math.cos(a), ry * Math.sin(a), cr, cr); }
        break;
      }
      case 4: { // 외침: 뾰족뾰족
        const rx = (tw / 2 * 1.42 + p) * 1.22, ry = (th / 2 * 1.42 + p) * 1.32, n = 18;
        for (let i = 0; i < n * 2; i++) {
          const k = i % 2 === 0 ? 1 : 0.8, a = Math.PI * i / n - Math.PI / 2;
          const x = rx * k * Math.cos(a), y = ry * k * Math.sin(a);
          i ? body.L(x, y) : body.M(x, y);
        }
        body.Z();
        break;
      }
      default: { // 하트: 글자가 위쪽 가운데 넓은 곳에 오게
        const w = Math.max(tw * 1.9 + p * 2, th / 0.42), h = w * 0.9, l = -w / 2, t = -h / 2;
        const fx = spec.tail === 2 && !dotsTail(spec) ? -1 : 1;   // ↘ 는 ↙ 를 좌우 반전
        const X = (n) => fx * (l + w * n), Y = (n) => t + h * n;
        if (spec.tail >= 0 && spec.tail <= 2 && !dotsTail(spec)) {
          heartTail = true;
          body.M(0, Y(0.22));
          body.C(X(0.52), Y(0.14), X(0.60), Y(0.04), X(0.74), Y(0.09));
          if (spec.tail === 1) {
            // ↓ 하트 아래 끝을 조금 위에서 마무리하고, 그 자리에서 가는 꼬리가 따로 튀어나옴
            body.C(X(1.02), Y(0.18), X(0.94), Y(0.64), X(0.56), Y(0.885));
            body.L(0, Y(1.10));
            body.L(X(0.44), Y(0.885));
            body.C(X(0.06), Y(0.64), X(-0.02), Y(0.18), X(0.26), Y(0.09));
          } else {
            // ↙ 오른쪽 옆선이 아래로 휘어져 꼬리 끝까지 이어지고, 왼쪽 옆선은 작게 꺾여 들어감
            body.C(X(1.02), Y(0.18), X(0.96), Y(0.66), X(0.36), Y(1.07));
            body.L(X(0.44), Y(0.84));
            body.L(X(0.36), Y(0.80));
            body.C(X(0.10), Y(0.62), X(-0.02), Y(0.18), X(0.26), Y(0.09));
          }
          body.C(X(0.40), Y(0.04), X(0.48), Y(0.14), 0, Y(0.22));
          body.Z();
        } else {
          body.M(0, Y(0.93));
          body.C(X(0.02), Y(0.62), X(-0.02), Y(0.18), X(0.26), Y(0.09));
          body.C(X(0.40), Y(0.04), X(0.48), Y(0.14), 0, Y(0.22));
          body.C(X(0.52), Y(0.14), X(0.60), Y(0.04), X(0.74), Y(0.09));
          body.C(X(1.02), Y(0.18), X(0.98), Y(0.62), 0, Y(0.93));
          body.Z();
        }
        textDy = -h * 0.06;
        heartBox = { l, t, w, h };
      }
    }
    const b = { l: body.b[0], t: body.b[1], r: body.b[2], bot: body.b[3] };
    const bw = b.r - b.l, bh = b.bot - b.t;
    const dots = [];                                // [x, y, r] 생각 구름 꼬리 (작은 동그라미)
    if (spec.tail >= 0 && spec.tail <= 2 && !heartTail) {
      const dir = spec.tail === 0 ? -1 : spec.tail === 2 ? 1 : 0;
      const x0 = dir * bw * 0.28, tb = SIZE * 0.28;
      if (dotsTail(spec) && heartBox) {
        // 하트: 아래쪽 옆선에 붙여서 바깥 아래로 이어지는 동그라미 2개
        const hb = heartBox;
        const r1 = Math.max(SIZE * 0.22, hb.w * 0.05), r2 = r1 * 0.6, gp = r1 * 0.35;
        const ex = dir === 0 ? 0 : dir * (0.5 - 0.31) * hb.w;
        const ey = hb.t + hb.h * (dir === 0 ? 0.93 : 0.78);
        let nx = dir * 0.55, ny = dir === 0 ? 1 : 0.83;
        const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
        const d1x = ex + nx * (r1 + gp), d1y = ey + ny * (r1 + gp);
        dots.push([d1x, d1y, r1], [d1x + nx * (r1 + r2 + gp * 1.5), d1y + ny * (r1 + r2 + gp * 1.5), r2]);
      } else if (dotsTail(spec)) {
        dots.push([x0 + dir * SIZE * 0.25, b.bot + SIZE * 0.32, SIZE * 0.22], [x0 + dir * SIZE * 0.55, b.bot + SIZE * 0.72, SIZE * 0.13]);
      } else {
        // 가운데(몸통 안)에서 바깥으로 뻗은 꼬리 → 몸통과 합쳐 보이게 (아래 그리기 순서)
        const tail = shape();
        if (dir === 0) {
          tail.M(-tb, 0); tail.L(tb, 0); tail.L(SIZE * 0.15, b.bot + SIZE * 0.75); tail.Z();
        } else if (spec.bubble === 4) {
          // 외침: 좌우 꼬리는 아래 모서리에서 45도 바깥으로 곧게
          const ex = dir * bw * 0.36, ey = b.bot - bh * 0.18, bx = dir * bw * 0.22;
          tail.M(bx - tb, 0); tail.L(bx + tb, 0); tail.L(ex + dir * SIZE * 0.85, ey + SIZE * 0.85); tail.Z();
        } else {
          // 둥근 · 둥근 네모: 바깥으로 살짝 휘는 곡선 꼬리
          const tx = x0 + dir * SIZE * 0.6, ty = b.bot + SIZE * 0.7;
          tail.M(x0 - dir * tb, 0);
          tail.Q(x0 - dir * tb * 0.1, b.bot + SIZE * 0.3, tx, ty);
          tail.Q(x0 + dir * tb * 1.2, b.bot + SIZE * 0.05, x0 + dir * tb, 0);
          tail.Z();
        }
        pieces.push(tail);
      }
    }
    for (const [x, y, r] of dots) { const d = shape(); d.E(x, y, r, r); pieces.push(d); }
    const all = pieces.reduce((a, s) => [Math.min(a[0], s.b[0]), Math.min(a[1], s.b[1]), Math.max(a[2], s.b[2]), Math.max(a[3], s.b[3])], [Infinity, Infinity, -Infinity, -Infinity]);
    const sw = SIZE * 0.07, m = sw + 4;
    const cnv = document.createElement('canvas');
    cnv.width = Math.ceil(all[2] - all[0] + m * 2); cnv.height = Math.ceil(all[3] - all[1] + m * 2);
    const c = cnv.getContext('2d');
    c.translate(m - all[0], m - all[1]);
    // 조각마다 두꺼운 선을 먼저 그리고 그 위를 모두 채움 → 겹친 안쪽 선이 덮여서 바깥 테두리 한 줄만 보임
    c.lineJoin = 'round';
    c.lineWidth = sw * 2;
    c.strokeStyle = luminance(spec.fill) < 0.25 ? '#ffffff' : '#000000';
    for (const s of pieces) c.stroke(s.p);
    c.fillStyle = spec.fill;
    for (const s of pieces) c.fill(s.p);
    c.translate(-tw / 2, -th / 2 + textDy);
    drawLines(c, spec, me, spec.color, 0);
    return trim(cnv);
  }
  /** 넉넉하게 잡은 빈 가장자리 잘라내기 */
  function trim(cnv) {
    const c = cnv.getContext('2d'), { width: w, height: h } = cnv;
    const d = c.getImageData(0, 0, w, h).data;
    let l = w, t = h, r = -1, bt = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 8) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > bt) bt = y; }
    if (r < 0) return cnv;
    l = Math.max(0, l - 4); t = Math.max(0, t - 4); r = Math.min(w - 1, r + 4); bt = Math.min(h - 1, bt + 4);
    if (l === 0 && t === 0 && r === w - 1 && bt === h - 1) return cnv;
    const o = document.createElement('canvas'); o.width = r - l + 1; o.height = bt - t + 1;
    o.getContext('2d').drawImage(cnv, -l, -t);
    return o;
  }

  /** item 없으면 새 글자, 있으면 그 글자 고치기 */
  function openTextEditor(item) {
    let spec = item ? { ...item.spec } : { ...lastSpec, text: '' };
    const fonts = visibleFonts();
    if (!fonts.includes(spec.font)) fonts.unshift(spec.font);
    openSheet(null, (row, sh) => {
      row.remove();
      const ta = el('textarea', 'txt'); ta.rows = 2; ta.placeholder = T.textHint; ta.value = spec.text;
      sh.appendChild(ta);
      const pv = el('div', 'preview'); sh.appendChild(pv);
      let pvT = 0;
      const preview = () => {
        cancelAnimationFrame(pvT);
        pvT = requestAnimationFrame(() => {
          pv.innerHTML = '';
          const s = { ...spec, text: ta.value.trimEnd() || T.textHint };
          const cnv = renderText(s);
          cnv.className = 'pvimg';
          pv.appendChild(cnv);
        });
      };
      ta.oninput = () => { spec.text = ta.value; preview(); };
      const rows = [];
      /** 제목 + 가로로 넘기는 선택지 줄. 고른 것은 분홍 테두리 */
      function optionRow(title, views, selected, onPick, bubbleOnly) {
        const box = el('div', 'opt'); box.appendChild(el('div', 'opt-t', title));
        const r = el('div', 'hrow');
        const mark = () => views.forEach((v, i) => v.classList.toggle('on', i === selected()));
        views.forEach((v, i) => { v.onclick = () => { onPick(i); mark(); syncRows(); preview(); }; r.appendChild(v); });
        mark();
        box.appendChild(r); sh.appendChild(box);
        if (bubbleOnly) rows.push(box);
      }
      const syncRows = () => rows.forEach((b) => { b.style.display = spec.bubble > 0 ? '' : 'none'; });
      const chip = (t) => el('button', 'chip sm', t);
      const swatch = (c) => { const b = el('button', 'swatch'); b.style.background = c; b.setAttribute('aria-label', c); return b; };
      // 글꼴: 각 칩은 그 글꼴로 보여 줌 (받는 중에는 기본 글꼴)
      const fontViews = fonts.map((i) => {
        const b = chip(FONTS[i][3]); b.style.fontFamily = family(i); b.style.fontWeight = weight(i); b.title = FONTS[i][0] || 'Default';
        loadFont(i).then(() => { if (spec.font === i) preview(); });
        return b;
      });
      optionRow(T.font, fontViews, () => fonts.indexOf(spec.font), (k) => { spec.font = fonts[k]; });
      optionRow(T.color, TEXT_COLORS.map(swatch), () => TEXT_COLORS.indexOf(spec.color), (i) => { spec.color = TEXT_COLORS[i]; });
      optionRow(T.outline, ['✕', '⬜', '⬛'].map(chip), () => spec.outline, (i) => { spec.outline = i; });
      // 배경: 없음 · 라벨 · 말풍선 5종 (둥근, 둥근 네모, 생각 구름, 외침, 하트)
      optionRow(T.background, ['✕', '▭', '◯', '▢', '💭', '💥', '♡'].map(chip),
        () => (spec.bubble > 0 ? spec.bubble + 1 : spec.label ? 1 : 0),
        (i) => { spec.label = i === 1; spec.bubble = i >= 2 ? i - 1 : 0; });
      optionRow(T.tail, ['↙', '↓', '↘', '✕'].map(chip), () => spec.tail, (i) => { spec.tail = i; }, true);
      optionRow(T.tailStyle, ['▼', '∘∘'].map(chip), () => (dotsTail(spec) ? 1 : 0), (i) => { spec.tailStyle = i; }, true);
      optionRow(T.fill, TEXT_COLORS.map(swatch), () => TEXT_COLORS.indexOf(spec.fill), (i) => { spec.fill = TEXT_COLORS[i]; }, true);
      optionRow(T.align, ['⇤', '↔', '⇥'].map(chip), () => spec.align, (i) => { spec.align = i; });
      syncRows();
      const ok = el('button', 'okbtn', T.ok);
      ok.onclick = async () => {
        const t = ta.value.trimEnd();
        closeSheet();
        if (!t.trim()) return;
        const done = { ...spec, text: t };
        lastSpec = { ...done, text: '' };
        await loadFont(done.font);                  // 글꼴을 다 받은 뒤 그림으로 (실패하면 기본 글꼴)
        const img = renderText(done);
        if (item && st.items.includes(item)) {
          const before = snap();
          Object.assign(item, { img, w: img.width, h: img.height, spec: done, erase: null, cut: null });   // 크기가 바뀌어서 지운 자리는 처음으로
          st.sel = item;
          commit(before);
        } else addImage(img, 'text', done);
      };
      sh.appendChild(ok);
      preview();
      setTimeout(() => ta.focus(), 50);
    }, false);
  }
  $('btnText').onclick = () => openTextEditor(null);

  // ---------- 프레임 · 콜라주 ----------
  const DF = window.DecoFrame;
  let adjustItem = null;                            // 조정 중인 프레임
  const FRAME_BG = [null, '#ffffff', '#111111', '#ffd6e7', '#e6d9ff', '#d6ecff', '#d9f5e5', '#fff4c2', '#ffe3d1']
    .concat(TEXT_COLORS.filter((c) => c !== '#ffffff' && c !== '#000000'));
  const BASE_FRAME = { shape: 0, border: 1, color: '#ffffff', width: 1, aspect: 0, bg: null };
  let lastFrame = { ...BASE_FRAME };                // 새 프레임은 마지막 설정을 이어 씀

  /** 프레임 안 그림 바꾸기 (사진 = 꽉 채움, 스티커 = 전체가 보이게). 되돌리기는 부르는 쪽에서 */
  function setFrameContent(it, img, fit) {
    Object.assign(it.frame, { photo: img, fit, px: 0, py: 0, ps: 1 });
    rerenderFrame(it);
  }
  /** 빈 프레임을 톡: 사진 / 스티커 */
  function pickForFrame(it) {
    openSheet(null, (row) => {
      const a = el('button', 'chip', '📷 ' + T.photo); a.onclick = () => { closeSheet(); pickPhotos([it]); };
      const b = el('button', 'chip', '🙂 ' + T.sticker); b.onclick = () => { closeSheet(); stickerForFrame(it); };
      row.append(a, b);
    });
  }
  function stickerForFrame(it) {
    openStickerPicker((img) => {
      if (!st.items.includes(it)) return;
      const before = snap();
      setFrameContent(it, img, true);
      st.sel = it;
      commit(before);
    });
  }
  $('btnFramePhoto').onclick = () => { if (st.sel && st.sel.frame) pickPhotos([st.sel]); };
  $('btnFrameSticker').onclick = () => { if (st.sel && st.sel.frame) stickerForFrame(st.sel); };
  $('btnFrameStyle').onclick = () => { if (st.sel && st.sel.frame) openFrameEditor(st.sel); };
  $('btnFrameAdjust').onclick = () => {
    const it = st.sel;
    if (!it || !it.frame || !it.frame.photo) return;
    adjustItem = adjustItem === it ? null : it;
    draw();
  };
  $('btnFrame').onclick = () => openFrameEditor(null);

  /** 같은 모양의 선택지 줄 (제목 + 가로 넘김). 고른 것은 분홍 테두리 */
  function optRow(sh, title, views, selected, onPick, after) {
    const box = el('div', 'opt'); box.appendChild(el('div', 'opt-t', title));
    const r = el('div', 'hrow');
    const mark = () => views.forEach((v, i) => v.classList.toggle('on', i === selected()));
    views.forEach((v, i) => { v.onclick = () => { onPick(i); mark(); after && after(); }; r.appendChild(v); });
    mark();
    box.appendChild(r); sh.appendChild(box);
    return box;
  }
  const chipBtn = (t) => el('button', 'chip sm', t);
  const swatchBtn = (c) => {
    const b = el('button', 'swatch' + (c ? '' : ' none'), c ? null : '✕');
    if (c) b.style.background = c;
    b.setAttribute('aria-label', c || 'none');
    return b;
  };

  /** item 없으면 새 프레임, 있으면 그 프레임의 모양 · 테두리 바꾸기 */
  function openFrameEditor(item) {
    let spec = item ? { ...item.frame.spec } : { ...lastFrame };
    openSheet(null, (row, sh) => {
      row.remove();
      const pv = el('div', 'preview tallpv'); sh.appendChild(pv);
      const preview = () => {
        pv.innerHTML = '';
        const f = item ? { ...item.frame, spec } : { spec };
        const cnv = DF.render(f); cnv.className = 'pvimg'; pv.appendChild(cnv);
      };
      optRow(sh, T.shape, DF.SHAPES.map((k) => { const b = el('button', 'chip sm icon'); b.appendChild(DF.icon(k, 34, '#7e57c2')); return b; }),
        () => DF.SHAPES.indexOf(spec.shape), (i) => { spec.shape = DF.SHAPES[i]; }, preview);
      optRow(sh, T.border, ['✕', '━', '┅', '═', '✨', '🖌', '🖍'].map(chipBtn), () => spec.border, (i) => { spec.border = i; }, preview);
      optRow(sh, T.color, TEXT_COLORS.map(swatchBtn), () => TEXT_COLORS.indexOf(spec.color), (i) => { spec.color = TEXT_COLORS[i]; }, preview);
      optRow(sh, T.thickness, ['▁', '▃', '▅'].map(chipBtn), () => spec.width, (i) => { spec.width = i; }, preview);
      // 프레임 안 배경색 (첫 칸 ✕ = 투명)
      optRow(sh, T.background, FRAME_BG.map(swatchBtn), () => Math.max(0, FRAME_BG.indexOf(spec.bg)), (i) => { spec.bg = FRAME_BG[i]; }, preview);
      const ok = el('button', 'okbtn', T.ok);
      ok.onclick = () => {
        closeSheet();
        lastFrame = { ...spec, aspect: 0 };          // 콜라주 칸 비율은 새 프레임에 이어 쓰지 않음
        if (item && st.items.includes(item)) {
          const before = snap();
          item.frame.spec = spec;
          rerenderFrame(item);
          st.sel = item;
          commit(before);
        } else {
          const f = { spec, photo: null, px: 0, py: 0, ps: 1, fit: false };
          addImage(DF.render(f), 'frame', null, f);
        }
      };
      sh.appendChild(ok);
      preview();
    });
  }

  let collageGap = 1, collageRound = false, collageBg = null;
  /** 간격 · 모서리 · 배경을 고르고 틀을 누르면 칸을 만들고 바로 사진 여러 장 고르기 */
  $('btnCollage').onclick = () => openSheet(null, (row, sh) => {
    row.remove();
    optRow(sh, T.gap, ['▮▮', '▮ ▮', '▮  ▮'].map(chipBtn), () => collageGap, (i) => { collageGap = i; });
    optRow(sh, T.corner, ['┌', '╭'].map(chipBtn), () => (collageRound ? 1 : 0), (i) => { collageRound = i === 1; });
    optRow(sh, T.background, FRAME_BG.map(swatchBtn), () => Math.max(0, FRAME_BG.indexOf(collageBg)), (i) => { collageBg = FRAME_BG[i]; });
    sh.appendChild(el('div', 'opt-t', T.collage));
    const grid = el('div', 'colgrid'); sh.appendChild(grid);
    DF.COLLAGES.forEach((cells, i) => {
      const b = el('button', 'colcell'); b.appendChild(DF.collageIcon(i, 72));
      b.onclick = () => { closeSheet(); pickPhotos(addCollage(cells)); };
      grid.appendChild(b);
    });
  });
  /** 콜라주 칸(프레임)들을 맨 뒤에 만듦. 되돌리기 한 단계 */
  function addCollage(cells) {
    const before = snap(), g = W * [0, 0.02, 0.045][collageGap];
    const edge = (n, size, start) => n * size + (n <= 0.001 ? g : n >= 0.999 ? -g : start ? g / 2 : -g / 2);
    const out = cells.map(([l, t, r, b]) => {
      const x0 = edge(l, W, true), y0 = edge(t, H, true), x1 = edge(r, W, false), y1 = edge(b, H, false);
      const spec = { shape: collageRound ? DF.ROUND : DF.SQUARE, border: 0, color: '#ffffff', width: 1, aspect: (x1 - x0) / Math.max(1, y1 - y0), bg: collageBg };
      const f = { spec, photo: null, px: 0, py: 0, ps: 1, fit: false }, img = DF.render(f);
      return { img, w: img.width, h: img.height, x: (x0 + x1) / 2, y: (y0 + y1) / 2, s: (x1 - x0) / DF.S, r: 0, flip: false, kind: 'frame', frame: f, pad: DF.PAD };
    });
    st.items.unshift(...out);
    st.sel = null;
    commit(before);
    track('deco_add', { item: 'collage' });
    return out;
  }

  // ---------- 필터 · 뿌리기 · 펜 ----------
  const FX = window.DecoFX;

  /** 항목 필터: 원본(it.src · 프레임은 frame.src)에서 다시 계산 → 여러 번 바꿔도 화질 그대로 */
  function setItemFilter(it, f, k) {
    if (it.frame) {
      const fr = it.frame, base = fr.src || fr.photo;
      if (!base) return;
      fr.src = f ? base : null; fr.photo = f ? FX.filterImage(base, f, k) : base;
      rerenderFrame(it);
    } else {
      const base = it.src || it.img;
      it.src = f ? base : null; it.img = f ? FX.filterImage(base, f, k) : base;
    }
    it.filter = f; it.filterK = k;
  }
  $('btnItemFilter').onclick = () => {
    const it = st.sel;
    if (!it) return;
    const base = it.frame ? (it.frame.src || it.frame.photo) : (it.src || it.img);
    filterSheet(base, it.filter || 0, it.filterK == null ? 80 : it.filterK, (f, k) => {
      if (!st.items.includes(it)) return;
      const before = snap(); setItemFilter(it, f, k); st.sel = it; commit(before);
    });
  };
  $('btnFilter').onclick = () => {
    // 전체 필터: 지금 캔버스 모습(필터 없이)을 작게 그려 미리보기
    const c = document.createElement('canvas'); c.width = 240; c.height = Math.round(240 * H / W);
    const g2 = c.getContext('2d'); g2.scale(240 / W, 240 / W); paint(g2, true);
    filterSheet(c, st.cf, st.ck, (f, k) => { const before = snap(); st.cf = f; st.ck = k; commit(before); });
  };
  /** 필터 미리보기 9개 + 강도. 고르면 바로 반영 (강도는 손을 뗄 때) */
  function filterSheet(base, curF, curK, onApply) {
    let selF = curF;
    openSheet(null, (row, sh) => {
      row.className = 'hrow';
      const bw = base.naturalWidth || base.width, bh = base.naturalHeight || base.height, tk = 144 / Math.max(bw, bh);
      const small = document.createElement('canvas'); small.width = Math.max(1, Math.round(bw * tk)); small.height = Math.max(1, Math.round(bh * tk));
      small.getContext('2d').drawImage(base, 0, 0, small.width, small.height);
      const cells = [];
      const mark = () => cells.forEach((c, i) => c.classList.toggle('on', i === selF));
      const range = el('input', 'range'); range.type = 'range'; range.min = 0; range.max = 100; range.value = curK;
      for (let f = 0; f < FX.FILTER_COUNT; f++) {
        const cell = el('button', 'fcell');
        const im = f ? FX.filterImage(small, f, 100) : small;
        const box = el('div', 'fthumb'); box.appendChild(im); cell.appendChild(box);
        cell.appendChild(el('span', null, T.filters[f]));
        cell.onclick = () => { selF = f; mark(); onApply(f, +range.value); };
        cells.push(cell); row.appendChild(cell);
      }
      mark();
      sh.appendChild(el('div', 'opt-t', T.strength));
      range.onchange = () => { if (selF) onApply(selF, +range.value); };
      sh.appendChild(range);
    });
  }

  // 뿌리기
  let lastSprinkle = { set: 0, color: 0, glow: true, area: 1, amount: 1, size: 1 };
  let lastSelRect = null;                           // 마지막으로 고른 항목 자리 (캔버스 비율, "고른 항목 주변"용)
  function rectNorm(it) {
    const p = corners(it), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    return { l: Math.min(...xs) / W, t: Math.min(...ys) / H, r: Math.max(...xs) / W, b: Math.max(...ys) / H };
  }
  const newSeed = () => (Math.random() * 2 ** 31) | 0;
  function renderSprinkle(it) { it.img = FX.sprinkle(it.sp, W, H); it.w = it.img.width; it.h = it.img.height; }
  $('btnSprinkle').onclick = () => {
    // 새 뿌리기 레이어를 바로 만들고, 고를 때마다 캔버스에 바로 반영
    const before = snap();
    const spec = { ...lastSprinkle, seed: newSeed(), set: lastSprinkle.set === FX.CUSTOM ? 0 : lastSprinkle.set };
    if (spec.area === 2 && !lastSelRect) spec.area = 1;
    const it = { kind: 'sprinkle', sp: { spec, stickers: [], around: lastSelRect }, x: W / 2, y: H / 2, s: 1, r: 0, flip: false };
    renderSprinkle(it);
    st.items.push(it); st.sel = it;
    commit(before);
    track('deco_add', { item: 'sprinkle' });
    openSprinkle(it);
  };
  function openSprinkle(it) {
    const before = snap();
    let changed = false;
    const apply = (ch) => {
      it.sp = { ...it.sp, spec: { ...it.sp.spec, ...ch } };
      lastSprinkle = { ...it.sp.spec };
      renderSprinkle(it); changed = true; draw();
    };
    openSheet(null, (row, sh) => {
      row.remove();
      const sp = () => it.sp.spec;
      optRow(sh, T.set, [...FX.SET_ICONS, '🖼'].map(chipBtn), () => (sp().set === FX.CUSTOM ? FX.SET_ICONS.length : sp().set), (i) => {
        if (i < FX.SET_ICONS.length) { apply({ set: i }); return; }
        // 🖼 스티커를 골라 뿌리기 (누를 때마다 하나씩 · 최대 6개)
        openStickerPicker((img) => {
          if (!st.items.includes(it)) return;
          const b0 = snap();
          it.sp = { ...it.sp, stickers: [...it.sp.stickers, img].slice(-6), spec: { ...it.sp.spec, set: FX.CUSTOM } };
          lastSprinkle = { ...it.sp.spec };
          renderSprinkle(it); st.sel = it; commit(b0);
          openSprinkle(it);
        });
      });
      optRow(sh, T.color, FX.SP_COLORS.map((c) => (c ? swatchBtn(c) : chipBtn('🌈'))), () => sp().color, (i) => apply({ color: i }));
      optRow(sh, T.glow, ['✕', '✨'].map(chipBtn), () => (sp().glow ? 1 : 0), (i) => apply({ glow: i === 1 }));
      optRow(sh, T.area, ['▣', '⬚', '◎'].map(chipBtn), () => sp().area, (i) => apply({ area: i }));
      optRow(sh, T.amount, ['·', '··', '···'].map(chipBtn), () => sp().amount, (i) => apply({ amount: i }));
      optRow(sh, T.size, ['•', '•●', '●'].map(chipBtn), () => sp().size, (i) => apply({ size: i }));
      const sh2 = el('button', 'okbtn purple', T.shuffle); sh2.onclick = () => apply({ seed: newSeed() });
      const ok = el('button', 'okbtn', T.ok); ok.onclick = () => closeSheet();
      sh.append(sh2, ok);
    }, false, () => { if (changed && st.items.includes(it)) commit(before); });
  }

  // 펜
  const PEN_W = [3, 7, 14];                         // 화면에서 보이는 굵기(px): 가늘게 · 보통 · 굵게
  let penItem = null, penLive = null, penType = FX.PEN, penColor = '#000000', penSize = 1, penBefore = null;
  $('btnPen').onclick = () => {
    // 펜을 켤 때마다 맨 위에 새 펜 레이어 (캔버스 크기). 아무것도 안 그리고 끝내면 없앰
    st.sel = null; adjustItem = null;
    const it = { kind: 'pen', pen: { strokes: [] }, x: W / 2, y: H / 2, s: 1, r: 0, flip: false, w: W, h: H };
    it.img = FX.penRender([], W, H);
    penBefore = snap();
    st.items.push(it);
    penItem = it;
    track('deco_add', { item: 'pen' });
    markPen();
    draw();
  };
  function finishStroke() {
    const s = penLive; penLive = null;
    if (!penItem || !s) { draw(); return; }
    const before = penItem.pen.strokes.length ? snap() : penBefore;   // 첫 획은 펜 레이어가 없던 때로 되돌림
    penItem.pen = { strokes: [...penItem.pen.strokes, s] };
    penItem.img = FX.penRender(penItem.pen.strokes, penItem.w, penItem.h);
    commit(before);
  }
  /** quiet = 되돌리기 중 (기록 없이 펜만 끔) */
  function stopPen(quiet) {
    const it = penItem;
    penItem = null; penLive = null; zoomReset();
    if (!quiet && it && !it.pen.strokes.length) st.items.splice(st.items.indexOf(it), 1);
    if (!quiet) draw();
  }
  $('btnPenDone').onclick = () => stopPen(false);
  $('btnPenSize').onclick = () => { penSize = (penSize + 1) % PEN_W.length; markPen(); };
  $('btnPenColor').onclick = () => openSheet(null, (row) => {
    row.className = 'hrow';
    TEXT_COLORS.forEach((c) => {
      const b = swatchBtn(c); if (c === penColor) b.classList.add('on');
      b.onclick = () => { penColor = c; markPen(); closeSheet(); };
      row.appendChild(b);
    });
  });
  $('btnPenType').onclick = () => openSheet(null, (row, sh) => {
    row.remove();
    const grid = el('div', 'pengrid'); sh.appendChild(grid);
    const light = luminance(penColor) > 0.78;     // 흰색처럼 밝은 색은 어두운 바탕에서 보여 줌
    FX.PEN_TYPES.forEach((t, i) => {
      const b = el('button', 'pencell' + (t === penType ? ' on' : ''));
      const pv = FX.penPreview(t, penColor, 160, 80); if (light) pv.classList.add('dark');
      b.append(pv, el('span', null, T.pens[i]));
      b.onclick = () => { penType = t; markPen(); closeSheet(); };
      grid.appendChild(b);
    });
  });
  function markPen() {
    $('penDot').style.background = penColor;
    $('btnPenSize').style.fontSize = [12, 18, 26][penSize] + 'px';
    $('btnPenType').textContent = T.pens[FX.PEN_TYPES.indexOf(penType)];
  }

  // ---------- 레이어 목록 ----------
  function layerName(it) {
    if (it.spec) return (it.spec.text || '').replace(/\s+/g, ' ').slice(0, 24) || T.text;
    return { photo: T.kPhoto, sticker: T.kSticker, frame: T.kFrame, pen: T.kPen, sprinkle: T.kSprinkle }[it.kind] || T.kSticker;
  }
  function layerThumb(it) {
    const c = document.createElement('canvas'); c.width = c.height = 80;
    const g2 = c.getContext('2d'), im = maskedImg(it, null), k = 72 / Math.max(im.width, im.height);
    g2.drawImage(im, (80 - im.width * k) / 2, (80 - im.height * k) / 2, im.width * k, im.height * k);
    return c;
  }
  $('btnLayers').onclick = () => openSheet(T.layers, (row, sh) => {
    row.remove();
    const list = el('div', 'layers'); sh.appendChild(list);
    const build = () => {
      list.innerHTML = '';
      if (!st.items.length) { list.appendChild(el('p', 'note', T.noLayers)); return; }
      [...st.items].reverse().forEach((it) => {          // 맨 위 항목이 목록 맨 위
        const r = el('div', 'layer' + (it === st.sel ? ' on' : '') + (it.hidden ? ' off' : ''));
        const handle = el('button', 'lhandle', '≡'); handle.setAttribute('aria-label', 'move');
        const th = layerThumb(it); th.className = 'lthumb';
        const name = el('span', 'lname', layerName(it));
        const eye = el('button', 'lbtn', it.hidden ? '🚫' : '👁'), lock = el('button', 'lbtn', it.locked ? '🔒' : '🔓');
        eye.onclick = (e) => { e.stopPropagation(); const b0 = snap(); it.hidden = !it.hidden; if (it.hidden && st.sel === it) st.sel = null; commit(b0); build(); };
        lock.onclick = (e) => { e.stopPropagation(); const b0 = snap(); it.locked = !it.locked; commit(b0); build(); };
        r.onclick = () => { if (it.hidden) return; st.sel = it; closeSheet(); draw(); };
        r.append(handle, th, name, eye, lock);
        r._it = it;
        dragRow(handle, r);
        list.appendChild(r);
      });
    };
    // ≡ 를 끌어서 순서 바꾸기: 지나가는 줄과 자리를 바꾸고, 손을 떼면 그 순서로 (되돌리기 한 단계)
    function dragRow(handle, r) {
      handle.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        r.classList.add('drag');
        const id = e.pointerId;
        // 줄을 옮기면 붙잡기(capture)가 풀리므로 창 전체에서 움직임을 받음
        const move = (ev) => {
          if (ev.pointerId !== id) return;
          ev.preventDefault();
          const y = ev.clientY;
          const rows = [...list.children];
          const i = rows.indexOf(r);
          const prev = rows[i - 1], next = rows[i + 1];
          if (prev && y < prev.getBoundingClientRect().top + prev.offsetHeight / 2) list.insertBefore(r, prev);
          else if (next && y > next.getBoundingClientRect().top + next.offsetHeight / 2) list.insertBefore(next, r);
        };
        const up = (ev) => {
          if (ev.pointerId !== id) return;
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          r.classList.remove('drag');
          const order = [...list.children].map((x) => x._it).reverse();
          if (order.some((x, i) => x !== st.items[i])) { const b0 = snap(); st.items = order; commit(b0); }
          build();
        };
        window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
      handle.onclick = (e) => e.stopPropagation();
    }
    build();
  }, true);

  // ---------- 스티커 테두리 ----------
  $('btnOutline').onclick = () => {
    const it = st.sel;
    if (!it) return;
    const before = snap();
    let changed = false;
    openSheet(null, (row, sh) => {
      row.remove();
      const apply = () => { changed = true; it._ol = null; draw(); };
      optRow(sh, T.border, ['✕', '⬜', '⬛'].map(chipBtn), () => it.outline || 0, (i) => { it.outline = i; if (it.outlineW == null) it.outlineW = 1; apply(); });
      optRow(sh, T.thickness2, ['▁', '▃', '▅'].map(chipBtn), () => (it.outlineW == null ? 1 : it.outlineW), (i) => { it.outlineW = i; if (!it.outline) it.outline = 1; apply(); });
      const ok = el('button', 'okbtn', T.ok); ok.onclick = () => closeSheet();
      sh.appendChild(ok);
    }, false, () => { if (changed && st.items.includes(it)) commit(before); });
  };

  // ---------- 지우개 ----------
  const ERASE_W = [14, 28, 56];                     // 화면에서 보이는 붓 굵기(px)
  let eraseItem = null, eraseLive = null, eraseMode = 'e', eraseSize = 1;
  $('btnErase').onclick = () => {
    if (!st.sel) return;
    eraseItem = st.sel; eraseMode = 'e'; adjustItem = null; zoomReset();
    draw();
  };
  function finishErase() {
    const k = eraseLive; eraseLive = null;
    if (!eraseItem || !k) { draw(); return; }
    const before = snap();
    eraseItem.erase = [...(eraseItem.erase || []), k];   // 새 배열 → 되돌리기 기록과 섞이지 않음
    commit(before);
  }
  /** quiet = 되돌리기 중 (기록 없이 끔) */
  function stopErase(quiet) {
    const it = eraseItem;
    eraseItem = null; eraseLive = null; hoverPt = null; zoomReset();
    if (!quiet && it && st.items.includes(it)) st.sel = it;
    if (!quiet) draw();
  }
  $('btnEraseDone').onclick = () => stopErase(false);
  $('btnEraseE').onclick = () => { eraseMode = 'e'; draw(); };
  $('btnEraseR').onclick = () => { eraseMode = 'r'; draw(); };
  $('btnEraseSize').onclick = () => { eraseSize = (eraseSize + 1) % ERASE_W.length; draw(); };
  $('btnEraseReset').onclick = () => {
    const it = eraseItem;
    if (!it || !((it.erase && it.erase.length) || it.cut)) return;
    const before = snap(); it.erase = []; it.cut = null; commit(before);   // 손 지우개 + 배경 지우기 모두 (앱과 같음)
  };
  document.querySelectorAll('.zoom1').forEach((b) => { b.onclick = () => { zoomReset(); draw(); }; });

  // ---------- 배경 지우기 ----------
  let bgBusy = false;
  /** 그림 하나의 배경을 지운 캔버스 (실패하면 null). 처리 중에는 안내를 띄워 둠 */
  async function removeBgImage(img) {
    if (!window.DecoBG) { toast(T.bgFail); return null; }
    bgBusy = true;
    toast(window.DecoBG.firstTime() ? T.bgPreparing : T.bgWorking, 120000);
    try { const r = await window.DecoBG.remove(img); hideToast(); return r; }
    catch (e) { toast(T.bgFail); return null; }
    finally { bgBusy = false; }
  }
  /** 네 모서리 중 하나라도 투명하면 이미 배경이 없는 그림 (앱 hasTransparency와 같음) */
  function hasAlphaCorner(img) {
    try {
      const [w, h] = [img.naturalWidth || img.width, img.naturalHeight || img.height];
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      return [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].some(([x, y]) => g.getImageData(x, y, 1, 1).data[3] < 16);
    } catch (e) { return false; }
  }
  /** 필터 전 원본(base)을 바꾸고, 필터가 있으면 다시 입힘 */
  function setBase(it, base) {
    const fr = it.frame;
    if (fr) {
      if (fr.src) { fr.src = base; fr.photo = FX.filterImage(base, it.filter, it.filterK); } else fr.photo = base;
      rerenderFrame(it);
    } else if (it.src) { it.src = base; it.img = FX.filterImage(base, it.filter, it.filterK); }
    else it.img = base;
  }
  $('btnBgRemove').onclick = async () => {
    const it = st.sel;
    if (!it || bgBusy) return;
    const fr = it.frame;
    if (fr) {
      // 프레임 안 사진: 사진 자체를 배경 지운 것으로 바꿈 (원본은 bgOrig에 보관)
      if (fr.bgOrig) { const before = snap(); const orig = fr.bgOrig; fr.bgOrig = null; setBase(it, orig); commit(before); return; }
      const base = fr.src || fr.photo;
      if (!base) return;
      const out = await removeBgImage(base);
      if (!out || !st.items.includes(it)) return;
      const before = snap(); fr.bgOrig = base; setBase(it, out); st.sel = it; commit(before); track('deco_bg_remove');
      return;
    }
    // 그 밖: 원본은 그대로 두고 "자동 지우개 판"(it.cut)만 만듦 → 복원 붓으로 일부, 처음으로 전부 되돌릴 수 있음 (앱과 같음)
    if (it.cut) { const before = snap(); it.cut = null; commit(before); return; }   // 배경 되돌리기 (손으로 지운 자리는 그대로)
    const base = it.src || it.img;
    if (!base) return;
    const out = await removeBgImage(base);
    if (!out || !st.items.includes(it)) return;
    const before = snap(); it.cut = out; st.sel = it; commit(before); track('deco_bg_remove');
  };

  // ---------- 저장 ----------
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  /** 저장할 그림 (선택 표시 · 빈 프레임 점선 없이, 전체 필터 포함) */
  function exportCanvas() {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    paint(c.getContext('2d'), true);
    if (st.cf) FX.filterCanvas(c.getContext('2d'), W, H, st.cf, st.ck);
    return c;
  }
  $('btnSave').onclick = () => {
    const c = exportCanvas();
    c.toBlob(async (blob) => {
      if (!blob) return toast(T.saveFail);
      const name = `avaticon-deco-${Date.now()}.jpg`;
      track('deco_save', { ratio: st.ratio, items: st.items.length });
      const file = new File([blob], name, { type: 'image/jpeg' });
      if (inApp) { showForLongPress(blob); return; }   // 앱 안 브라우저는 내려받기가 막히는 경우가 많음
      try {
        // iPhone은 내려받기보다 공유 시트의 "이미지 저장"이 사진 앱으로 바로 감
        if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file] });
        } else {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob); a.download = name;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        }
        toast(T.saved);
      } catch (e) {
        if (e && e.name === 'AbortError') return;   // 공유 창을 닫음
        toast(T.saveFail);
      }
    }, 'image/jpeg', 0.92);
  };

  // ---------- 스토리 공유 ----------
  // 공유 시트에 그림 파일을 넘길 수 있는 기기에서만 (폰). 인스타 · 페북 스토리는 9:16이라 1080×1920으로 맞춤
  const canShareFiles = (() => {
    try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/jpeg' })], 'x.jpg', { type: 'image/jpeg' })] })); }
    catch (e) { return false; }
  })();
  if (!canShareFiles) $('btnStory').style.display = 'none';
  // 처음 한 번: 공유 창에서 "스토리"를 고르라는 안내 → 확인을 누르면 바로 공유 창
  $('btnStory').onclick = () => {
    if (store.get('deco_story_tip', false)) { shareStory(); return; }
    openSheet(T.storyBtn, (row, sh) => {
      row.remove();
      sh.appendChild(el('p', 'tip', T.storyTip));
      const ok = el('button', 'okbtn', T.ok);
      ok.onclick = () => { store.set('deco_story_tip', true); closeSheet(); shareStory(); };
      sh.appendChild(ok);
    }, false);
  };
  function shareStory() {
    const src = exportCanvas();
    let c = src;
    if (H !== 1920) {                               // 9:16이 아니면 위아래(또는 양옆)를 배경색으로 채워 가운데에
      c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
      const g2 = c.getContext('2d'); g2.fillStyle = st.bg; g2.fillRect(0, 0, 1080, 1920);
      const k = Math.min(1080 / W, 1920 / H);
      g2.drawImage(src, (1080 - W * k) / 2, (1920 - H * k) / 2, W * k, H * k);
    }
    c.toBlob(async (blob) => {
      if (!blob) return toast(T.storyFail);
      const file = new File([blob], `avaticon-story-${Date.now()}.jpg`, { type: 'image/jpeg' });
      try { await navigator.share({ files: [file] }); track('deco_story_share', { ratio: st.ratio }); }
      catch (e) { if (!e || e.name !== 'AbortError') toast(T.storyFail, 4000); }
    }, 'image/jpeg', 0.92);
  }

  // ---------- 앱 안 브라우저 (인스타 · 페북 · 카톡 · 라인 · 네이버) ----------
  const UA = navigator.userAgent;
  const inApp = /Instagram|FBAN|FBAV|FB_IAB|KAKAOTALK|Line\/|NAVER\(inapp|DaumApps|everytimeApp/i.test(UA);
  (function handleInApp() {
    if (!inApp) return;
    const here = location.href;
    // 카카오톡 · 라인은 외부 브라우저로 바로 보낼 수 있음
    if (/KAKAOTALK/i.test(UA)) { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(here); return; }
    if (/Line\//i.test(UA) && !/openExternalBrowser=1/.test(here)) {
      location.href = here + (here.includes('?') ? '&' : '?') + 'openExternalBrowser=1'; return;
    }
    // 그 밖(인스타 · 페북 · 네이버): 위쪽에 안내 줄
    const bar = el('div', 'inapp');
    const msg = el('span', null, isAndroidUA() ? T.inappAndroid : T.inappIOS);
    bar.appendChild(msg);
    if (isAndroidUA()) {
      const b = el('button', 'inapp-btn', T.openChrome);
      b.onclick = () => {
        const u = new URL(here);
        location.href = `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(here)};end`;
      };
      bar.appendChild(b);
    }
    const x = el('button', 'inapp-x', '✕'); x.onclick = () => { bar.remove(); fit(); };
    bar.appendChild(x);
    document.querySelector('.editor').insertBefore(bar, document.querySelector('.stage'));
    requestAnimationFrame(fit);
  })();
  function isAndroidUA() { return /Android/i.test(UA); }
  /** 앱 안 브라우저용 저장: 그림을 크게 띄워서 길게 눌러 저장 */
  function showForLongPress(blob) {
    const url = URL.createObjectURL(blob);
    openSheet(T.longPress, (row, sh) => {
      row.remove();
      const im = el('img', 'lpimg'); im.src = url; im.alt = '';
      sh.appendChild(im);
      const ok = el('button', 'okbtn', T.ok); ok.onclick = () => closeSheet();
      sh.appendChild(ok);
    }, false, () => setTimeout(() => URL.revokeObjectURL(url), 1000));
  }

  // ---------- 기타 ----------
  let toastT;
  function toast(msg, ms) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms || 2200);
  }
  function hideToast() { clearTimeout(toastT); $('toast').classList.remove('show'); }
  window.addEventListener('beforeunload', (e) => { if (st.items.length) { e.preventDefault(); e.returnValue = T.leave; } });
  window.addEventListener('resize', fit);
  window.visualViewport && window.visualViewport.addEventListener('resize', fit);
  document.addEventListener('keydown', (e) => {
    const typing = /^(TEXTAREA|INPUT)$/.test(document.activeElement && document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); (e.shiftKey ? $('btnRedo') : $('btnUndo')).click(); }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && st.sel && document.activeElement === document.body) $('btnDel').click();
    else if (e.key === 'Escape') { if (sheetBack.classList.contains('open')) closeSheet(); else if (penItem) stopPen(false); else if (eraseItem) stopErase(false); else { st.sel = null; adjustItem = null; draw(); } }
  });

  // ---------- 쿠키 동의 (유럽 시간대 + 아직 안 골랐을 때만) ----------
  (function consentBanner() {
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* 무시 */ }
    let saved = null;
    try { saved = localStorage.getItem('deco_consent'); } catch (e) { /* 무시 */ }
    if (!/^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(tz) || saved === 'granted' || saved === 'denied') return;
    const bar = el('div', 'consent');
    bar.appendChild(el('span', null, T.consentMsg + ' '));
    const a = el('a', null, T.privacy);
    a.href = 'https://mwkang43.github.io/meemoticon_privacy/' + (LANG === 'ko' ? '' : '#english-version');   // 앱 동의 창과 같은 방침 페이지
    a.target = '_blank'; a.rel = 'noopener';
    bar.firstChild.appendChild(a);
    const pick = (v) => {
      try { localStorage.setItem('deco_consent', v); } catch (e) { /* 무시 */ }
      try { if (window.gtag) window.gtag('consent', 'update', { analytics_storage: v }); } catch (e) { /* 무시 */ }
      bar.remove();
    };
    const no = el('button', 'consent-no', T.consentNo); no.onclick = () => pick('denied');
    const ok = el('button', 'consent-ok', T.consentOk); ok.onclick = () => pick('granted');
    const btns = el('div', 'consent-btns'); btns.append(no, ok);
    bar.appendChild(btns);
    document.body.appendChild(bar);
  })();

  fit();
})();
