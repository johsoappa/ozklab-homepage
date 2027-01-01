# OZ.K Lab 공식 홈페이지

OZ.K Lab 공식 홈페이지 — 중소기업과 매장의 반복 업무를 줄이는 업무 자동화 시스템을 설계·구축하는 브랜드.

## 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion (자가진단 페이지에서만 사용)
- **Icons**: Lucide React
- **Font**: Pretendard 1.3.9 (직접 제공: `public/fonts/pretendard-1.3.9`, SIL OFL 1.1)
- **Deployment**: Vercel
- **Domain**: ozklab.kr

## 브랜드 구조

| 브랜드 | 역할 |
|--------|------|
| **OZ.K Lab** (오즈케이랩) | 공식 사업자명 / 운영사 — Business Solutions: 기업·매장 업무 자동화 |
| **꿈따라** | XR & Education: 진로탐색 웹서비스와 XR 직업체험 (`/xr-education`에서 별도 소개·문의) |

> 사업자명은 기존 `좋소아빠`에서 `오즈케이랩`으로 변경되었습니다. `좋소아빠`, `명따라`는 이번 B2B 공식 홈페이지에는 노출하지 않습니다.

## 페이지 구성

| 경로 | 내용 |
|------|------|
| `/` | 메인. 고객 문제 → 전후 비교 → 대표 솔루션 → 작동 예시(`#cases`) → 차별점 → 도입 절차(`#process`) → 비용 기준 → 회사 소개 → FAQ → 상담 |
| `/solutions/workflow` · `/solutions/store` · `/solutions/spreadsheet` | 서비스 상세 |
| `/worknote` | 오즈 작업노트 2.0 소개. 출고 체험(`#release`), 월 마감(`#monthly-close`), 공개 시연 연결 |
| `/xr-education` | 꿈따라 XR 직업체험 소개와 교육기관 문의 (업무 자동화 상담과 분리) |
| `/flow-check` | 3분 업무 자가진단 |
| `/demo/service-flow.html` | 예전 시연 주소. `/worknote`로 이동 (307, 쿼리는 넘기지 않음) |
| `/terms` · `/privacy` | 약관, 개인정보 처리방침 (개정을 공지하면 `/privacy/시행일`에 이전·개정 방침이 함께 공개됨) |

> `/#cases`, `/#process`, `/flow-check`는 카카오채널 메뉴에서 연결 중이므로 주소를 바꾸지 않습니다.

- 서비스 문구와 화면: `app/lib/solutions.ts`
- 연락처, 상담 시간, 외부 주소: `app/lib/site.ts`
- 상담 주제: `app/lib/consult-topics.ts`
- 오즈 작업노트 시연 주소: `app/lib/worknote.ts` (운영 배포에서만 공개 시연본, 그 밖에는 방문을 집계하지 않는 미리보기)
- 분석 이벤트 이름과 허용값: `app/lib/track.ts`

## 방문 통계(GA4)와 개인정보 처리방침

방문 통계는 기본으로 꺼져 있습니다. 아래 조건을 모두 갖춘 배포에서 방문자가 허용한 경우에만 수집합니다.

1. 운영 배포 환경(`VERCEL_ENV=production`)과 운영 주소(`ozklab.kr`, `www.ozklab.kr`)
2. `NEXT_PUBLIC_GA_ID`(G- 형식)와 `NEXT_PUBLIC_GA_ENABLED=true`
3. 방문 통계를 반영한 개정 방침의 시행 (`app/lib/privacy-revision.ts`)

방침을 개정하는 순서는 다음과 같습니다.

1. `app/lib/privacy-revision.ts`에 확정된 내용과 공지일, 시행일을 채워 공지일에 배포합니다. 공지 기간이 짧으면 빌드가 멈춥니다.
2. 시행일에 다시 배포하면 `/privacy`가 개정 방침으로 바뀝니다. 방문 통계도 이때부터 켤 수 있습니다.

끄려면 `NEXT_PUBLIC_GA_ENABLED`를 `false`로 바꾸고 다시 배포합니다. 상담 내용, 연락처, 진단 답변과 결과, 주소의 쿼리는 전송하지 않습니다.

## 로컬 개발

```bash
npm install
npm run dev
```

## 빌드 & 배포

```bash
npm test        # 시연 주소, 예전 주소 이동, 상담 주제 검사
npm run build   # 프로덕션 빌드
npm start       # 프로덕션 서버 실행
```

Vercel에 main 브랜치를 push하면 자동 배포됩니다.

## 링크 관리

| 항목 | 링크 |
|------|------|
| 꿈따라 서비스 | https://꿈따라.kr |
| 문의 이메일 | contact@ozklab.com |
| GitHub | https://github.com/johsoappa/ozklab-homepage |

> 문의 이메일: `contact@ozklab.com`

## 로고 에셋

| 파일 | 경로 | 상태 |
|------|------|------|
| 풀 로고 | `public/images/ozk-lab-logo.png` | ⚠️ 배경 포함 — 교체 필요 |

> **⚠️ 현재 로고 파일 주의사항**
> `public/images/ozk-lab-logo.png`는 체커보드 배경이 픽셀에 포함된 상태입니다.
> 진짜 투명 배경(알파 채널)이 있는 PNG 또는 SVG 파일로 교체해야 합니다.
> 교체 시 동일 경로(`public/images/ozk-lab-logo.png`)에 덮어쓰면 됩니다.

- Header/Footer는 현재 텍스트 로고로 임시 적용 중
- 투명 PNG/SVG 파일 준비 후 `next/image`로 교체 예정
- **추후 필요 작업**:
  - Favicon용 심볼 버전 별도 제작 필요
  - Open Graph(OG) 공유 이미지 별도 제작 필요

## Tailwind CSS v4 참고

이 프로젝트는 Tailwind CSS v4를 사용합니다. v4에서는 `tailwind.config.ts` 대신
`app/globals.css`의 `@theme` 블록으로 디자인 토큰을 관리합니다.

- Primary Color: `#E85D30` (CSS 변수: `--primary`)
