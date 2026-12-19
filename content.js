/* ─────────────────────────────────────────────
   연수 화면 내용 (이 파일만 고치면 화면이 바뀝니다)

   kind: 'why'    왜 웹 서약서인가 (head: 큰 제목, \n 다음 줄이 색 글씨 / before·after: [작은 제목, 큰 줄, 설명] / src, values)
         say      (step) 할 일 앞 설명·팁 칸: { files, filesTip, prompt, promptTip, extra, extraTip, points, check } 각각 { h 제목, b 줄 배열(**굵게**), chips }
         notes    발표자 노트(강사 화면에만): 문자열 배열, **굵게** 가능
         실습 장(step)은 강사가 "다음"을 누를 때마다 한 덩어리씩 나타납니다(설명 → 팁 → 본문)
         'make'   오늘 만들 것 (items: [{ t 이름, d 한 줄, imgs: [그림], rows: [[줄 이름, [그림…]]] }]. 그림은 img/ 폴더)
         'board'  알림판 (강사가 화면에서 바로 고치면 연수생 화면에 실시간으로 보입니다. 처음 내용은 BOARD)
         'gallery' 작품 게시판 (연수생이 깃헙 페이지 주소를 올리면 첫 화면 미리보기 카드로 보입니다)
         'map'    전체 흐름 (FLOW를 그대로 보여 줍니다)
         'outs'   차시별 산출물 (FLOW의 outs, FINALS)
         'cover'  차시 표지 (그 차시의 FLOW 단계가 보입니다)
         'hero'   크게 보여 주는 장 (scene: 'wall' 문장 벽 → 배지 / 'comic' 그림 한 장 → 4컷 / 'paper' 쌓이는 종이 → 주소 하나.
                  강사가 "다음"을 누를 때마다 한 장면씩. cap: 장면마다 한 줄, 첫 줄은 처음 모습)
         'talk'   설명 장 (points: 짧은 줄 목록)
         'tour'   웹 서약서 흐름 (stops: [{ t 이름, d 한 줄, img 또는 mock, by 만드는 단계, loop 가치마다 반복 }])
         'demo'   실제 예시를 페이지 안에서 눌러 보기 (src 주소, label 주소 칸 글)
         'guide'  따라 하기 장 (guide: [{ img 그림, t 한 줄(**굵게**) }]. 강사가 "다음"을 누를 때마다 한 장씩. 그림은 img/guide/)
                  실습 장(step)에도 guide를 넣으면 '이어서 따라 하기'가 그림으로 보입니다
         'help'   문제 해결 장 (HELP를 묶음별로 모두 보여 줍니다. 연수생은 언제든 열 수 있음)
         'step'   실습 장 (prompt: 복사할 프롬프트)
   where: 'Build' | '깃헙'  ('Build → 깃헙'처럼 이어 써도 됩니다). 12-14부터 모든 실습은 Build 대화창 하나에서 이어서 합니다
   files: ['e', 'm'] 처럼 FILES의 이름표를 적습니다.
   grp가 같은 자료(발췌본 초등·중등·고등)는 한 줄에 학교급 알약 단추로 묶어 보입니다
   filesHint: 내려받기 제목 옆에 붙는 짧은 안내
   ph: '분석' | '기획' | '제작' | '확산'  실습 장 위에 네 단계 띠로 보입니다 (PHASES)
   big: 제목 아래 크게 띄울 한 줄
   motions: true 면 움직임 예시(MOTIONS) 구경 칸(ask = 위쪽 요청 예시), '장id:상자번호' 면 골라서 그 상자의 내 요청 더하기로 넣는 칸(프롬프트 아래)
   styles: 그림체·스타일 예시 칸(stylesTitle, stylesFill 빈칸 글자, stylesNote, stylesSrc 출처 칸). stylesHow: true 면 그 칸의 팁 오른쪽에 캡처 단축키
   extra: 이어서 붙여 넣을 프롬프트. 하나면 글(extraTitle 제목, extraWait 기다리는 동안), 여러 개면 [{ t 제목, p 프롬프트, w 기다리는 동안 }]
   wait: 첫 프롬프트를 보낸 뒤 기다리는 동안 할 일 한 줄 (프롬프트 상자 아래 '⏳ 기다리는 동안'). 원칙: 바로 다음 장 준비, 순서를 앞지르지 않음
   say의 팁 칸에 kn: 2 처럼 번호를 주면 '핵심 노하우 ②' 칸이 됩니다. first: true 면 설명 칸보다 먼저 나옵니다
   know: '핵심 노하우' 칸 (금색, 가장 눈에 띔). 글 하나 또는 ['…', '…'] 여러 줄. **굵게** 쓸 수 있음
   refs: [{ t: '사이트 이름', u: 'https://…', d: '한 줄 설명' }] '참고 사이트' 칸 (실습·설명 장 아래쪽)
   캡처: shots/<단계 id>.png 를 넣으면 '잘 됐을 때 모습'에 보입니다
   ───────────────────────────────────────────── */

const COURSE = {
  title: 'AI·에듀테크 활용 약속 웹서약서 만들기',
  head: ['AI·에듀테크 활용 약속', '웹서약서 만들기'],   // 입장 화면에 두 줄로 크게
  sub: 'Google AI Studio로 기획부터 배포까지',
};

const FILES = {
  e: { grp: '가이드라인 발췌본', lv: '초등', name: '가이드라인 발췌본 (초등)', href: 'files/가이드라인_발췌본_초등.md' },
  m: { grp: '가이드라인 발췌본', lv: '중등', name: '가이드라인 발췌본 (중등)', href: 'files/가이드라인_발췌본_중등.md' },
  h: { grp: '가이드라인 발췌본', lv: '고등', name: '가이드라인 발췌본 (고등)', href: 'files/가이드라인_발췌본_고등.md' },
  src: { name: '가이드라인 원문', d: 'PDF · 84쪽', href: 'files/가이드라인_원문.pdf', view: true },   // view: 새 창에서 열기 + 내려받기
};

/* 한 가치 안의 순서. FLOW의 has는 그 차시가 끝났을 때 들어 있는 칸 번호(0부터) */
const GROW = ['만화', '핵심 가치 설명', '상황 미션', '약속 체크', '배지'];

/* 연수의 네 단계(연수 계획서). line: 한 줄, d: 해당 장 */
const PHASES = [
  { n: '분석', line: '원문에서 시작한다', d: 'AI·에듀테크 활용 가이드라인 분석' },
  { n: '기획', line: 'AI가 묻고, 내가 정한다', d: 'P1 – P3' },
  { n: '제작', line: '하나 만들고, 스킬로 다섯 개', d: 'P4 – P9' },
  { n: '확산', line: '주소 하나로 전교생에게', d: '깃헙 · 배포 · P10 – P11 · 산출물 공유' },
];

/* 전체 흐름: 첫 화면, 차시 표지, 왼쪽 목차가 모두 이 표를 씁니다 */
const FLOW = [
  { session: 1, title: '가이드라인에서 약속과 배지로', has: [1, 3, 4],
    result: '설명 → 약속 → 배지 → 다짐서가 동작합니다',
    stages: [
      { n: '①', ph: '분석', name: 'AI·에듀테크 활용 가이드라인 분석', min: '0–5', where: '', ids: ['a'], todo: '5대 핵심가치를 확인하고 내 학교급 발췌본을 받습니다' },
      { n: '②', ph: '기획', name: '기획과 첫 시안', min: '5–22', where: 'Build', ids: ['newapp', 'sys', 'p1', 'p2', 'look'], todo: 'AI의 질문에 답해 큰 틀을 정하고, 첫 시안과 배경 그림을 만듭니다' },
      { n: '③', ph: '기획', name: '약속 정하기', min: '22–30', where: 'Build', ids: ['p3'], todo: '발췌본에서 가치 설명과 약속 3개씩을 뽑아 다듬습니다' },
      { n: '④', ph: '제작', name: '배지 그리기', min: '30–40', where: 'Build', ids: ['p4'], todo: '칼선 있는 배지 시트를 그립니다' },
      { n: '⑤', ph: '제작', name: '약속·배지 넣고 스티커', min: '40–50', where: 'Build', ids: ['p5'], todo: '약속·교표·배지를 넣고 다짐서까지 가 본 뒤, 스티커 2종을 만듭니다' },
    ],
    outs: [
      ['내 학교급 발췌본', '분석'],
      ['화면 흐름표와 디자인 기준 5줄', 'P1'],
      ['첫 시안', 'P2'],
      ['가치별 설명과 약속 15개', 'P3'],
      ['칼선 있는 배지 시트 1장', 'P4'],
      ['약속·배지·다짐서가 담긴 첫 서약서', 'P5'],
      ['스티커 2종(인쇄)', 'P5'],
    ] },
  { session: 2, title: '클릭하는 서약서에서 이해하는 서약서로', has: [0, 1, 3, 4],
    result: '만화를 보고 나서 약속으로 넘어갑니다',
    stages: [
      { n: '⑥', ph: '제작', name: '4컷 만화 1편', min: '0–17', where: 'Build', ids: ['p6'], todo: '시나리오가 든 그림 프롬프트로 2×2 만화를 그립니다' },
      { n: '⑦', ph: '제작', name: '만화 넣기·목소리', min: '17–29', where: 'Build', ids: ['p7', 'tts'], todo: '첫 만화를 4컷으로 넣고 목소리를 입힙니다' },
      { n: '⑧', ph: '제작', name: '만화 스킬로 4편', min: '29–45', where: 'Build', ids: ['p8'], todo: '만화 1편을 스킬로 묶어 남은 4가치에 한 번에 씁니다' },
      { n: '⑨', ph: '확산', name: '깃헙에 연결해 두기', min: '45–50', where: '깃헙', ids: ['d'], todo: '만화를 만드는 동안 깃헙에 가입하고, 다 되면 저장소를 만들어 올려 둡니다' },
    ],
    outs: [
      ['첫 만화(2×2)와 컷별 대사', 'P6'],
      ['목소리가 나오는 첫 만화', 'P7 · T'],
      ['다섯 가치 만화', 'P8'],
      ['깃헙 저장소', '깃헙 연결'],
    ] },
  { session: 3, title: '미션을 넣고 세상에 내보내기', has: [0, 1, 2, 3, 4],
    result: '주소 하나로 누구나 열 수 있습니다',
    stages: [
      { n: '⑩', ph: '제작', name: '상황 미션', min: '0–24', where: 'Build', ids: ['p9a', 'p9b', 'p9c'], todo: '글로 계획 → 하나 먼저 완성 → 나머지 4개' },
      { n: '⑪', ph: '확산', name: '배포하고 스킬·자료 받기', min: '24–36', where: '깃헙 → Build', ids: ['dfin', 'dv', 'dn', 'p10'], todo: '다시 올려 Pages를 켜고(안 되면 버셀, 깃헙이 안 되면 ZIP으로), 과정을 스킬로 남겨 ZIP으로 받습니다' },
      { n: '⑫', ph: '확산', name: '사용자 편의성', min: '36–41', where: 'Build', ids: ['p11'], todo: '다짐서 예시를 달고 첫 화면 버튼을 정리합니다' },
      { n: '⑬', ph: '확산', name: '고친 뒤 다시 올리기', min: '41–45', where: '깃헙', ids: ['repush'], todo: '고친 앱을 같은 주소에 다시 올립니다' },
      { n: '⑭', ph: '확산', name: '산출물 공유하기', min: '45–50', where: '', ids: ['gallery'], todo: '배포 주소를 올리고 서로의 산출물을 둘러봅니다' },
    ],
    outs: [
      ['미션 계획표와 상황 미션 5개', 'P9'],
      ['미션까지 담긴 배포 주소', '배포 확인'],
      ['스킬 문서 3개(.md)', 'P10'],
      ['모아 받은 ZIP(스킬·그림·문서·프롬프트)', 'P10'],
      ['다짐서 예시와 첫 화면 정리', 'P11'],
    ] },
];

/* 연수가 끝나면 남는 것 */
const FINALS = [
  ['우리 학교 웹서약서', '주소 하나로 누구나 열 수 있습니다'],
  ['다짐서 예시와 스티커 2종', '디벗 부착용, 실천 점검용'],
  ['스킬 문서', '다른 자료·주제에도 다시 씁니다'],
];

/* 첫 장 알림판의 처음 내용. 연수 당일에는 강사 화면에서 "편집하기"로 고치면 됩니다
   head: 크게 보이는 한 줄 / cards: 칸 목록 (t 제목, b 내용)
   내용 쓰는 법: 줄 앞에 "- "를 쓰면 목록, **굵게**, 주소(https://…)는 저절로 링크와 복사 버튼이 붙습니다 */
/* 레퍼런스 모음(12-18 강사): 위쪽 '레퍼런스' 단추로 어느 장에서나 엶. g 묶음 / t 이름 / u 주소 / d 무엇을 찾기 좋은지 / j 가입 필요 */
const REFLIB = [
  { g: '웹·앱 화면', items: [
    { t: 'Mobbin', u: 'https://mobbin.com', d: '실제 앱·웹 화면을 흐름별로 모은 곳. 시작 화면, 버튼, 결과 화면을 나란히 비교하기 좋음', j: true },
    { t: 'Awwwards', u: 'https://www.awwwards.com', d: '상 받은 웹사이트 모음. 움직임과 화면 전환 아이디어' },
    { t: 'Land-book', u: 'https://land-book.com', d: '잘 만든 첫 화면(랜딩 페이지) 모음. 첫 화면 배치 참고' },
    { t: 'DBCut', u: 'https://www.dbcut.com', d: '국내 웹사이트 디자인 모음. 한글이 들어간 화면 참고', j: true },
    { t: 'GDWEB', u: 'https://www.gdweb.co.kr', d: '국내 웹디자인 모음. 기관·학교 누리집 참고' },
  ] },
  { g: '그림·일러스트·배지', items: [
    { t: 'Dribbble', u: 'https://dribbble.com', d: '디자이너들의 시안. 아이콘, 배지, 캐릭터, 앱 화면 한 장씩 보기 좋음' },
    { t: 'Behance', u: 'https://www.behance.net', d: '완성된 디자인 작업을 처음부터 끝까지. 캐릭터·브랜드를 통째로 참고' },
    { t: '핀터레스트', u: 'https://www.pinterest.com', d: '그림체·분위기 사진이 가장 많은 곳. 계속 보려면 가입', j: true },
    { t: '구글 이미지', u: 'https://www.google.com/search?udm=2&q=badge+illustration', d: '가입 없이 바로. 영어 검색어가 더 잘 나옴 (예: badge illustration)' },
  ] },
  { g: '부품·움직임', items: [
    { t: '21st.dev', u: 'https://21st.dev', d: 'UI 부품 모음. 부품마다 AI에게 줄 설명을 복사할 수 있음' },
    { t: 'Uiverse', u: 'https://uiverse.io', d: '버튼·카드·토글을 HTML·CSS로 무료. 움직이는 버튼 참고' },
  ] },
  { g: '색·글꼴', items: [
    { t: 'Coolors', u: 'https://coolors.co', d: '어울리는 색 조합 만들기. 마음에 드는 색 코드(#)를 AI에게 그대로' },
    { t: 'Adobe Color', u: 'https://color.adobe.com', d: '사진이나 그림에서 색 뽑기' },
    { t: '눈누', u: 'https://noonnu.cc', d: '상업용 무료 한글 글꼴 모음. 글꼴 이름을 AI에게 알려 주기' },
  ] },
];

const BOARD = {
  /* 맨 위 큰 띠 = 와이파이 (12-16 강사). 줄을 바꾸면 화면에서도 줄이 바뀜 */
  head: '와이파이 ((와이파이 이름))\n비밀번호 ((비밀번호))',
  cards: [
    { t: '크롬 열고 로그인', b: '**개인 구글 계정**(gmail)으로 로그인. 센에듀·학교 계정 말고\n엣지(Edge)가 아니라 **크롬(Chrome)**으로 엽니다' },
    { t: '연수 사이트 접속', b: 'https://design1219.vercel.app 입장 코드 **1219**' },
  ],
};

/* 막힐 때: 예상되는 오류와 해결. at에 적은 장의 아래쪽에도 미리 보이고, 맨 끝 '문제 해결' 장에 모두 모입니다
   g: 묶음 이름 / q: 증상 / a: 해결(줄 목록, **굵게**) / say: AI에게 그대로 보낼 말(복사 단추) / at: 미리 보여 줄 장 id
   캡처: shots/h-<k>.png 를 넣으면 그 칸에 보입니다 */
