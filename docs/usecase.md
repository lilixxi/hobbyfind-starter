⸻

🧾 Use Case Document – HobbyFind

⸻

1. 🎭 액터 정의 (Actor Definitions)

액터명	설명	주요 행동
비로그인 사용자 (Primary Actor)	로그인 없이 사이트를 이용하는 일반 사용자	취미 탐색, 카테고리 필터 선택, 페이지 이동
시스템 (Supporting Actor)	HobbyFind 웹 애플리케이션	요청된 페이지 렌더링, 카테고리별 취미 데이터 표시, UI 인터랙션 처리


⸻

2. 🧩 상세 Use Case 시나리오 (Detailed Use Case Scenarios)

Use Case ID	UC-01
Use Case 명	루트페이지에서 취미 탐색
액터	비로그인 사용자
목적	사용자가 전체 취미 목록을 탐색한다.
주요 단계	1. 사용자가 루트페이지 접속2. Hero 섹션에서 소개 문구 확인3. 메인 그리드에서 모든 취미 카드 탐색
결과	사용자는 전체 취미 목록을 열람하고, 특정 카테고리에 관심을 가짐


⸻


Use Case ID	UC-02
Use Case 명	카테고리 필터 선택 및 전용 페이지 이동
액터	비로그인 사용자
목적	사용자가 특정 카테고리(운동형·지능형·예술형)를 선택해 해당 취미만 탐색한다.
주요 단계	1. 사용자가 Top Bar의 필터 중 하나 클릭2. 시스템이 선택된 카테고리에 맞는 페이지(/sports, /intelligence, /arts) 로 라우팅3. 해당 페이지 상단에 카테고리명과 소개 문구 표시4. 해당 카테고리의 취미 카드만 그리드로 노출
결과	사용자는 관심 카테고리에 속한 취미들만 집중적으로 탐색할 수 있음


⸻

3. 🔁 주요 단계 및 이벤트 흐름 (Main Steps and Flow of Events)

단계	사용자 행동	시스템 동작	결과
1	브라우저에서 HobbyFind 접속 (/)	루트페이지 렌더링	Hero + 전체 취미 카드 표시
2	Hero 섹션의 소개 문구 확인	—	사용자가 서비스 개념 이해
3	특정 카테고리 클릭 (예: “운동형”)	/sports 페이지로 이동	운동형 취미 목록 표시
4	취미 카드 Hover	CSS transition 효과	카드 시각적 반응 제공
5	다른 카테고리 선택	해당 카테고리 페이지 렌더링	콘텐츠 전환 완료
6	로고 클릭	/ 루트로 이동	전체 취미 목록으로 복귀


⸻

4. 🔄 대체 흐름 및 엣지 케이스 (Alternative Flows and Edge Cases)

상황	대체 흐름 / 예외	처리 방식
네트워크 지연 또는 오류	페이지 일부 콘텐츠 로드 실패	로딩 스피너 표시, “데이터를 불러오지 못했습니다.” 메시지
잘못된 URL 접근 (예: /sportss)	존재하지 않는 페이지	Next.js 기본 404 페이지 노출
브라우저 리사이즈	화면 크기 변경	반응형 레이아웃 자동 재배치 (Tailwind Grid 활용)
이미지 로딩 실패	취미 카드 썸네일 손상	대체 이미지(fallback.jpg) 표시


⸻

5. ⚙️ 사전조건과 사후조건 (Preconditions and Postconditions)

구분	내용
사전조건 (Preconditions)	- 사용자는 인터넷 연결이 되어 있음- 브라우저에서 사이트에 접근 가능- 시스템은 정상적으로 배포된 상태(Vercel 환경)
사후조건 (Postconditions)	- 사용자는 선택한 카테고리 페이지로 정상 이동- 모든 취미 카드가 시각적으로 렌더링됨


⸻

6. 📋 비즈니스 규칙 및 제약사항 (Business Rules and Constraints)

항목	설명
비로그인 접근 허용	로그인 없이 모든 콘텐츠 접근 가능
취미 데이터 고정	3개 카테고리 × 6개 취미 = 총 18개 고정
데이터 확장 금지	취미 추가, 삭제, 수정 불가
페이지 구성 고정	루트 + 3개의 카테고리 전용 페이지로 제한
검색 및 추천 기능	포함하지 않음
API 연동	외부 데이터 연동 불가 (정적 JSON만 사용)


⸻

7. 🚨 예외 처리 절차 (Exception Handling Procedures)

예외 상황	시스템 반응	사용자 알림
네트워크 요청 실패	fallback 데이터 표시 또는 “다시 시도” 버튼 노출	“잠시 후 다시 시도해주세요.”
정적 JSON 불러오기 실패	빈 상태(Empty State) 화면 표시	“현재 취미 데이터를 불러올 수 없습니다.”
잘못된 경로 이동	404 페이지 렌더링	“페이지를 찾을 수 없습니다.”
이미지 자산 손상	대체 이미지 표시	이미지 미표시 방지


⸻

8. 🧭 UI 고려사항 (User Interface Considerations)

요소	설계 기준
Top Bar	전 페이지 공통, 상단 고정 (Sticky)
Hero Section	명확한 문구 중심, CTA 불필요
그리드 레이아웃	최소 2열(모바일) ~ 최대 4열(데스크탑)
카드 디자인	이미지 + 취미명 + 카테고리 태그
Hover 효과	미묘한 확대, 그림자 부여
컬러 팔레트	중립 톤 배경 + 명확한 대비 텍스트 (Toss 디자인 참고)
반응형	Tailwind breakpoints(sm, md, lg, xl) 사용


⸻

9. 💾 데이터 요구사항 및 데이터 흐름 (Data Requirements and Data Flow)

데이터 항목	설명	형태
취미 데이터 (HobbyData)	카테고리별 취미 이름 배열	JSON or TypeScript 객체
카테고리 식별자 (CategoryID)	sports, intelligence, arts	문자열
카드 데이터 흐름	정적 JSON → HobbyGrid 컴포넌트 → HobbyCard 렌더링	단방향 데이터 흐름
이미지 경로	/public/images/hobbies/{카테고리}/{취미명}.jpg	정적 파일

데이터 플로우 예시

HobbyData (JSON)
   ↓
HobbyGrid(category="sports")
   ↓
HobbyCard(title="요가", image="/images/hobbies/sports/yoga.jpg")
   ↓
UI 렌더링


⸻

10. 🔒 보안 및 개인정보 고려사항 (Security and Privacy Considerations)

항목	내용
로그인 정보	로그인 기능 없음 (개인정보 수집 없음)
쿠키/세션	사용하지 않음
데이터 저장	정적 데이터만 존재 (DB 미사용)
보안 위험요소	XSS, CSRF 등 서버 요청 기반 공격 불가 (정적 페이지)
HTTPS 사용	Vercel 기본 HTTPS 적용
콘텐츠 무결성	정적 파일 빌드 시 자동 검증 (Next.js 빌드 프로세스)


⸻

📋 종합 요약

항목	핵심 내용
주요 액터	비로그인 사용자 / 시스템
핵심 시나리오	루트페이지 탐색 → 카테고리 선택 → 카테고리별 페이지 탐색
주요 흐름	단방향 탐색 구조 (홈 ↔ 카테고리 페이지)
예외 처리	네트워크 실패, 404, 이미지 손상
데이터	정적 JSON / 카테고리 기반 필터링
보안	개인정보 저장 없음, HTTPS 기반 안전한 정적 서비스
UI 패턴	Hero + Grid + Category Filter 중심의 단순 구조
기술	Next.js + TailwindCSS / 정적 빌드(Vercel)


⸻
