# 온양고 1학년 선택과목·공동교육과정 추천 앱

학생이 진로 계열과 2학년 선택과목을 입력하면 3학년 선택과목, 학기별 공동교육과정, 대학·학과·자격증을 추천합니다.
서버 없이 동작하는 정적 웹앱이며, 학생 입력은 학생 본인 브라우저(localStorage)에만 저장됩니다.

## 파일 구조 (고칠 때 여기만 보면 됩니다)

| 파일 | 내용 |
|---|---|
| `src/head.html` | 화면 틀, 스타일, 신청 안내 띠(12/10 마감·신청 링크) |
| `src/slots.js` | 학교 편제표의 선택 칸(선택1~6)과 과목 목록, 과목구분(일반/융합) |
| `src/fields.js` | 진로 계열 15개별 추천 과목·이유·대학 자료 근거 |
| `src/co.js` | 공동교육과정 개설 목록(2-1용, 3-1용), 선수과목(위계), 추천 규칙 |
| `src/careers.js` | 진로 계열별 대학·학과·직업·자격증 |
| `src/tail.html` | 화면 동작(정보 입력 → 메뉴 → 결과) |

## 로컬에서 확인

```
npm run build      # public/index.html 생성
```
`public/index.html`을 브라우저로 열면 됩니다.

## GitHub + Vercel 배포

1. GitHub에서 새 저장소를 만들고(예: `onyang-course-app`) 이 폴더 전체를 올립니다.
2. [vercel.com](https://vercel.com) → **Add New → Project** → 그 저장소를 선택합니다.
3. 설정은 건드리지 않아도 됩니다. (`vercel.json`에 빌드 명령 `npm run build`, 출력 폴더 `public`이 들어 있습니다.)
4. **Deploy**를 누르면 주소가 생깁니다. 이후 `main`에 올릴 때마다 자동 배포됩니다.

## 매년 고칠 곳

- 공동교육과정 개설 목록·신청 마감일: `src/co.js`의 `OFFERED`(2-1), `OFFERED2`(3-1), `src/head.html`의 신청 안내 띠
- 편제표가 바뀌면: `src/slots.js`
- 교육부 평가 기준 확인 후 등급 표시를 바꿀 때: `src/tail.html`의 `NOGRADE`

## Firebase

지금은 쓰지 않습니다. 나중에 학생 선택 결과를 모아 보고 싶으면 Firestore 연결을 `src/tail.html`에 추가하면 됩니다.
