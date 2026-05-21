// 도쿄 맛집 데이터
const TOKYO_FOOD = [
  // ── 신주쿠 ──────────────────────────────────
  { area:'신주쿠', cat:'meat', menu:'🍢 쿠시카츠 오마카세', name:'타츠키치 (Tatsukichi)', src:'세오', desc:'꼬치당 200엔, 눈앞 즉석 튀김. <strong>17시 오픈런 추천.</strong>', map:'Tatsukichi+Kushikatsu+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'meat', menu:'🍲 호르몬·카스 우동', name:'류노스 (Ryunosu)', src:'세오', desc:'가부키초. 곱창 육수 카스 우동이 <strong>숨은 시그니처.</strong>', map:'Ryunosu+Yakiniku+Kabukicho+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'meat', menu:'🥩 육회·우설·안창살 코스 (1만엔)', name:'신주쿠 야키니쿠 코스', src:'픽필름', desc:'LO 21:30. <strong>우설 식감이 압도적.</strong> 돈값 충분.', map:'Yakiniku+Course+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'izakaya', menu:'🍡 야키토리·연골 구이', name:'히노토리 (Hinotori)', src:'픽필름', desc:'심야 골목 이자카야. <strong>연골+시치미 조합 필수.</strong> 워크인 가능.', map:'Hinotori+Yakitori+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'izakaya', menu:'🍢 양파·대파 야키토리', name:'모치야키 카미아 (Kamia)', src:'세오', desc:'가부키초 직장인 성지. <strong>크리미 생맥주 도쿄 최고 수준.</strong>', map:'Kamia+Yakitori+Kabukicho+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'noodle', menu:'🍜 마늘육수 츠케멘', name:'타츠멘 (Tatsumen)', src:'픽필름', desc:'두꺼운 탄력 면 + 담백 마늘 육수. <strong>부드러운 차슈 일품.</strong>', map:'Tatsumen+Tsukemen+Shinjuku+Tokyo' },
  { area:'신주쿠', cat:'cafe', menu:'🍰 밀크 크레이프 케이크', name:'하브스 (HARBS)', src:'픽필름', desc:'NEX 타고 신주쿠 도착 직후 들르기 딱 좋음. <strong>과일 신선하고 달지 않음.</strong>', map:'HARBS+Shinjuku+Tokyo' },

  // ── 시부야·다이칸야마·에비스 ───────────────────
  { area:'시부야·다이칸야마·에비스', cat:'rice', menu:'🍱 계란 가츠동', name:'제이초 / 즈이초 (Jeicho)', src:'픽필름', desc:'도쿄 가츠동 1등. 소스 적셔도 극도로 바삭. <strong>11시 오픈 전 도착 필수.</strong>', map:'Zuicho+Katsudon+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'rice', menu:'🍙 수제 오니기리', name:'오니마루 (Onimaru)', src:'세오', desc:'편의점과 차원이 다른 주먹밥. <strong>포장해서 호텔 야식으로 완벽.</strong>', map:'Onimaru+Onigiri+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'noodle', menu:'🍜 굵은 면 츠케멘', name:'츠케멘 야스베 (Yasube)', src:'세오', desc:'면 양 무료 증량. <strong>남은 국물에 와리유 부어 마시는 게 현지인 팁.</strong>', map:'Tsukemen+Yasube+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'cafe', menu:'🥪 타마고 샌드위치', name:'카멜백 (Camelback)', src:'픽필름', desc:'바삭한 빵 + 달달한 계란말이. <strong>은은한 와사비 향 포인트.</strong> 600엔.', map:'Camelback+Sandwich+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'cafe', menu:'🍞 브릴레 프렌치토스트', name:'비스트로 로지우라 (Rosiura)', src:'픽필름', desc:'부라타 치즈·베이컨 곁들임. <strong>저녁엔 내추럴 와인 바로 변신.</strong>', map:'Bistro+Rosiura+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'izakaya', menu:'🍺 에비스 생맥주 샘플러', name:'에비스 브루어리 도쿄', src:'픽필름', desc:'⚠️ 20시 마감. 마신 뒤 <strong>38층 무료 전망대(도쿄타워 야경) 코스 강추.</strong>', map:'Yebisu+Brewery+Tokyo+Shibuya' },
  { area:'시부야·다이칸야마·에비스', cat:'izakaya', menu:'🥟 야키교자·차슈', name:'에비스노 야스베', src:'픽필름', desc:'아담하고 크리스피한 교자. <strong>맥주 2차 안주로 제격.</strong> 주말 밤 웨이팅.', map:'Ebisu+Yasube+Izakaya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'world', menu:'🍕 화덕 피자·파스타', name:'더 리고레토 (The Rigoletto)', src:'세오', desc:'스크램블 광장 근처 고급 이탈리안. <strong>데이트 코스 1순위.</strong>', map:'The+Rigoletto+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'world', menu:'🍲 대만 요리 (바왕·바지락)', name:'레이 (Rei)', src:'세오', desc:'센과 치히로의 바왕 판매 가게. <strong>18시 전 방문 필수.</strong>', map:'Rei+Taiwan+Restaurant+Shibuya+Tokyo' },
  { area:'시부야·다이칸야마·에비스', cat:'world', menu:'🌮 루프탑 멕시칸 코스', name:'하시엔다 델 시엘로', src:'세오', desc:'다이칸야마 루프탑. <strong>야경 + 불 쇼 + 만 원대 스테이크.</strong>', map:'Hacienda+del+Cielo+Daikanyama+Tokyo' },

  // ── 오모테산도·하라주쿠 ───────────────────────
  { area:'오모테산도·하라주쿠', cat:'meat', menu:'🥩 숯불 햄버그스테이크 정식', name:'히키니쿠토 코메', src:'픽필름', desc:'⚠️ 아침 9시 예약 필수. <strong>한바구 3개 + 갓 지은 밥, 육즙 폭발.</strong>', map:'Hikiniku+to+Kome+Harajuku+Tokyo' },
  { area:'오모테산도·하라주쿠', cat:'rice', menu:'🍱 두꺼운 가츠동', name:'돈카츠 하지메 (Hajime)', src:'픽필름', desc:'강남 추천 맛집. 두툼해도 전혀 느끼하지 않음. <strong>20~30분 웨이팅 가치 충분.</strong>', map:'Tonkatsu+Hajime+Omotesando+Tokyo' },
  { area:'오모테산도·하라주쿠', cat:'cafe', menu:'🍧 아사이 볼·코나 커피', name:'아일랜드 빈티지 커피', src:'세오', desc:'하와이 발 카페. <strong>그래놀라·과일 가득한 아사이 볼 브런치로 최적.</strong>', map:'Island+Vintage+Coffee+Omotesando+Tokyo' },
  { area:'오모테산도·하라주쿠', cat:'cafe', menu:'🥖 SNS 핫 샌드위치 빵·소금빵', name:'아만 다코탄 / 팡메종', src:'세오', desc:'동화 같은 인테리어. <strong>평일도 30분~1시간 대기.</strong> 조리 과정 직관 가능.', map:'Amam+Dacotan+Omotesando+Tokyo' },
  { area:'오모테산도·하라주쿠', cat:'world', menu:'🌮 멕시칸 코스 (지하 레스토랑)', name:'폰다 라 마드루가다', src:'세오', desc:'영화 코코 오마주 지하 공간. <strong>테이블 돌며 라이브 음악 퍼포먼스.</strong> 2인 약 8만 원.', map:'Fonda+de+la+Madrugada+Harajuku+Tokyo' },

  // ── 긴자·츠키지 ──────────────────────────────
  { area:'긴자·츠키지 시장', cat:'sushi', menu:'🦪 우메 카이센동 (해산물 덮밥)', name:'츠지한 (Tsujihan)', src:'픽필름', desc:'고소한 참깨 소스. <strong>밥 조금 남기면 도미 육수 오차즈케가 백미.</strong>', map:'Tsujihan+Kaisen+Don+Akasaka+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'sushi', menu:'🍣 가성비 스시·사시미 세트', name:'모토타네 (Mototane)', src:'세오', desc:'2~3천 엔에 두툼하고 신선한 스시. <strong>츠키지 숨은 가성비 강자.</strong>', map:'Mototane+Sushi+Tsukiji+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'sushi', menu:'🍣 참치 8피스 (대·중·속 뱃살)', name:'이타도리 초밥 (Itadori)', src:'픽필름', desc:'8:30 오픈. <strong>두꺼운 뱃살이 입안에서 녹아내림.</strong>', map:'Itadori+Sushi+Tsukiji+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'cafe', menu:'🥚 길거리 타마고야키 (계란말이)', name:'츠키지 타마고야키', src:'픽필름', desc:'만드는 과정 직관하는 재미. <strong>달달하고 폭신한 길거리 디저트.</strong>', map:'Tamagoyaki+Tsukiji+Market+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'rice', menu:'🍛 호르몬동 (곱창덮밥)', name:'키츠네야 (Kitsuneya)', src:'세오', desc:'백종원 스트리트 푸드 파이터 출연 노포. <strong>⚠️ 평일 오전 방문 필수, 13시 전 마감, 일요일 휴무.</strong>', map:'Kitsuneya+Tsukiji+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'rice', menu:'🍱 나고야식 장어덮밥 (히츠마부시)', name:'히츠마부시 빈초 (Bincho)', src:'픽필름', desc:'미츠코시 11층. <strong>4,000엔대에 바삭하고 고소한 장어.</strong>', map:'Hitsumabushi+Bincho+Ginza+Mitsukoshi+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'izakaya', menu:'🍺 사포로 퍼펙트 생맥주', name:'사포로 생맥주 스탠드바', src:'픽필름', desc:'서서 마시는 스탠딩 바. <strong>거품 극도로 부드럽고 탄산 밸런스 완벽.</strong>', map:'Sapporo+Draft+Beer+Stand+Ginza+Tokyo' },
  { area:'긴자·츠키지 시장', cat:'izakaya', menu:'🥃 위스키·사케 유료 시음', name:'리커 마운틴 긴자점', src:'픽필름', desc:'히비키 21년 등 고가 위스키를 <strong>10ml씩 저렴하게 테이스팅 후 구매 가능.</strong>', map:'Liquor+Mountain+Ginza+Tokyo' },

  // ── 이케부쿠로·고탄다·기타 ──────────────────
  { area:'이케부쿠로·고탄다·기타', cat:'noodle', menu:'🍜 베트남 하노이식 쌀국수', name:'포신 도쿄 (Pho Thin)', src:'세오', desc:'깊고 얼큰한 육수. <strong>일식에 질렸을 때 완벽한 해장.</strong>', map:'Pho+Thin+Tokyo+Ikebukuro' },
  { area:'이케부쿠로·고탄다·기타', cat:'noodle', menu:'🍜 두유 탄탄멘 + 치즈 리조또', name:'멘야 후루루 (Hululu)', src:'세오', desc:'하와이안 감성 라멘집. <strong>남은 국물에 치즈 리조또 비벼 먹는 조합이 시그니처.</strong>', map:'Menya+Hululu+Ikebukuro+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'noodle', menu:'🍤 튀김 우동 (타치구이)', name:'오니야마 우동 고탄다점', src:'세오', desc:'500~700엔 말도 안 되는 가성비. <strong>즉석 튀김 토핑 필수.</strong>', map:'Oniyama+Udon+Gotanda+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'meat', menu:'🍢 야키톤 (돼지 꼬치 전문)', name:'야키톤 히나타 (Hinata)', src:'세오', desc:'타베로그 평점 압도적 현지인 맛집. <strong>묵직하고 쫄깃한 돼지 부속 꼬치.</strong>', map:'Yakiton+Hinata+Ikebukuro+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'rice', menu:'🍱 유린기 정식·가라아게·중화 소바', name:'대중식당 소노다 (Sonoda)', src:'세오', desc:'목욕탕 타일 기사식당 감성. <strong>만 원 이하 유린기 정식, 직장인 성지.</strong>', map:'Sonoda+Gotanda+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'world', menu:'🌶️ 마라탕 (큰 냄비)', name:'손오공 마라탕 이케부쿠로', src:'세오', desc:'중국인 손님 절반 이상인 진짜 현지식. <strong>2인 5~6천 엔, 마라의 진수.</strong>', map:'Malatang+Ikebukuro+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'world', menu:'🥞 히로시마풍 오코노미야키', name:'히로키 (Hiroki) 시모키타자와', src:'세오', desc:'고독한 미식가 방영 맛집. 면이 들어가 포만감 엄청남. <strong>카운터 자리 추천.</strong>', map:'Hiroki+Okonomiyaki+Shimokitazawa+Tokyo' },
  { area:'이케부쿠로·고탄다·기타', cat:'cafe', menu:'🍝 보로네제 파스타·호주식 브런치', name:'라떼 그래픽 (Latte Graphic) 마치다점', src:'세오', desc:'도쿄 외곽 마치다. <strong>고층 탁 트인 감각적 인테리어 + 꾸덕한 파스타.</strong>', map:'Latte+Graphic+Machida+Tokyo' },
];

const CAT_META = {
  meat:    { label:'🥩 고기·야키니쿠·야키토리', cls:'meat' },
  noodle:  { label:'🍜 라멘·우동·면', cls:'noodle' },
  rice:    { label:'🍱 정식·덮밥', cls:'rice' },
  sushi:   { label:'🍣 스시·해산물', cls:'sushi' },
  cafe:    { label:'☕ 카페·디저트·빵', cls:'cafe' },
  izakaya: { label:'🍺 이자카야·술집', cls:'izakaya' },
  world:   { label:'🌮 이색·이국 요리', cls:'world' },
};

const AREA_ORDER = ['신주쿠','시부야·다이칸야마·에비스','오모테산도·하라주쿠','긴자·츠키지 시장','이케부쿠로·고탄다·기타'];

function renderFoodGuide(containerId, data) {
  const el = document.getElementById(containerId);
  if (!el) return;

  // Group by area then category
  const byArea = {};
  AREA_ORDER.forEach(a => { byArea[a] = {}; });
  data.forEach(r => {
    if (!byArea[r.area]) byArea[r.area] = {};
    if (!byArea[r.area][r.cat]) byArea[r.area][r.cat] = [];
    byArea[r.area][r.cat].push(r);
  });

  let html = '<div class="food-guide">';

  // Legend
  html += '<div class="food-legend">';
  Object.values(CAT_META).forEach(m => {
    html += `<span class="food-badge">${m.label}</span>`;
  });
  html += '</div>';

  AREA_ORDER.forEach(area => {
    const cats = byArea[area];
    if (!cats || Object.keys(cats).length === 0) return;
    html += `<div class="food-area"><div class="food-area-header"><h3>📍 ${area}</h3></div>`;

    const catOrder = ['meat','noodle','rice','sushi','cafe','izakaya','world'];
    catOrder.forEach(cat => {
      const items = cats[cat];
      if (!items) return;
      const m = CAT_META[cat];
      html += `<div class="food-cat-section"><p class="food-cat-label ${m.cls}">${m.label}</p><div class="food-cards">`;
      items.forEach(r => {
        html += `<div class="food-card">
          <div class="food-card-top"><strong>${r.name}</strong><span class="src-badge">📽 ${r.src}</span></div>
          <p class="food-menu">${r.menu}</p>
          <p class="food-desc">${r.desc}</p>
          <a href="https://maps.google.com/?q=${r.map}" target="_blank" class="food-map-btn">🗺 구글맵에서 보기</a>
        </div>`;
      });
      html += '</div></div>';
    });
    html += '</div>';
  });

  html += '</div>';
  el.innerHTML = html;

  // Re-trigger IntersectionObserver for newly added .food-area elements
  if (typeof io !== 'undefined') {
    el.querySelectorAll('.food-area').forEach(elem => {
      elem.classList.add('reveal');
      io.observe(elem);
    });
  } else {
    // fallback: just make them visible
    el.querySelectorAll('.food-area').forEach(elem => elem.classList.add('visible'));
  }
}
