⸻

🧭 Information Architecture – HobbyFind

⸻

1. 🌐 전체 사이트맵 구조 (Site Map)

HobbyFind
│
├── [루트 페이지] /
│    ├── Top Bar
│    │    ├── Logo (홈으로 이동)
│    │    └── Category Filter (운동형 / 지능형 / 예술형)
│    ├── Hero Section
│    └── Hobby Grid (전체 취미 카드)
│
├── [운동형 페이지] /sports
│    ├── Category Header (운동형 + 소개 문구)
│    └── Hobby Grid (운동형 취미 카드)
│
├── [지능형 페이지] /intelligence
│    ├── Category Header (지능형 + 소개 문구)
│    └── Hobby Grid (지능형 취미 카드)
│
└── [예술형 페이지] /arts
     ├── Category Header (예술형 + 소개 문구)
     └── Hobby Grid (예술형 취미 카드)


⸻

2. 🚶 사용자 흐름 (User Flow)

[시작: 사용자 접속]
        ↓
(1) 루트 페이지 진입 (“/”)
        ↓
(2) Hero 섹션에서 서비스 소개 확인
        ↓
(3) Top Bar에서 카테고리 선택
        ↓
(4) 선택된 카테고리 전용 페이지 이동
        ↓
(5) 해당 카테고리의 취미 카드 탐색
        ↓
(6) 다른 카테고리 선택 시 → 다른 페이지로 라우팅
        ↓
(7) Logo 클릭 시 → 루트 페이지(홈)로 복귀

💡 비로그인 접근이므로, 로그인/회원가입/인증 등의 중간 단계는 없음.
사용자 흐름은 “탐색 → 이동 → 탐색 반복”의 단순 구조.

⸻

3. 🔗 페이지 간 이동 흐름 (Navigation Structure)

출발 페이지	트리거	이동 대상	라우팅 방식
루트 (/)	Top Bar “운동형” 클릭	/sports	Next.js Link 컴포넌트
루트 (/)	Top Bar “지능형” 클릭	/intelligence	Next.js Link
루트 (/)	Top Bar “예술형” 클릭	/arts	Next.js Link
카테고리 페이지	Top Bar “로고” 클릭	/ (홈)	Next.js Link
카테고리 페이지	다른 카테고리 필터 클릭	해당 카테고리 페이지	Next.js Link

모든 페이지는 Top Bar를 통해 상호 이동 가능
별도 하단 내비게이션은 포함하지 않음

⸻

4. 🧱 페이지 계층 구조 (Page Hierarchy)

계층 레벨	페이지	설명
Level 1	/ (루트 페이지)	사이트의 메인 진입점
Level 2	/sports, /intelligence, /arts	카테고리 전용 페이지 (각각 하위 콘텐츠 보유)


⸻

5. 🧩 페이지별 주요 콘텐츠 구성 (Content Organization)

페이지	주요 영역	콘텐츠 구성
루트 페이지 /	Top Bar	Logo / Category Filter (운동형, 지능형, 예술형)
	Hero Section	사이트 소개 문구 (“나에게 맞는 취미를 찾아보세요”)
	Main Grid	모든 취미 카드 18개 (3개 카테고리 통합 노출)
운동형 페이지 /sports	Header	“운동형 취미” / 간단한 소개 문구
	Grid	6개 취미 카드 (조깅/러닝, 요가, 수영, 자전거, 클라이밍, 댄스)
지능형 페이지 /intelligence	Header	“지능형 취미” / 간단한 소개 문구
	Grid	6개 취미 카드 (독서, 퍼즐, 체스, 프로그래밍, 외국어 학습, 사진 촬영)
예술형 페이지 /arts	Header	“예술형 취미” / 간단한 소개 문구
	Grid	6개 취미 카드 (그림 그리기, 악기 연주, 요리, 서예, 도자기 만들기, 정원 가꾸기)


⸻

6. 🧭 상호작용 패턴 (Interaction Patterns)

인터랙션 유형	사용자 행동	시스템 반응
카테고리 선택	상단 필터 클릭	해당 카테고리 페이지로 이동 (useRouter.push)
로고 클릭	로고 클릭	홈(/)으로 이동
취미 카드 Hover	마우스 오버 시	카드에 미묘한 확대 / 그림자 효과 (Tailwind + transition)
반응형 동작	화면 크기 변경	카드 그리드 열 개수 자동 조정 (2열~4열)


⸻

7. 🌍 URL 구조 (URL Structure)

페이지명	URL 경로	설명
루트 페이지	/	전체 취미 표시
운동형 페이지	/sports	운동형 카테고리만 표시
지능형 페이지	/intelligence	지능형 카테고리만 표시
예술형 페이지	/arts	예술형 카테고리만 표시


⸻

8. 🧱 컴포넌트 계층 구조 (Component Hierarchy)

App (Next.js Layout)
│
├── Layout
│    ├── <TopBar />        // 로고 + 카테고리 필터
│    └── <Footer /> (optional)
│
├── Page Components
│    ├── HomePage (/)
│    │    ├── <HeroSection />
│    │    └── <HobbyGrid category="all" />
│    │
│    ├── SportsPage (/sports)
│    │    ├── <CategoryHeader title="운동형 취미" />
│    │    └── <HobbyGrid category="sports" />
│    │
│    ├── IntelligencePage (/intelligence)
│    │    ├── <CategoryHeader title="지능형 취미" />
│    │    └── <HobbyGrid category="intelligence" />
│    │
│    └── ArtsPage (/arts)
│         ├── <CategoryHeader title="예술형 취미" />
│         └── <HobbyGrid category="arts" />
│
└── Reusable Components
     ├── <HobbyCard />  // 이미지, 취미명, 카테고리 표시
     ├── <CategoryFilter /> // 상단 필터 버튼
     └── <Logo /> // 홈으로 이동


⸻

9. 🧱 상단바 및 하단바 구성 (Navigation Bars)

구분	구성 요소	설명
Top Bar (전 페이지 공통)	로고(좌측) / 카테고리 필터(우측)	로고 클릭 시 /, 필터 클릭 시 각 카테고리로 이동
Footer (선택적)	© 2025 HobbyFind	간단한 저작권 문구 또는 “Made for Learning” 문구 표시 가능


⸻

10. ⚙️ 기술 스택 고려 (Technical Implementation Context)

영역	기술	설명
프레임워크	Next.js (App Router)	정적 페이지 생성 (SSG) 기반
스타일링	Tailwind CSS	반응형 레이아웃 및 인터랙션 효과
라우팅	File-based Routing	/, /sports, /intelligence, /arts 자동 라우팅
데이터 관리	정적 JSON or 하드코딩 배열	DB 불필요
배포 환경	Vercel	자동 빌드 및 배포
이미지 자산	/public/images/ 디렉터리 내 hobby별 이미지	


⸻

📋 한눈에 보는 구조 요약

항목	요약
페이지 수	4 (홈 + 3개 카테고리)
주요 내비게이션	Top Bar (로고 / 카테고리 필터)
주요 컴포넌트	HeroSection, HobbyGrid, HobbyCard, CategoryHeader
주요 상호작용	필터 클릭 시 페이지 전환, 카드 Hover 효과
URL 체계	/, /sports, /intelligence, /arts
기술 스택	Next.js + TailwindCSS
특징	비로그인, 단순 구조, 학습용 정적 콘텐츠 중심


⸻
