/* ═══════════════════════════════════════════════════
   potential.eyes — pe-data.js  (v3)
   Content: pilots (book covers), stories, testimonials,
            generation utilities
   ═══════════════════════════════════════════════════ */

const PE_DATA = {

  /* ─────────────────────────────────────────────
     PILOTS  —  Book Cover style
     colorClass: book-cover--ink / --navy / --green / --brown / --rust / --cream-dark
  ───────────────────────────────────────────── */
  pilots: [
    {
      id: "p001",
      domain: "사회·임팩트",
      domainKey: "social",
      status: "ACTIVE",
      colorClass: "book-cover--green",
      title: "농가의 기후 대응을 데이터 없이 시작하다",
      excerpt: "강원도 고령 농가 30곳이 카카오톡으로 스마트 농업을 시작한 이야기.",
      story: "저는 강원도 고령 농가 30곳을 방문하며 하나의 공통 문제를 발견했습니다. 데이터는 있지만 읽는 법을 모른다는 것. 카카오톡으로 작동하는 간단한 가이드가 있다면 달라질 수 있습니다.",
      date: "2025.03.12",
      reactions: { interest: 34, feedback: 18, collab: 7, deal: 2 },
      outcome: "농업 기술 스타트업 2곳과 협업 논의 시작",
      hypothesis: "고령 농민이 스마트폰 기반 가이드만으로 작물 피해를 20% 이상 줄일 수 있다.",
      kpi: ["재사용 의향", "NPS", "피드백"],
      pilotDuration: "2개월",
      pilotFormat: "하이브리드"
    },
    {
      id: "p002",
      domain: "기술·제품",
      domainKey: "tech",
      status: "VERIFIED",
      colorClass: "book-cover--ink",
      title: "공장장이 이해하는 언어로 디지털 전환을",
      excerpt: "ERP 대신 '주문 자동 정리'. 현장 언어가 디지털 전환의 벽을 허문다.",
      story: "5년간 스마트팩토리 도입 컨설팅을 하며 느낀 것은—기술보다 언어의 장벽이 더 높다는 것입니다. ERP라는 단어 대신 '주문 자동 정리'라고 바꾸니 반응이 달라졌습니다.",
      date: "2025.02.28",
      reactions: { interest: 56, feedback: 23, collab: 11, deal: 4 },
      outcome: "제조업 협회 파트너십 계약",
      hypothesis: "현장 언어로 번역된 디지털 전환 로드맵은 도입 결정 속도를 3배 높인다.",
      kpi: ["지불 의향", "공유·추천", "개선 피드백"],
      pilotDuration: "1개월",
      pilotFormat: "오프라인"
    },
    {
      id: "p003",
      domain: "크리에이티브",
      domainKey: "creative",
      status: "ACTIVE",
      colorClass: "book-cover--brown",
      title: "갤러리 없이 제주 도예가의 작품이 뉴욕으로",
      excerpt: "스토리 번역 하나로 에트시에서 3일 만에 첫 해외 주문.",
      story: "제주에서 만난 도예가 김씨는 작품이 훌륭했지만 SNS를 못합니다. 저는 그의 스토리를 영어로 번역해 에트시에 올렸고, 3일 만에 첫 해외 주문이 들어왔습니다.",
      date: "2025.03.05",
      reactions: { interest: 41, feedback: 14, collab: 9, deal: 3 },
      outcome: null,
      hypothesis: "지역 작가의 스토리를 글로벌 플랫폼 언어로 번역하면 첫 해외 판매가 2주 내 가능하다.",
      kpi: ["재사용 의향", "공유·추천"],
      pilotDuration: "1개월",
      pilotFormat: "온라인"
    },
    {
      id: "p004",
      domain: "비즈니스",
      domainKey: "business",
      status: "VERIFIED",
      colorClass: "book-cover--navy",
      title: "프리랜서 연합으로 대형 프로젝트 입찰하기",
      excerpt: "1인 전문가들이 팀이 되어 1,200만원 프로젝트를 수주했다.",
      story: "저는 UX 디자이너이고, 제 옆집은 개발자, 두 블록 아래는 카피라이터입니다. 우리가 함께하면 에이전시보다 좋은 팀인데, 공동 제안서를 낼 방법이 없었습니다.",
      date: "2025.01.19",
      reactions: { interest: 78, feedback: 31, collab: 19, deal: 8 },
      outcome: "첫 공동 수주 성공 — 1,200만원 프로젝트",
      hypothesis: "프리랜서 3인 이상 연합 제안서는 단독 제안 대비 수주율 2배 이상이다.",
      kpi: ["지불 의향", "NPS", "재사용 의향"],
      pilotDuration: "3개월",
      pilotFormat: "온라인"
    },
    {
      id: "p005",
      domain: "교육·학습",
      domainKey: "edu",
      status: "ACTIVE",
      colorClass: "book-cover--rust",
      title: "시각장애 청소년이 소리로 코딩을 배운다",
      excerpt: "참여율 94%. 화면이 아닌 소리와 진동으로 프로그래밍 개념을 전달하다.",
      story: "제 조카는 시각장애가 있지만 논리적 사고력이 뛰어납니다. 소리 기반 파이썬 수업을 3개월간 시험해 보았고, 참여율 94%를 달성했습니다.",
      date: "2025.03.20",
      reactions: { interest: 92, feedback: 44, collab: 16, deal: 5 },
      outcome: "교육부 혁신 프로젝트 선정",
      hypothesis: "소리 기반 코딩 교육은 시각장애 청소년의 학습 완주율을 일반 교육 대비 1.5배 높인다.",
      kpi: ["NPS", "재사용 의향", "공유·추천"],
      pilotDuration: "3개월",
      pilotFormat: "온라인"
    },
    {
      id: "p006",
      domain: "헬스·웰빙",
      domainKey: "health",
      status: "VERIFIED",
      colorClass: "book-cover--cream-dark",
      title: "만성 통증 환자가 자신의 통증 전문가가 된다",
      excerpt: "단순한 텍스트 일지가 진료실을 바꿨다. 병원 3곳이 파일럿을 도입했다.",
      story: "저는 10년째 섬유근육통 환자입니다. 간단한 텍스트 일지가 진료를 완전히 바꾸었습니다. 환자가 데이터를 갖고 들어오면 의사의 진단 시간이 절반으로 줄었습니다.",
      date: "2025.02.14",
      reactions: { interest: 67, feedback: 38, collab: 12, deal: 6 },
      outcome: "병원 3곳 파일럿 도입",
      hypothesis: "통증 일지 앱 사용자는 진료 만족도가 비사용자 대비 40% 이상 높다.",
      kpi: ["NPS", "재사용 의향", "지불 의향"],
      pilotDuration: "2개월",
      pilotFormat: "온라인"
    }
  ],

  /* ─────────────────────────────────────────────
     STORIES  —  Magazine style
     format: essay / article / sns
  ───────────────────────────────────────────── */
  stories: [
    {
      id: "s001",
      format: "essay",
      formatLabel: "에세이",
      date: "2025.03.15",
      title: "아무도 반응하지 않는 침묵은 실패가 아니다. 아직 시장에 던지지 않은 것이다.",
      excerpt: "6개월간 혼자 다듬은 서비스가 있었다. 완벽하게 만들고 나서 출시하려 했는데, 그 '완벽한 때'는 오지 않았다. potential.eyes에 파일럿을 올린 다음 날, 협업 제안이 3건 왔다.",
      body: `아이디어가 있을 때 가장 먼저 드는 생각은 '아직 준비가 안 됐다'는 것이다.\n\n더 다듬어야 한다. 더 완벽해야 한다. 그래야 시장에 내놓을 수 있다. 그렇게 6개월이 지났다.\n\n실제로 완벽해진 것은 없었다. 다만 불안이 더 깊어졌을 뿐이다.\n\n파일럿은 완벽한 서비스를 출시하는 것이 아니다. 지금 이 가능성이 시장에 통하는지를 확인하는 것이다. 반응이 오면 방향이 보인다. 침묵이 와도 이유를 알게 된다. 어느 쪽이든, 혼자 고민하는 것보다 훨씬 빠르다.`,
      author: "이수진 — 1인 제조업 컨설턴트",
      pilotRef: "p002",
      outcome: "파일럿 등록 24시간 후 협업 제안 3건"
    },
    {
      id: "s002",
      format: "article",
      formatLabel: "아티클",
      date: "2025.02.20",
      title: "레퍼런스 없이 영업하면 안 되는 이유 — 그리고 파일럿이 그것을 해결하는 방법",
      excerpt: "신규 서비스 영업에서 가장 자주 듣는 말: '먼저 쓴 곳이 있나요?' 파일럿 한 번이 이 장벽을 완전히 제거한다.",
      body: `B2B 영업에서 가장 높은 벽은 레퍼런스다.\n\n아무리 좋은 솔루션이어도 "먼저 쓴 곳이 있나요?"라는 질문에 막히면 계약은 멈춘다. 구매 결정자는 첫 번째가 되는 리스크를 지지 않으려 한다.\n\n파일럿은 이 문제를 정면으로 해결한다.\n\n첫째, 무료 파일럿 참여자는 리스크 없이 서비스를 경험한다. 둘째, 그 경험이 데이터가 된다. 셋째, 데이터가 레퍼런스가 된다. 넷째, 레퍼런스가 PR 콘텐츠가 된다.\n\n이 사이클이 한 번 돌면, 다음 영업에서는 "먼저 쓴 곳이 있나요?"라는 질문에 자신 있게 답할 수 있다.`,
      author: "박민준 — 에듀테크 스타트업 창업자",
      pilotRef: "p004",
      outcome: "파일럿 완료 후 제조업 협회 연간 계약 체결"
    },
    {
      id: "s003",
      format: "sns",
      formatLabel: "SNS",
      date: "2025.03.22",
      title: "설문은 거짓말을 한다. 파일럿만이 진실을 말한다.",
      excerpt: "NPS 9점을 준 고객이 다음 달 서비스를 쓰지 않았다. 파일럿에서 직접 쓴 고객은 6개월 후에도 있었다.",
      body: `설문 응답: "다음에도 쓸 의향 있음 — 9/10점"\n실제 재사용: 없음.\n\n이게 대부분의 신사업 검증이 실패하는 이유다.\n\n사람들은 설문에 거짓말을 한다. 악의 없이. 그냥 그 순간엔 진짜처럼 느껴지기 때문에.\n\n파일럿은 다르다. 실제 서비스를 쓴다. 실제 돈과 시간을 쓴다. 그 경험에서 나오는 반응은 진짜다.\n\n신사업 검증, 설문으로 시작하지 마세요.`,
      author: "김혜원 — 헬스케어 리서처",
      pilotRef: "p006",
      outcome: "병원 3곳 파일럿 도입"
    },
    {
      id: "s004",
      format: "essay",
      formatLabel: "에세이",
      date: "2025.01.30",
      title: "나는 이 서비스에 확신이 있었다. 시장도 그럴 줄 알았다.",
      excerpt: "확신과 검증은 다르다. 내 확신이 시장의 반응으로 증명되기까지 걸린 8주의 파일럿.",
      body: `창업자는 자기 서비스를 사랑한다. 너무 사랑해서 시장도 그럴 거라고 믿는다.\n\n나도 그랬다. 5년간 현장에서 쌓은 경험, 수십 번의 고객 인터뷰, 탄탄한 사업계획서. 나에겐 충분한 확신이었다.\n\n그런데 파일럿을 해보니 달랐다.\n\n내가 가장 중요하다고 생각한 기능에 반응이 없었다. 부가 기능이라고 생각한 것에 사람들이 가장 많이 반응했다. 8주 만에 제품의 방향을 완전히 바꿨다.\n\n파일럿을 하지 않았다면? 나는 지금도 틀린 방향으로 달리고 있었을 것이다.`,
      author: "정승훈 — SaaS 스타트업 공동창업자",
      pilotRef: "p001",
      outcome: "핵심 기능 피벗 후 첫 유료 고객 확보"
    }
  ],

  /* ─────────────────────────────────────────────
     TESTIMONIALS
  ───────────────────────────────────────────── */
  testimonials: [
    {
      id: "t001",
      quote: "내 서비스가 맞는지 틀린지도 몰랐는데, 파일럿이 끝나고 나서 처음으로 '이거 됩니다'라는 말을 들었습니다. 그 한 마디가 다음 6개월을 버티게 했습니다.",
      name: "이수진",
      role: "1인 제조업 컨설턴트",
      outcome: "DEAL CLOSED — 연간 계약"
    },
    {
      id: "t002",
      quote: "6개월간 혼자 고민했습니다. potential.eyes에 올린 다음 날, 협업 제안이 3건 왔습니다. 시장은 기다리고 있었는데 나만 혼자 붙들고 있었던 겁니다.",
      name: "박민준",
      role: "에듀테크 스타트업 창업자",
      outcome: "ACTIVE — 공동 개발 중"
    },
    {
      id: "t003",
      quote: "투자자를 찾은 게 아닙니다. 내 가능성이 진짜인지 시장에게 처음으로 물어본 것입니다. 답이 왔고, 그 답이 레퍼런스가 됐습니다.",
      name: "김혜원",
      role: "헬스케어 리서처",
      outcome: "VERIFIED — 파일럿 기관 3곳"
    }
  ],

  /* ─────────────────────────────────────────────
     GENERATED NAME CANDIDATES
     (called when user clicks "이름 생성")
  ───────────────────────────────────────────── */
  nameTemplates: [
    "{keyword} 재정의 프로젝트",
    "{keyword}의 침묵을 깨는 파일럿",
    "{domain}의 {keyword} 가능성",
    "보이지 않던 {keyword}: 시장에 던지다",
    "{keyword} — 처음으로 반응하다",
    "{domain} {keyword} 혁신 파일럿"
  ],

  generateNames(possibility, domain) {
    const domainLabels = {
      tech: "기술", social: "사회", creative: "크리에이티브",
      business: "비즈니스", edu: "교육", health: "헬스"
    };
    const words = (possibility || "").split(/[\s,]+/).filter(w => w.length > 1);
    const keyword = words[Math.floor(words.length * 0.4)] || "가능성";
    const domainLabel = domainLabels[domain] || "신사업";
    return this.nameTemplates.slice(0, 4).map(t =>
      t.replace(/{keyword}/g, keyword).replace(/{domain}/g, domainLabel)
    );
  },

  /* ─────────────────────────────────────────────
     STORY GENERATION  (Stage 2)
  ───────────────────────────────────────────── */
  storyTemplates: {
    essay: `{title}\n\n{lead}\n\n{body}\n\n{cta}`,
    article: `[결론] {lead}\n\n[근거] {body}\n\n[가치] {cta}`,
    sns: `{lead}\n\n{body_short}\n\n→ {cta_short}`
  },

  generateStory(inputs, format = 'essay') {
    const { possibility, timing, domain } = inputs;
    const domainMap = {
      tech: "기술·제품", social: "사회·임팩트", creative: "크리에이티브",
      business: "비즈니스", edu: "교육", health: "헬스·웰빙"
    };
    const d = domainMap[domain] || "신사업";
    const words = (possibility || "신사업 가능성").split(/[\s,]+/).filter(w => w.length > 1);
    const kw = words.slice(0, 3).join(', ') || "가능성";

    const lead = `${d} 영역에서 ${kw}에 관한 가능성이 있습니다. ${timing ? `"${timing}"` : '지금이 그 시점입니다.'}`;
    const body = `이 서비스는 기존 방식이 해결하지 못한 문제를 직접 겪은 사람이 만들었습니다. 잠재고객은 이미 이 문제를 알고 있습니다. 단지 해결책을 아직 만나지 못했을 뿐입니다.`;
    const cta = `파일럿을 통해 처음으로 시장의 반응을 확인합니다. 반응이 방향이 됩니다.`;

    if (format === 'essay') {
      return `${lead}\n\n${body}\n\n${cta}`;
    } else if (format === 'article') {
      return `**결론:** ${lead}\n\n**근거:** ${body}\n\n**가치:** ${cta}`;
    } else {
      return `${lead}\n\n${body.split('.')[0]}.\n\n→ ${cta}`;
    }
  },

  generateScores(possibility) {
    const len = Math.min((possibility || '').length, 150);
    const base = len / 150;
    const rand = (min, range) => Math.floor(min + base * range + Math.random() * 8);
    return {
      "스토리 명확도":   rand(55, 35),
      "시장 반응성":     rand(50, 38),
      "실행 가능성":     rand(58, 30),
      "레퍼런스 전환율": rand(52, 36)
    };
  },

  /* ─────────────────────────────────────────────
     PILOT POSTER GENERATION  (Stage 3)
  ───────────────────────────────────────────── */
  generatePilotPoster(inputs) {
    const { pilotName, hypothesis, targetChips, duration, format } = inputs;
    const durationLabels = { "2w": "2주", "1m": "1개월", "2m": "2개월", "3m": "3개월" };
    const formatLabels  = { online: "온라인", offline: "오프라인", hybrid: "하이브리드" };
    return {
      badge: "PILOT OPEN",
      title: pilotName || "가능성 파일럿",
      hypothesis: hypothesis || "이 서비스가 타겟 고객에게 유의미한 가치를 제공하는가",
      target: (targetChips || []).join(', ') || "관심 있는 모든 분",
      duration: durationLabels[duration] || "협의 가능",
      format: formatLabels[format] || "온라인",
      cta: "지금 파일럿 참여 신청하기 →"
    };
  },

  /* ─────────────────────────────────────────────
     PILOT SCENARIO (KPI + Scenario article)
  ───────────────────────────────────────────── */
  generateScenario(inputs) {
    const { hypothesis, kpiChips } = inputs;
    const kpis = (kpiChips || ["NPS", "재사용 의향"]).join(', ');
    return `파일럿 가설: "${hypothesis || '이 서비스가 타겟 고객에게 가치를 제공한다'}"\n\n핵심 반응 지표 (KPI): ${kpis}\n\n파일럿 시나리오: 참여자가 서비스를 1회 이상 경험한 후, 위 지표를 기준으로 반응을 측정합니다. 수집된 데이터는 분석 리포트로 정리되어 의뢰자에게 전달됩니다.`;
  }
};
