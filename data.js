/*
 * 시드니 여행 — 모든 콘텐츠가 이 파일 하나에 있습니다.
 * 고치는 방법은 sydney/README.md를 보세요.
 *
 * 규칙
 * - 글자는 반드시 큰따옴표 "..." 안에 씁니다.
 * - 항목 끝에는 쉼표(,)를 붙입니다.
 * - 모르는 값은 "미정"으로 둡니다. 화면에 흐리게 "미정"으로 보입니다.
 * - 시각은 모두 시드니 현지 시간(24시간제, "09:05" 형식, 2월은 서머타임 UTC+11)입니다.
 *   한국 시간으로 적은 항목만 tz: "KST" 를 붙입니다.
 * - 장소의 en은 구글 지도 검색어이자 '크게 보기'에 쓰는 영어 이름입니다.
 * - 메뉴는 { en: "영어 이름", ko: "한국어 이름", desc: "설명", image: "" } 형식입니다.
 */
self.TRIP = {
  title: "시드니 여행",
  storageKey: "sydney",
  storiesTitle: "호주 이야기",
  city: "시드니",
  period: "2027년 2월 6일(토) ~ 13일(토)",

  // 현지 시간대: 2월 시드니는 서머타임이라 UTC+11, 한국보다 2시간 빨라요.
  tz: { offset: 11, label: "시드니" },

  // 끝 시각이 없는 그날 마지막 일정을 언제까지 '지금'으로 보여줄지 (시드니 시간)
  dayEnd: "23:30",

  // ───────────── 여행 전 화면 ─────────────
  departure: {
    date: "2027-02-06",
    time: "21:50",
    tz: "KST",
    place: "인천공항 1터미널",
    flight: "젯스타 JQ48",
    arriveDate: "2027-02-07",
    arrive: "10:05", // 시드니 도착 예정 (시드니 시간)
    meetTime: "19:00까지 (한국 시간)",
    meetPlace: "인천공항 1터미널 젯스타 카운터"
  },

  returnFlight: {
    date: "2027-02-13",
    time: "11:40",
    flight: "젯스타 JQ47 (인천 20:15 도착)",
    meet: "07:30 체크아웃 → 그린스퀘어역에서 공항 기차"
  },

  // ───────────── 날씨 ('지금' 화면) ─────────────
  weather: {
    lat: -33.87,
    lon: 151.21,
    timezone: "Australia/Sydney",
    season: "2월",
    normal: "낮 26도 안팎, 밤 19도 안팎 (한여름)",
    note: "자외선이 아주 강해요. 흐린 날도 선크림 SPF50을 발라요."
  },

  // ───────────── 지금 화면 위치 카드 ─────────────
  about: {
    title: "시드니는 여기예요",
    image: "images/map.svg",
    alt: "서울에서 시드니까지 비행 경로 지도",
    body: "인천에서 남쪽으로 약 8,300km, 비행기로 10시간 정도예요. 2월은 서머타임이라 시드니가 한국보다 2시간 빨라요. 계절은 정반대라 한여름이에요."
  },

  // ───────────── 동네 한눈에 ('지금' 화면 지도) ─────────────
  // n: 지도 번호 / stay: true면 빨간 점
  areas: {
    title: "시드니 한눈에",
    image: "images/sydney-areas.svg",
    intro: "시드니는 하버(만)를 사이에 두고 남쪽이 도심, 북쪽이 주택가예요. 동쪽은 태평양 해변, 남쪽 끝에 공항이 있어요. 우리 숙소는 도심과 공항 사이예요.",
    items: [
      { n: 1, name: "서큘러키 · 더 록스", desc: "오페라하우스와 하버브리지가 있는 시드니의 얼굴. 페리가 모두 여기서 떠나요." },
      { n: 2, name: "CBD (도심)", desc: "빌딩숲과 쇼핑가. 남쪽 끝 헤이마켓에 차이나타운이 있어요." },
      { n: 3, name: "달링하버 · 피어몬트", desc: "물가 산책길과 바랑가루. 서쪽 블랙와틀 베이에 새 피시마켓." },
      { n: 4, name: "포츠포인트 · 달링허스트", desc: "작은 바와 와인바가 몰린 동네. 바로 옆이 미술관이에요." },
      { n: 5, name: "서리힐스 · 패딩턴", desc: "카페, 식당, 편집숍 동네. 패딩턴 옥스퍼드 스트리트가 쇼핑 거리." },
      { n: 6, name: "본다이", desc: "시드니 대표 해변. 남쪽으로 해안길이 쿠지까지 이어져요." },
      { n: 13, name: "쿠지", desc: "해안길의 반대쪽 끝. 본다이보다 조용한 해변." },
      { n: 7, name: "맨리", desc: "서큘러키에서 페리로 30분. 바다 쪽 해변과 스노클 명소 셸리비치." },
      { n: 11, name: "모스만 · 타롱가", desc: "하버 북쪽 부촌. 타롱가 동물원, 차우더 베이(부야베스 식당)." },
      { n: 12, name: "왓슨스 베이", desc: "하버 입구 마을. 페리로 가서 피시앤칩스와 절벽 전망대." },
      { n: 8, name: "숙소 (그린스퀘어)", desc: "공항선 그린스퀘어역 근처. 공항도 시내도 기차로 10분 안팎.", stay: true },
      { n: 10, name: "킹스포드", desc: "숙소에서 가까운 아시아 식당 거리. 인도네시아 식당이 모여 있어요." },
      { n: 9, name: "공항 · 보타니 베이", desc: "국제선 1터미널. 1788년 영국 함대가 처음 닿은 만이에요." }
    ]
  },

  // ───────────── 여행 후 화면 ─────────────
  farewell: [
    "민기, 재동, 준열 6박 7일 수고 많았어요.",
    "사진은 단톡방에 모아 주세요."
  ],

  // ───────────── 지금 화면 알림 ─────────────
  // from/to: "날짜 시각", fromTz/toTz: "KST"면 한국 시간 (기본은 시드니 시간)
  nowNotices: [
    {
      from: "2027-02-07 10:05",
      to: "2027-02-07 12:00",
      title: "입국 신고서에 음식은 꼭 '있음'",
      body: "호주 검역은 아주 엄격해요. 과자·라면·육포 같은 음식이 있으면 입국 신고서(Incoming Passenger Card)에 '있음(Yes)'으로 체크하고 검사대에서 보여 주면 돼요. 신고 안 하고 걸리면 벌금이 커요."
    },
    {
      from: "2027-02-12 07:00",
      to: "2027-02-12 11:00",
      title: "피시마켓에서 뭐 먹을까",
      body: "회도 좋고, 그릴 랍스터나 피시앤칩스도 있어요. 10시 반에는 Tam Jiak(말레이시아)에서 이른 점심이에요.",
      place: "fishmarket"
    }
  ],

  // ───────────── 일정 ─────────────
  // time: 시작 시각 / end: 끝 시각(있을 때만) / timeLabel: 시각 대신 보여줄 말
  // place: 아래 places의 id (여러 곳이면 ["id1", "id2"])
  // gather: 이 일정이 집합이면 집합 장소를 적습니다.
  days: [
    {
      date: "2027-02-06",
      label: "출발",
      note: "설 당일 저녁 출발이에요. 기내 1박.",
      items: [
        { time: "19:00", tz: "KST", title: "인천공항 1터미널 집합", place: "", gather: "인천공항 1터미널 젯스타 카운터" },
        { time: "21:50", tz: "KST", title: "젯스타 JQ48 출발 (약 10시간)", place: "" }
      ]
    },
    {
      date: "2027-02-07",
      label: "1일차",
      note: "도착 · 하버 산책 · 천문대 피크닉",
      items: [
        { time: "10:05", title: "시드니 1터미널 도착 · 입국심사 · 검역 · 짐 찾기", place: "airport" },
        { time: "11:30", title: "공항 기차 → 그린스퀘어역 → 짐 보관 (숙소 사전 보관 가능 여부 확인 필요)", place: "stay", gather: "공항 기차역 (T1 국제선)" },
        { time: "13:00", title: "점심: 서큘러키에서 미트파이 · 피시앤칩스", place: "circularquay" },
        { time: "14:30", title: "하버 걷기: 더 록스 → 오페라하우스 → 보타닉 가든 → 미시즈 매쿼리스 체어", place: ["rocks", "opera", "mrsmacquarie"] },
        { time: "16:45", title: "숙소 체크인 · 샤워 후 17:30 출발", place: "stay" },
        { time: "18:10", end: "19:10", title: "천문대 언덕 피크닉 · 돗자리 펴고 하버브리지 바라보기", place: "observatoryhill" },
        { time: "19:30", title: "저녁: Tapavino (셰리 + 스페인 타파스)", place: "tapavino" },
        { time: "21:00", title: "바: Maybe Sammy (워크인)", place: "maybesammy" }
      ]
    },
    {
      date: "2027-02-08",
      label: "2일차",
      note: "왓슨스베이 · 본다이 · 저녁은 마술피리",
      items: [
        { time: "07:30", title: "숙소 출발 → 서큘러키 선착장", place: "circularquay", gather: "숙소 앞" },
        { time: "08:15", title: "왓슨스베이행 페리 · 운항 시각에 맞춰 출발", place: "watsons", alt: ["페리 대신 쿠지 → 본다이 해안길 6km 걷기 (08:30~11:00)"] },
        { time: "09:00", end: "10:00", title: "왓슨스베이 선착장 → 더 갭 전망대 → 갭 블러프 산책", place: ["thegap", "gapbluff"] },
        { time: "10:00", title: "380번 버스로 본다이 비치 이동 · 해변 산책", place: "bondi" },
        { time: "11:15", title: "본다이 아이스버그 오션풀 수영", place: "icebergspool", alt: ["수영 대신 본다이 해변에서 파라솔 펴고 쉬기"] },
        { time: "13:00", title: "점심: Icebergs Dining Room", place: "icebergs" },
        { time: "15:00", title: "본다이 해변에서 쉬기", place: "bondi" },
        {"time": "16:00", "title": "숙소 복귀 · 샤워", "place": "stay"},
        {"time": "17:30", "title": "서큘러키에서 이른 저녁", "place": "circularquay"},
        {"time": "18:45", "title": "오페라하우스 도착 · 입장 준비", "place": "opera"},
        {"time": "19:30", "title": "모차르트 〈마술피리〉 · 조앤 서덜랜드 극장 · E석", "place": "opera", "end": "22:20"},
        {"time": "22:20", "title": "공연 종료 후 숙소로", "place": "stay"}
      ]
    },
    {
      date: "2027-02-09",
      label: "3일차",
      note: "블루마운틴 · 기차 시각은 이동 목표예요",
      items: [
        {"time": "09:00", "title": "센트럴역에서 카툼바행 기차", "place": ""},
        {"time": "11:00", "title": "카툼바 도착 · 에코포인트로 이동", "place": ""},
        {"time": "11:30", "title": "세 자매봉 전망대", "place": "echopoint"},
        {"time": "12:30", "title": "카툼바에서 점심", "place": ""},
        {"time": "13:30", "title": "클리프 워크 · 전망대 따라 걷기", "place": "echopoint", "end": "15:30"},
        {"time": "15:30", "title": "루라 마을에서 커피 한 잔", "place": ""},
        {"time": "17:00", "title": "기차로 시드니 복귀", "place": ""},
        {"time": "19:30", "title": "광둥 요리 또는 킹스포드 인도네시아 음식", "place": ["wans", "ayamgoreng", "sedaprasa"]}
      ]
    },
    {
      date: "2027-02-10",
      label: "4일차",
      note: "헌터밸리 · 2안 Boutique Tours 기준 예시",
      items: [
        {"time": "06:15", "title": "숙소 출발 · 센트럴역으로", "place": ""},
        {"time": "07:00", "title": "머큐어 시드니 센트럴 픽업 예정 · 818 George St (Little Regent St 쪽)", "place": ""},
        {"time": "10:30", "title": "부티크 와이너리 시음 · 세미용과 쉬라즈 비교", "place": ""},
        {"time": "12:00", "title": "카페 점심과 와인 한 잔 · 투어 포함", "place": ""},
        {"time": "13:30", "title": "다른 와이너리와 치즈 시음 · 하루 총 3곳 이상", "place": ""},
        {"time": "18:00", "title": "18:30까지 시내 복귀 예상 · 숙소 가는 길에 장보기", "place": ""},
        {"time": "20:00", "title": "숙소에서 스테이크와 와인", "place": "stay"}
      ]
    },
    {
      date: "2027-02-11",
      label: "5일차",
      note: "맨리 · 부야베스",
      items: [
        { time: "09:00", title: "서큘러키 → 맨리 페리 (약 30분)", place: "manlyferry", gather: "서큘러키 3번 부두" },
        { time: "10:00", title: "셸리비치 스노클 (장비 대여)", place: "shelly" },
        { time: "12:30", title: "점심: 맨리 코르소", place: "manly" },
        { time: "14:00", title: "노스헤드 전망대 또는 맨리 워크 일부", place: "" },
        { time: "17:00", title: "페리로 복귀 · 숙소 정비", place: "" },
        { time: "19:30", title: "저녁: L'Héritage (부야베스) · 우버로 이동", place: "lheritage" }
      ]
    },
    {
      date: "2027-02-12",
      label: "6일차",
      note: "피시마켓 · 하버브리지 수영 · 춘절 차이나타운",
      items: [
        {"time": "08:30", "title": "피시마켓 · 흰살 회 또는 익힌 새우와 피시앤칩스", "place": "fishmarket"},
        {"time": "10:30", "title": "이른 점심 · Tam Jiak", "place": "tamjiak"},
        {"time": "11:30", "title": "피어몬트에서 바랑가루까지 물가 산책", "place": "barangaroo"},
        {"time": "13:00", "title": "NSW 주립미술관 또는 패딩턴 쇼핑", "place": ["artgallery", "paddington"]},
        { time: "14:45", title: "숙소에서 짐 1차 정리 · 수영복과 수건 챙기기", place: "stay" },
        { time: "15:20", title: "그린스퀘어역 → 센트럴역 환승 → 밀슨스 포인트역", place: "" },
        { time: "16:00", end: "17:20", title: "노스 시드니 올림픽 풀 · 하버브리지 아래에서 수영 후 샤워", place: "northpool", alt: ["야외 풀 대관 시 루나파크 앞에서 하버브리지 전망을 보며 산책"] },
        { time: "17:20", title: "밀슨스 포인트 선착장 → 서큘러키 페리 · 오페라 바까지 도보", place: "circularquay" },
        { time: "18:00", title: "하버 전망 아페리티보 · 로제 한 잔", place: "operabar" },
        { time: "19:15", end: "20:00", title: "춘절 차이나타운 산책 · 금요 야시장", place: "chinatownmarket", alt: ["야시장에서 간식과 길거리 음식 구경 · 저녁 식사는 따로"] },
        { time: "20:00", title: "저녁 · Ho Jiak Haymarket (페낭식 말레이시아 음식)", place: "hojiak" },
        { time: "22:00", title: "바: Ramblin' Rascal Tavern (코냑·브랜디)", place: ["ramblin", "baxter", "mamak"] }
      ]
    },
    {
      date: "2027-02-13",
      label: "귀국",
      note: "체크아웃 10시 전",
      items: [
        { time: "07:30", title: "체크아웃", place: "stay", gather: "숙소 앞" },
        { time: "08:00", title: "그린스퀘어역 → 공항 기차 → 1터미널", place: "airport" },
        { time: "09:10", title: "공항 도착 (출발 2시간 30분 전)", place: "airport" },
        { time: "11:40", title: "젯스타 JQ47 출발", place: "" },
        { time: "20:15", tz: "KST", title: "인천 1터미널 도착", place: "" }
      ]
    }
  ],

  // ───────────── 장소 ─────────────
  // en: 구글 지도 검색어 / short: 일정 화면에 한 줄로 보이는 설명
  places: [
    {
      id: "stay",
      name: "숙소",
      en: "Green Square Station",
      type: "숙소",
      desc: "침실 3개, 욕실 2개, 주방과 세탁기·건조기가 있는 아파트예요. 그린스퀘어역(공항선)까지 걸어서 약 7분, 공항과 센트럴역 모두 한 번에 가요. 그린스퀘어 상권(마트·식당)은 걸어서 3분이에요.",
      image: ""
    },
    {
      id: "airport",
      name: "시드니 공항 1터미널 (국제선)",
      en: "Sydney Airport T1 International Terminal",
      type: "공항",
      desc: "국제선 터미널이에요. 지하의 공항 기차(Airport Link)를 타면 그린스퀘어역까지 세 정거장(국내선 → 마스콧 → 그린스퀘어), 약 10분이에요. 공항역은 이용료가 따로 붙어서 셋이면 우버와 값이 비슷할 수 있어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Sydney_Airport_Terminal_1a.jpg/960px-Sydney_Airport_Terminal_1a.jpg",
      credit: "사진: MDRX, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "circularquay",
      name: "서큘러키",
      en: "Circular Quay",
      short: "페리 터미널. 오페라하우스와 하버브리지 사이예요.",
      type: "명소",
      desc: "페리가 드나드는 시드니 항구의 중심이에요. 오페라하우스와 하버브리지가 양옆에 있어요. 점심은 근처에서 호주식 미트파이나 피시앤칩스로 가볍게 먹어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Circular_Quay_Ferry_Terminal_from_Sydney_Ferry_Supply_Sydney_Harbour_P1350158.jpg/960px-Circular_Quay_Ferry_Terminal_from_Sydney_Ferry_Supply_Sydney_Harbour_P1350158.jpg",
      credit: "사진: John Robert McPherson, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "rocks",
      name: "더 록스",
      en: "The Rocks Sydney",
      short: "시드니에서 가장 오래된 동네, 사암 골목",
      type: "명소",
      desc: "1788년 영국 첫 이주민이 자리 잡은 동네예요. 사암으로 지은 옛 건물과 골목, 오래된 펍이 남아 있어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Sydney_%28AU%29%2C_The_Rocks%2C_George_Street_--_2019_--_3567.jpg/960px-Sydney_%28AU%29%2C_The_Rocks%2C_George_Street_--_2019_--_3567.jpg",
      credit: "사진: Dietmar Rabich, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "opera",
      name: "시드니 오페라하우스",
      en: "Sydney Opera House",
      type: "명소",
      desc: "첫날은 외관을 보고 월요일 저녁에는 공연을 볼 예정이에요. 지붕 타일을 가까이서 보면 흰색과 미색 두 가지가 섞여 있어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Sydney_Opera_House_-_Dec_2008.jpg/960px-Sydney_Opera_House_-_Dec_2008.jpg",
      credit: "사진: Diliff, CC BY-SA 3.0 / 위키미디어 커먼즈"
    },
    {
      id: "mrsmacquarie",
      name: "미시즈 매쿼리스 체어",
      en: "Mrs Macquarie's Chair",
      short: "오페라하우스 + 하버브리지가 한 프레임",
      type: "전망",
      desc: "로열 보타닉 가든 끝 바위 의자예요. 오페라하우스와 하버브리지가 한 사진에 담기는 자리예요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Amazing_sunset_view_from_Macquarie%27s_Chair.jpg/960px-Amazing_sunset_view_from_Macquarie%27s_Chair.jpg",
      credit: "사진: Prajwal433, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "tapavino",
      name: "Tapavino",
      en: "Tapavino Bulletin Place Sydney",
      short: "호주 최초의 셰리 바. 셰리 80종 이상 잔술",
      type: "타파스·셰리",
      desc: "2012년 문을 연 호주 최초의 셰리 바예요. 불러틴 플레이스 골목 안에 있어요. 셰리를 80종 넘게 잔으로 팔고 스페인 타파스를 함께 내요. 로제·스페인 와인도 있어요. 일요일이라 할증(10~15%)이 붙을 수 있어요. 예약 권장. 식사형 대안: Balcon by Tapavino (CBD).",
      image: "",
      menuTitle: "셰리 고르는 법",
      menu: [
        { en: "Fino", ko: "피노", desc: "가장 가볍고 드라이해요. 차갑게 마시는 식전주.", image: "" },
        { en: "Manzanilla", ko: "만사니야", desc: "피노와 비슷한데 바닷가 숙성이라 짭조름해요. 해산물과 잘 맞아요.", image: "" },
        { en: "Amontillado", ko: "아몬티야도", desc: "피노를 더 숙성시켜 고소하고 진해요.", image: "" },
        { en: "Oloroso", ko: "올로로소", desc: "진하고 묵직하지만 달지 않아요. 고기와 잘 맞아요.", image: "" },
        { en: "Pedro Ximénez", ko: "페드로 히메네스 (PX)", desc: "건포도처럼 아주 달아요. 디저트 대신.", image: "" },
        { en: "Could we get a sherry flight?", ko: "셰리 여러 잔 비교 세트", desc: "직원에게 이렇게 말하면 몇 가지를 조금씩 맞춰 줘요.", image: "" }
      ]
    },
    {
      id: "maybesammy",
      name: "Maybe Sammy",
      en: "Maybe Sammy Sydney",
      short: "세계 50대 바 단골. 워크인 전용",
      type: "바",
      desc: "더 록스에 있는 칵테일 바예요. 세계 50대 바 리스트에 꾸준히 오르는 곳이에요. 예약 없이 줄 서서 들어가요. 복장은 스마트 캐주얼. 첫날이라 여기까지만.",
      image: ""
    },
    {
      id: "coastalwalk",
      name: "쿠지 → 본다이 해안길",
      en: "Coogee to Bondi Coastal Walk",
      short: "약 6km, 브론테·클로벨리 오션풀 경유",
      type: "산책",
      desc: "바닷가 절벽을 따라 걷는 약 6km 길이에요. 브론테, 클로벨리 오션풀을 지나 본다이에서 끝나요. 그늘이 거의 없어서 물과 선크림 필수예요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Bondi_coastal_walk_-_panoramio.jpg/960px-Bondi_coastal_walk_-_panoramio.jpg",
      credit: "사진: Maurice van Creij, CC BY 3.0 / 위키미디어 커먼즈"
    },
    {
      id: "northpool",
      name: "노스 시드니 올림픽 풀",
      en: "North Sydney Olympic Pool",
      type: "수영",
      desc: "루나파크 옆 하버브리지가 바로 보이는 50m 야외 온수풀이에요. 성인 1회 A$11 기준. 학교 대회로 야외 풀을 대관할 수 있어 방문 전 수영장 홈페이지에서 레인 현황을, 교통 앱에서 돌아갈 페리 시간을 확인해요. 수건과 갈아입을 옷을 챙겨요.",
      image: "",
      credit: ""
    },
    {
      id: "icebergspool",
      name: "본다이 아이스버그 오션풀",
      en: "Bondi Icebergs Pool",
      type: "수영",
      desc: "파도가 넘어 들어오는 바닷물 수영장이에요. 유료. 목요일은 청소로 쉬어서 월요일에 넣었어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bondi_Icebergs_%285848281116%29.jpg/960px-Bondi_Icebergs_%285848281116%29.jpg",
      credit: "사진: Alex Proimos, CC BY 2.0 / 위키미디어 커먼즈"
    },
    {
      id: "icebergs",
      name: "Icebergs Dining Room",
      en: "Icebergs Dining Room and Bar Bondi",
      short: "오션풀 위 통유리 이탈리안. 예약",
      type: "식당",
      desc: "오션풀 바로 위 통유리 레스토랑이에요. 1인 약 A$130~170. 실내는 스마트 캐주얼이라 수영 끝나면 옷 갈아입고 신발 신고 가요. 창가 자리는 2~3주 전에 예약해요. 캐주얼 대안: North Bondi Fish (피시 타코, 사시미).",
      image: "",
      menuTitle: "고를 때",
      menu: [
        { en: "Crudo", ko: "크루도", desc: "날생선을 올리브유·시트러스로 버무린 전채예요.", image: "" },
        { en: "Grilled fish of the day", ko: "오늘의 생선 구이", desc: "", image: "" },
        { en: "Pasta", ko: "파스타", desc: "", image: "" }
      ]
    },
    {
      id: "bondi",
      name: "본다이 비치",
      en: "Bondi Beach",
      type: "해변",
      desc: "시드니에서 가장 유명한 해변이에요. 빨강·노랑 깃발 사이에서만 수영해요 (안전요원 구역).",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sydney_%28AU%29%2C_Bondi_Beach_--_2019_--_2354.jpg/960px-Sydney_%28AU%29%2C_Bondi_Beach_--_2019_--_2354.jpg",
      credit: "사진: Dietmar Rabich, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "wans",
      name: "Wan's Cantonese",
      en: "Wan's Cantonese Darlinghurst",
      short: "홍콩식 광둥 요리. 전부 익힌 요리",
      type: "중식",
      desc: "달링허스트(서리힐스 옆)의 홍콩식 광둥 레스토랑이에요. 광둥식 해산물 요리를 내는데 예약.",
      image: ""
    },
    {
      id: "fishmarket",
      name: "시드니 피시마켓",
      en: "Sydney Fish Market",
      short: "2026년 1월 새로 연 남반구 최대 수산시장",
      type: "시장",
      desc: "2026년 1월 19일 새 건물로 문을 연 남반구 최대 수산시장이에요. 경매장을 위에서 구경할 수 있어요. 아침 7시부터 열어요. 할리부트는 호주에 없어서 흰살 회는 킹피시·플랫헤드·스내퍼로 먹어요. 라이트레일 L1 피시마켓역.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/SydneyFishMarket2026.jpg/960px-SydneyFishMarket2026.jpg",
      credit: "사진: ColonelLight, CC0 / 위키미디어 커먼즈",
      menuTitle: "먹을 것",
      menu: [
        { en: "Kingfish sashimi", ko: "킹피시 사시미", desc: "호주 대표 흰살 회. 방어와 비슷해요.", image: "" },
        { en: "Flathead / Snapper sashimi", ko: "플랫헤드 · 스내퍼 사시미", desc: "담백한 흰살 생선이에요.", image: "" },
        { en: "Sea urchin", ko: "성게", desc: "", image: "" },
        { en: "Grilled lobster", ko: "그릴 랍스터", desc: "통째로 구운 랍스터.", image: "" },
        { en: "Fish and chips", ko: "피시앤칩스", desc: "", image: "" }
      ]
    },
    {
      id: "tamjiak",
      name: "Tam Jiak",
      en: "Tam Jiak Sydney Fish Market",
      short: "Ho Jiak 셰프의 피시마켓 지점",
      type: "말레이시아",
      desc: "Ho Jiak의 준다 쿠 셰프가 피시마켓에 연 말레이시아 식당이에요. 해산물을 볶고 끓인 요리를 내요.",
      image: "",
      menuTitle: "추천",
      menu: [
        { en: "Char kway teow", ko: "차퀘이테우", desc: "불맛 나는 납작 쌀국수 볶음이에요.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Charkwayteow.JPG/960px-Charkwayteow.JPG", credit: "사진: Chen Siyuan, 퍼블릭 도메인 / 위키미디어 커먼즈" }
      ]
    },
    {
      id: "observatoryhill", name: "천문대 언덕 공원", en: "Observatory Hill Park Sydney", type: "공원", short: "하버브리지 전망 피크닉", desc: "천문대 건물 밖 다리가 보이는 잔디밭에 돗자리를 펴요. 입장이 늦어지면 오후 하버 산책을 줄여요. 저녁 식당까지 걸어갈 시간도 남겨둬요.", image: ""
    },
    {
      id: "thegap", name: "더 갭 전망대", en: "The Gap Lookout Watsons Bay", type: "전망대", desc: "선착장에서 로버트슨 공원을 가로질러 태평양 쪽 절벽 전망대로 가요.", image: ""
    },
    {
      id: "gapbluff", name: "갭 블러프", en: "Gap Bluff Watsons Bay", type: "산책", desc: "더 갭에서 북쪽으로 이어지는 길을 따라 걷고 버스 정류장으로 돌아와요.", image: ""
    },
    {
      id: "watsons",
      name: "왓슨스 베이",
      en: "Watsons Bay Sydney",
      short: "페리로 가는 바닷가 마을 + 절벽 전망대",
      type: "바다",
      desc: "서큘러키에서 페리로 가는 하버 입구의 작은 마을이에요. 물가에서 피시앤칩스를 먹고, '더 갭' 절벽 전망대까지 10분만 걸으면 태평양이 내려다보여요.",
      image: ""
    },
    {
      id: "taronga",
      name: "타롱가 동물원 (대안)",
      en: "Taronga Zoo Sydney",
      short: "페리로 가는 하버 언덕 동물원",
      type: "동물원",
      desc: "서큘러키에서 페리로 12분 정도예요. 기린 뒤로 시내 스카이라인이 보이는 게 유명해요. 페더데일처럼 캥거루에게 직접 먹이를 주는 곳은 아니에요.",
      image: ""
    },
    {
      id: "barangaroo",
      name: "바랑가루",
      en: "Barangaroo Reserve",
      type: "산책",
      desc: "피어몬트에서 하버를 따라 바랑가루까지 걸어요. 새로 정비된 물가 공원이에요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Barangaroo_Reserve_View1_201708.jpg/960px-Barangaroo_Reserve_View1_201708.jpg",
      credit: "사진: Wpcpey, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "artgallery",
      name: "NSW 주립미술관",
      en: "Art Gallery of New South Wales",
      short: "신관 시드니 모던. 상설 무료",
      type: "미술관",
      desc: "상설 전시는 무료예요. 2022년에 연 신관(시드니 모던)과 1909년 본관이 정원으로 이어져 있어요. 하이라이트는 메뉴를 펼쳐 보세요. 신관 테라스에서 울루물루 바다가 보여요.",
      menuTitle: "하이라이트",
      menu: [
        { en: "Sydney Modern building", ko: "신관 건물 자체", desc: "프리츠커상을 받은 일본 건축사무소 SANAA 설계. 유리 상자들이 계단처럼 바다 쪽으로 내려가요.", image: "" },
        { en: "The Tank", ko: "더 탱크", desc: "신관 지하, 2차 세계대전 때 해군 연료 탱크를 개조한 전시장. 기둥 숲 같은 어두운 공간이 볼거리예요. 전시는 계속 바뀌니 그때 뭐 하는지 확인.", image: "" },
        { en: "Yiribana Gallery", ko: "이리바나 갤러리", desc: "신관 입구층, 호주 원주민·토레스 해협 섬 주민 미술 전용관. 호주에서만 제대로 볼 수 있는 컬렉션이에요.", image: "" },
        { en: "Flowers that Bloom in the Cosmos", ko: "쿠사마 야요이, 우주에 피는 꽃", desc: "신관 바깥 울루물루 쪽에 있는 스테인리스 꽃 조형물. 사진 포인트.", image: "" },
        { en: "Grand Courts", ko: "본관 그랜드 코트", desc: "본관 1층, 19세기 호주·유럽 회화가 걸린 옛 전시실. 신관과 분위기가 정반대예요.", image: "" }
      ],
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sydney_%28AU%29%2C_Art_Gallery_of_New_South_Wales_--_2019_--_3103.jpg/960px-Sydney_%28AU%29%2C_Art_Gallery_of_New_South_Wales_--_2019_--_3103.jpg",
      credit: "사진: Dietmar Rabich, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "hernandez",
      name: "Bar Hernandez",
      en: "Bar Hernandez Potts Point",
      short: "베르무트 탭 + 짭짤한 안주",
      type: "바",
      desc: "포츠포인트의 작은 바예요. 베르무트를 탭으로 따라 줘요. 저녁 식당(Dear Sainte Éloise)까지 걸어서 가요.",
      image: ""
    },
    {
      id: "sainteeloise",
      name: "Dear Sainte Éloise",
      en: "Dear Sainte Eloise Potts Point",
      short: "와인바 겸 레스토랑. 크루도 + 스테이크",
      type: "식당",
      desc: "포츠포인트 골목의 와인바 겸 레스토랑이에요. 와인 리스트로 상을 받은 곳이라 로제도 여기서 마셔요. 메뉴는 철마다 바뀌어요. 예약.",
      image: "",
      menuTitle: "고를 때",
      menu: [
        { en: "Fish crudo", ko: "피시 크루도", desc: "세비체 같은 날생선 전채. 아페리티보로.", image: "" },
        { en: "Steak", ko: "스테이크", desc: "", image: "" },
        { en: "Whole fish", ko: "통생선 구이", desc: "", image: "" }
      ]
    },
    {
      id: "featherdale",
      name: "페더데일 야생동물공원",
      en: "Featherdale Sydney Wildlife Park",
      short: "캥거루 먹이주기 · 쿼카",
      type: "동물원",
      desc: "캥거루·왈라비 구역에 들어가 직접 먹이를 줄 수 있어요 (먹이 컵 유료). 코알라도 있어요. 쿼카 인카운터는 유료 사전 예약이고 세션당 인원 제한이 있어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Featherdale_wallabies_having_breakfast.jpg/960px-Featherdale_wallabies_having_breakfast.jpg",
      credit: "사진: Ypsilon from Finland, CC0 / 위키미디어 커먼즈"
    },
    {
      id: "echopoint",
      name: "에코포인트 (세 자매봉)",
      en: "Echo Point Lookout Katoomba",
      type: "전망",
      desc: "블루마운틴의 대표 전망대예요. 세 자매봉 바위가 정면에 보여요. 여름 폭염·산불 경보 때는 길이 닫힐 수 있어요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Three_sisters_z_Echo_Point_-_panoramio.jpg/960px-Three_sisters_z_Echo_Point_-_panoramio.jpg",
      credit: "사진: Pavel Špindler, CC BY 3.0 / 위키미디어 커먼즈"
    },
    {
      id: "ayamgoreng",
      name: "Ayam Goreng 99",
      en: "Ayam Goreng 99 Kingsford",
      short: "20년 넘은 인도네시아 치킨 노포",
      type: "인도네시아",
      desc: "킹스포드 앤작 퍼레이드의 인도네시아 노포예요. 허름하지만 싸고 맛있어요. 숙소에서 가까워요.",
      image: "",
      menuTitle: "추천",
      menu: [
        { en: "Ayam goreng", ko: "아얌 고렝", desc: "양념 프라이드치킨이에요. 가게 이름이 이 메뉴예요.", image: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Ayam_goreng_%282%29.JPG", credit: "사진: Wagino 20100516, CC BY-SA 3.0 / 위키미디어 커먼즈" },
        { en: "Sambal", ko: "삼발", desc: "매운 양념장. 조금씩 찍어요.", image: "" }
      ]
    },
    {
      id: "sedaprasa",
      name: "Sedap Rasa (대안)",
      en: "Sedap Rasa Kingsford",
      short: "드라이 렌당으로 유명",
      type: "인도네시아",
      desc: "같은 거리의 인도네시아 식당이에요. 파당식 드라이 렌당(소고기 커리 조림)으로 유명해요.",
      image: ""
    },
    {
      id: "manlyferry",
      name: "맨리 페리",
      en: "Manly Ferry Circular Quay Wharf 3",
      type: "이동",
      desc: "서큘러키에서 맨리까지 약 30분이에요. 오페라하우스와 하버브리지를 물 위에서 보는 가장 싼 방법이에요. 교통카드 대신 신용카드를 단말기에 탭하면 돼요.",
      image: ""
    },
    {
      id: "shelly",
      name: "셸리비치",
      en: "Shelly Beach Manly",
      type: "스노클",
      desc: "해양보호구역이라 물고기가 많고 파도가 잔잔해요. 맨리 해변 끝에서 걸어서 10~15분. 장비는 근처에서 빌려요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Shelly_Beach_in_Manly_Sydney_Australia.jpg/960px-Shelly_Beach_in_Manly_Sydney_Australia.jpg",
      credit: "사진: Hardlinerr, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "manly",
      name: "맨리 코르소",
      en: "The Corso Manly",
      type: "거리",
      desc: "페리 부두에서 맨리 해변까지 이어지는 보행자 거리예요. 점심은 여기서.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/The_Corso_Manly_2011.jpg/960px-The_Corso_Manly_2011.jpg",
      credit: "사진: Terrazzo, CC BY 2.0 / 위키미디어 커먼즈"
    },
    {
      id: "lheritage",
      name: "L'Héritage",
      en: "L'Heritage Chowder Bay Mosman",
      short: "물가 프렌치. 시그니처 부야베스",
      type: "프렌치",
      desc: "모스만 차우더 베이 물가의 프렌치 비스트로예요. 부야베스가 시그니처 메뉴예요. 수~일 영업. 드라이에이징 스테이크도 있어요. 대안: Bistro Papillon (CBD, 부야베스).",
      image: "",
      menuTitle: "추천",
      menu: [
        { en: "Bouillabaisse", ko: "부야베스", desc: "마르세유식 해산물 스튜.", image: "https://upload.wikimedia.org/wikipedia/commons/2/24/Bullabessa.jpg", credit: "사진: Slastic, CC BY 3.0 / 위키미디어 커먼즈" },
        { en: "Dry-aged steak", ko: "드라이에이징 스테이크", desc: "", image: "" }
      ]
    },
    {
      id: "paddington",
      name: "패딩턴 옥스퍼드 스트리트",
      en: "Oxford Street Paddington",
      type: "쇼핑",
      desc: "편집숍과 호주 디자이너 매장이 모여 있는 거리예요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Oxford_Street_Paddington_NSW.jpg/960px-Oxford_Street_Paddington_NSW.jpg",
      credit: "사진: Iantomferry, CC BY 3.0 / 위키미디어 커먼즈"
    },
    {
      id: "operabar",
      name: "오페라 바",
      en: "Opera Bar Sydney",
      short: "하버 일몰 + 로제",
      type: "바",
      desc: "오페라하우스 아래층 야외 바예요. 하버브리지 쪽으로 해가 져요.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Opera_Bar_01.jpg/960px-Opera_Bar_01.jpg",
      credit: "사진: Chris.sherlock2, CC BY-SA 4.0 / 위키미디어 커먼즈"
    },
    {
      id: "chinatownmarket",
      name: "차이나타운 금요 야시장",
      en: "Chinatown Night Market, Haymarket, Sydney",
      short: "춘절 분위기 · 금요일 17~22시 · 무료",
      type: "야시장 · 산책",
      desc: "시드니 차이나타운에서 매주 금요일 17~22시에 열리는 무료 야시장이에요. 현재 위치는 Hay St와 Harbour St 교차로(Paddy’s Markets 경전철 정류장 옆)이고, 2027년 Dixon St로 복귀할 예정이라 출발 전 공식 홈페이지에서 위치를 다시 확인해요. 춘절 축제 기간에는 차이나타운을 둘러보고 길거리 음식과 간식을 구경해요. 2월 6일의 특별 거리 축제와는 다른 정기 시장이며, 2월 12일 사자춤 등 특별 공연은 아직 확정되지 않았어요.",
      image: ""
    },
    {
      id: "hojiak",
      name: "Ho Jiak Haymarket",
      en: "Ho Jiak Haymarket",
      short: "페낭식 말레이시아. 맵기 센 편",
      type: "말레이시아",
      desc: "준다 쿠 셰프의 말레이시아 식당이에요. 맵기가 현지 수준이라 처음이면 순하게 주문해요. 예약. 코냑 바까지 걸어서 가요.",
      image: "",
      menuTitle: "추천",
      menu: [
        { en: "Nasi lemak", ko: "나시르막", desc: "코코넛 밥에 삼발·치킨을 곁들인 말레이시아 국민 음식.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Nasi_Lemak%2C_Mamak%2C_Sydney.jpg/960px-Nasi_Lemak%2C_Mamak%2C_Sydney.jpg", credit: "사진: Mw12310, CC BY-SA 3.0 / 위키미디어 커먼즈" },
        { en: "Char kway teow", ko: "차퀘이테우", desc: "불맛 쌀국수 볶음.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Charkwayteow.JPG/960px-Charkwayteow.JPG", credit: "사진: Chen Siyuan, 퍼블릭 도메인 / 위키미디어 커먼즈" },
        { en: "Curry laksa", ko: "커리 락사", desc: "코코넛 커리 국수.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Curry_Mee_at_Sister_Curry_Mee_in_Penang.jpg/960px-Curry_Mee_at_Sister_Curry_Mee_in_Penang.jpg", credit: "사진: JB Macatulad, CC BY-SA 4.0 / 위키미디어 커먼즈" },
        { en: "Mild, please", ko: "순하게 해 주세요", desc: "", image: "" }
      ]
    },
    {
      id: "ramblin",
      name: "Ramblin' Rascal Tavern",
      en: "Ramblin Rascal Tavern Park Street Sydney",
      short: "코냑·브랜디 전문 지하 바",
      type: "바",
      desc: "파크 스트리트 지하의 바예요. 남반구에서 코냑을 가장 많이 갖췄다고 내세워요.",
      image: ""
    },
    {
      id: "baxter",
      name: "The Baxter Inn (대안)",
      en: "The Baxter Inn Sydney",
      type: "바",
      desc: "클래런스 스트리트 지하 스피크이지예요. 위스키를 중심으로 800병 넘게 있어요. 일요일 휴무, 금요일 밤은 붐벼요.",
      image: ""
    },
    {
      id: "mamak",
      name: "Mamak (야식)",
      en: "Mamak Haymarket",
      type: "말레이시아",
      desc: "로티 차나이와 사테이로 유명한 캐주얼 말레이시아 식당이에요. 금·토는 새벽 2시까지 해요.",
      image: ""
    }
  ],

  // ───────────── 길 잃었을 때 ─────────────
  lost: {
    guide: "일행과 떨어지면 단톡방에 알리고, 우버나 기차로 그린스퀘어역까지 와요. 숙소 정확한 주소는 단톡방 공지에 있어요. 기차는 공항선 그린스퀘어역(Green Square)에서 내리면 걸어서 약 7분이에요.",
    addressLines: ["Green Square Station", "(Airport Line)"],
    taxi: "Could you take me to Green Square Station, please?",
    taxiKo: "그린스퀘어역으로 가 주세요",
    contacts: [
      { label: "호주 긴급 (경찰·구급·소방)", number: "000", tel: "000" },
      { label: "주시드니 총영사관 긴급 (24시간)", number: "+61-403-546-058", tel: "+61403546058" },
      { label: "주시드니 총영사관 (평일 낮)", number: "+61-2-9210-0200", tel: "+61292100200" },
      { label: "외교부 영사콜센터 (24시간)", number: "+82-2-3210-0404", tel: "+82232100404" }
    ]
  },

  // ───────────── 더보기 ─────────────
  // ko: 한국어 뜻 / en: 영어 (누르면 크게 보여요)
  phrases: [
    { ko: "오늘의 생선이 뭐예요?", en: "What's the fish of the day?" },
    { ko: "세 명으로 나눠서 계산할게요", en: "Could we split the bill three ways?" },
    { ko: "로제 한 잔 주세요", en: "Could I get a glass of rosé?" },
    { ko: "수돗물 좀 주세요 (무료)", en: "Could we get some tap water, please?" },
    { ko: "이거 매워요?", en: "Is this spicy?" },
    { ko: "순하게 해 주세요", en: "Mild, please." },
    { ko: "추천해 주실 메뉴 있어요?", en: "What would you recommend?" }
  ],

  checklist: [
    "여권 (유효기간 6개월 이상)",
    "호주 ETA — 각자 'Australian ETA' 앱으로 신청 (출국 전 꼭!)",
    "해외결제 카드 (비자·마스터. 아멕스는 수수료가 붙을 수 있어요)",
    "eSIM 또는 로밍",
    "선크림 SPF50, 모자, 선글라스",
    "3인용 돗자리 (천문대 언덕 피크닉)",
    "수영복, 래시가드 (오션풀·스노클)",
    "편한 운동화 (해안길 6km, 블루마운틴)",
    "어댑터 (호주는 I 타입, 八자 모양 콘센트)",
    "얇은 겉옷 (실내 에어컨, 블루마운틴 저녁)"
  ],

  airportGuide: [
    {
      title: "시드니 도착할 때 (검역)",
      items: [
        "기내에서 주는 입국 신고서에 음식·약·씨앗 같은 게 있으면 '있음(Yes)'으로 표시해요. 신고하면 대부분 보여 주고 통과예요.",
        "신고 안 하고 걸리면 벌금이 크고 비자 취소까지 될 수 있어요.",
        "고기 가공품(육포·소시지), 생과일, 씨앗은 가져가지 않는 게 좋아요."
      ]
    },
    {
      title: "공항 ↔ 숙소",
      items: [
        "1터미널 지하의 공항 기차(Airport Link)를 타고 그린스퀘어역에서 내려요. 세 정거장, 약 10분.",
        "교통카드 없이 신용카드나 휴대폰을 개찰구에 탭하면 돼요. 내릴 때도 꼭 탭해요.",
        "공항역은 이용료가 따로 붙어요. 셋이면 우버와 값을 비교해 보세요."
      ]
    }
  ],

  tips: [
    "2026년 10월부터 비자·마스터·eftpos 카드 결제 수수료(서차지)가 금지됐어요. 아멕스는 아직 붙을 수 있어요.",
    "일요일·공휴일엔 식당에서 10~15% 할증이 붙기도 해요. 카드 수수료와는 별개예요.",
    "카드 단말기에서 원화(KRW)로 결제할지 물으면 꼭 호주달러(AUD)를 골라요.",
    "팁은 의무가 아니에요. 아주 좋았을 때만 10% 정도.",
    "복장: 정장은 필요 없고 스마트 캐주얼(셔츠·깔끔한 바지·운동화나 구두)이면 돼요. 저녁 바·레스토랑은 쪼리(호주말로 thongs), 민소매, 운동복은 입장을 막기도 해요.",
    "식당에서 수돗물(tap water)은 무료로 줘요. 그냥 마셔도 돼요.",
    "기차·버스·페리·라이트레일 모두 신용카드나 휴대폰 탭으로 타요. 타고 내릴 때 둘 다 탭.",
    "해변은 빨강·노랑 깃발 사이(안전요원 구역)에서만 수영해요. 이안류가 강해요.",
    "2월은 서머타임이라 시드니가 한국보다 2시간 빨라요."
  ],

  // 더보기 탭 '먹거리 정리'에 보여 줄 장소 (menu가 있는 곳)
  foodPlaces: ["tapavino", "fishmarket", "hojiak", "lheritage"],

  rules: null,

  // 더보기 탭 "호주 이야기"
  stories: [
    { title: "플랫화이트", body: "에스프레소에 얇은 우유 거품을 얹은 커피예요. 호주와 뉴질랜드가 서로 자기가 원조라고 다퉈요. 시드니 카페에서 한 번은 시켜 보세요." },
    { title: "킹피시", body: "호주 회의 대표 생선이에요. 방어 사촌쯤 되는 흰살 생선으로, 시드니 레스토랑 전채 크루도에 거의 빠지지 않아요." },
    { title: "오션풀", body: "시드니 해안에는 바닷가 바위를 깎아 만든 바닷물 수영장이 수십 개 있어요. 파도가 수영장 안으로 넘쳐 들어오는 게 특징이에요. 본다이 아이스버그가 가장 유명해요." },
    { title: "오페라하우스 지붕", body: "덴마크 건축가 예른 웃손이 설계했어요. 지붕은 100만 장 넘는 타일로 덮여 있는데, 광택 있는 흰색과 무광 미색 두 가지가 섞여 있어요." },
    { title: "세 자매봉 전설", body: "블루마운틴의 세 바위는 원주민 전설 속 세 자매가 돌로 변한 모습이라고 해요. 산이 파랗게 보이는 건 유칼립투스 나무가 뿜는 기름 성분 때문이에요." }
  ]
};

// 날짜별 논의안. 긴 설명은 마지막 배열 요소에서 펼칩니다.
self.TRIP.ideas = {
  "2027-02-07": [
    ["첫날 저녁은 컨디션에 맞춰", "셰리와 타파스를 곁들이는 Tapavino가 기본이에요. 든든한 한 끼가 더 당기면 Balcon by Tapavino로 바꾸고, 피곤하면 칵테일 바는 건너뛰어요."],
    ["도착일에 춘절 분위기를 먼저 느끼고 싶다면", "2월 6일 저녁 개막 거리 축제는 비행 일정과 겹쳐요. 2월 7일 차이나타운 쪽 추가 행사가 발표되면 하버 산책 후 저녁을 Haymarket에서 보내는 대안으로 검토해요. 특별 행사 여부는 아직 확인되지 않았고 금요 야시장은 12일 기본 일정에 넣었어요.", "춘절 공식 행사 확인", "시드니 음력설 축제 전체 기간은 2월 6~20일이에요. 시청 앞 사자춤은 2월 10일 13:00·13:30에 예정되어 있지만 헌터밸리 기본 일정과 겹쳐요.", [["시드니시 춘절 행사 안내","https://whatson.cityofsydney.nsw.gov.au/guides/what-to-do-where-to-eat-sydney-lunar-festival"]]]
  ],
  "2027-02-08": [
    ["마술피리 · 19:30–22:20", "파미나를 구하러 떠난 왕자 타미노와 새잡이 파파게노. 모험을 이어갈수록 누가 악당인지 헷갈리기 시작해요. 독일어 노래에 영어 대사, 영문·중문 간체 자막이 나와요. 휴식 1회 포함 170분이에요.", "E석 선택 · 좌석 가격과 하이라이트", "1인 F A$55 · E A$79 · D A$149 · C A$229 · B A$299 · A A$339 · 프리미엄 A$399 · 하우스 A$459. 공식 극장 예매 수수료는 주문당 A$8.95예요. E석 3장이라면 총 A$245.95예요. 자막 시야와 세 자리 연석은 예매 전에 확인해요.\n밤의 여왕이 딸에게 복수를 명령하는 초고음 아리아와 두 사람이 한 음절씩 주고받는 파파파 이중창을 먼저 들어보세요.", [["공식 무대 사진·가격","https://www.sydneyoperahouse.com/opera-australia/2027-season/magic-flute"],["밤의 여왕 영상 검색","https://www.youtube.com/results?search_query=Queen+of+the+Night+Diana+Damrau"],["파파파 이중창 검색","https://www.youtube.com/results?search_query=Papageno+Papagena+Duet"]]],
    ["공연을 쉬면", "본다이에서 더 놀다가 19:30에 Wan’s Cantonese로 가요. 화요일 저녁은 킹스포드로 바꿔요. 수요일 19:30에도 공연이 있지만 투어가 늦어질 수 있어 헌터밸리를 쉬는 경우에만 추천해요."],
    ["오전엔 서핑도 가능해요", "해안길과 오션풀 대신 본다이 초보 강습 2시간을 잡으면 13시 점심을 살릴 수 있어요. 참고가 A$140, 강습 시각과 가격은 재확인이 필요해요.", "강습 알아보기", "", [["본다이 강습","https://letsgosurfing.com.au/lesson/bondi-surf-experience/"]]]
  ],
  "2027-02-09": [
    ["캥거루와 코알라도 보고 싶다면", "08시쯤 출발해 페더데일을 09:15–10:45에 둘러보고 오후에 세 자매봉으로 가요. 루라 카페와 산책을 줄이면 돼요. 환승이 부담되면 동물원과 산을 묶은 투어도 후보예요."],
    ["쿼카가 1순위라면", "체험은 10:30 또는 11:00, 한 번에 최대 2명이고 A$250부터예요. 입장료는 별도예요. 셋 다 참여하려면 두 회차의 자리와 총액을 확인해요.", "산까지 갈지, 금요일로 옮길지", "오늘 체험하면 오후에는 에코포인트 위주로 짧게 돌아요. 산책까지 여유 있게 하려면 금요일 오전에 동물원만 따로 가요.", [["체험 사진·요금","https://www.featherdale.com.au/encounters/quokka-selfie/"]]]
  ],
  "2027-02-10": [
    ["헌터밸리 투어 4가지", "화이트는 세미용, 레드는 쉬라즈를 비교해 봐요. 모두 시드니 출발이고 수요일 출발 확정 여부와 3인 잔여석은 확인 전이에요. 가격은 공개 요금 기준이에요."],
    ["01  전용 차량 · Todd Tours", "08:00–18:30 · 3인 A$1,299부터, 1인 A$433부터. 점심과 시음료는 별도예요.", "맞춤 코스와 주정강화 와인", "숙소에서 출발해 티렐스 → 브로큰우드 → 포도밭 점심 → 드레이턴스 → 오드리 윌킨슨 순으로 요청하는 안이에요. 드레이턴스에서는 셰리 스타일의 아페라와 포트 스타일의 토니를 비교해 봐요. 방문지와 시음 종류는 업체 확인이 필요해요.", [["전용 투어","https://toddtours.au/tours/hunter-valley-wine-tour-day-trip-from-sydney"],["Drayton’s","https://draytonswines.com.au/"]]],
    ["02  영어 소그룹 · Boutique Tours", "기본안 · 07:00–18:30 · 1인 A$249부터, 셋이 A$747부터. 와이너리 3곳 이상, 치즈와 점심, 와인 한 잔까지 포함해요.", "집결지와 방문 방식", "센트럴역 근처 머큐어 호텔 앞 07시 픽업이 편해요. 소규모 생산자를 중심으로 돌아서 방문지는 매번 달라져요.", [["투어 사진·가격","https://boutiquetoursaustralia.com.au/day-tours-sydney/hunter-valley-wine/"]]],
    ["03  한국어 소그룹 · 고호주", "07:20 출발 · 약 10시간. 와이너리 3곳 시음 포함, 점심 별도. 성인 요금과 최소 출발 인원은 확인이 필요해요.", "방문지와 차량", "5~14인승 차량으로 헝거포드 힐, 오드리 윌킨슨과 현지 추천 한 곳을 돌아요. 야생 캥거루를 만날 수도 있어요. 월·수·토 운영이에요.", [["마이리얼트립","https://experiences.myrealtrip.com/products/3898406"]]],
    ["04  한국어 단체 · 하이호주", "08:00–17:00. 1인 A$170, 셋이 A$510. 두 곳 시음 포함, 점심은 따로 잡아요.", "모객 조건과 다른 단체 상품", "07:50 리지스 월드스퀘어 앞 집결 예정. 오드리 윌킨슨과 맥기건, 초콜릿 숍을 돌아요. 월·수·금·일 운영, 최소 4명이라 한 명 이상 더 모여야 해요. 차량 크기는 미정이에요. 규모가 큰 편인 Mate Tours는 최대 23명, 07–19시, 3곳 시음과 피크닉을 포함해 A$189, 점심 포함 A$221이에요.", [["하이호주","https://hihojoo.com/t-tours/item_view.php?product_idx=1424"],["Mate Tours","https://matetours.com.au/day-trips/hunter-valley/"]]],
    ["와이너리를 건너뛰면", "화요일엔 산에서 천천히 걷고 오늘 오전을 페더데일에 써요. 오후에는 숙소에서 쉬었다가 월요일에 못 본 마술피리를 19:30에 보거나 포츠포인트에서 저녁을 먹어요."]
  ],
  "2027-02-11": [
    ["스노클링 대신 서핑이나 해변 휴식", "맨리 입문 강습은 90분, 참고가 A$85부터예요. 강습 시간과 가격은 다시 확인해요. 둘 다 하려면 오후 노스헤드 산책을 빼고, 쉬고 싶으면 셸리비치에서 점심까지 느긋하게 보내요."]
  ],
  "2027-02-12": [
    ["금요일 오전을 쿼카에게", "화요일에 산만 다녀왔다면 오늘 10:30·11:00 체험을 노려봐요. 두 회차가 필요하면 미리 확보해요. 피시마켓은 늦은 점심으로 옮기고 미술관과 쇼핑은 쉬어요. 15시 짐 정리와 마지막 하버 저녁은 남겨둬요."],
    ["춘절 차이나타운 · 금요 야시장", "2월 12일 저녁 기본안이에요. 하버에서 한 잔 마신 뒤 차이나타운으로 이동해 19:15부터 야시장과 거리를 둘러보고, 20시에 Ho Jiak Haymarket에서 저녁을 먹어요. 야시장은 금요일 17~22시 운영, 무료예요. 춘절 특별 공연은 아직 확인되지 않았어요.", "위치와 행사 재확인", "현재 야시장은 Hay St와 Harbour St 교차로(Paddy’s Markets 정류장 옆)에서 열리지만 2027년 Dixon St 복귀 예정이라 방문 전에 공식 안내를 확인해요. 거리 축제 본행사는 2월 6일이라 놓치지만, 음력설 축제 기간은 2월 20일까지예요.", [["야시장 운영 및 위치","https://www.chinatownmarkets.com.au/visit"],["시드니시 춘절 행사","https://whatson.cityofsydney.nsw.gov.au/guides/what-to-do-where-to-eat-sydney-lunar-festival"]]],
    ["저녁엔 포츠포인트로", "하버와 차이나타운 대신 17:30 Bar Hernandez에서 베르무트 한 잔, 19:30 Dear Sainte Éloise에서 스테이크와 와인을 즐겨요. 날생선을 피하면 익힌 메뉴를 골라요."]
  ]
};
