const BUDGET_TABLES = {
  account: {
    headers: ["구분", "2027년도(안) (구성비)", "2026년도 당초 (구성비)", "증감액", "증감률", "비중"],
    rows: [
      { label: "총계", y27: "193,513 (100.0%)", y26: "179,311 (100.0%)", diff: "+14,202", rate: "+7.9%", share: 100, color: "var(--accent-blue)", isTotal: true },
      { label: "일반회계", y27: "155,276 (80.2%)", y26: "144,046 (80.3%)", diff: "+11,230", rate: "+7.8%", share: 80.2, color: "var(--accent-sage)" },
      { label: "특별회계", y27: "38,237 (19.8%)", y26: "35,265 (19.7%)", diff: "+2,972", rate: "+8.4%", share: 19.8, color: "var(--accent-gold)" },
      { label: "└ 공기업", y27: "8,941 (4.6%)", y26: "9,214 (5.2%)", diff: "△273", rate: "△3.0%", share: 4.6, color: "var(--accent-coral)" },
      { label: "└ 기타", y27: "29,296 (15.2%)", y26: "26,051 (14.5%)", diff: "+3,245", rate: "+12.5%", share: 15.2, color: "var(--accent-rose)" }
    ],
    note: "단위: 억 원 · 총예산 19조 3,513억 원 (전년 대비 +1조 4,202억 원, +7.9%)"
  },
  source: {
    headers: ["구분", "세부 항목", "2027년도(안) (구성비)", "2026년도 당초 (구성비)", "증감액", "증감률"],
    rows: [
      { group: "자체재원", label: "지방세", y27: "53,845 (27.8%)", y26: "53,508 (29.8%)", diff: "+337", rate: "+0.6%" },
      { group: "자체재원", label: "세외수입", y27: "11,585 (6.0%)", y26: "12,142 (6.8%)", diff: "△557", rate: "△4.6%" },
      { group: "이전재원", label: "지방교부세", y27: "24,137 (12.5%)", y26: "18,832 (10.5%)", diff: "+5,305", rate: "+28.2%" },
      { group: "이전재원", label: "국고보조금", y27: "77,927 (40.3%)", y26: "70,806 (39.5%)", diff: "+7,121", rate: "+10.1%" },
      { group: "내부거래 등", label: "보전수입 등 내부거래", y27: "17,769 (9.2%)", y26: "16,069 (9.0%)", diff: "+1,700", rate: "+10.6%" },
      { group: "지방채", label: "지방채 (지역개발기금 350억 별도)", y27: "8,250 (4.2%)", y26: "7,954 (4.4%)", diff: "+296", rate: "+3.7%" }
    ],
    note: "※ 일반회계 국고보조금은 6조 3,908억 원으로 전년(5조 7,848억 원) 대비 10.5% 증가"
  }
};