const HELP = [
  { k: 'edge', g: '접속·로그인', q: '연수 페이지나 AI Studio가 엣지(Edge)로 열려요', a: ['주소를 복사해 **크롬** 주소창에 붙여 넣습니다'], at: [] },
  { k: 'account', g: '접속·로그인', q: 'AI Studio가 안 열리거나 "사용할 수 없다"고 나와요', a: ['크롬 오른쪽 위 **프로필 동그라미**가 **개인 구글 계정**인지 확인합니다', '센에듀·학교 계정 창이면 닫고, 개인 계정 프로필 창에서 다시 엽니다'], at: ['setup', 'newapp'] },
  { k: 'sync', g: '접속·로그인', q: '강사 화면은 넘어갔는데 내 화면이 그대로예요', a: ['위쪽 노란 띠의 **지금 단계로 돌아가기**를 누릅니다', '그래도 안 되면 새로고침(F5) 후 입장 코드를 다시 넣습니다'], at: [] },

  { k: 'nocode', g: 'AI Studio 대화', q: '질문은 안 하고 바로 앱을 만들기 시작해요', a: ['멈춤(■)을 누르고 아래 말을 보냅니다'], say: '멈춰. 아직 코드는 만들지 말고, 나에게 질문부터 하나씩 해 줘.', at: ['p1'] },
  { k: 'attach', g: 'AI Studio 대화', q: '파일 첨부를 잊고 프롬프트를 보냈어요', a: ['**첨부(+)**로 파일을 올리고 아래 말을 보냅니다', 'AI Studio에서 그린 그림은 다시 첨부하지 않아도 됩니다'], say: '방금 첨부한 파일을 읽고 다시 해 줘.', at: ['p1', 'p5'] },
  { k: 'error', g: 'AI Studio 대화', q: '미리보기가 하얗거나 빨간 오류가 떠요', a: ['오류 옆에 **고치기 단추**가 보이면 누릅니다', '없으면 오류 문구를 복사해 아래 말과 함께 보냅니다'], say: '이 오류를 고쳐 줘. 다른 기능과 디자인은 그대로 둬.', at: ['p2', 'p5', 'p9b'] },
  { k: 'react', g: 'AI Studio 대화', q: 'index.html 안에 main.tsx가 있어요', a: ['React로 만들어진 앱이라, 이대로 배포하면 **하얀 화면**이 나옵니다', '앱이 작은 지금 아래 말을 보내 고칩니다. 왼쪽 목록에 App.tsx가 보이기만 하는 것은 괜찮습니다'], say: 'React와 빌드 없이 index.html만 열면 작동하게 바꿔 줘. index.html에서 /src/main.tsx를 불러오지 마. 화면과 기능은 그대로 둬.', at: ['look'] },
  { k: 'broke', g: 'AI Studio 대화', q: '하나를 고쳐 달라고 했더니 다른 곳이 바뀌었어요', a: ['대화에서 **바뀌기 전 단계로 되돌린** 뒤 다시 부탁합니다', '부탁할 때마다 끝에 아래 말을 붙입니다'], say: '다른 기능과 디자인은 그대로 둬.', at: ['p5', 'p9c'] },
  { k: 'stop', g: 'AI Studio 대화', q: '답이 중간에 멈추거나 "사용량"·"잠시 후" 안내가 떠요', a: ['1~2분 기다린 뒤 아래 말을 보냅니다', '그래도 막히면 모델 목록에서 **Gemini Flash Latest**로 바꿔 한 번 더, 그래도 막히면 **Gemini 3.5 Flash Lite**로 바꿉니다', '**Paid**가 붙은 모델, 결제·업그레이드는 누르지 않습니다', '계속 안 되면 **손을 들어** 강사에게 알려 주세요'], say: '이어서 계속해 줘.', at: [] },

  { k: 'badge', g: '그림', q: '배지에 글자가 들어가거나 5개가 아니에요', a: ['아래 말을 보내 다시 그립니다'], say: '글자와 숫자 없이, 배지 5개를 같은 크기로 가로 한 줄에 다시 그려 줘.', at: ['p4'] },
  { k: 'swap', g: '그림', q: '배지 그림이 다른 가치 자리에 들어갔어요', a: ['그림 이름과 가치를 짚어서 말합니다'], say: '〔자물쇠〕 그림을 안전성 배지로 바꿔 줘.', at: ['p5'] },
  { k: 'hero', g: '그림', q: '만화 4칸의 주인공이 서로 달라요', a: ['주인공 외모 한 줄을 **칸마다** 넣어 다시 그립니다'], say: '4칸 모두 같은 주인공이 나오게, 주인공 외모를 칸마다 적어서 다시 그려 줘.', at: ['p6', 'p8'] },
  { k: 'ttsblock', g: '그림', q: '목소리를 만들 때 결제·Upgrade 안내나 403 오류가 떠요', a: ['**결제는 누르지 않습니다**', '안내에 휴대폰 **QR 인증**이 있으면 해 보고 다시 보냅니다', '그래도 안 되면 목소리는 건너뜁니다. 만화는 소리 없이 6초마다 넘어가고, 서약서는 그대로 완성됩니다'], at: ['tts', 'p8'] },
  { k: 'sound', g: '그림', q: '디벗(아이패드)에서 만화 소리가 안 나요', a: ['화면을 한 번 누른 뒤 만화를 처음부터 다시 엽니다. 태블릿은 첫 터치 전에는 소리를 내지 않습니다', '기기 옆 무음 스위치와 음량도 확인합니다'], at: ['tts'] },

  { k: 'auth', g: '깃헙·배포', q: '깃헙 로그인 창에 다른 계정이 떠요', a: ['AI Studio와 **같은 개인 구글 계정**으로 로그인합니다: Continue with Google → **다른 계정 사용** → 개인 구글 계정', '센에듀·학교 계정은 깃헙에서 막히는 경우가 많습니다'], at: ['d'] },
  { k: 'private', g: '깃헙·배포', q: 'Pages에 Upgrade가 보이고 main을 고를 수 없어요', a: ['저장소가 **비공개(Private)**라서 그렇습니다', '깃헙 저장소 Settings → General 맨 아래 **Change visibility** → **Public**으로 바꾼 뒤 다시 Pages'], at: ['d', 'dfin'] },
  { k: '404', g: '깃헙·배포', q: '주소를 열면 404(페이지 없음)가 나와요', a: ['깃헙 저장소 첫 화면에 **index.html**이 있는지 봅니다. 없으면 AI Studio에서 **Push changes to GitHub**', 'Settings → Pages에서 브랜치 **main**, 폴더 **/ (root)** 인지 확인하고 Save', '1~2분 기다린 뒤 새로고침합니다'], at: ['d', 'dfin'] },
  { k: 'path', g: '깃헙·배포', q: '주소는 열리는데 화면이 하얗거나 그림·소리가 안 나와요', a: ['그림·소리를 새로 넣었으면 AI Studio에서 **Push changes to GitHub**로 다시 올립니다', '화면 전체가 하얗다면 **다음 장, 버셀로 배포하기**'], at: ['dfin'] },
  { k: 'repo', g: '깃헙·배포', q: 'Create new repository를 눌렀는데 다른 화면이나 오류가 떠요', a: ['**설명(description) 칸**이 비어 있으면 아무 말이나 적고 다시 누릅니다', '창을 닫고 깃헙 아이콘을 다시 눌러 한 번 더 해 봅니다', '그래도 안 되면 그 화면을 그대로 두고 **손을 들어** 주세요'], at: ['d', 'dfin'] },
  { k: 'push', g: '깃헙·배포', q: '고쳤는데 배포 주소에서는 그대로예요', a: ['AI Studio **깃헙 아이콘** → **Push changes to GitHub**', '1~2분 뒤 같은 주소에서 **강력 새로고침**(Ctrl/⌘ + Shift + R)'], at: ['repush'] },
  { k: 'vlist', g: '버셀', q: '버셀에 내 저장소가 안 보여요', a: ['목록 아래 **Adjust GitHub App Permissions** → **All repositories** → **Save**', '버셀에 이은 깃헙 계정이 **저장소를 만든 계정**과 같은지 확인합니다'], at: ['dv'] },
  { k: 'v404', g: '버셀', q: '버셀 주소에 404: NOT_FOUND가 떠요', a: ['아래 말을 AI Studio 대화창에 보내고 **Push changes to GitHub**', '버셀이 저절로 다시 올립니다. 1~2분 뒤 새로고침합니다'], say: '버셀 주소에서 404가 나. 화면과 기능은 그대로 두고, 저장소 맨 위 폴더에 vercel.json을 만들어 줘. framework는 null, buildCommand와 installCommand는 "", outputDirectory는 "." 으로. public 폴더가 있어도 맨 위 index.html이 열려야 해.', at: ['dv'] },
  { k: 'vlogin', g: '버셀', q: '다른 사람이 열면 버셀 로그인 화면이 나와요', a: ['긴 주소를 보낸 것입니다. 프로젝트 화면 **Domains**에 있는 **짧은 주소**를 보냅니다'], at: ['dv'] },
  { k: 'nlogin', g: '네틀리파이', q: '다른 사람이 열면 네틀리파이 로그인·권한 화면이 나와요', a: ['아직 **비공개**입니다. 네틀리파이에서 내 프로젝트를 열고 **Make public**', '단추가 안 보이면 Project configuration → General → Visitor access → **Project visibility**를 **Public**으로'], at: ['dn'] },
  { k: 'nnew', g: '네틀리파이', q: '다시 올렸더니 네틀리파이 주소가 바뀌었어요', a: ['drop 화면에 올려서 **새 프로젝트**가 생긴 것입니다', 'https://app.netlify.com 에서 **전에 올린 프로젝트**를 열고, 그 안에 ZIP을 다시 올립니다. 처음 주소가 새 내용으로 바뀝니다'], at: ['dn', 'repush'] },
  { k: 'n404', g: '네틀리파이', q: '네틀리파이 주소에 Page not found가 떠요', a: ['ZIP 압축을 풀고 **index.html이 바로 보이는 폴더**를 찾습니다', '그 폴더째로 네틀리파이에 다시 끌어다 놓습니다'], at: ['dn'] },
];

/* 움직임 예시. 쉬는 시간 장(`mv`)에서는 구경 + 요청 한 줄 복사만, P9-3에서는 골라서 P11 프롬프트에 넣기(12-16 강사).
   k는 index.html의 .mv-k 움직임, p는 요청 한 줄, later는 1차시 뒤에는 아직 화면이 없는 것(만화·미션).
   다른 강사 자료의 모양(검은 바탕·형광 연두 카드)은 따라 하지 않음 */
const MOTIONS = [
  { k: 'pop', en: 'Pop-in', ko: '튀어나오기', use: '만화 말풍선', p: '말풍선은 Pop-in(튀어나오기)으로 톡 나오게 해 줘', later: true },
  { k: 'stagger', en: 'Stagger', ko: '차례로 나오기', use: '약속 3개', p: '약속 3개는 Stagger(차례로 나오기)로 하나씩 나타나게 해 줘' },
  { k: 'type', en: 'Typewriter', ko: '한 글자씩', use: '만화 대사', p: '대사는 Typewriter(한 글자씩) 효과로 나오게 해 줘', later: true },
  { k: 'count', en: 'Count-up', ko: '숫자 올라가기', use: '모은 배지 수', p: '모은 배지 수는 Count-up(숫자 올라가기)으로 바뀌게 해 줘' },
  { k: 'fill', en: 'Liquid fill', ko: '차오르기', use: '배지 색', p: '약속을 하나 체크할 때마다 흑백 배지에 색이 Liquid fill(아래에서 위로 물이 차오르듯)로 3분의 1씩 차오르게 해 줘' },
  { k: 'burst', en: 'Burst', ko: '터지듯 퍼지기', use: '배지 받는 순간', p: '배지를 받을 때 Burst(터지듯 퍼지기) 효과를 넣어 줘' },
  { k: 'shake', en: 'Shake', ko: '도리도리 흔들기', use: '미션 틀렸을 때', p: '미션에서 틀리면 Shake(좌우로 흔들기)로 알려 줘', later: true },
  { k: 'flip', en: 'Flip', ko: '뒤집기', use: '배지 공개', p: '배지는 Flip(카드 뒤집기)으로 공개되게 해 줘' },
  { k: 'draw', en: 'Line draw', ko: '선 그리기', use: '다짐서 서명', p: '다짐서 서명 줄은 Line draw(선 그리기)로 그려지게 해 줘' },
  { k: 'confetti', en: 'Confetti', ko: '꽃가루', use: '다짐서 완성', p: '다짐서를 완성하면 Confetti(꽃가루)가 내리게 해 줘' },
  { k: 'squash', en: 'Squash', ko: '말랑하게 통통', use: '누르는 단추', p: '단추를 누르면 Squash(말랑하게 눌렸다 튀기)로 반응하게 해 줘' },
  { k: 'slide', en: 'Slide', ko: '밀어 넘기기', use: '4컷 넘기기', p: '만화 칸은 Slide(옆으로 밀어 넘기기)로 넘어가게 해 줘', later: true },
  { k: 'pulse', en: 'Pulse', ko: '두근두근 빛나기', use: '다음 단추 안내', p: '눌러야 할 단추는 Pulse(두근두근 빛나기)로 눈에 띄게 해 줘' },
];

