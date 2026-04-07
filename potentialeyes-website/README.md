# potential.eyes — 신사업 가능성 검증 플랫폼

> **"가능성에 반응하는 사람들"**  
> 새로운 서비스·솔루션의 가능성을 스토리로 만들고, 파일럿으로 검증하고, 레퍼런스로 전환하는 플랫폼

---

## 📁 파일 구조

```
index.html          # 메인 싱글페이지
membership.html     # 가반사 멤버십 페이지
admin.html          # 스토리텔러 어드민 대시보드
images/
  logo.png          # potential.eyes 로고
css/
  editorial.css     # 메인 에디토리얼 스타일 (v3)
  membership.css    # 멤버십 페이지 전용 스타일
  admin.css         # 어드민 페이지 스타일 (v2)
  admin-bar.css     # 어드민 링크 바
  pe.css            # 구 스타일 (레거시)
js/
  pe-data.js        # 콘텐츠 데이터 + 생성 유틸리티
  pe-app.js         # 메인 페이지 인터랙션
  admin.js          # 어드민 대시보드 로직
```

---

## ✅ 현재 완성된 기능

### 메인 페이지 (index.html)
- **Hero**: 세리프 헤드라인, 날짜, 가능성 입력 카드
- **Problem (공감)**: SIGNAL 블록쿼트, 3개 문제 카드
- **How It Works (3단계)**: 이름 붙이기 → 스토리 만들기 → 파일럿 런치
- **Value (고객 가치)**: 5가지 가치 + 무료 시작 카드
- **Stories**: 매거진 그리드, 포맷 탭 필터, 상세 모달
- **Pilot Archive**: 책표지 스타일 북쉘프, 카테고리 필터, 상세 모달
- **Reaction Archive**: 4개 카운터 애니메이션, Verified Voices 테스티모니얼
- **Final CTA**: 잉크블랙 배경 CTA 섹션
- **Footer**: 브랜드 + 3열 링크 네비게이션 + 법적고지

### 3단계 파일럿 설계 모달
- **Stage 1**: 가능성 확신 입력, 타이밍 근거, 링크, 도메인, **LinkedIn + SNS 프로필** 입력
- **Stage 2**: 스토리 자동 생성 (에세이/아티클/SNS), 4점수 바
- **Stage 3**: 가설, 목표 고객, KPI, 기간, 파일럿 포스터 미리보기
- **Complete**: 파일럿 아카이브 등록 완료
- **초안 자동 저장**: 완료 시 `pe_drafts` DB에 자동 저장

### 멤버십 페이지 (membership.html)
- 가반사(가능성에 반응하는 사람들) 소개
- 3단계 활동 플로우 (파일럿 참여 → 스토리 작성 → 고객 연결)
- 멤버십 혜택 6가지
- 플랜 3종 (Starter ₩29K / Active ₩79K / Partner ₩199K)
- **가입 신청 폼 → `pe_members` DB 저장**
- FAQ 아코디언

### 어드민 페이지 (admin.html)
- **고객 초안 관리**: pe_drafts 테이블 CRUD, 상태 변경, 상세 검토 모달
- **스토리 작성·게재**: pe_stories CRUD, 전용 에디터 모달, 초안→스토리 바로 작성
- **파일럿 관리**: pe_pilots CRUD
- **멤버십 신청 관리**: pe_members 목록, 승인/반려 처리

---

## 🗄️ 데이터 모델 (REST Table API)

### `pe_drafts` — 고객 초안
| 필드 | 타입 | 설명 |
|---|---|---|
| id | text | UUID |
| submitted_at | datetime | 제출 시각 |
| possibility | rich_text | 가능성 확신 (고객 입력) |
| timing | text | 타이밍 근거 |
| link | text | 근거 자료 링크 |
| domain | text | 도메인 영역 |
| linkedin | text | LinkedIn URL |
| sns | text | Instagram / 기타 SNS |
| pilot_name | text | 선택된 가능성 이름 |
| story_format | text | essay / article / sns |
| generated_story | rich_text | 자동 생성 스토리 초안 |
| hypothesis | text | 파일럿 가설 |
| target_chips | array | 목표 고객군 |
| kpi_chips | array | KPI 지표 |
| duration | text | 파일럿 기간 |
| pilot_format | text | 온라인/오프라인/하이브리드 |
| status | text | pending/in_review/published/rejected |

### `pe_stories` — 게재 스토리
| 필드 | 타입 | 설명 |
|---|---|---|
| id | text | UUID |
| draft_id | text | 연결 초안 ID |
| title | text | 스토리 제목 |
| excerpt | text | 리드 문장 |
| body | rich_text | 본문 |
| format | text | essay/article/sns |
| author | text | 작성자 |
| outcome | text | 파일럿 결과 한 줄 |
| pilot_ref | text | 연결 파일럿 ID |
| publish_date | datetime | 게재 일시 |
| status | text | draft/published/archived |

### `pe_pilots` — 파일럿 아카이브
| 필드 | 타입 | 설명 |
|---|---|---|
| id | text | UUID |
| draft_id | text | 연결 초안 ID |
| title | text | 파일럿 제목 |
| domain | text | 도메인 레이블 |
| domain_key | text | tech/social/creative/business/edu/health |
| status | text | ACTIVE/VERIFIED/CLOSED/PENDING |
| reactions | text | JSON (interest/feedback/collab/deal) |
| hypothesis | text | 검증 가설 |
| outcome | text | 성과 요약 |
| color_class | text | 책표지 CSS 클래스 |