const STRATEGIES = [
  {
    pillar: "1",
    pillarLabel: "➊ 해양수도",
    colorClass: "bg-blue-soft",
    title: "1. 해양수도 부산 핵심 기반 구축",
    budget: "2,645억 원 (+879억 원)",
    items: [
      { head: "해운·투자기업 유치", body: "해운기업 이전 지원(신규 20억 원, 직원·가족 1인당 이주정착금 200만 원 등 7개 항목), 유치기업 보조금(377억 원, 11개 기업), 지방투자촉진 보조금(343억 원, 4개사)" },
      { head: "북극항로 및 물류거점 조성", body: "북극항로 시범운항 유류비 지원(신규 5억 원), 북극항로 연관산업 생태계 조성(신규 5억 원), 국제물류진흥지역발전계획(신규 5억 원), 가덕도 공항복합도시 개발계획(신규 6억 원), 부울경 광역급행열차(TRX) 구축 타당성 검토(신규 7억 원)" },
      { head: "해양문화·산업 인프라", body: "북항 복합형 돔 아레나 사업화전략 수립(신규 4억 원), 오페라하우스 개관 대비 시범공연, 방산혁신클러스터 함정 MRO 사업(신규 38억 원), 수산식품산업 클러스터(262억 원), 수산기자재 시험인증센터(40억 원), 암남동 방재호안 2단계 정비(250억 원)" }
    ]
  },
  {
    pillar: "1",
    pillarLabel: "➊ 해양수도",
    colorClass: "bg-blue-soft",
    title: "2. 해양 AI 대전환 선도도시",
    budget: "1,040억 원 (+358억 원)",
    items: [
      { head: "산업 AI 전환(AX)", body: "K-해양 AI벨트 조성 세부 실행계획(신규 5억 원, 부산항 피지컬 AI 대전환 국비 유치), 명지녹산 에코마린 소부장 특화 AX 실증산단(26억 원), 명지녹산 엣지 AI 데이터 실증센터(신규 21억 원), AI기반 공조부품 성능평가 인프라 고도화(신규 18억 원)" },
      { head: "기업·시민 체감 AI 확산", body: "중소기업 맞춤형 AI 업무 에이전트 보급(신규 5억 원), 부산형 소상공인 AI 에이전트 플랫폼(신규 5억 원), 지능형 교통 신호체계 고도화(신규 19억 원), 청년 AI 허브 조성(신규 8억 원), AI 지역확산 지원(10억 원)" }
    ]
  },
  {
    pillar: "1",
    pillarLabel: "➊ 해양수도",
    colorClass: "bg-blue-soft",
    title: "3. 세계가 찾는 라이프스타일 관광도시",
    budget: "4,028억 원 (+615억 원)",
    items: [
      { head: "관광 수용태세·숙박 개선", body: "관광수용태세 개선(120억 원), 유라시아 플랫폼 내 글로벌 관문 관광거점 조성(신규 18억 원), 노후 숙박시설 밸류업 금융지원(1,000억 원 대출 이차보전), 부산형 관광숙박업 전환 지원(신규 16억 원)" },
      { head: "크루즈·특화 관광", body: "크루즈 수용태세 강화(12억 원) 및 유치마케팅(15억 원), 해운대 글로벌 관광특구 육성(신규 20억 원), 낙동선셋 화명에코파크(24억 원), 아미산 낙조 관광경관 명소화(34억 원)" },
      { head: "MICE·문화예술", body: "벡스코 제3전시장 본공사 착공(190억 원), 마이스 유치·개최 지원(25억 원), 세계항구도시협회 총회(신규 14억 원), 제1회 부산 세계유산 포럼(신규 20억 원), 시립·현대미술관 기획전시(각 25억·40억 원), 부산문화재단 지원(179억 원)" }
    ]
  },
  {
    pillar: "1",
    pillarLabel: "➊ 해양수도",
    colorClass: "bg-blue-soft",
    title: "4. 시민 체감 모두의 스포츠 도시",
    budget: "2,376억 원 (+521억 원)",
    items: [
      { head: "생활체육 인프라", body: "유휴 공공용지 생활체육시설 10개소(80억 원), 동네체육센터 10개소(신규 20억 원), 부산 반다비 체육센터(66억 원), 사상구 엄궁 국민체육센터(20억 원)" },
      { head: "여가·대회 활성화", body: "양산~다대포·가덕도 에코로드 조성(신규 6억 원), 화명 야외수영장 4계절 놀이시설(31억 원), 파크골프장 10곳 통합예약제 등 유지보수(19억 원), 어르신 스포츠강좌(22억 원), 세븐브릿지 투어(13억 원), 부산브릿지마라톤대회(신규 7억 원), 전국(장애인) 생활체육대축전(신규 93억 원), 행복마일리지 인센티브(17억 원)" }
    ]
  },
  {
    pillar: "2",
    pillarLabel: "➋ 혁신경제",
    colorClass: "bg-gold-soft",
    title: "1. 민생경제 활력 제고",
    budget: "3,858억 원 (+1,420억 원)",
    items: [
      { head: "지역소비·상권", body: "지역사랑상품권 인센티브 보상금(1,200억 원: 총 1조 5천억 원 발행, 연중 10% 캐시백·월 50만 원 한도), 1만원 임대료 빈점포 다시채움 프로젝트(신규 5억 원, 5개 권역 50개 점포)" },
      { head: "금융지원", body: "1조 3,220억 원 규모 소상공인·중소기업 정책자금 지원(소상공인특별자금 이차보전 663억 원, 중소기업운전자금 이차보전 465억 원), 부산신용보증재단 출연 확대(52억 원)" }
    ]
  },
  {
    pillar: "2",
    pillarLabel: "➋ 혁신경제",
    colorClass: "bg-gold-soft",
    title: "2. 지역산업 혁신생태계 조성",
    budget: "1,343억 원 (+95억 원)",
    items: [
      { head: "창업 거점·펀드", body: "부산 그린스타트업타운(30억 원)·글로벌 창업허브 부산(20억 원) 조성 마무리, 해양수도 벤처펀드 조성(신규 50억 원)" },
      { head: "첨단산업·산단 고도화", body: "전력반도체 특화단지 테스트베드(151억 원), SMR 보조기기 제작지원센터(24억 원), 28개 산업단지 유치업종 확대 용역(신규 6억 원), 서부산스마트밸리 문화선도산단(신규 15억 원)" }
    ]
  },
  {
    pillar: "2",
    pillarLabel: "➋ 혁신경제",
    colorClass: "bg-gold-soft",
    title: "3. 미래성장 인재·연구 혁신",
    budget: "3,742억 원 (+40억 원)",
    items: [
      { head: "R&D·대학 협업", body: "동남권 지역자율 R&D(신규 15억 원, 5극3특 부울경 협업), 동남권 공유대학 운영(신규 45억 원), 지역성장 인재양성체계 구축(1,440억 원)" },
      { head: "연구 인프라·직무훈련", body: "탄성소재연구소 개소·운영(신규 8억 원, '27년 하반기), 중입자가속기 구축 마무리(2억 원, '27년 말 개소), 부산청년미래인재학교 운영(신규 15억 원)" }
    ]
  },
  {
    pillar: "2",
    pillarLabel: "➋ 혁신경제",
    colorClass: "bg-gold-soft",
    title: "4. 청년이 모여드는 미래도시",
    budget: "1,089억 원 (+447억 원)",
    items: [
      { head: "일자리·경력", body: "중소기업 청년 근속장려금(35억 원, 3년 이상 근속 시 2년간 최대 240만 원), 부산청년 첫경력 보장사업(공공형 300명 84억 원·민간형 700명 177억 원, 1년 일경험)" },
      { head: "주거·자산·자립", body: "청년 임차보증금 대출이자 지원(25억 원, 2~3%), 청년 월세플러스 지원(신규 25억 원, 중위소득 100~120% 무주택 청년 월 20만 원), 청년 자산형성 지원(187억 원, 6천→7천 명 확대), 청년 자기 탐색 보장제(신규 2억 원)" }
    ]
  },
  {
    pillar: "3",
    pillarLabel: "➌ 균형성장",
    colorClass: "bg-sage-soft",
    title: "1. 미래지향적 도시공간 혁신",
    budget: "3,906억 원 (+146억 원)",
    items: [
      { head: "도로망·통행료 무료화", body: "중앙대로 확장공사 마무리(558억 원, '27.6. 준공), 엄궁대교 건설(530억 원), 승학터널 민자사업(286억 원), 수정산터널 민자사업 재정지원(186억 원, '27.4. 통행료 무료화)" },
      { head: "도시계획·재생", body: "2040년 부산도시기본계획(변경)(신규 5억 원), 도시공간혁신 마스터플랜(신규 2억 원), 망미동 골목상권 활성화(69억 원), 부곡3지구 노후주거지정비(35억 원) 등 도시재생 12곳" }
    ]
  },
  {
    pillar: "3",
    pillarLabel: "➌ 균형성장",
    colorClass: "bg-sage-soft",
    title: "2. 현장중심 스마트 안전도시",
    budget: "2,009억 원 (+437억 원)",
    items: [
      { head: "화재·소방 대응", body: "공장·창고 화재안전 실태조사(신규 24억 원, 9,083동), 특수구급차 21대 교체(38억 원), 소방차량 16대 교체 및 소방정 건조(55억 원)" },
      { head: "자연재난 정비", body: "자연재해위험지 16곳(민락1지구 58억 원 등), 풍수해 생활권 3곳(반여1지구 49억 원 등), 붕괴위험지 3곳(영선3지구 12억 원 등)" }
    ]
  },
  {
    pillar: "3",
    pillarLabel: "➌ 균형성장",
    colorClass: "bg-sage-soft",
    title: "3. 저탄소 그린·파크시티 조성",
    budget: "4,570억 원 (+1,001억 원)",
    items: [
      { head: "기후·친환경", body: "시민 기후보험 가입 지원(신규 8억 원, 온열·한랭·감염병 진단비 10만 원 및 사망위로금 300만 원 등), 전기자동차 구매지원(903억 원, 9,400대)" },
      { head: "환경·녹지", body: "동천본류 비점오염 저감사업 마무리(133억 원), 동물원 허가요건 이행 시설 개선(신규 30억 원), 어린이대공원 일원 노후관로 정비(신규 17억 원), 사상숲체험 교육관 마무리(33억 원)" }
    ]
  },
  {
    pillar: "3",
    pillarLabel: "➌ 균형성장",
    colorClass: "bg-sage-soft",
    title: "4. 지속가능한 시민교통 체계 구축",
    budget: "7,034억 원 (+401억 원)",
    items: [
      { head: "대중교통 통합", body: "대중교통비 환급 지원(K-패스, 555억 원)과 통합할인제(동백패스, 200억 원)를 '27.5.부터 '부산형 대중교통 통합패스'로 일원화" },
      { head: "철도·교통안전", body: "도시철도 양산선 개통 및 2호선 연결구간 운영('27.1., 신규 38억 원), 교통안전시설 및 노면표시 정비(33억 원)" }
    ]
  },
  {
    pillar: "4",
    pillarLabel: "➍ 시민행복",
    colorClass: "bg-coral-soft",
    title: "1. 두터운 복지로 함께하는 상생도시",
    budget: "4조 3,438억 원 (+5,928억 원)",
    items: [
      { head: "통합돌봄·긴급복지", body: "부산형 통합돌봄 대상자 확대(160억 원, 1만 4천→2만 명), 긴급복지(372억 원, 위기가구 생계비 30만 원 선지급 '우선드림긴급복지' 신설)" },
      { head: "취약계층 지원", body: "장애인연금 확대(1,212억 원, 3급 단일장애인까지), 발달장애인 배상책임보험 가입 지원(신규 7억 원, 배상책임 최대 3천만 원·상해 1억 원), 전세피해 임차인 민간주택 월세 지원 연장(16억 원, 2년→3년)" }
    ]
  },
  {
    pillar: "4",
    pillarLabel: "➍ 시민행복",
    colorClass: "bg-coral-soft",
    title: "2. 활기찬 내일을 여는 행복도시",
    budget: "3조 332억 원 (+2,317억 원)",
    items: [
      { head: "노후소득·돌봄", body: "기초연금 지급 확대(2조 3,931억 원, 연금액 34만 9천→38만 원), 노인요양시설 종사자 복지수당 확대(29억 원, 60세 이상까지)" },
      { head: "신중년·보훈", body: "50+복합지원센터 운영(신규 19억 원), 시니어 커리어링크 지원(신규 4억 원), 보훈명예수당 인상(45억 원, 월 5만→6만 원)" }
    ]
  },
  {
    pillar: "4",
    pillarLabel: "➍ 시민행복",
    colorClass: "bg-coral-soft",
    title: "3. 따뜻한 가정을 지키는 돌봄도시",
    budget: "1조 3,847억 원 (+1,053억 원)",
    items: [
      { head: "결혼·출산", body: "혼인지원금(신규 118억 원, 가구당 100만 원), 아이맞이지원금(신규 330억 원, 첫째 1,000만·둘째 1,200만·셋째 이후 1,500만 원)" },
      { head: "보육·아동·청소년", body: "어린이집 교사 대 아동비율 개선(신규 341억 원, 0세반 1:3→1:2 / 1세반 1:5→1:4), 2세아 부모부담 행사비 월 1만 원 지원(196억 원), 아동수당 연령 확대(1,976억 원, 만 9세→10세 미만), 아동기본수당 신설(신규 133억 원, 월 20만 원 + 가정보육 시 월 30만 원 추가), 연제구 청소년문화의 집 건립(신규 30억 원), 한부모가족 양육비 지원(524억 원, 중위소득 65%→66%), 공공생리대 지원(신규 22억 원)" }
    ]
  },
  {
    pillar: "4",
    pillarLabel: "➍ 시민행복",
    colorClass: "bg-coral-soft",
    title: "4. 건강한 삶을 지키는 안심도시",
    budget: "2,923억 원 (+296억 원)",
    items: [
      { head: "소아·모자 의료", body: "산모·신생아 건강관리 지원 확대(171억 원, 7,500→11,000명), 해돋이 어린이병원 2곳 운영(신규 4억 원, 평일 오전 7~9시), 24시간 소아응급진료기관 확대(1→2곳), 부산 어린이병원 건립(100억 원, '27년 착공)" },
      { head: "응급·필수의료", body: "부산형 응급환자 이송체계 구축(13억 원, 미수용 응급환자 순차진료제), 계약형 지역필수의사제 지원(신규 13억 원, 종합병원 필수 진료과 저연차 전문의 26명)" }
    ]
  }
];