const STEPS = [
  { id: 'ready', session: 0, kind: 'board', title: '연수 시작 전에' },

  /* 발표 첫 장(12-16 강사 요청): 종이 서약서가 쏟아져 쌓이고, 말 한마디를 보내면 웹 화면으로 바뀜. 마지막 장 'thanks'와 짝 */
  { id: 'title', session: 0, kind: 'hero', scene: 'open', title: '여는 화면',
    from: '걷고, 묶고,\n쌓아 두던 종이 서약서',   // 종이가 쌓일 때 먼저 나오고, 보내기를 누르면 제목으로 바뀜
    hook: '코드는 AI가, 약속은 우리가',
    head: 'AI·에듀테크 활용 약속\n웹서약서 만들기',
    type: '우리 학교 약속을 웹으로 만들어 줘',
    notes: ['종이 서약서가 **다 쌓이고 웹 화면으로 바뀔 때까지** 말없이 기다리기(약 6초). 그다음 인사와 소개', '"작년에 받은 서약서, 지금 어디 있을까요?"', '"오늘은 이렇게 **말로** 만듭니다. 코드는 AI가 쓰고, 무엇을 약속할지는 우리가 정합니다"', '마지막 장에서 이 한마디가 **주소 하나**로 바뀌어 있음'] },

  /* 12-18 강사: 2차 강의부터 AI Studio와 깃헙 모두 개인 구글 계정 하나로(목소리가 막히는 센에듀 계정이 있었음). 옛 senedu 안내는 커밋 a3ec2c0 */
  { id: 'setup', session: 0, kind: 'guide', title: '크롬에 개인 구글 계정 넣기', pg0: '계정 넣기',
    big: '오늘은 개인 구글 계정 하나로',
    lead: '크롬이 이미 개인 구글 계정으로 로그인되어 있으면 건너뜁니다. 센에듀·학교 계정은 쓰지 않습니다.',
    guide: [
      { img: 'img/guide/c1.webp', t: '크롬 오른쪽 위 **프로필 동그라미** → **Chrome 프로필 추가**' },
      { img: 'img/guide/c2.webp', t: '**로그인**' },
      { img: 'img/guide/c3p.webp', t: '**개인 구글 계정**(gmail)을 넣고 **다음**' },
      { t: '비밀번호를 넣고 **다음**' },
      { pg: '마무리', img: 'img/guide/c5.webp', t: '내 계정이 맞으면 **계속**' },
      { img: 'img/guide/c6.webp', t: '크롬 오른쪽 위 ⋮ → 설정 → **기본 브라우저** → 기본으로 설정' },
    ],
    notes: ['**AI Studio도 깃헙도 개인 구글 계정 하나로.** 1차 강의 때 센에듀 계정은 목소리가 막히거나 깃헙 로그인이 안 되는 분이 있었음', '개인 계정 창에서 연수 페이지와 AI Studio를 엶. 학교 계정 창은 닫아도 됨', '학교 노트북은 엣지가 기본인 경우가 많음 → 기본 브라우저를 크롬으로', '개인 구글 계정 **비밀번호**를 기억하는지 먼저 확인'] },

  /* ═════════════ 시작 ═════════════ */
  { id: 'why', session: 0, kind: 'why', title: '왜 웹 서약서인가',
    head: '쌓아 두는 서약서에서\n경험하는 서약서로',
    before: ['지금까지', '걷고, 묶고, 쌓아 두던 종이', '학기마다 서명만 받고 다시 펴 보지 않았습니다'],
    after: ['오늘부터', '읽고, 해 보고, 다짐하는 웹', '학생이 상황을 겪어 보고 스스로 약속합니다'],
    srcLead: '약속은 여기서 나옵니다',
    src: '서울특별시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인」 5대 핵심 가치',
    values: ['주도성', '합목적성', '포용성', '안전성', '투명성'] },

  { id: 'tour', session: 0, kind: 'demo', title: '예시로 보는 오늘의 흐름',   // 12-15: 흐름 그림 장(stops) 대신 실제 예시(강사 요청). 옛 흐름 그림은 kind 'tour'로 되살릴 수 있음
    big: '읽고 → 해 보고 → 다짐하고',
    src: 'https://jinny142857.github.io/web_pledge/', label: '초등 예시 · AI·에듀테크 활용 약속',   // 12-15 강사 라이브 예시(깃헙 페이지스, 페이지 안에 띄우기 허용)
    notes: [
      '강사 초등 예시 서약서를 **직접 눌러** 보여 주기. 오늘 만드는 것이 이 흐름 전체',
      '보여 줄 순서: 시작 화면 → 가치 하나(만화 → 설명 → 미션 → 약속 → 배지) → 배지 5개 → 다짐서(이름·서명 → 그림 저장)',
      '가운데(만화 → 미션 → 약속 → 배지)가 가치 5개마다 반복',
      '기획(P1)에서 정하는 것 = 이 흐름의 **모양**: 콘셉트, 배지 연출, 다짐서 모양, 색',
      '1차시 끝에는 약속 → 배지 → 다짐서만 있고, 2차시에 만화, 3차시에 미션이 붙음',
      '화면이 작으면 위쪽 "새 창 ↗". 처음 상태로 돌리려면 "↻ 처음부터"',
    ] },

  { id: 'make', session: 0, kind: 'make', title: '오늘 만들 것',
    head: '오늘 내 손에 남는 세 가지',
    lead: '초등 예시입니다. 각자 우리 학교에 맞게 만듭니다.',
    items: [
      { t: '웹 서약서', d: '주소 하나로 열고, 배지 5개를 모으면 다짐서가 나옵니다', imgs: ['img/sh_e0.webp', 'img/cert_e.webp'] },
      { t: '핵심가치 4컷 만화', d: '가치마다 "아차!" 하는 장면을 4컷으로 보여 줍니다', imgs: ['img/comic4_e.webp'] },
      { t: '스티커 2종', d: '서약서 밖, 교실에서도 약속을 이어 갑니다', rows: [
        ['디벗 부착용 · 교표, 학년·반·이름 칸, 핵심가치 배지', ['img/strip_e.webp']],
        ['실천 스티커 · 약속을 지킬 때마다 하나씩', ['img/stk_e0.webp', 'img/stk_e1.webp', 'img/stk_e2.webp', 'img/stk_e3.webp', 'img/stk_e4.webp']],
      ] },
    ] },

  { id: 'map', session: 0, kind: 'map', title: '오늘 연수 한눈에 보기',
    lead: '50분씩 세 번. 클릭만 하는 서약서를 이해하고 다짐하는 서약서로 키웁니다.' },

  /* ═════════════ 1차시 ═════════════ */
  { id: 's1', session: 1, kind: 'cover', title: '1차시', lead: '가이드라인에서 약속과 배지로' },

  { id: 'a', session: 1, kind: 'step', ph: '분석', title: 'AI·에듀테크 활용 가이드라인 분석하기',
    tabs: ['가이드라인 원문', '내 학교급 발췌본'],   // 12-18 강사: 원문 표지 → 열기·내려받기 → 84→5, 다음 쪽에 노하우 ① → 발췌본 설명 → 내려받기
    intro: { t: '가이드라인 원문 살펴보기', img: 'img/guide/gl0.webp', alt: 'AI·에듀테크 공교육 도입 및 활용 가이드라인 표지', files: ['src'],
      d: '서울특별시교육청 「**AI·에듀테크 공교육 도입 및 활용 가이드라인**」 v1.0', viz: 'p84' },   // viz: 84쪽 → 핵심 가치 5개 그림
    files: ['e', 'm', 'h'], filesT: '발췌본 내려받기', filesHint: '내 학교급 하나만',
    say: {
      files: { h: 'AI·에듀테크 활용 가이드라인 발췌본',
        b: ['교육청 **AI·에듀테크 활용 가이드라인**의 **5대 핵심 가치** + 학교급별 **스스로 확인하기**', 'AI가 약속을 **지어내지 않고** 원문을 근거로 쓰게'],
        chips: ['주도성', '합목적성', '포용성', '안전성', '투명성'] },
      filesTip: { kn: 1, first: true, h: 'PDF 말고 **MD**',
        b: ['**MD** = 꾸밈 없이 글과 구조만 있는 파일. AI가 가장 정확히 읽습니다', '**MarkItDown**: PDF·워드·PPT를 MD로 바꿔 주는 무료 도구'] },
    },
    notes: [
      '연수 흐름: [자료]를 **분석 → 기획 → 제작 → 확산**. 오늘의 [자료] = 가이드라인',
      '가이드라인: 서울시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인」(v1.0). 학교에서 AI·에듀테크를 쓸 때의 기준',
      '가치 하나가 서약서의 **영역 하나, 배지 하나**가 됨',
      '**스스로 확인하기** = 학생이 쓰기 전·중·후에 스스로 점검하는 문장 → 우리 약속의 출처',
      '발췌본은 원문을 **요약·수정 없이** 옮긴 것. 공통 15쪽, 초 40~41 · 중 47~48 · 고 54~55',
      '학교급마다 내용이 달라 **내 학교급 하나만**',
      '원문 PDF(84쪽)는 **읽어 보는 용**. AI Studio에는 발췌본을 첨부. PDF 쪽수와 인쇄된 쪽수가 같아 초등은 40쪽으로 가면 발췌본의 원래 모습이 보임',
      'MD(마크다운, .md): 제목·목록·표만 남긴 글 파일. 메모장으로도 열림',
      '왜 PDF가 아닌가: PDF는 인쇄용이라 쪽 번호·단·머리말이 섞여 AI가 표나 순서를 틀리기 쉬움. MD는 정확하고 가벼움',
      'MarkItDown: 마이크로소프트가 공개한 무료 도구. 명령어로 설치해 쓰므로 오늘은 소개만(아래 참고 사이트)',
    ],
    refs: [{ t: 'MarkItDown', u: 'https://github.com/microsoft/markitdown', d: 'PDF·워드·PPT를 MD로 바꿔 주는 도구 (마이크로소프트)' }] },

  { id: 'newapp', session: 1, kind: 'guide', ph: '기획', title: 'AI Studio에서 새 앱 열기', pg0: '처음 들어가면',
    big: '여기가 오늘의 작업실',
    link: 'https://aistudio.google.com', linkTip: '**오른쪽 클릭** → **분할 뷰에서 링크 열기** = 연수 페이지와 나란히',
    guide: [
      { img: 'img/guide/ob1.webp', t: '처음 들어가면 **시작하기**' },
      { img: 'img/guide/ob2.webp', t: '방문 목적은 **건너뛰기**' },
      { img: 'img/guide/ob3.webp', t: '첫 칸(만 18세 이상)에 체크하고 **계속**. 아래 칸은 비워 둬도 됩니다' },
      { pg: '새 앱 열기', img: 'img/guide/a2.webp', t: '왼쪽 메뉴에서 **New app**' },
      { pg: '화면 살펴보기', img: 'img/guide/a3.webp', t: '이 칸에 프롬프트를 붙여 넣습니다. 파일 첨부는 왼쪽 아래 **+**' },
      { img: 'img/guide/a4.webp', t: '앱이 만들어지면 왼쪽은 **대화창**, 오른쪽은 **미리보기**' },
    ],
    notes: ['개인 구글 계정 창인지 먼저 확인(오른쪽 위 프로필)', '처음 들어가는 세 화면(시작하기 · 건너뛰기 · 체크 후 계속)은 **처음 한 번만**. 이미 써 본 계정이면 바로 New app. 쿠키 알림이 뜨면 **나중에**', '오늘의 모든 프롬프트는 이 **대화창 하나**에 이어서 넣음', '창을 닫았으면 왼쪽 메뉴 **My apps**에서 다시 열기'] },

  /* 12-17 강사: React로 바뀌어 하얀 화면이 나는 것을 막고 토큰을 아끼려고, 계속 적용되는 칸(System Instructions)에 규칙을 고정 */
  { id: 'sys', session: 1, kind: 'step', ph: '기획', no: 'P0', title: 'AI에게 고정 규칙 정해 주기', where: 'Build',
    pages: [[0, 1]],   // 12-18: 복사와 붙여 넣기가 한 쪽에(따라 하기가 '위 글'을 가리킴)
    big: '처음 한 번, 끝까지 적용',
    say: { prompt: { h: '대화창이 아니라 **설정(⚙)의 고정 규칙 칸**에', b: ['AI Studio에서 **자주 생기는 오류를 막고**, 오늘 과정 **내내 적용**되는 규칙입니다. 고칠 곳 없이 그대로'] } },
    notes: ['**보여 줄 순서**(연수생 화면에는 따라 하기가 없음): New app 화면 오른쪽 위 **⚙** → Advanced settings → System instructions의 **Custom instructions** → 붙여 넣기 → 저장 → 닫기. 모델·Framework는 그대로', 'System Instructions = AI가 **매번 먼저 읽는 규칙**. 프롬프트마다 다시 말하지 않아도 됨', '**왜 React를 막나**: AI Studio는 보통 React로 만듦. 그대로 깃헙 페이지스에 올리면 하얀 화면', '**왜 토큰이 아껴지나**: 설명을 짧게 하고, 부탁하지 않은 그림을 안 그리고, 바뀐 곳만 고치게 함', '모두 넣었는지 확인하고 P1로. 대화창에 잘못 붙였으면 멈춤(■)을 누르고 다시', '물으면 → **Next.js는 안 되나요?**: Next.js도 빌드(조리)가 꼭 필요해서 깃헙 페이지스에 그대로 올리면 안 열림. 처음 값(React) 그대로 두고 규칙으로 막는 편이 안전', '물으면 → **가벼운 모델(Flash-Lite)로 시작하면?**: 실수가 늘면 고치느라 더 씀. 기본 모델로 시작하고, 막혔을 때만 바꿔 보기', '나중에 앱을 닫았다 다시 열었으면 이 칸이 그대로인지 한 번 보기'],
    pt: '오늘 내내 적용할 고정 규칙', promptTitle: '복사해서 ⚙ 설정의 Custom instructions 칸에 붙여 넣기',
    prompt: `이 앱을 만드는 동안 어떤 부탁을 받아도 아래를 지켜 줘.

[만드는 방식] 깃헙 페이지스에 그대로 올리는 앱이야
- HTML, CSS, JavaScript 파일만 써. React, TypeScript(.tsx, .ts), 빌드가 필요한 방식은 쓰지 마
- index.html만 열면 바로 작동하게. index.html에서 /src/main.tsx를 불러오지 마
- 그림과 음성 경로는 맨 앞에 / 없이 상대 경로로
- 앱 안에서 AI를 불러 쓰는 기능, API 키나 서버가 필요한 기능은 넣지 마

[고칠 때]
- 부탁한 것만 고쳐. 다른 기능과 디자인은 그대로 둬
- 파일을 통째로 다시 쓰지 말고 바뀌는 부분만 고쳐
- 그림과 음성은 부탁할 때만 만들어. 이미 만든 것은 다시 만들지 마

[대답할 때]
- 한국어로. 고친 뒤 설명은 세 줄 안으로, 코드는 대화창에 보여 주지 마
- 내가 질문, 글, 목록을 부탁했을 때는 줄이지 말고 빠짐없이

[늘 지킬 것]
- 이름, 서명, 진행 상황은 어디에도 저장하거나 보내지 마
- 생성형 AI로 만든 그림·목소리 바로 아래에는 작은 회색 글씨로 '생성형 AI로 제작' 표시`,
    guideSolo: true,   // 12-18 강사: 강사가 옆에서 직접 보여 주므로 따라 하기는 '전체 자료 보기'에서만. 그림은 강사 캡처(shots, 12-18)
    guide: [
      { pg: '설정에 붙여 넣기', img: 'img/guide/sy1.webp', t: 'New app 화면 오른쪽 위 **⚙(Settings)**' },
      { img: 'img/guide/sy2.webp', t: '**System instructions**의 **Custom instructions** 누르기' },
      { t: '위 글을 붙여 넣고 저장합니다. 모델과 **Framework**는 그대로 둡니다' },
      { t: '설정을 닫고 **대화창**으로. 이제부터 모든 프롬프트는 대화창에' },
    ] },

  { id: 'p1', session: 1, kind: 'step', ph: '기획', no: 'P1', title: '웹 서약서 기획하기', where: 'Build',
    tabs: ['디자인 스타일', '기획 인터뷰'],   // 12-18 쪽 단추 이름
    big: 'AI가 묻고, 내가 정한다',
    /* 웹 서약서 디자인 스타일 칸(12-15, 결과 편차가 커서). 그림은 모두 코드로 그린 서약서 화면(_ref/web_draw/*.html → img/ref/w-*.webp) */
    stylesTitle: '웹 서약서 디자인 스타일 고르기',
    stylesPick: '이 스타일로',
    stylesNote: '예시 그림은 모두 이 연수를 위해 새로 그린 것입니다',
    stylesFill: '클레이모피즘(Claymorphism): 말랑한 점토 같은 입체, 두툼한 둥근 모서리, 파스텔 색',
    stylesLens: true,   // 이름 옆 돋보기 = 구글 이미지 검색(첫 검색어). 12-18 강사: 가입 없이 열리게
    stylesHow: true,
    styles: [
      { img: 'img/ref/w-clay.webp', en: 'Claymorphism', ko: '클레이모피즘', kw: ['말랑한 점토 입체', '두툼한 둥근 모서리', '파스텔 색'], q: ['claymorphism ui', 'claymorphism app design'],
        p: '클레이모피즘(Claymorphism): 말랑한 점토 같은 입체, 두툼한 둥근 모서리, 파스텔 색' },
      { img: 'img/ref/w-glass.webp', en: 'Glassmorphism', ko: '글래스모피즘', kw: ['반투명 유리 카드', '뒤 배경이 흐리게 비침', '얇게 빛나는 테두리'], q: ['glassmorphism ui', 'frosted glass app design'],
        p: '글래스모피즘(Glassmorphism): 반투명 유리 카드, 뒤 배경이 흐리게 비침, 얇게 빛나는 테두리, 화려한 배경색' },
      { img: 'img/ref/w-brutal.webp', en: 'Neo-brutalism', ko: '네오 브루탈리즘', kw: ['굵은 검은 테두리', '어긋난 진한 그림자', '쨍한 원색'], q: ['neubrutalism ui', 'neo brutalism web design'],
        p: '네오 브루탈리즘(Neo-brutalism): 굵은 검은 테두리, 어긋난 진한 그림자, 쨍한 원색 덩어리, 흐림 효과 없음' },
      { img: 'img/ref/w-neu.webp', en: 'Neumorphism', ko: '뉴모피즘', kw: ['바탕과 같은 색', '튀어나오고 눌린 버튼', '부드러운 그림자 두 겹'], q: ['neumorphism ui', 'soft ui design'],
        p: '뉴모피즘(Neumorphism): 바탕과 같은 색, 튀어나오고 눌린 듯한 버튼, 부드러운 그림자 두 겹' },
      { img: 'img/ref/w-swiss.webp', en: 'Swiss Style', ko: '스위스 스타일', kw: ['반듯한 격자', '아주 큰 글씨', '넓은 여백, 두세 가지 색'], q: ['swiss style web design', 'international typographic style poster'],
        p: '스위스 스타일(Swiss Style): 반듯한 격자, 아주 큰 글씨, 넓은 여백, 두세 가지 색, 장식 없음' },
      { img: 'img/ref/w-bento.webp', en: 'Bento Grid', ko: '벤토 그리드', kw: ['도시락처럼 나눈 칸', '크기가 다른 네모 카드', '칸마다 다른 색'], q: ['bento grid ui', 'bento box layout web design'],
        p: '벤토 그리드(Bento grid): 도시락처럼 나눈 칸, 크기가 다른 둥근 네모 카드, 칸마다 다른 색' },
      { img: 'img/ref/w-paper.webp', en: 'Paper Craft', ko: '페이퍼 크래프트', kw: ['종이 오린 질감', '마스킹 테이프', '손글씨'], q: ['paper craft game ui', 'scrapbook ui design'],
        p: '페이퍼 크래프트(Paper craft): 종이를 오려 붙인 질감, 마스킹 테이프, 손글씨 글꼴, 줄 공책 바탕' },
      { img: 'img/ref/w-y2k.webp', en: 'Y2K Retro', ko: 'Y2K 레트로', kw: ['옛 컴퓨터 창', '픽셀 글씨', '쨍한 파스텔'], q: ['y2k retro window ui', 'retro computer interface pastel'],
        p: 'Y2K 레트로(Y2K retro): 옛 컴퓨터 창 모양, 픽셀 글씨, 굵은 테두리, 쨍한 파스텔 색' },
      { img: 'img/ref/w-skeuo.webp', en: 'Skeuomorphism', ko: '스큐어모피즘', kw: ['진짜 물건 같은 재질', '가죽·나무·종이·금속', '빛과 그림자'], q: ['skeuomorphism ui', 'skeuomorphic app design'],
        p: '스큐어모피즘(Skeuomorphism): 진짜 물건 같은 재질(가죽 표지, 나무 결, 종이, 금속 도장), 빛과 그림자로 만든 입체감' },
    ],
    say: {
      stylesTip: { kn: 2, first: true, h: '**레퍼런스**부터 찾는다', b: ['"예쁘게", "귀엽게"는 AI도 모릅니다. **스타일 이름**과 **닮고 싶은 화면 한 장**을 먼저 보여 줍니다'] },
      prompt: { h: '웹 서약서의 큰 틀을 정합니다', b: ['발췌본을 **첨부(+)**하고 붙여 넣기 → 질문에 답하면 **화면 흐름표 + 디자인 기준**이 나옵니다'] },
      promptTip: { kn: 3, first: true, h: 'AI와 인터뷰해서 **기준 문서** 만들기', b: ['"하나씩 물어봐 줘" → 답이 모여 **기준 문서**가 됩니다. 이후 모든 작업은 이 문서를 따릅니다'] },
    },
    notes: [
      '이 프롬프트 = 웹 서약서의 **큰 틀**(어떤 화면이 어떤 순서로, 어떤 분위기로)을 정하는 것',
      '**AI Studio 채팅창 하나**에서 진행. P2는 같은 창에 이어서 붙임',
      '바로 만들면 AI가 화면을 마음대로 정함 → 흐름표·디자인 기준부터',
      '노하우 ②(12-18 기획으로 당김, 레퍼런스가 처음 나오는 곳): 스타일 이름으로 범위를 좁히고, 마음에 드는 화면은 캡처해 함께 첨부. 배지·만화에서 "노하우 ② 다시"',
      '노하우 ③: 내가 다 쓰면 빠뜨림. 프롬프트엔 **흐름**만, 나머지는 AI가 질문. 답이 모여 나온 **화면 흐름표 + 디자인 기준 = 기준 문서**. 개발자들은 **PRD**(제품 요구사항 문서)라고 부름. 아티팩트 → Documents에 남고, 뒤의 모든 프롬프트가 이것을 따름',
      '**파일 첨부(+)를 먼저**, 그다음 프롬프트 붙여 넣기',
      '디자인 스타일 카드에서 고르고 **"이 스타일로"** → 프롬프트 초록 칸. 연수생마다 결과가 너무 달라서 스타일 이름으로 범위를 좁힘. 캡처한 화면을 함께 첨부해도 됨',
      '다짐서에는 **약속 15개 전부**가 기본(프롬프트에 적어 둠)',
      '질문은 5개: **기기**, 콘셉트, 배지 연출, 다짐서 모양, 색·글꼴. 학교급은 첫 줄 칸에',
      '1번 **기기**: 정한 화면 방향과 비율에 맞춰 배경 그림(P2) 크기가 정해짐. 섞여 있으면 가장 많이 쓰는 기기 하나',
      '2번 콘셉트가 재미의 핵심. **학생들이 요즘 좋아하는 것**을 한마디 해 줘야 사람마다 다른 콘셉트가 나옴. 여권·탐험 지도·우주 탐사대를 하고 싶으면 그렇게 답하면 됨',
      '막히면 **AI가 추천한 답을 골라도 된다**',
      '끝에 **① 화면 흐름표 ② 디자인 기준 5줄**이 나와야 함',
      'AI가 코드를 만들기 시작하면 "아직 코드는 만들지 마"라고 다시 말하기',
    ],
    pt: '기획 인터뷰 시작하기',
    prompt: `〔초등학생〕이 참여하는 'AI·에듀테크 활용 약속' 웹앱을 만들 거야.
첨부한 발췌본의 5대 핵심 가치(주도성, 합목적성, 포용성, 안전성, 투명성)가 영역 5개야.

[흐름]
- 시작 → 가치마다 (4컷 만화 → 설명 → 상황 미션 → 약속 체크 → 배지)
- 배지 5개를 모으면 다짐서 (이름·서명을 넣고 PNG로 내려받기)

[정해 둔 것]
- 다짐서에는 약속 15개를 가치별로 모두 담아 줘. 다짐 문구, 날짜, 모은 배지도 함께
- 만화와 미션은 나중에 넣을 거야
- 화면은 한 번에 하나씩, 스크롤 없이, 글씨는 크게
- 디자인 스타일: 〔클레이모피즘(Claymorphism): 말랑한 점토 같은 입체, 두툼한 둥근 모서리, 파스텔 색〕

[먼저 물어봐 줘]
만들기 전에 아래 5가지를 하나씩 물어봐서 정해 줘. 질문마다 고를 수 있는 답과 네 추천을 함께.
1) 학생들이 주로 쓰는 기기
   - 예: 디벗(태블릿), 노트북·크롬북, 휴대폰, 교실 전자칠판
   - 그 기기의 화면 방향(가로·세로)과 비율도 함께 정해 줘. 앞으로 그림 크기와 화면 배치는 이 비율에 맞출 거야
2) 전체 콘셉트
   - 먼저 우리 학생들이 요즘 좋아하는 것과 관심사를 물어봐 줘 (예: 게임, 운동, 동물, 만들기, 노래)
   - 그다음 네가 새로 찾은 콘셉트 4가지를 제안해 줘. 2가지는 내 대답에서 떠올린 것, 2가지는 뜻밖의 것
   - 여권, 탐험 지도, 우주 탐사대는 흔한 예시야. 참고만 하고 다른 것을 찾아 줘
3) 배지를 얻을 때의 연출과, 모은 배지를 보여 줄 곳
4) 다짐서 모양 (상장형 / 카드형 등)
5) 위 디자인 스타일 안에서 색과 글꼴 (우리 학교 상징색 포함)

[다 정해지면]
- ① 화면 흐름표 ② 디자인 기준 5줄(기기와 화면 비율 포함)로 정리해 줘
- 코드는 아직 만들지 마`,
    tips: [
      '기기: 학생들이 가장 많이 쓰는 기기 하나 (예: "디벗 태블릿, 가로로 써")',
      '콘셉트: 학생들이 요즘 좋아하는 것을 한마디 해 주면 남과 다른 콘셉트가 나옵니다 (예: "캐릭터 카드 모으기를 좋아해", "축구를 좋아해")',
      '글꼴은 크고 또렷한 한글 글꼴, 꾸밈 글꼴은 큰 제목에만',
      '다짐서는 약속 15개가 다 들어가게 세로로 긴 상장형',
    ] },

  { id: 'p2', session: 1, kind: 'step', ph: '기획', no: 'P2', title: '첫 시안 만들기', where: 'Build',
    tabs: ['첫 시안', '배경 그림', '하나 고쳐 보기'],   // 12-18 쪽 단추 이름
    big: '기획이 화면이 되는 순간',
    notes: [
      'P1과 **같은 대화창에 이어서** 붙여 넣기. 흐름표·디자인 기준을 다시 붙일 필요 없음',
      '설명·약속·그림은 아직 빈자리. 내용은 P3부터 채움',
      '확인: 시작 → 가치 5개 → 다짐서까지 한 번에 눌러 보기',
      '첫 시안이 나오면 **하나 고쳐 보기**: 오늘 가장 많이 쓰는 말. 여러 개를 한꺼번에 시키면 어디서 틀어졌는지 모름 → 한 번에 하나, 끝에 "다른 기능과 디자인은 그대로 둬". 망가지면 대화에서 되돌리기',
      '**배경 그림은 모두 함께**. 첫 시안과 한꺼번에 시키면 둘 다 어설퍼서 따로 보냄. 지도·우주 = 장소, 여권·수첩 = 물건. 어느 쪽이든 AI가 알아서 고르니 고칠 칸이 없음',
      '배경이 너무 복잡하면 "배경 그림을 더 연하게 해 줘"',
      '[만드는 방식] = 깃헙 페이지스에 올렸을 때 **하얀 화면**이 안 나오게. 고정 규칙(P0)에도 있지만 코드를 처음 만드는 곳이라 한 줄만 다시(12-18: P1과 다른 프롬프트에서는 뺌)',
      '물으면 → **빌드**: AI Studio는 보통 밀키트 같은 코드를 만듦. 한 번 조리(빌드)해야 웹 페이지. 깃헙 페이지스는 완성된 요리만 올리는 진열대 → 밀키트째 올리면 하얀 화면. React = 밀키트를 만드는 도구 이름',
      '물으면 → **API 키**: 앱이 AI를 불러 쓰는 열쇠. 깃헙에 넣으면 누구나 가져다 쓰고, 빼면 그 기능이 멈춤 → 목소리처럼 AI가 필요한 것은 만들 때 미리 파일로',
    ],
    pt: '첫 시안 만들기: 첫 화면부터 다짐서까지',
    prompt: `흐름표와 디자인 기준대로 웹앱을 만들어 줘.

[만드는 방식]
- React나 빌드 없이 HTML·CSS·JavaScript로. index.html만 열면 바로 작동하게

[내용]
- 학교명: 〔○○초등학교〕, 약속 이름: 〔AI·에듀테크 활용 약속〕
- 가치 설명과 약속은 아직 "(설명 자리)", "(약속 자리)"로, 가치마다 약속 자리 3개
- 교표와 배지는 나중에 넣을 거야. 지금은 회색 자리에 이름만
- 시작 화면 맨 위에: 서울특별시교육청 「AI·에듀테크 공교육 도입 및 활용 가이드라인」을 바탕으로 만들었다는 한 줄

[규칙]
- 가치마다 만화 → 설명 → 미션 → 약속 순서로. 만화와 미션은 아직 비어 있으니 설명부터 시작해
- 학교명, 설명, 약속 같은 내용은 한곳에 모아 줘. 앞으로 그곳만 고칠 거야
- 얻지 못한 배지는 흑백으로
- 이름·서명·진행 상황은 어디에도 저장하거나 보내지 마
- 앞으로 생성형 AI로 만든 그림·목소리를 넣을 때마다, 그 그림·만화 바로 아래에 작은 회색 글씨로 '생성형 AI로 제작'`,
    /* 12-15: 노하우 7개가 모두 '만들기'라 '고치는 법'을 첫 시안 직후에 한 번 */
    fix: { t: '배경까지 나오면, 하나 고쳐 보기', h: '고칠 때는 **한 번에 하나씩**',
      b: ['**어디를** + **어떻게** + "다른 기능과 디자인은 그대로 둬"', '예: "시작 화면의 제목을 더 크게 해 줘. 다른 기능과 디자인은 그대로 둬."'] },
    /* 12-16 강사: 배경 그림은 모두 함께(선택 아님). 장소 콘셉트·물건 콘셉트 모두 통하게, 그림은 1장만 */
    extraTitle: '배경 그림 그리기: 우리 콘셉트가 보이게',
    extraSub: '첫 시안이 나오면, 이어서 {w}에 붙여 넣기',
    extra: `시작 화면과 가치를 고르는 화면의 배경을 우리 콘셉트에 맞는 그림으로 바꿔 줘.
코드로 그리지 말고 그림 파일로. 다른 기능과 디자인은 그대로 둬.

[무엇을 그릴까] 우리 콘셉트에 맞는 쪽으로
- 장소가 떠오르는 콘셉트(지도, 우주, 마을 등): 가치 5개가 놓일 자리 5곳이 서로 떨어져 있는 풍경
- 물건이 떠오르는 콘셉트(여권, 수첩, 카드 등): 그 물건의 표지나 펼친 면을 화면 가득. 종이·가죽 같은 재질이 보이게

[그림]
- 1장만, 위에서 정한 학생 기기의 화면 방향과 비율대로. 중요한 것은 가운데에 모으고, 가장자리는 잘려도 괜찮게
- 그림체와 색은 위에서 정한 디자인 기준대로. 첨부한 그림이 있으면 느낌만 참고해 줘
- 글자·숫자·버튼은 그리지 마. 버튼과 글자가 잘 보이게 복잡하지 않게

[앱에 맞추기]
- 가치 버튼 5개를 그림에 어울리는 자리로 옮겨 줘 (장소면 비워 둔 5곳, 물건이면 도장 찍는 칸처럼)
- 나머지 화면에는 같은 그림을 연하게 깔아 줘. 새로 그리지 마
- 글자가 그림에 묻히는 곳은 글자 뒤에 반투명한 판을 넣어 줘
- 시작 화면 맨 아래에 작은 회색 글씨로 '배경 그림: 생성형 AI로 제작'`,
    extraRefs: [
      { t: '배경 레퍼런스: 장소 콘셉트', u: 'https://www.google.com/search?udm=2&q=game%20world%20background%20illustration', d: 'game world background' },
      { t: '배경 레퍼런스: 물건 콘셉트', u: 'https://www.google.com/search?udm=2&q=open%20notebook%20passport%20texture%20background', d: 'open notebook passport texture' },
    ],
    refsUp: true,   // 참고 사이트를 프롬프트 바로 아래(기다리는 동안 줄 다음)에
    refs: [   // 첫 시안을 기다리는 동안 강사가 열어 보여 줌(12-15)
      { t: '21st.dev', u: 'https://21st.dev', d: 'UI 부품 모음 · 부품마다 AI에게 줄 설명 복사' },
      { t: 'Uiverse', u: 'https://uiverse.io', d: '버튼·카드·토글을 HTML·CSS로 무료' },
    ],
    check: '시작 → 가치 5개(설명 → 약속 → 배지) → 다짐서가 한 번에 동작하나요?' },

  /* 12-17 강사 요청: 아이콘 설명. 그림은 강사 캡처(shots/6_둘러보기, 깃헙에 안 올림). 막대그래프 아이콘은 하는 일을 확인하지 못해 설명하지 않음 */
  { id: 'look', session: 1, kind: 'guide', ph: '기획', title: 'AI Studio 둘러보기', pg0: '미리보기 · 아티팩트', gcont: true,
    big: '아이콘 세 개만 알면 됩니다',
    top: { img: 'img/guide/lk0.webp', t: 'AI Studio 전체 화면: 1 미리보기, 2 아티팩트, 3 코드' },   // 번호 = 아래 설명 번호
    guide: [
      { img: 'img/guide/lk2b.webp', t: '**미리보기(Preview)**: 만든 앱을 직접 눌러 보는 곳. **크게 보기**는 다시 누르거나 **Esc**로 돌아옵니다' },
      { img: 'img/guide/lk3.webp', t: '**아티팩트(Artifacts)**: 기획안과 그림이 모이는 곳. 문서는 **Documents**, 그림은 **Images**' },
      { pg: '코드', img: 'img/guide/lk4.webp', t: '**코드(Code)**: 앱을 이루는 파일들. 그림은 **assets** 폴더 안에 있습니다' },
      { t: '**흰 화면 미리 막기**: 코드에서 **index.html**을 눌러 **main.tsx**라는 글자가 있는지 봅니다. **없으면 통과**, 있으면 아래 "이럴 땐 이렇게"의 말을 보냅니다' },
      { img: 'img/guide/lk5.webp', t: '앱 전체 받기: **코드**를 누르면 오른쪽 위에 **Export**가 나옵니다 → **ZIP**으로 내려받기' },
    ],
    notes: ['**전체 화면 그림**으로 먼저 어디에 무엇이 있는지 소개 → 다음을 누르면 같은 번호로 하나씩 자세히', '첫 시안이 나온 뒤 함께 눌러 보기. 나중에 "아까 그 그림 어디 갔어요?"가 줄어듦', '**그림 찾기**: 쉽게 보려면 아티팩트 → Images. 파일로 찾으려면 코드 → **src → assets → images**(AI가 그린 그림), **public → assets → aistudio**(내가 첨부한 그림). 앱마다 폴더가 조금 다를 수 있음', '기기 모양 아이콘은 휴대폰·태블릿 크기로 볼 때', '**Export의 ZIP**은 코드까지 전부. 그림·문서·프롬프트만 받고 싶으면 3차시 **"만든 자료 모아 받기"**(P10)', '코드는 고치지 않고 구경만. 고칠 것은 대화로'] },

  { id: 'p3', session: 1, kind: 'step', ph: '기획', no: 'P3', title: '가치별 약속 정하기', where: 'Build',
    big: '지어내지 않고, 원문에서',
    notes: [
      '발췌본에서 가치 설명 1문장 + 약속 3개씩을 뽑고, 우리 학교 말투로 다듬기',
      '발췌본은 P1에서 이미 첨부함(같은 대화창). "발췌본에 없는 내용은 만들지 마"가 핵심',
      '가치마다 약속 3개, 끝은 "~하겠습니다"는 틀일 뿐. **마음에 드는지, 고칠 문장이 있는지**를 보게 하기',
      '약속은 활용 **전·중·후에서 하나씩** → 셋이 겹치지 않음. 안전성에는 개인정보 약속',
      '초등이면 "AI 답 확인" → "찾은 정보 확인", "AI 사용 밝히기" → "출처 밝히기"로 바꿔 쓰게 함',
      '약속 끝의 출처(활용 중·40쪽)는 P5에서 약속 아래 작은 글씨로 들어감',
    ],
    pt: '발췌본에서 가치 설명과 약속 뽑기',
    prompt: `처음에 첨부한 발췌본에서 〔초등학생〕용 내용을 뽑아 줘.
앱은 아직 고치지 마. 발췌본에 없는 내용은 만들지 마.

[뽑을 것] 가치마다 (주도성, 합목적성, 포용성, 안전성, 투명성)
- 핵심 가치 설명 1문장: 15쪽 5대 핵심 가치 원문을 〔초등학생〕이 이해할 말로. 30자 안팎
- 약속 3개: '스스로 확인하기'의 활용 전·중·후에서 하나씩 골라, 학생이 다짐하는 말로. 끝은 "~하겠습니다"

[기준]
- 세 약속의 내용이 서로 겹치지 않게
- 안전성에는 개인정보를 지키는 약속을 꼭 넣어 줘
- 약속 끝에 원문 출처를 남겨 줘. 예: (활용 중·40쪽)

[초등학교용 발췌본이라면]
학생이 생성형 AI를 직접 쓰지 않는다는 점에 맞춰 이렇게 바꿔 써 줘.
- 'AI 답 확인하기' → '찾은 정보를 책이나 선생님께 확인하기'
- 'AI 사용 밝히기' → '가져온 자료의 출처 밝히기'

[보여 주는 모양]
- 가치 이름을 제목으로
- 그 아래 설명 1줄과 약속 3개를 번호 목록으로`,
    wait: '구글 이미지에서 마음에 드는 **배지 그림** 찾아 두기',
    check: '약속이 마음에 드나요? 고치고 싶은 문장은 말로 바꿉니다. (예: "투명성 2번을 더 쉬운 말로 바꿔 줘")' },

  { id: 'p4', session: 1, kind: 'step', ph: '제작', no: 'P4', title: '가치별 배지 그리기', where: 'Build',
    tabs: ['그림체 고르기', '배지 그리기'],   // 12-18 쪽 단추 이름
    big: '그림체는 말보다 그림 한 장',
    /* styles: 그림체 예시 칸. img 그림(img/ref), ko·en 이름, kw 그림을 설명하는 말, q 검색어(누르면 구글 이미지 검색). 출처 표기는 핀터레스트 그대로
       그림은 강사가 모은 참고용 캡처(shots/badge)를 작게 줄인 것 */
    stylesTitle: '레퍼런스에서 그림체 고르기',
    stylesSrc: { t: '핀터레스트', u: 'https://www.pinterest.com' },
    stylesFill: '세미 플랫: 두툼한 밝은 테두리, 햇살 무늬 바탕, 반짝임 점',   // 12-15: 카드의 '이 그림체로'가 이 빈칸에 생김새를 구체적으로(빛 방향·두 톤 명암·반사광·테두리) 넣음
    stylesHow: true,   // 레퍼런스 노하우 칸 오른쪽에 캡처 단축키
    styles: [
      { img: 'img/ref/flat.webp', en: 'Semi-flat', ko: '세미 플랫', kw: ['두툼한 밝은 테두리', '햇살 무늬 바탕', '반짝임 점'], q: ['semi flat badge design', 'flat badge with shading design'],
        p: '세미 플랫: 두툼한 밝은 테두리, 햇살 무늬 바탕, 반짝임 점 (semi-flat vector badge, thick lighter double border, sunburst rays behind the main object, two-tone shading with soft gradients, light from the top-left, small white sparkles around, a darker lower edge so it looks raised)' },
      { img: 'img/ref/outline.webp', en: 'Bold Outline', ko: '굵은 외곽선', kw: ['굵고 진한 테두리', '두 톤 명암', '왼쪽 위 반사광'], q: ['bold outline badge design', 'retro emblem badge design'],
        p: '굵은 외곽선: 굵고 진한 테두리, 두 톤 명암, 왼쪽 위 반사광 (bold outline emblem badge, thick dark outlines, limited 4-5 color palette, light from the top-left, two-tone cel shading with a darker shade on the lower-right of each shape, a white highlight line and small sparkle dots on the top-left, slightly raised rim with a darker lower edge)' },
      { img: 'img/ref/pixel.webp', en: 'Pixel Badge', ko: '픽셀 배지', kw: ['네모난 점', '굵고 진한 테두리', '게임 아이템 느낌'], q: ['pixel art badge design', 'pixel art game icon'],   // 12-16: 앱 스타일 Y2K 레트로와 짝. 강사가 준 그림
        p: '픽셀 배지: 네모난 점, 굵고 진한 테두리, 게임 아이템 느낌 (16-bit pixel art game item icon, clearly visible square pixels on one even grid, thick dark navy outline with stair-stepped edges, bright saturated colors, 3-4 tone stepped shading that gets darker toward the bottom, white glossy highlight on the top-left and a small white sparkle, no blur)' },
      { img: 'img/ref/round.webp', en: 'Reward Sticker', ko: '칭찬 스티커', kw: ['동그란 틀', '파스텔 색', '귀여운 그림 하나'], q: ['kids reward sticker design', 'pastel sticker design'],
        p: '칭찬 스티커: 동그란 틀, 파스텔 색, 가운데 귀여운 그림 하나 (cute kids reward sticker, round frame with a thin inner ring, soft pastel colors, one big cute icon in the center, gentle shading, tiny sparkles around)' },
      { img: 'img/ref/enamel.webp', en: 'Enamel Pin', ko: '에나멜 핀', kw: ['금색 금속 테두리', '색이 번지는 면', '반짝임'], q: ['enamel pin design', 'gold enamel pin design'],
        p: '에나멜 핀: 금색 금속선이 칸을 나누고, 칸마다 반들반들한 색 (hard enamel pin, thin raised gold metal lines separating glossy color fills, a white reflection streak on the top-left, polished metallic edge)' },
      { img: 'img/ref/holo.webp', en: 'Holographic Sticker', ko: '홀로그램 스티커', kw: ['무지갯빛 반짝임', '보는 각도마다 다른 색', '톱니·동그라미 틀'], q: ['holographic sticker design', 'holo foil sticker design'],
        p: '홀로그램 스티커: 무지갯빛 반짝임, 톱니·동그라미 틀 (holographic foil sticker, iridescent rainbow sheen shifting across the surface, scalloped or round die-cut edge, one simple bold icon in the center)' },
      { img: 'img/ref/patch.webp', en: 'Embroidered Patch', ko: '자수 와펜', kw: ['실 결이 보이는 면', '굵은 테두리 바느질', '천 위에 도톰하게'], q: ['embroidered patch design', 'iron on patch design'],
        p: '자수 와펜: 실 결이 보이는 면, 굵은 테두리 바느질, 도톰한 천 (embroidered fabric patch, visible satin-stitch thread texture, thick merrowed border stitch, slightly puffy raised look, matte fabric colors)' },
      { img: 'img/ref/metal.webp', en: 'Metallic Emblem', ko: '금속 엠블럼', kw: ['어두운 바탕', '금속 테두리', '게임 등급 배지'], q: ['game level badge design', 'metallic emblem badge design'],
        p: '금속 엠블럼: 어두운 바탕, 반짝이는 금속 테두리, 게임 등급 배지 (metallic game rank emblem, dark background plate, polished beveled metal frame, glowing accent color, strong rim light)' },
      { img: 'img/ref/soft3d.webp', en: 'Soft 3D', ko: '말랑한 3D', kw: ['둥글둥글한 입체', '매끈한 빛', '장난감 느낌'], q: ['soft 3D badge design', '3D clay icon design'],
        p: '말랑한 3D: 부풀어 오른 점토 같은 입체, 파스텔 색, 위에서 오는 부드러운 빛 (soft 3D clay-like badge, puffy rounded shapes, matte pastel colors, soft light from the top, gentle shading at the bottom edge)' },
      { img: 'img/ref/item3d.webp', en: '3D Collectible', ko: '3D 수집 아이템', kw: ['실물 같은 재질', '스티커 잔뜩', '모으고 싶은 물건'], q: ['3D collectible icon design', '3D object sticker design'],
        p: '3D 수집 아이템: 실물 같은 재질, 장난감처럼 통통한 비율 (3D collectible game item icon, realistic glossy materials, chunky toy-like proportions, studio lighting, soft reflections)' },
    ],
    promptTitle: '캡처한 그림을 첨부하고, 프롬프트를 복사해 {w}에 붙여 넣기',
    say: {
      stylesTip: { first: true, h: '노하우 ② 다시: **닮고 싶은 그림 한 장**', b: ['그림체를 말로 설명하려 애쓰지 말고, 마음에 드는 그림을 **캡처해 첨부**합니다'] },
      promptTip: { h: '글자는 그림에 넣지 않습니다', b: ['그림 생성에 글자를 시키면 **깨집니다**. 글자는 **코드로** 넣습니다'] } },
    notes: ['노하우 ② 다시: 그림체를 말로 설명하려 애쓰지 말고, 닮고 싶은 그림 한 장을 캡처해 첨부. 예시 칸에서 골라도 되고, 검색어를 누르면 구글 이미지에서 더 찾음(가입 필요 없음). 핀터레스트는 소개만: 레퍼런스가 더 많지만 가입해야 계속 볼 수 있음',
      '예시 칸의 **그림을 누르면 크게** 보임 → 그 상태로 캡처. **"이 그림체로"**를 누르면 생김새(빛 방향, 두 톤 명암, 반사광, 테두리)를 구체적으로 적은 한 줄이 프롬프트 초록 칸에 들어감 → 캡처와 함께 보내면 결과가 고르게 나옴',
      '"하이라이트 넣어 줘"만으로는 입체감이 안 생김: 빛이 **어디서** 오는지, **어느 면이** 어두운지, 반사광이 **어떤 모양**인지까지 정해 줘야 함',
      '레퍼런스에는 글자가 있어도 우리 배지는 **글자 없이**. 따라 그리는 것은 그림체뿐, 그림 속 물건·글자·로고는 아님',
      '배지 안 그림은 AI가 **우리 콘셉트에 맞춰** 가치마다 후보 3개 중 하나를 고름(사람마다 다르게). 마음에 안 들면 안 쓴 후보를 보고 "안전성은 등대로 바꿔 줘"처럼 말로', '기다리는 동안 프롬프트 아래 **교표 찾으러 가기**. P5에서 첨부함',
      '그림 속 글자·숫자는 깨지거나 엉뚱한 글자가 됨 → 가치 이름은 앱이 글자로 붙임', '흰 칼선이 고르게 둘러졌는지 확인',
      '배경은 **연한 회색**: 흰 배경이면 흰 칼선이 안 보임. 회색은 P5에서 투명하게 지움',
      '"코드로 그리지 말고 그림 파일로", "앱은 아직 고치지 마": 같은 대화창이라 AI가 앱을 고치거나 코드로 그리는 것을 막음'],
    pt: '배지 5개 한 장에 그리기',
    prompt: `학교 웹앱과 스티커에 쓸 배지 5개를 한 장에 그려 줘.
코드로 그리지 말고 그림 파일로 만들어 줘. 앱은 아직 고치지 마.

[배지 안 그림]
- 순서: 왼쪽부터 주도성, 합목적성, 포용성, 안전성, 투명성
- 가치마다 물건 하나. 우리 앱의 콘셉트에 어울리면서, 그 가치의 뜻이 〔초등학생〕에게 전해지는 것으로
- 흔한 예시: 나침반, 과녁, 맞잡은 손, 자물쇠, 돋보기. 이건 참고만 하고, 가치마다 후보를 3개씩 떠올려 그중 가장 새롭고 잘 맞는 것을 골라 줘
- 장면·사람·배경은 그리지 말고 물건만 크게. 다섯 개가 서로 헷갈리지 않게
- 그림 안에 글자와 숫자를 넣지 마

[그림체와 색]
- 그림체: 〔세미 플랫: 두툼한 밝은 테두리, 햇살 무늬 바탕, 반짝임 점〕
- 첨부한 그림이 있으면 선 굵기, 색을 칠한 방식, 입체감을 참고해 줘. 그림 속 물건·글자·로고는 따라 그리지 마
- 키컬러: 가치마다 색을 하나씩 정해 배지 틀과 바탕에 써 줘
- 우리 앱의 디자인 기준에 어울리는 맑고 산뜻한 색으로 (칙칙하거나 회색빛 도는 색 말고). 다섯 색이 서로 또렷이 구별되게

[모양]
- 배지 틀은 모두 같은 〔육각형〕, 같은 크기로 가로 한 줄
- 칼선: 배지마다 바깥에 같은 두께의 흰 테두리를 두르고, 배지 사이는 넉넉히 띄워 줘
- 배경: 흰 칼선이 보이게 연한 회색 한 가지 색으로. 그림자 없이

[그린 뒤]
- 완료되면 아티팩트 미리보기로 띄워 줘
- 가치마다 그린 물건, 고른 까닭, 키컬러(색 이름, #색 코드), 안 쓴 후보 2개를 한 줄씩 알려 줘`,
    logoFind: true,   // 프롬프트 바로 아래 '교표 찾으러 가기' 단추(12-16 강사)
    check: '그림체가 레퍼런스와 닮았나요? 흰 칼선이 고르게 둘러져 있나요? 바꾸고 싶은 그림은 말로 바꿉니다. (예: "안전성은 자물쇠로 바꿔 줘")',
    refs: [{ t: '핀터레스트', u: 'https://www.pinterest.com', d: '레퍼런스가 더 많은 곳 · 계속 보려면 가입 필요' }] },

  { id: 'p5', session: 1, kind: 'step', ph: '제작', no: 'P5', title: '약속·배지 넣고 스티커 만들기', where: 'Build',
    tabs: ['약속·배지 넣기', '스티커 만들기'],   // 12-18 쪽 단추 이름
    big: '다짐서까지 한 바퀴',
    notes: ['약속, 교표, 배지 시트를 앱에 넣고 다짐서까지 가 보기', '배지 그림이 엉뚱한 자리에 들어가면 말로 바꿔 달라고 하기', 'AI Studio에서 그린 그림은 대화창에 이미 있음 → **다시 첨부하지 않음**. 첨부는 교표처럼 밖에서 가져오는 파일만', '이어서 **스티커 2종**: 배지가 생기자마자 만들어 첫 화면 "스티커 인쇄"로. 디벗 부착용 = 이름표(교표·학교명·학년반번이름 칸 + 배지 5개), 실천 점검용 = 배지 A4 시트', '약속 아래 **출처**(활용 중·40쪽)가 작은 글씨로 → 약속이 가이드라인에서 왔다는 것을 학생도 봄. 다짐서에는 약속만'],
    note: '교표 파일을 첨부하세요.',
    pt: '약속과 배지를 앱에 넣기',
    prompt: `위에서 정한 가치 설명과 약속, 위에서 그린 배지를 앱에 넣어 줘. 다른 기능과 디자인은 그대로 둬.

[설명과 약속]
- 문장은 고치지 말고 그대로
- 약속 끝의 출처(예: 활용 중·40쪽)는 약속 아래에 작은 회색 글씨로
- 다짐서에는 출처 없이 약속 15개를 가치별로 모두

[배지]
- 순서: 왼쪽부터 주도성, 합목적성, 포용성, 안전성, 투명성
- 흰 칼선까지 하나씩 잘라 가치별 자리에 넣고, 회색 배경은 투명하게
- 배지의 가치별 키컬러를 그 가치 화면의 강조색으로
- 배지 그림 바로 아래에(다짐서에서는 배지 줄 아래에) 작은 회색 글씨로 '배지 그림: 생성형 AI로 제작'

[교표]
- 첨부한 교표를 시작 화면과 다짐서에`,
    wait: '스티커를 **어디에 붙이고 언제 쓸지** 정하기',
    extraTitle: '인쇄용 스티커 2종 만들기',
    extra: `방금 넣은 배지로 인쇄용 스티커 2종을 만들어 줘.
첫 화면 아래 '스티커 인쇄' 버튼으로 열리게 하고, 학생이 진행하는 흐름은 그대로 둬.

[1. 디벗 부착용 이름표] 디벗 뒷면에 붙이는 가로로 긴 스티커
- 위 줄: 교표, 학교명, 약속 이름, 손으로 쓸 빈칸(__학년 __반 __번 이름______)
- 아래 줄: 배지 5개를 나란히, 배지마다 아래에 가치 이름

[2. 실천 점검용 스티커] 배지 5종을 A4 한 장에 반복해서 배치한 시트
- 배지의 흰 칼선이 보이게
- 시트 맨 아래에 작은 글씨로 '배지 그림: 생성형 AI로 제작'

[스티커 화면의 버튼 두 개]
- 인쇄: 스티커만 A4에 맞게
- PNG로 저장: 스티커 2종을 각각 그림 파일로 내려받기 (배지 그림과 글자가 화면과 똑같이)`,
    extraWait: '구글 이미지에서 마음에 드는 **만화 그림체** 찾아 두기',
    check: '약속 아래에 출처가 보이나요? 다짐서에 약속 15개가 다 있나요? 스티커 인쇄 미리보기에 스티커만 나오나요?' },

  /* 12-16 강사: 쉬는 시간에 둘러보는 장. 움직임 예시와 요청하는 예시만(골라 넣는 기능은 P9-3) */
  { id: 'mv', session: 1, kind: 'step', ph: '제작', title: '쉬는 시간: 움직임 둘러보기',
    big: '"멋지게" 대신 움직임 이름으로',
    notes: ['쉬는 시간에 띄워 두는 장. 마음에 드는 움직임을 하나 골라 **이름을 넣어** 부탁해 보기',
      '앱이 스티커를 만드는 중이면 **끝난 뒤에** 보내기',
      '안 해도 됨. P9-3을 기다리는 동안 여러 개를 골라 P11에서 한 번에 넣을 수 있음'],
    motionsT: '이런 움직임이 있어요',
    ask: { h: '이렇게 요청해 보세요', f: ['어디에', '움직임 이름', '나머지는 그대로'], p: '배지를 받을 때 Burst(터지듯 퍼지기) 효과를 넣어 줘. 다른 기능과 디자인은 그대로 둬.' },
    motions: true },

  /* ═════════════ 2차시 ═════════════ */
  { id: 's2', session: 2, kind: 'cover', title: '2차시', lead: '클릭하는 서약서에서 이해하는 서약서로' },

  { id: 'x2', session: 2, kind: 'hero', scene: 'comic', ph: '제작', title: '그림 한 장이 이야기로',
    head: '그림은 한 장,\n나머지는 코드로',
    cap: ['AI가 그린 그림 한 장', '자르면 4컷', '말풍선을 얹으면 이야기', '목소리를 입히면 애니메이션'],
    imgs: ['img/hero-c1.webp', 'img/hero-c2.webp', 'img/hero-c3.webp', 'img/hero-c4.webp'],
    says: ['내 이름이랑 주소는…', '아차, 개인정보!', '이름은 빼고 물어보자', '로그아웃까지 하면 끝!'],
    notes: ['"이 그림 한 장으로 어디까지 갈 수 있을까요?"', '다음을 누를 때마다 **자르기 → 말풍선 → 목소리**. 그림은 처음 그 한 장 그대로, 바뀌는 건 코드뿐', 'P6에서 그리고, P7에서 자르고 말풍선, T에서 목소리. 여기서 본 순서가 2차시 순서'] },

  { id: 'p6', session: 2, kind: 'step', ph: '제작', no: 'P6', title: '4컷 만화 1편 그리기', where: 'Build',
    tabs: ['그림체 고르기', '이야기 쓰기', '그림 그리기'],   // 12-18 쪽 단추 이름
    big: '"아차!" 하는 장면을 4컷으로',
    /* styles의 p: "이 그림체로" 단추를 누르면 프롬프트의 그림체 빈칸(stylesFill과 같은 글자)에 들어가는 말.
       회사·작가 이름은 p(프롬프트에 들어가는 말)에는 쓰지 않고 특징으로만. 검색어(q)에는 써도 됨(12-15 강사). img가 없으면 그림 없이 나옴(shots/comic에 새 그림이 오면 img/ref에 넣고 연결) */
    stylesTitle: '만화 그림체 고르기',
    stylesHow: true,
    stylesSrc: { t: '핀터레스트', u: 'https://www.pinterest.com', s: '실사 영화 그림은 생성형 AI로 제작' },   // 카드 끝 빈자리의 출처 칸
    stylesFill: '3D 애니메이션 영화풍: 동그랗고 큰 눈, 볼 홍조, 밝고 따뜻한 색',
    stylesNote: '"이 그림체로"를 누르면 아래 프롬프트의 초록 칸에 들어갑니다 · 참고용 예시이며 그림의 저작권은 각 원작자에게 있습니다',
    styles: [
      { img: 'img/ref/c-3d.webp', en: '3D Animated Film', ko: '3D 애니메이션 영화풍', kw: ['동그랗고 큰 눈', '볼 홍조와 매끈한 피부', '밝고 따뜻한 색'], q: ['3D animated movie character', 'pixar style kid character'],
        p: '3D 애니메이션 영화풍: 동그랗고 큰 눈, 볼 홍조, 밝고 따뜻한 색 (stylized 3D animated feature film render, big round expressive eyes with bright catchlights, rosy cheeks, smooth soft skin, chunky sculpted hair, exaggerated cheerful expressions, saturated warm colors, soft daylight)' },
      { img: 'img/ref/c-webtoon.webp', en: 'Korean Webtoon', ko: '한국 웹툰', kw: ['굵고 깔끔한 검은 선', '단색으로 납작하게 칠함', '가는 눈의 단순한 얼굴'], q: ['korean webtoon style', 'webtoon character design'],
        p: '한국 웹툰풍: 굵고 깔끔한 검은 선, 단색으로 납작하게, 가는 눈의 단순한 얼굴 (Korean webtoon style, bold clean black outlines, flat solid colors with no gradients, only one hard-edged shadow shape where needed, simple faces with narrow eyes and minimal nose and mouth lines, plain muted colors)' },
      { img: 'img/ref/c-anime.webp', en: '2D Anime', ko: '2D 애니메이션', kw: ['깔끔한 선, 두 단계 명암', '반짝이는 큰 눈', '맑고 선명한 색'], q: ['studio ghibli character', 'anime cel shading character'],
        p: '2D 애니메이션풍: 깔끔한 선, 두 단계 셀 명암, 반짝이는 큰 눈 (Japanese 2D anime illustration style, clean confident line art, flat two-tone cel shading, large glossy eyes with detailed irises and highlights, soft blush on the cheeks, sharp highlight streaks in the hair, clear vivid colors)' },
      { img: 'img/ref/c-live.webp', en: 'Cinematic Photo', ko: '실사 영화', kw: ['진짜 사진 같은', '차분하게 가라앉은 색', '얕은 초점'], q: ['cinematic film still', 'cinematic portrait lighting'],
        p: '실사 영화 장면: 진짜 사진 같은, 차분한 색, 얕은 초점 (photorealistic cinematic film still, natural skin texture, muted desaturated colors, shallow depth of field, soft natural light, subtle film grain, fictional people)' },
      { img: 'img/ref/c-clay.webp', en: 'Clay Stop-motion', ko: '점토 인형극', kw: ['손자국 난 점토', '작은 세트장', '동글동글'], q: ['claymation character', 'clay stop motion'],
        p: '점토 스톱모션풍 (claymation stop-motion look, handmade clay characters with subtle fingerprints, miniature handmade set, soft studio light)' },
      { img: 'img/ref/c-book.webp', en: 'Picture Book', ko: '그림책 수채화', by: 'Jane Massey', kw: ['연필 선에 묽은 물감', '넉넉한 하얀 여백', '점 눈과 단순한 얼굴'], q: ["children's book watercolor illustration", 'storybook illustration kids'],
        p: '그림책 수채화풍: 가는 연필 선에 묽은 물감, 하얀 여백, 단순한 얼굴 (children\'s picture book illustration, loose thin pencil lines with light watercolor washes, plenty of white paper, soft paint bleeds, simple round faces with dot eyes, gentle pastel colors)' },
      { img: 'img/ref/c-retro.webp', en: 'Retro Cel Animation', ko: '추억의 TV 만화', kw: ['진한 잉크 외곽선', '빛바랜 베이지·분홍', '셀 명암과 필름 결'], q: ['90s anime aesthetic', '90s anime screenshot'],
        p: '90년대 TV 만화풍: 진한 잉크 외곽선, 빛바랜 색, 셀 명암 (1990s anime cel animation look, bold ink outlines, flat two-tone cel shading, muted retro palette of beige, dusty pink and brown, light film grain)' },
      { img: 'img/ref/c-doodle.webp', en: 'Doodle Comic', ko: '낙서풍 일상툰', kw: ['삐뚤빼뚤한 잉크 선', '동그란 볼 홍조', '색은 한두 가지'], q: ['cute doodle comic', 'simple daily life comic character'],
        p: '낙서풍 일상툰: 삐뚤빼뚤한 잉크 선, 동그란 볼 홍조, 색은 한두 가지 (hand-drawn doodle comic, loose wobbly black ink lines, big round blush cheeks, simple dark eyes, mostly black and white with one or two soft accent colors like peach)' },
      { img: 'img/ref/c-pixel.webp', en: 'Pixel Art', ko: '픽셀 아트', kw: ['네모난 점', '큰 머리 작은 몸', '차분하고 따뜻한 색'], q: ['pixel art character', 'pixel art illustration'],
        p: '픽셀 아트풍: 네모난 점, 큰 머리 작은 몸, 차분하고 따뜻한 색 (cozy 16-bit pixel art, crisp square pixels, limited muted warm palette, dark outlines, chibi characters with big heads and small bodies, soft warm lighting)' },
    ],
    say: { stylesTip: { h: '"○○ 스타일" 대신 **특징**으로', b: ['회사·작가 이름 없이 **선 · 색 · 빛 · 얼굴**을 말하면 됩니다'] },
      promptTip: { kn: 4, first: true, h: '프롬프트도 AI가 쓴다, **메타프롬프트**', b: ['한국어로 **조건만** 주면 → AI가 **그림용 영어 프롬프트**를 완성합니다'] } },
    notes: ['노하우 ④ 메타프롬프트 = **프롬프트를 만들어 달라는 프롬프트**. 이 프롬프트는 그림을 그려 달라는 말이 아니라, 그림용 프롬프트를 써 달라는 말',
      '그림 AI는 영어로 자세히 쓸수록 잘 그림 → 그 긴 영어를 사람이 쓰지 않고 AI에게 맡김. 우리는 장면과 조건만 정함',
      '그림체 카드에서 하나 고르고 **"이 그림체로"** → 아래 프롬프트 초록 칸에 저절로 들어감. 칸을 눌러 말을 더 고쳐도 됨',
      '회사·작가 이름을 쓰면 그리기를 거절당하거나 저작권 문제가 생길 수 있음 → 특징을 말로. 더 닮게 하려면 캡처한 그림을 함께 첨부',
      '실사를 고르면 **실제 학생 사진은 첨부하지 않기**. 가상의 인물로',
      '완성된 서약서의 순서대로 만듦: **만화 → 설명 → 미션 → 약속 → 배지**. 그래서 만화부터', '먼저 한 편만. 주인공 외모와 그림체를 여기서 정해 두면 나머지 4편이 같은 얼굴로 나옴', '첫 번째 프롬프트는 **글로만**(이야기·그림 프롬프트·대사). 이야기가 마음에 들면 두 번째로 그림', '약속 3개를 다 담지 않고 **1개만** 장면으로', '네 칸 크기를 똑같이, 틈 없이 → P7에서 코드로 자르기 쉬움', '② 대사는 P7에서 말풍선으로 씀'],
    pt: '만화 이야기와 그림 프롬프트 쓰기',
    prompt: `〔주도성〕을 설명하는 4컷 만화를 만들 거야. 먼저 그림 프롬프트와 대사를 글로만 써 줘.
그림은 아직 그리지 말고, 앱도 고치지 마.

[이야기]
- 위에서 정한 그 가치의 약속 3개 중, 장면으로 보여 주기 좋은 것 1개를 골라 줘
- 흐름: 1컷 평소 상황 → 2컷 약속을 어길 뻔함 → 3컷 스스로 깨닫거나 친구·선생님이 도움 → 4컷 약속을 지킨 모습
- 등장인물은 2명까지. 주인공은 〔초등학생〕. 그 나이에 맞는 외모를 한 줄로 정해 줘 (머리 모양, 옷, 눈에 띄는 특징)

[결과는 두 덩어리로]
① 그림 프롬프트 (영어로, 그대로 쓸 수 있는 완성본)
   - 한 장의 이미지, 2×2 격자. 네 칸은 크기가 똑같고 칸 사이에 틈이나 테두리 없이
   - 네 칸 모두 같은 주인공이 나오도록 외모를 칸마다 적기
   - 이미지 안에 글자·숫자·말풍선 없음. 칸 위쪽에 말풍선을 얹을 여백
   - 그림체: 〔3D 애니메이션 영화풍: 동그랗고 큰 눈, 볼 홍조, 밝고 따뜻한 색〕
   - 첨부한 그림이 있으면 그 그림의 선·색·빛을 말로 풀어 그림체에 더하기 (그 그림의 인물과 글자는 따라 그리지 않기)
   - 인물: 〔초등학생〕 나이에 맞는 키·얼굴·옷차림 (중·고등학생이면 교복)
   - 배경: 그 학교급의 한국 교실 (책걸상, 칠판, 〔보호 케이스 씌운 태블릿〕)
② 컷별 대사 (한국어): 1~4컷 한 줄씩, 말하는 사람 이름과 함께. 한 줄은 20자 안팎`,
    extraTitle: '4컷 만화 그림 그리기',
    extraSub: '이야기가 마음에 들면, 이어서 {w}에 붙여 넣기',
    extra: `위 ① 그림 프롬프트 그대로 만화를 그려 줘.

- 한 장의 그림 파일로
- 앱은 아직 고치지 마
- 완료되면 아티팩트 미리보기로 띄워 줘`,
    extraWait: '대사 4줄을 소리 내어 읽고 고칠 말 정하기',
    check: '4칸 모두 같은 아이인가요? 그림 속에 글자가 없나요?' },

  { id: 'p7', session: 2, kind: 'step', ph: '제작', no: 'P7', title: '만화 넣기', where: 'Build',
    big: '그림은 한 장, 나머지는 코드로',
    say: { promptTip: { kn: 5, first: true, h: '**바이브 코딩** 활용하기', b: ['4컷을 **한 장**에 그리고 → **자르기 · 말풍선 · 목소리**는 코드로'] } },
    notes: ['4컷을 따로 그리면 컷마다 주인공 얼굴이 달라짐 → **한 장에 다 그리고** 코드로 4장으로 쪼개기',
      '말풍선과 대사를 그림에 넣으면 글자가 깨지고, 고칠 때마다 다시 그려야 함 → 코드로 얹으면 **대사만 말로** 고치면 됨',
      '목소리도 같은 방법: 바로 다음 장에서 컷마다 음성을 입힘',
      '말풍선이 얼굴을 가리면 "2컷 말풍선을 오른쪽 위로 옮겨 줘"처럼 말로',
      '만화가 끝나면 설명 화면으로 저절로 넘어감(설명이 두 번 나오지 않게)'],
    pt: '만화를 4컷으로 잘라 앱에 넣기',
    prompt: `위에서 그린 4컷 만화를 4장으로 잘라서 〔주도성〕의 만화 자리에 넣어 줘. 다른 기능과 디자인은 그대로 둬.

[화면]
- 한 번에 한 컷씩 크게, 스크롤 없이 한 화면에
- 위에서 만든 ② 컷별 대사를 〔말풍선〕으로. 그림에 그리지 말고 코드로 얹고, 얼굴을 가리지 않게
- 진행 바만 두고 컷 번호, 컷 설명, 컷 고르기 버튼은 넣지 마
- 만화 바로 아래에 작은 회색 글씨로 '그림: 생성형 AI로 제작'

[진행]
- 각 컷은 〔6〕초 뒤 자동으로 넘어가고, 학생이 건너뛸 수 없게
- 4번째 컷이 끝나면 핵심 가치 설명 화면으로 저절로 넘어가게
- 만화가 없는 가치는 설명부터 시작해`,
    wait: '인물별 **목소리 느낌** 정하기',
    check: '한 컷씩 넘어가고, 말풍선이 얼굴을 가리지 않나요? (예: "2컷 말풍선을 오른쪽 위로 옮겨 줘")' },

  { id: 'tts', session: 2, kind: 'step', ph: '제작', no: 'T', title: '만화에 목소리 입히기', where: 'Build',
    lead: '첫 만화에 인물별 목소리를 입힙니다.',
    notes: ['목소리는 **만들 때 한 번** 파일로 → 배포한 뒤에도 API 키 없이 소리가 남', '소리를 끄면 P7처럼 6초마다 넘어감'],
    pt: '대사를 목소리로 만들어 붙이기',
    prompt: `〔주도성〕 만화의 대사를 Gemini TTS로 음성 파일(.wav)로 만들어 각 컷에 연결해 줘.

[목소리]
- 등장인물마다 다르게 (예: 학생은 〔초등학생〕 또래의 밝은 목소리, 선생님은 따뜻하고 차분한 어른 목소리)
- 음성은 지금 한 번 만들어 파일로 저장해 두고, 앱이 열릴 때마다 새로 만들지 마

[재생]
- 컷이 열리면 대사가 나오고, 음성이 끝나면 다음 컷으로. 소리가 꺼져 있으면 지금처럼 〔6〕초 뒤에

[화면]
- 맨 위에 전체 [소리 켜짐/꺼짐] 버튼 하나만
- 만화 아래 표시를 '그림·목소리: 생성형 AI로 제작'으로 바꿔 줘`,
    wait: '나머지 4가치에서 만화로 보여 줄 **약속 하나씩** 골라 두기',
    check: '컷마다 목소리가 나오고, 음성이 끝나면 다음 컷으로 넘어가나요?' },

  { id: 'p8', session: 2, kind: 'step', ph: '제작', no: 'P8', title: '만화 스킬로 나머지 4편 한 번에', where: 'Build',
    tabs: ['스킬과 대사', '4편 완성'],   // 12-18 쪽 단추 이름
    big: '하나 만들고, 스킬로 다섯 개',
    say: {
      promptTip: { kn: 6, first: true, h: '하나를 제대로, 나머지는 **스킬**로', b: ['**1편을 마음에 들 때까지** → 만든 방법을 스킬로 묶어 → 나머지는 한 번에'] } },
    notes: ['다섯 편을 한꺼번에 시키면 다섯 편이 다 어설픔. 1편을 끝까지 다듬은 뒤 그 방법을 **스킬**로 묶어 4편', '같은 방법을 3차시 미션에서도 씀(하나 완성 → 나머지 4개)', '같은 주인공, 같은 그림체인지 확인', '시간이 넘치면 2~3가치까지만', '두 번에 보냄: ① 글(스킬 + 4편)로 **대사부터 확인** → ② 그림·목소리·넣기·만화 모아보기를 한 번에'],
    pt: '만화 방법을 스킬로 묶고, 4편 대사 쓰기',
    prompt: `방금 〔주도성〕 만화를 만든 방법을 '4컷 만화 스킬'로 정리하고, 그 스킬로 나머지 만화를 써 줘.
글로만 쓰고, 그림은 아직 그리지 마. 앱도 고치지 마.

[스킬에 담을 것]
- 이야기 조건, 주인공 외모, 그림체와 배경, 결과 형식

[만들 만화]
- 〔합목적성, 포용성, 안전성, 투명성〕 만화를 그 스킬 그대로, 한 번에
- 가치마다 ① 그림 프롬프트 ② 컷별 대사
- 위에서 정한 각 가치의 약속과 이어지게

대사를 먼저 확인할게.`,
    extraTitle: '나머지 4편 완성하기: 그림 · 목소리 · 넣기',
    extraSub: '대사를 확인했으면, 이어서 {w}에 붙여 넣기',
    extra: `좋아. 위 ① 그림 프롬프트와 ② 대사로 〔합목적성, 포용성, 안전성, 투명성〕 만화를 한 번에 완성해 줘.
다른 기능과 디자인은 그대로 둬.

[1. 그림]
- 가치마다 2×2 그림 한 장씩. 첫 만화와 같은 주인공, 같은 그림체로

[2. 목소리]
- ② 대사를 인물별 목소리의 음성 파일로 만들어 저장

[3. 앱에 넣기]
- 각 가치의 만화 자리에, 〔주도성〕 만화와 똑같은 방식으로
- 4컷 자르기, 말풍선, 목소리, 자동 넘김, '생성형 AI로 제작' 표시까지

[4. 만화 모아보기]
- 다섯 편을 다 넣은 뒤 첫 화면 아래에 '만화 모아보기' 버튼
- 다섯 편을 골라 바로 볼 수 있게. 학생 진행(배지)에는 영향 없이`,
    extraWait: '다음 장을 보며 **깃헙 가입**하기 (토큰 안 듦)',
    check: '만화 모아보기로 다섯 편이 바로 열리나요? 시간이 넘치면 2~3가치까지만 넣어도 됩니다.' },

  /* 12-18 강사: 2차 강의부터 배포 점검 프롬프트를 빼고(P0 고정 규칙이 대신함), 깃헙 연결을 2차시 끝 만화 기다리는 시간으로 옮김.
     가입·저장소·Push·Pages 모두 토큰이 들지 않음. 옛 D 장(점검 프롬프트 포함)은 커밋 a3ec2c0 */
  { id: 'd', session: 2, kind: 'guide', ph: '확산', title: '깃헙에 연결해 두기', pg0: '깃헙 가입',
    big: 'AI가 만드는 동안, 토큰 없이',
    lead: '만화를 만드는 동안 깃헙에 가입하고, 다 만들어지면 저장소를 만들어 올려 둡니다. 깃헙도 AI Studio와 같은 개인 구글 계정으로 가입합니다.',
    guide: [
      { t: '**만화를 만드는 동안**: 새 탭에서 **github.com** → **Sign up**' },
      { t: '**Continue with Google** → **개인 구글 계정** 고르기 (AI Studio와 같은 계정)' },
      { t: '안내에 따라 **아이디**를 정하면 가입 끝. 메일 확인을 하라고 하면 메일로 온 코드를 넣습니다' },
      { pg: '깃헙에 연결', t: '**만화가 다 만들어진 뒤에** 아래를 이어서 합니다. AI가 만드는 도중에는 올리지 않습니다' },
      { img: 'img/guide/d1.webp', t: 'AI Studio 오른쪽 위 **깃헙 아이콘**' },
      { img: 'img/guide/da1.webp', t: '로그인 창이 뜨면 **Continue with Google**' },
      { img: 'img/guide/da2.webp', t: '방금 가입한 **개인 구글 계정** 고르기. 안 보이면 **다른 계정 사용**' },
      { img: 'img/guide/da3.webp', t: '**All repositories**를 고르고 **Install & Authorize**. 전에 연결한 적이 있으면 단추 이름이 **Save**입니다' },
      { pg: '저장소 만들고 올리기', img: 'img/guide/dg1.webp', t: '**Create new repository**' },
      { img: 'img/guide/da4.webp', t: '이름은 **영어로**, **설명(description)에는 아무 말이나 꼭** 적기. 비워 두면 다음으로 안 넘어갑니다. **Public** 고르고 → **Create GitHub repository**' },
      { img: 'img/guide/dr1.webp', t: '**Push changes to GitHub**: 이때 앱이 깃헙으로 올라갑니다' },
      { img: 'img/guide/da6.webp', t: '초록 칸 **currently in sync**를 확인하고, **↗**로 깃헙 열기' },
    ],
    notes: ['저장소 만들 때 **설명(description) 칸을 비우면 안 넘어감**(12-18 강사 확인). 아무 말이나 적게 하기. 권한은 **All repositories**, 전에 연결했던 분은 단추가 **Save**', '**깃헙도 AI Studio와 같은 개인 구글 계정으로.** 1차 강의 때 센에듀 계정으로 안 되는 분이 많았음', '가입·저장소·Push 모두 **AI를 쓰지 않아 토큰이 들지 않음**', 'AI가 만화를 만드는 **도중에는 Push하지 않기**. 반쯤 고친 파일이 올라갈 수 있음', '꼭 짚을 두 곳: 저장소를 만들 때 **Public**, 만든 뒤 **Push changes** 한 번. 빠지면 3차시에 Pages가 안 켜지거나 404', '못 끝낸 분은 3차시 배포 때 이어서', '저장소는 **AI Studio에서** 만듦(Create new repository). github.com에서 따로 만들지 않음', 'Pages는 여기서 켜지 않음(12-18 강사): 3차시 미션까지 다 만든 뒤 **페이지스로 배포하기** 장에서'],
    refs: [{ t: '깃헙 페이지스 사이트 만들기', u: 'https://docs.github.com/ko/pages/getting-started-with-github-pages/creating-a-github-pages-site', d: '깃헙 공식 안내 (한국어)' }] },

  /* ═════════════ 3차시 ═════════════ */
  { id: 's3', session: 3, kind: 'cover', title: '3차시', lead: '미션을 넣고 세상에 내보내기' },

  { id: 'p9a', session: 3, kind: 'step', ph: '제작', no: 'P9-1', title: '상황 미션 계획하기', where: 'Build',
    notes: [
      '지금 서약서는 약속을 읽지 않고 눌러도 배지가 나옴 → **만화로 보고 → 미션으로 해 보고 → 약속**',
      '미션은 퀴즈가 아니라 **실제 화면에서 해 보는 행동**: 알림 닫기, 말 바꾸기, 개인정보 가리기처럼',
      '12-18 강사: 미션이 비슷비슷해서 **학교급별 미션 종류 목록**을 넣음. 학교급 칸만 맞으면 중·고는 AI 답 검증, 출처·저작권, 조작 사진 찾기처럼 수준에 맞는 미션이 나옴',
      '코드를 만들기 전에 **글로 먼저** 봄(좁은 채팅창이라 표 대신 미션별 목록, 학생 화면에 나올 글 그대로). 애매한 지시와 뻔한 오답은 여기서 말로 고치기',
      '만화와 같은 인물·장면으로 이어지는지 확인',
    ],
    pt: '미션 5개를 글로 계획하기',
    prompt: `가치마다 '핵심 가치 설명'과 '약속' 사이에 넣을 '상황 미션'을 계획하자.
글로만 정리하고 앱은 아직 고치지 마.

[상황 미션이란] 퀴즈가 아니야
- 학생이 실제로 보는 화면(알림 창, 채팅방, 검색 결과, AI 답변 창, 발표 자료 등)을 흉내 낸 작은 화면에서
- 올바른 행동을 직접 해 보는 것

[미션 종류] 〔초등학생〕에게 맞는 것으로. 다섯 미션은 모두 다른 종류로
- 초등학생: 공부와 상관없는 알림 닫기, 속상한 말을 친절한 말로 바꾸기, 사진 속 개인정보 찾아 가리기, 할 일 순서 맞히기, 가져온 자료에 출처 붙이기
- 중학생: 단톡방·SNS 장면에서 대처 고르기, AI 답에서 틀린 곳 찾기, 질문(프롬프트) 고쳐 쓰기, 올리기 전 사진·글 점검하기, 출처 확인하고 표시하기
- 고등학생: AI 답의 근거 확인하기, 과제에서 AI를 쓴 범위 밝히기, 조작된 사진·영상의 단서 찾기, 저작권을 따져 자료 고르기, 치우친 답 고쳐 쓰기
- 목록은 예시야. 하나는 목록에 없는 새 종류로. 미션마다 그 가치의 뜻에 맞는 종류를 골라 줘
- 해 보는 방식도 서로 다르게: 골라 누르기, 순서 맞히기, 끌어다 놓기, 찾아 누르기, 고쳐 쓰기 등

[미션마다 쓸 것] 다섯 미션을 하나씩, 표 말고 목록으로. 학생 화면에 나올 글을 그대로
- 제목: 할 일이 보이는 짧은 말 (예: "공부와 상관없는 알림 닫기")
- 상황: 한 문장 (예: "수학 시간, 디벗에 알림이 왔어요.")
- 지시: 무엇을 어떻게 누르는지 한 문장 (예: "공부와 상관없는 알림만 ✕를 눌러 닫아요.")
- 누를 것 4~5개: 화면에 나올 글과 이모지, 정답인지 아닌지(순서 맞히기라면 맞는 순서)
- 틀렸을 때 힌트 한 줄, 다 했을 때 배운 점 한 줄

[기준]
- 〔초등학생〕이 실제로 겪을 법한 장면으로. 누가 봐도 뻔한 오답은 넣지 마
- 배운 점은 위에서 정한 그 가치의 약속과 이어지게`,
    check: '지시 한 문장만 읽고 무엇을 누를지 알 수 있나요? 마음에 안 드는 미션은 말로 바꿉니다. (예: "안전성 미션을 비밀번호 상황으로 바꿔 줘")' },

  { id: 'p9b', session: 3, kind: 'step', ph: '제작', no: 'P9-2', title: '미션 하나 먼저 완성하기', where: 'Build',
    notes: [
      '노하우 ⑥ 다시: 미션도 하나만 먼저, 마음에 들 때까지',
      '그림을 따로 그리지 않음. **이모지와 실제 화면처럼 생긴 카드**로 충분하고, 그래야 디자인이 앱과 어울림',
      '못생기게 나오면: "지금 앱의 색과 카드 모양을 그대로 써 줘", "지시 문장을 더 크게"', '끌기(드래그)도 됨. 디벗 손가락으로 되는지만 확인',
      '지시가 이해 안 되면: "처음 보는 학생이 한 문장만 읽고 할 수 있게 지시를 다시 써 줘"',
    ],
    pt: '미션 1개를 화면으로 만들기',
    prompt: `계획한 〔주도성〕 미션 하나만 먼저 만들어 줘. 다른 기능과 디자인은 그대로 둬.
핵심 가치 설명 다음에 나오고, 미션을 끝내야 약속으로 넘어가. 글은 계획에 쓴 그대로 넣어 줘.

[화면: 위에서 아래로]
1. '미션' 꼬리표와 제목
2. 상황 한 문장, 그 아래 지시 한 문장은 굵고 크게
3. 조작 화면: 진짜 디벗 화면처럼 보이는 카드 하나 (알림 창이면 알림 창처럼, 채팅방이면 말풍선처럼)
4. 결과 칸: 틀리면 힌트 한 줄, 다 하면 "미션 완료!"와 배운 점 한 줄, [약속 보러 가기] 버튼

[디자인]
- 지금 앱의 색, 글꼴, 카드 모양을 그대로. 새 색을 만들지 마
- 그림은 새로 그리지 말고 이모지를 크게
- 누를 수 있는 것은 버튼처럼 보이게, 손가락으로 누르기 좋은 크기로
- 스크롤 없이 한 화면에, 글씨는 크게

[동작]
- 끌기(드래그)를 쓰면 디벗에서 손가락으로도 되게
- 맞으면 색이 바뀌며 표시되고, 틀리면 살짝 흔들리며 힌트가 나와. 감점 없이 다시 할 수 있게

다 만든 뒤, 처음 보는 〔초등학생〕이 지시 한 문장만 읽고 할 수 있는지 보고, 어려우면 고쳐 줘.`,
    wait: '나머지 미션 4개의 **지시 문장** 읽고 고칠 말 적기',
    check: '직접 풀어 보세요. 아쉬운 곳은 한 가지씩 말로 고칩니다. (예: "지시 문장을 더 크게", "알림 카드를 진짜 알림처럼")' },

  { id: 'p9c', session: 3, kind: 'step', ph: '제작', no: 'P9-3', title: '나머지 미션 4개로 늘리기', where: 'Build',
    tabs: ['미션 4개', '움직임 고르기'],   // 12-18 쪽 단추 이름
    notes: ['기준작과 같은 화면 구성·디자인·동작으로 나머지 4개', '다섯 미션을 다 풀고 배지 5개, 다짐서까지 가 보기', '기다리는 동안 **움직임 이름** 둘러보기. "P11에 더하기"를 누르면 P11(사용자 편의성) 프롬프트의 "내 요청 더하기"에 쌓임'],
    pt: '나머지 미션 4개 만들기',
    prompt: `방금 만든 〔주도성〕 미션이 기준이야. 나머지 4개 미션을 만들어 줘.
다른 기능과 디자인은 그대로 둬.

[만드는 방식]
- 같은 화면, 같은 디자인, 같은 동작으로
- 누르는 방식과 글은 계획에 쓴 그대로
- 그림은 이모지로

[다 만든 뒤]
- 첫 화면 아래에 '미션 모아보기' 버튼: 다섯 미션을 골라 바로 해 볼 수 있게. 학생 진행(배지)에는 영향 없이`,
    wait: '아래 **움직임 이름**에서 넣고 싶은 것 2~3개 골라 **P11에 더하기**',
    motionsT: '기다리는 동안 둘러보기: 움직임 이름',
    motions: 'p11:0',   // 프롬프트 아래. "P11에 더하기"가 P11 상자의 내 요청 더하기에 줄을 쌓음
    say: {
      motionsTip: { h: '움직임도 **이름**으로', b: ['"멋지게 움직여" 대신 이름 하나. 고른 움직임은 P11 프롬프트에 붙습니다'] },
    },
    check: '다섯 미션을 모두 풀고 배지 5개, 다짐서까지 가나요? 미션 모아보기로 바로 열리나요?' },

  /* 12-16: 종이 쏟아지는 장면은 첫 장으로 옮기고, 여기는 주소 하나로 모두의 화면이 켜지는 그림(강사 요청) */
  { id: 'x3', session: 3, kind: 'hero', scene: 'spread', ph: '확산', title: '내 화면에서 모두의 화면으로',
    head: '내 화면에서,\n모두의 화면으로',
    cap: ['지금은 내 화면에만 있습니다', '주소 하나면, 모두에게 열립니다'],
    addr: 'https://우리학교.github.io/약속',
    notes: ['지금까지 만든 것은 아직 **내 화면 안에만** 있음. 가운데 켜진 화면 하나가 나', '다음 → **주소 하나**가 생기고, 옆으로 번지며 모두의 화면이 켜짐', '"이제 이 주소를 만들어 보겠습니다." 화면의 주소는 예시'] },

  { id: 'dfin', session: 3, kind: 'guide', ph: '확산', title: '페이지스로 배포하기', pg0: '다시 올리기',   // 12-18 강사: 바뀐 것 확인 → Push → Pages 켜기를 여기서
    big: '주소 하나로 전교생에게',
    lead: '미션까지 만든 앱을 다시 올리고, Pages를 켜서 주소를 만듭니다.',
    guide: [
      { img: 'img/guide/d1.webp', t: 'AI Studio 오른쪽 위 **깃헙 아이콘**' },
      { img: 'img/guide/dr1.webp', t: '바뀐 내용이 있다는 **ready to be pushed**를 확인하고 **Push changes to GitHub**' },
      { img: 'img/guide/da6.webp', t: '초록 칸 **currently in sync**를 확인하고, **↗**로 깃헙 열기' },
      { pg: 'Pages 켜기', img: 'img/guide/dg2.webp', t: '깃헙 저장소 위쪽 **Settings**' },
      { img: 'img/guide/d7.webp', t: '왼쪽 메뉴 **Pages**' },
      { img: 'img/guide/dg3.webp', t: 'Branch의 **None**을 눌러 **main** 고르기' },
      { pg: '저장하고 주소 보기', img: 'img/guide/dg4.webp', t: '**/ (root)** 그대로 두고 **Save**' },
      { img: 'img/guide/da7.webp', t: '위쪽에 **GitHub Pages source saved**가 뜨면 된 것' },
      { t: '1~2분 뒤 Pages를 새로고침하면 위쪽에 **주소**가 뜹니다. 눌러서 열어 봅니다' },
      { t: '**휴대폰과 디벗**으로도 열어 다짐서 PNG까지 해 봅니다' },
      { t: '**하얀 화면**이면 다음 장 **버셀로 배포하기**. 같은 저장소를 연결만 하면 대부분 열립니다' },
      { t: '아직 저장소가 없으면 2차시 끝 **깃헙에 연결해 두기** 장부터. 깃헙 연결이 안 되면 **깃헙 없이 배포하기** 장으로' },
    ],
    notes: ['손 들어 확인: **주소가 열린 분 / 하얀 화면인 분 / 아직 저장소가 없는 분**', '주소가 열린 분 → 바로 P10(스킬로 남기고 자료 받기)', '하얀 화면인 분 → 버셀. 연결만 하면 대부분 열림', 'Push 전에 깃헙 아이콘 창에서 **바뀐 파일 목록**이 보이면 올릴 것이 있다는 뜻. 이미 currently in sync면 그대로 Pages로', '처음 한 번만 Pages 켜기. 그 뒤로는 **Push changes**만 하면 같은 주소가 바뀜', '404 → 1~2분 더 기다리기. 그래도면 Public인지, Push 했는지, Pages에서 main과 /(root)를 저장했는지'] },

  /* 12-17: 1차 강의에서 페이지스로 안 된 두 분이 버셀·네틀리파이로 배포함 → 버셀 안내를 따로 한 장(강사 요청).
     va1은 실제 가입 화면, va2~va5는 설명용 그림. 버셀은 public 폴더가 있으면 그 안만 보여 줘서 vercel.json이 필요함(vercel build로 확인) */
  { id: 'dv', session: 3, kind: 'guide', ph: '확산', title: '버셀로 배포하기', pg0: '버셀 가입',   // 12-18 강사: 점검 프롬프트 뺌(옛 글은 커밋 845664b), 주소 이름 바꾸기 더함
    big: '페이지스가 안 열리면, 버셀로',
    lead: '깃헙 저장소를 그대로 버셀에 연결합니다. 페이지스가 잘 열린 분은 건너뛰어도 됩니다.',
    guide: [
      { img: 'img/guide/va1.webp', t: 'https://vercel.com/signup 열고 **Continue with GitHub**' },
      { img: 'img/guide/va2.webp', t: '깃헙 창에서 **Authorize Vercel**. 요금제를 물으면 **Hobby**(무료)' },
      { pg: '가져와서 올리기', img: 'img/guide/va3.webp', t: 'https://vercel.com/new 에서 내 저장소 옆 **Import**' },
      { img: 'img/guide/va4.webp', t: '설정은 그대로 두고 **Deploy**. 1분쯤 기다립니다' },
      { img: 'img/guide/va5.webp', t: '프로젝트 화면의 **Domains**에 있는 **짧은 주소**가 내 주소입니다' },
      { t: '휴대폰과 디벗으로 열어 봅니다. 다음에 고치면 **Push만** 하면 버셀도 저절로 바뀝니다' },
      { pg: '주소 이름 바꾸기', t: '프로젝트 위쪽 **Settings** → 왼쪽 **Domains**' },
      { t: '**○○.vercel.app** 주소 옆 **Edit** → 원하는 이름으로 바꾸고 **Save**' },
      { t: '이미 다른 사람이 쓰는 이름은 안 됩니다. 학교 이름 영문에 숫자를 붙여 봅니다 (예: seoul-es-pledge)' },
      { t: '바뀐 주소로 열어 보고, 이 주소를 산출물에 올립니다' },
    ],
    notes: ['페이지스가 된 분은 **P10**으로 먼저 보내고, 안 된 분만 이 장을 함께', '조건: 깃헙 저장소가 있고 **Push까지** 끝나 있을 것. 저장소가 없으면 2차시 끝 **깃헙에 연결해 두기** 장부터', '**버셀도 깃헙 계정으로 가입.** 저장소를 만든 그 깃헙 계정이어야 목록에 보임', '점검 프롬프트는 뺌(12-18 강사): 페이지스에서 하얀 화면인 앱(React)은 버셀이 저절로 조리(빌드)해서 대부분 그대로 열림. 404가 나면 아래 "이럴 땐 이렇게"의 말을 보내기', '보낼 주소는 **Domains의 짧은 주소**. 긴 주소는 다른 사람에게 로그인 화면이 나올 수 있음', '주소 이름은 **먼저 정한 사람이 임자**. 바꾼 뒤 옛 주소는 열리지 않을 수 있음', 'va2~va5 그림은 설명용이라 실제 화면과 조금 다를 수 있음', '네틀리파이(Netlify)로 한 분은 그 주소를 그대로 산출물에 올리면 됨'],
    refs: [{ t: '버셀: 깃헙 저장소 연결하기', u: 'https://vercel.com/docs/git/vercel-for-github', d: '버셀 공식 안내 (영어)' }, { t: '버셀: 주소(도메인) 다루기', u: 'https://vercel.com/docs/domains/working-with-domains', d: '버셀 공식 안내 (영어)' }] },

  /* 12-19 강사: 깃헙 가입·연결이 안 되는 분용. Export ZIP → 네틀리파이 드롭. nf1·nf2는 실제 화면, nf3·nf4는 설명용 그림.
     먼저 가입해야 함: 로그인하지 않으면 임시 비밀번호가 걸리고 한 시간 안에 사라짐. 2026-07-28 뒤에 가입한 팀은 처음에 비공개라 Make public이 필요(네틀리파이 공식 문서) */
  { id: 'dn', session: 3, kind: 'guide', ph: '확산', title: '깃헙 없이 배포하기', pg0: 'ZIP 받기',
    big: '깃헙이 안 되면, ZIP으로',
    lead: '깃헙 가입이나 연결이 안 되는 분만 합니다. 앱을 ZIP으로 받아 네틀리파이(Netlify)에 끌어다 놓습니다.',
    guideTip: { h: '깃헙이 되면, **깃헙으로 배포**하기를 권합니다', b: ['깃헙: 고친 뒤 **Push 한 번**이면 같은 주소가 바뀝니다', '네틀리파이: 고칠 때마다 **전체 ZIP을 다시 받아** 다시 올려야 합니다'] },
    guide: [
      { img: 'img/guide/lk5.webp', t: 'AI Studio 위쪽 **코드(Code)** → **Export** → **ZIP**으로 내려받기. 압축은 풀지 않습니다' },
      { pg: '가입하고 올리기', img: 'img/guide/nf1.webp', t: 'https://app.netlify.com/signup 열고 **Continue with Google** → 개인 구글 계정' },
      { t: '질문이 나오면 아무거나 고르거나 건너뜁니다. 요금제는 **Free**(무료)' },
      { img: 'img/guide/nf2.webp', t: 'https://app.netlify.com/drop 열고, 받은 **ZIP 파일**을 네모 칸에 **끌어다 놓기**' },
      { t: '잠시 기다리면 **○○.netlify.app** 주소가 나옵니다. 이게 내 주소입니다' },
      { pg: '모두에게 열기', img: 'img/guide/nf3.webp', t: '**Make public**이 보이면 누릅니다. 누르기 전에는 **나만** 볼 수 있습니다' },
      { t: '**휴대폰**으로 열어 봅니다. 로그인 화면 없이 바로 열리면 된 것' },
      { t: '이 주소를 **산출물**에 올립니다' },
      { pg: '고친 뒤 다시 올리기', t: '앱을 고치면 네틀리파이에는 **저절로 반영되지 않습니다**. 다시 올릴 곳을 꼭 확인합니다', cmp: [['x', 'drop 화면에 새로 올리기', '주소가 **새로 바뀝니다**. 이미 나눠 준 주소는 그대로 옛 화면'], ['o', '전에 올린 **내 프로젝트** 안에 올리기', '**같은 주소**에서 내용만 새로 바뀝니다']] },
      { img: 'img/guide/lk5.webp', t: 'AI Studio **코드(Code)** → **Export** → **ZIP**. 고친 곳만이 아니라 **전체를 다시** 받습니다' },
      { t: 'https://app.netlify.com 열고, 목록에서 **전에 올린 내 프로젝트**를 누릅니다' },
      { img: 'img/guide/nf4.webp', t: '그 프로젝트 **안에서** 이 칸에 새 ZIP을 넣습니다' },
      { t: '**같은 주소**를 열고 강력 새로고침: 윈도우 **Ctrl + Shift + R**, 맥 **⌘ + Shift + R**' },
    ],
    notes: ['**깃헙이 안 되는 분만.** 페이지스나 버셀로 된 분은 건너뛰기', '깃헙 가입이 "사용량이 많다"며 막히면 휴대폰 데이터로 가입해 보고, 그래도 안 되면 이 장으로', '**꼭 가입부터.** 가입 없이 올리면 비밀번호가 걸리고 한 시간 안에 사라짐', '**새로 가입한 계정은 비공개로 올라감** → Make public을 눌러야 학생이 볼 수 있음. 휴대폰으로 열어 보는 것이 가장 확실한 확인', '**깃헙이 되면 깃헙으로 배포를 관리하는 것을 권장.** 네틀리파이는 고칠 때마다 전체 ZIP을 새로 받아 다시 올려야 함', '다시 올릴 때 drop 화면에 놓으면 **주소가 바뀜** → 꼭 전에 올린 프로젝트로 들어가서', 'P10의 ZIP(스킬·그림 모음)과 **다른 ZIP**. 여기서는 앱 전체가 담긴 Export ZIP', 'nf3·nf4 그림은 설명용이라 실제 화면과 조금 다를 수 있음'],
    refs: [{ t: '네틀리파이 드롭 안내', u: 'https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/', d: '네틀리파이 공식 안내 (영어)' }, { t: '네틀리파이: 공개·비공개', u: 'https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/', d: '네틀리파이 공식 안내 (영어)' }] },

  /* 12-18 강사: '과정을 스킬로'가 자료 받기보다 뒤에 있어 ZIP을 두 번 만들었음 → 스킬(웹 서약서·만화·미션 3개)을 먼저 쓰고 ZIP 한 번. 옛 P12는 커밋 845664b */
  { id: 'p10', session: 3, kind: 'step', ph: '확산', no: 'P10', title: '스킬로 남기고 자료 모아 받기', where: 'Build',
    tabs: ['스킬로 남기기', 'ZIP 만들기', '받기'],
    big: '다음 자료는 스킬 하나로',
    say: {
      promptTip: { kn: 7, first: true, h: '과정을 **스킬**로 남겨라', b: ['오늘의 대화가 다음 웹앱의 설계도. **MD 파일**로 받아 둡니다'] },
      extra: { h: '스킬과 그림·문서·프롬프트를 **ZIP 하나로**', b: ['필요 없는 줄은 **지우고** 보내세요. 앱 코드는 담기지 않습니다'] } },
    notes: ['스킬 = 다음에도 그대로 꺼내 쓰는 작업 방법 문서. **웹 서약서 · 4컷 만화 · 상황 미션** 세 개', '다른 [자료](안내문, 규정, 계획서)에도 같은 흐름: 분석 → 기획 → 제작 → 확산', '받은 .md는 노하우 ①과 연결: 새 앱의 첫 대화에 스킬 파일을 첨부하고 "이 방법대로 만들어 줘"', '스킬을 먼저, ZIP은 그다음 **한 번만**(스킬까지 담기게)', '배포 확인 직후 보내는 프롬프트. 기다리는 동안 휴대폰·디벗으로 주소를 열어 보고, 하얀 화면인 분은 버셀', '강사가 ZIP을 만들 때 **약 3분 30초** 걸림. 받기 쪽 그림은 그때 결과(그때는 내려받기 페이지도 함께 만들었음)', '**리디렉션 알림**은 오류가 아님. 가운데 주소를 한 번 더 누르면 받아짐', '12-18 강사: "ZIP 파일로 줘"만 해도 링크를 만들어 줌 → 내려받기 페이지는 만들지 않음(옛 글은 커밋 845664b)', '목소리를 못 만든 분은 음성 파일이 빠진 채로 나옴(정상)', '코드까지 전부 받고 싶은 분: 코드 → **Export** (1차시 "AI Studio 둘러보기")', '시간이 모자라면 프롬프트만 보내 두고 받는 것은 연수 뒤에'],
    pt: '오늘의 과정을 스킬 문서로 정리하기',
    prompt: `지금까지 이 앱을 만든 과정을 다음에도 그대로 쓸 수 있는 스킬 문서로 정리해 줘. 이미 있으면 다시 다듬어 줘.
다른 학년·주제(예: 디지털 시민성, 저작권, 사이버 예절)의 교육용 웹앱을 만들 때도 쓸 수 있게.
앱 화면은 고치지 마.

[만들 문서] skills 폴더에 세 개
- webdesign_skill.md: 전체 과정. 언제 쓰는지 한 줄, 작업 흐름 한눈에, 단계별 재사용 프롬프트(바꿀 곳은 [대괄호]로), 만들며 생긴 오류와 해결, 마지막 점검 목록
- comic_skill.md: 4컷 만화 스킬. 주인공 외모, 그림체와 배경, 이야기 조건, 그림 프롬프트와 대사 형식, 목소리, 앱에 넣는 방식
- mission_skill.md: 상황 미션 스킬. 미션 종류를 고르는 기준, 미션마다 쓸 것, 화면 구성, 디자인, 동작

[지킬 것]
- 사람 이름, 이메일, 계정 정보는 적지 마`,
    wait: '휴대폰·디벗으로 내 배포 주소 열어 보기',
    extraTitle: '그림·문서·스킬을 ZIP으로 모으기',
    extraSub: '스킬 문서가 나오면, 이어서 {w}에 붙여 넣기',
    extra: `지금까지 만든 자료만 모아서 ZIP 파일 하나로 줘.
학생이 보는 화면과 기능은 그대로 둬.

[담을 것] 있는 것만
- skills 폴더: webdesign_skill.md, comic_skill.md, mission_skill.md
- prompt.md: 지금까지 내가 보낸 프롬프트를 순서대로, 원문 그대로
- docs 폴더: 기획안처럼 만들면서 나온 문서
- images 폴더: 배지, 만화 등 생성한 그림 원본
- audio 폴더: 만화 목소리 파일

[담지 말 것]
- 앱 코드
- 사람 이름, 이메일, 계정 정보, API 키

[다 되면]
- ZIP 파일을 받을 수 있는 링크를 알려 줘
- 빠진 것이 있으면 무엇이 왜 빠졌는지 알려 줘`,
    guide: [
      { pg: '받기', img: 'img/guide/zp1.webp', t: '다 되면 대화창에 **ZIP 링크**가 나옵니다. 그 링크를 누릅니다' },
      { img: 'img/guide/zp2.webp', t: '**리디렉션 알림**이 뜨면, 가운데 **주소를 한 번 더** 누르면 내려받아집니다' },
      { t: '받은 뒤 "**ZIP 파일은 지워 줘**"를 보냅니다. 그대로 올리면 누구나 받을 수 있습니다' },
    ],
    check: '압축을 풀어 스킬 3개와 그림이 다 열리나요? 빠진 것은 "〔안전성 만화〕가 ZIP에 없어. 넣어 줘"라고 보냅니다.' },

  { id: 'p11', session: 3, kind: 'step', ph: '확산', no: 'P11', title: '사용자 편의성 높이기', where: 'Build',
    tabs: ['편의 기능', '반응형'],   // 12-18 쪽 단추 이름
    lead: '교실에서 쓰기 편한 단추를 달고, 어느 기기에서나 보기 좋게 맞춥니다.',
    notes: ['배포를 먼저 지키고, 고치는 것은 그 뒤에. 고친 것을 주소에 반영하는 방법은 바로 다음 **"고친 뒤 다시 올리기"** 장에서 한 번에', '스티커 2종은 P5에서 이미 만듦(배지가 생기자마자). 여기서는 다짐서 예시와 버튼 정리만', '**반응형**: 같은 주소를 휴대폰·디벗·전자칠판에서 열면 화면 크기가 다 다름. 내 노트북에서만 보고 만들면 다른 기기에서 글자가 잘림. 시간이 없으면 설명만 하고 프롬프트는 연수 뒤에', 'P9-3에서 고른 움직임이 프롬프트 아래 **내 요청 더하기**에 들어 있음 → 함께 복사됨', '첫 화면에서 선생님이 바로 쓰는 것: 스티커 인쇄, 만화 모아보기(P8), 미션 모아보기(P9-3), 예시 둘러보기', '12-18 강사가 고른 편의 기능 3개: **처음부터 다시 하기**(다음 학생이 같은 디벗으로), **글자 크게**, **전자칠판 모드**'],
    pt: '교실에서 쓰기 편한 단추 달기',
    prompt: `교실에서 쓰기 편하게 아래 기능을 더하고, 첫 화면 버튼을 정리해 줘.
학생이 진행하는 흐름과 디자인은 그대로 둬.

[편의 기능] 화면 위쪽 구석에 작은 단추로, 어느 화면에서나 보이게
- 처음부터 다시 하기: 배지와 진행을 모두 지우고 첫 화면으로. 다음 학생이 같은 기기를 쓸 수 있게. 누르면 "처음부터 다시 할까요?"를 한 번 묻기
- 글자 크게: 누를 때마다 보통 → 크게 → 아주 크게. 화면 배치가 깨지지 않게
- 전자칠판 모드: 교실 앞 큰 화면에서 함께 볼 때. 글자와 버튼을 크게, 화면을 꽉 채우게. 다시 누르면 원래대로

[예시 둘러보기] 미리 보기 창으로만 열리게
- 다짐서 예시: 예시 이름과 서명, 약속 15개가 모두 들어간 완성된 다짐서

[첫 화면 버튼]
- 스티커 인쇄, 만화 모아보기, 미션 모아보기, 예시 둘러보기를 한 줄로 모아 줘
- 같은 크기, 같은 모양으로`,
    extraTitle: '모든 화면 크기에 맞추기 (반응형)',
    extraSub: '시간이 없으면 연수 뒤에, {w}에 붙여 넣기',
    extra: `이 앱을 반응형으로 다듬어 줘. 휴대폰, 태블릿, 노트북, 전자칠판 어디에서 열어도 보기 좋게.
디자인과 학생이 진행하는 흐름은 그대로 둬.

[화면별 모양]
- 휴대폰(너비 390px쯤): 위에서 아래로 한 줄에 하나씩
- 태블릿(세로 820px, 가로 1180px쯤): 돌려도 내용이 잘리지 않고 가운데에 오게
- 노트북·전자칠판(너비 1280px 이상): 뒷자리에서도 보이게 글자와 그림을 크게

[꼭 지킬 것]
- 옆으로 밀어야 보이는 부분이 없게
- 글자가 잘리거나 겹치지 않게
- 버튼은 손가락으로 누르기 쉬운 크기로
- 4컷 만화와 말풍선, 상황 미션, 서명 칸도 화면 크기에 맞게
- 다짐서를 그림으로 저장한 결과는 어느 기기에서나 똑같이

다 고치면 화면별로 무엇을 바꿨는지 짧게 알려 줘.`,
    say: { extra: { h: '**반응형** = 화면 크기에 맞춰 저절로 바뀌는 화면', b: ['주소는 하나, 여는 기기는 **휴대폰 · 디벗 · 노트북 · 전자칠판**', '확인은 **브라우저 창을 좁혔다 넓혔다** 해 보기, 디벗은 가로·세로로 돌려 보기', '한 곳만 이상하면: "휴대폰에서 다짐서 글자가 잘려. 휴대폰 화면만 고쳐 줘."'] } },
    check: '처음부터 다시 하기, 글자 크게, 전자칠판 모드가 어느 화면에서나 되나요? 첫 화면에서 다짐서 예시, 스티커, 만화, 미션을 바로 열 수 있나요?' },

  { id: 'repush', session: 3, kind: 'guide', ph: '확산', title: '고친 뒤 다시 올리기', pg0: '깃헙으로 배포한 분',
    big: '주소는 그대로, 내용만 새로',
    lead: '배포한 뒤에 고친 것은 저절로 바뀌지 않습니다. 고칠 때마다 이 순서로 다시 올립니다.',
    guide: [
      { img: 'img/guide/d1.webp', t: 'AI Studio 오른쪽 위 **깃헙 아이콘**' },
      { img: 'img/guide/dr1.webp', t: '"ready to be pushed"가 보이면 **Push changes to GitHub**' },
      { t: '**1~2분** 기다립니다. 페이지스도 버셀도 설정은 다시 하지 않습니다' },
      { t: '**같은 주소**를 열고 강력 새로고침: 윈도우 **Ctrl + Shift + R**, 맥 **⌘ + Shift + R**' },
      { t: '고친 곳이 보이면 끝. 이 주소를 다음 장에 올립니다' },
      { pg: 'ZIP으로 배포한 분', t: '**네틀리파이로 배포한 분만**: 전체 ZIP을 다시 받아(**Export → ZIP**), **전에 올린 내 프로젝트** 안에 올립니다', cmp: [['x', 'drop 화면에 새로 올리기', '주소가 **새로 바뀝니다**. 이미 나눠 준 주소는 그대로 옛 화면'], ['o', '전에 올린 **내 프로젝트** 안에 올리기', '**같은 주소**에서 내용만 새로 바뀝니다']] },
    ],
    notes: ['P10(스킬·자료 받기)·P11(편의성)에서 고친 것을 **한 번에** 올림', 'AI Studio에서 고친 것은 내 작업실에서만 바뀐 것. Push = 고친 원고를 진열대에 다시 올리기', '연수 뒤에 집에서 고쳐도 똑같이', 'ZIP을 받았으면 "ZIP 파일은 지워 줘"를 먼저 보내기. 그대로 올리면 배포 주소와 깃헙에서 누구나 받을 수 있음'] },

  { id: 'gallery', session: 3, kind: 'gallery', ph: '확산', title: '산출물 공유하기',
    lead: '서로의 웹 서약서를 둘러봅니다. 카드를 누르면 크게 열립니다.',
    notes: ['페이지스, 버셀, 네틀리파이 등 **어떤 배포 주소든** 올릴 수 있음', '작품 2~3개를 "함께 보기"로 크게 띄우기. 다음 장이 **고맙습니다**',
      '마무리 말: 같은 틀로 **단원 정리**도 만들 수 있음(5대 가치 → 핵심 개념 5개, 상황 미션 → 문제). 점수는 남지 않아 복습·형성평가용',
      '이 페이지는 계속 열려 있음 → **"전체 자료 보기"**로 다시 볼 수 있음'] },

  /* 마지막 장(12-16 강사 요청). last: 여기서 "다음"이 멈춤. 뒤의 문제 해결은 목차로 엶 */
  { id: 'thanks', session: 3, kind: 'hero', scene: 'close', ph: '확산', title: '고맙습니다', last: true,
    hook: '말 한마디로 시작해, 주소 하나가 되었습니다',
    head: '고맙습니다',
    addr: 'https://우리학교.github.io/약속',
    foot: '이 페이지에서 언제든 다시 볼 수 있습니다',
    notes: ['첫 장의 "우리 학교 약속을 웹으로 만들어 줘"가 **주소 하나**로 바뀐 것을 짚기', '"오늘 만든 주소를 디벗에 띄우면, 그게 바로 수업이 됩니다. 함께해 주셔서 고맙습니다"', '만족도 조사가 있으면 이 화면에서 안내'] },

  /* ═════════════ 도움 ═════════════ (연수생은 언제든 열 수 있음) */
  { id: 'help', session: 9, kind: 'help', title: '문제 해결',
    big: '막히면 여기부터',
    lead: '해 봐도 안 되면 손을 들어 강사에게 알려 주세요.' },
];