### `pe_members` — 멤버십 신청
| 필드 | 타입 | 설명 |
|---|---|---|
| id | text | UUID |
| name | text | 이름 |
| email | text | 이메일 |
| role | text | 직업·역할 |
| plan | text | basic/pro/founding |
| motivation | rich_text | 신청 동기 |
| linkedin | text | LinkedIn URL |
| sns | text | SNS URL |
| status | text | pending/approved/rejected |
| applied_at | datetime | 신청 시각 |
| approved_at | datetime | 승인 시각 |

---

## 🔗 주요 경로

| URL | 설명 |
|---|---|
| `index.html` | 메인 싱글 페이지 |
| `membership.html` | 가반사 멤버십 |
| `membership.html#about` | 가반사 소개 |
| `membership.html#benefits` | 멤버십 혜택 |
| `membership.html#pricing` | 플랜 & 가격 |
| `membership.html#join` | 가입 신청 폼 |
| `membership.html#faq` | FAQ |
| `admin.html` | 스토리텔러 어드민 |
| `admin.html` → 탭 `drafts` | 고객 초안 관리 |
| `admin.html` → 탭 `stories` | 스토리 작성·게재 |
| `admin.html` → 탭 `pilots` | 파일럿 관리 |
| `admin.html` → 탭 `members` | 멤버십 신청 관리 |

---

## 🚀 www.potentialeyes.com 도메인 론칭 가이드

### 1단계 – 사이트 배포 (Publish 탭)

1. 우측 상단 **Publish 탭** 클릭
2. **"Publish"** 버튼 클릭 → 자동으로 `*.genspark.ai` 도메인에 배포
3. 배포된 URL을 확인합니다 (예: `https://abc123.genspark.ai`)

---

### 2단계 – 커스텀 도메인 연결 (www.potentialeyes.com)

#### A. 도메인 구매 (미구매 시)
- [cafe24](https://www.cafe24.com), [가비아](https://www.gabia.com), [Cloudflare](https://www.cloudflare.com/products/registrar/) 등에서 `potentialeyes.com` 구매

#### B. DNS 설정
도메인 관리 패널 (DNS 설정)에서 아래를 추가합니다:

| 레코드 | 이름 | 값 |
|---|---|---|
| CNAME | www | Publish 탭에서 제공하는 배포 URL |
| CNAME | @ 또는 (빈 값) | 위와 동일 (또는 A 레코드로 IP 지정) |

> ※ Publish 탭에서 제공하는 정확한 DNS 설정 값을 참고하세요.

#### C. SSL/HTTPS
- Genspark 플랫폼이 자동으로 SSL 인증서를 발급합니다.
- DNS 전파에 최대 48시간이 소요될 수 있습니다.

---

### 3단계 – 론칭 전 체크리스트

- [ ] `contact@potentialeyes.com` 이메일 계정 개설
- [ ] 개인정보처리방침 페이지 작성 및 링크 연결
- [ ] 이용약관 페이지 작성 및 링크 연결
- [ ] Google Analytics 또는 Plausible 추적 코드 삽입 (index.html `<head>`)
- [ ] 어드민 페이지 (`admin.html`) 접근 제한 설정 (퍼블릭 접근 차단 필요 시 별도 조치)
- [ ] 샘플 파일럿 6개, 샘플 스토리 4개 어드민에서 DB에 실데이터로 등록
- [ ] 소셜 미디어 계정 개설 및 bio에 `www.potentialeyes.com` 링크 추가
- [ ] OG 메타태그 확인 (index.html `<head>` 내 og:image 이미지 업로드 권장)

---

### 4단계 – 론칭 후 운영 워크플로우

```
고객 방문 → 파일럿 설계 모달 입력
    ↓
pe_drafts DB 자동 저장
    ↓
admin.html → 고객 초안 관리 탭에서 검토
    ↓
스토리 작성·게재 탭에서 정식 스토리 작성
    ↓
게재 상태 "published" → 메인 STORIES 섹션 노출
    ↓
파일럿 관리 탭에서 공식 파일럿 등록
    ↓
Pilot Archive 섹션 노출 → 잠재고객 반응 수집
```

---

## ⚠️ 미구현 항목 (향후 개발 권장)

1. **어드민 로그인 인증**: 현재 admin.html은 누구나 접근 가능 — 서버사이드 인증 필요
2. **이메일 알림**: 멤버십 신청·파일럿 등록 시 관리자에게 이메일 발송
3. **스토리 에디터 리치텍스트**: 현재 textarea — WYSIWYG 에디터 적용 권장 (Quill.js 등)
4. **파일 업로드**: 사업계획서·뉴스레터 등 파일 업로드 기능
5. **OG 이미지 생성**: 파일럿별 SNS 공유 카드 자동 생성
6. **개인정보처리방침 / 이용약관 페이지**: 법적 문서 작성 필요
7. **결제 연동**: 멤버십 플랜 월정액 자동 결제 (Toss Payments 등)
8. **STORIES 섹션 DB 연동**: 현재 pe-data.js 정적 데이터 → pe_stories DB 연동으로 전환
9. **PILOT ARCHIVE DB 연동**: pe-data.js 정적 → pe_pilots DB 연동으로 전환

---

*last updated: 2025-04-07*