let activeBudgetTab = "account";
let activePillar = "all";
let searchQuery = "";
let allExpanded = false;

function renderBudgetTable() {
  const data = BUDGET_TABLES[activeBudgetTab];
  const thead = document.getElementById("budget-thead");
  const tbody = document.getElementById("budget-tbody");
  const note = document.getElementById("budget-note");

  thead.innerHTML = `<tr>${data.headers.map((h) => `<th>${h}</th>`).join("")}</tr>`;
  if (activeBudgetTab === "account") {
    tbody.innerHTML = data.rows.map((r) => `
      <tr class="${r.isTotal ? "is-total" : ""}">
        <td>${r.label}</td>
        <td>${r.y27}</td>
        <td>${r.y26}</td>
        <td>${r.diff}</td>
        <td>${r.rate}</td>
        <td>
          ${r.share}%
          <span class="share-bar-bg">
            <span class="share-bar-fill" style="width:${r.share}%; background:${r.color}; display:block;"></span>
          </span>
        </td>
      </tr>
    `).join("");
  } else {
    tbody.innerHTML = data.rows.map((r) => `
      <tr>
        <td><strong>${r.group}</strong></td>
        <td>${r.label}</td>
        <td>${r.y27}</td>
        <td>${r.y26}</td>
        <td>${r.diff}</td>
        <td>${r.rate}</td>
      </tr>
    `).join("");
  }
  note.textContent = data.note;
}

function renderStrategies() {
  const grid = document.getElementById("strategy-grid");
  const countEl = document.getElementById("explorer-count");
  const q = searchQuery.trim().toLowerCase();

  const filtered = STRATEGIES.filter((s) => {
    const matchPillar = activePillar === "all" || s.pillar === activePillar;
    if (!matchPillar) return false;
    if (!q) return true;
    const text = `${s.pillarLabel} ${s.title} ${s.budget} ${s.items.map((i) => `${i.head} ${i.body}`).join(" ")}`.toLowerCase();
    return text.includes(q);
  });

  countEl.textContent = `총 ${filtered.length}개 중점추진과제 표시 중`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">검색어 "${searchQuery}"에 해당하는 사업이 없습니다. 다른 키워드(예: 신규, AI, 청년, 통합패스)를 입력해 보세요.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((s, idx) => `
    <article class="strategy-card ${allExpanded || q ? "is-open" : ""}" data-idx="${idx}">
      <button type="button" class="strategy-header" aria-expanded="${allExpanded || q ? "true" : "false"}">
        <div>
          <span class="strategy-tag ${s.colorClass}">${s.pillarLabel}</span>
          <div class="strategy-title">${s.title}</div>
          <div class="strategy-budget">${s.budget}</div>
        </div>
        <span class="strategy-toggle" aria-hidden="true">${allExpanded || q ? "−" : "+"}</span>
      </button>
      <div class="strategy-body">
        <ul class="strategy-list">
          ${s.items.map((item) => `<li><strong>${item.head}:</strong> ${item.body}</li>`).join("")}
        </ul>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".strategy-header").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".strategy-card");
      const open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.querySelector(".strategy-toggle").textContent = open ? "−" : "+";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderBudgetTable();
  renderStrategies();

  // Budget tabs
  document.querySelectorAll("[data-budget-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBudgetTab = btn.dataset.budgetTab;
      document.querySelectorAll("[data-budget-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderBudgetTable();
    });
  });

  // Pillar filter pills
  const setPillar = (pillar) => {
    activePillar = pillar;
    document.querySelectorAll("[data-pillar-filter]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.pillarFilter === pillar);
    });
    renderStrategies();
  };

  document.querySelectorAll("[data-pillar-filter]").forEach((btn) => {
    btn.addEventListener("click", () => setPillar(btn.dataset.pillarFilter));
  });

  // Clicking top 4 pillar summary cards jumps & filters
  document.querySelectorAll("[data-jump-pillar]").forEach((card) => {
    card.addEventListener("click", () => {
      setPillar(card.dataset.jumpPillar);
      document.getElementById("policy-explorer").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search input
  const searchInput = document.getElementById("policy-search");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderStrategies();
  });

  // Expand / collapse all
  const expandBtn = document.getElementById("toggle-all-btn");
  expandBtn.addEventListener("click", () => {
    allExpanded = !allExpanded;
    expandBtn.textContent = allExpanded ? "모두 접기" : "모두 펼치기";
    renderStrategies();
  });

  // Video controls
  const video = document.getElementById("briefing-video");
  document.querySelectorAll("[data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      video.playbackRate = parseFloat(btn.dataset.speed);
      document.querySelectorAll("[data-speed]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  const playHeroBtn = document.getElementById("hero-play-video");
  if (playHeroBtn) {
    playHeroBtn.addEventListener("click", () => {
      document.getElementById("video-section").scrollIntoView({ behavior: "smooth" });
      video.play().catch(() => {});
    });
  }
});
