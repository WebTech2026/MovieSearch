# MovieSearch

TMDB API를 활용한 영화 검색 웹 애플리케이션입니다.

## 기술 스택

- **프레임워크**: React 18 + TypeScript
- **빌드 도구**: Vite
- **스타일링**: Tailwind CSS v4 (`@tailwindcss/vite` 플러그인)
- **라우팅**: React Router v6
- **HTTP 통신**: Fetch API (브라우저 내장)
- **API**: TMDB (The Movie Database)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. API 키 설정

1. [TMDB 회원가입](https://www.themoviedb.org/signup)
2. [API 설정 페이지](https://www.themoviedb.org/settings/api)에서 API 키 발급
3. 프로젝트 루트에 `.env` 파일을 생성하고 **API Read Access Token** 값을 입력합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

## 프로젝트 구조

```
src/
├── api/tmdb.ts              # TMDB API 호출 (Bearer Token 인증)
├── types/movie.ts           # TypeScript 타입 정의
├── hooks/
│   ├── useDebounce.ts       # 검색 debounce 훅
│   ├── useDarkMode.ts       # 다크모드 상태 관리 훅
│   └── useMovieSearch.ts    # 영화 검색 상태 관리 훅
├── components/
│   ├── SearchBar.tsx        # 검색 입력 (controlled input)
│   ├── MovieCard.tsx        # 영화 카드
│   ├── MovieList.tsx        # 영화 그리드 리스트
│   ├── MovieModal.tsx       # 영화 상세 모달 팝업
│   ├── Pagination.tsx       # 페이지네이션
│   └── Loading.tsx          # 로딩 스피너
├── pages/
│   └── SearchPage.tsx       # 메인 검색 페이지
└── App.tsx                  # 라우터 설정
```

## 주요 기능

| 기능 | 설명 |
|---|---|
| 검색 Debounce | 300ms 대기 후 API 호출하여 과호출 방지 |
| QueryString 동기화 | `?q=batman&page=2` 형태로 URL에 검색 상태 반영 |
| Pagination | TMDB 페이지 기반 페이지네이션 (ellipsis 처리 포함) |
| 모달 상세보기 | 영화 카드 클릭 시 모달 팝업으로 상세 정보 표시 |
| 다크모드 | 시스템 설정 감지 + 수동 토글, `localStorage`에 저장 |
| 한국어 지원 | TMDB API `language=ko-KR` 파라미터로 한국어 데이터 제공 |
| 배경 이미지 | 모달에서 backdrop 이미지를 16:9 비율로 표시 |
| 출연/감독 정보 | `append_to_response=credits`로 단일 요청에 캐스팅 정보 포함 |

## 기술 상세

### API 통신 (`api/tmdb.ts`)

- **인증 방식**: Bearer Token (Authorization 헤더)
- **이미지 URL**: `https://image.tmdb.org/t/p/{size}{path}` 형식으로 조합
- 지원 사이즈: `w200`, `w300`, `w500`, `original`
- **검색**: `GET /3/search/movie?query=...&page=...&language=ko-KR`
- **상세**: `GET /3/movie/{id}?language=ko-KR&append_to_response=credits`

### 검색 Debounce (`hooks/useDebounce.ts`)

```
사용자 입력 → [300ms 대기] → debouncedQuery 업데이트 → API 호출
```

- `setTimeout`/`clearTimeout`으로 구현
- 입력 중에는 타이머가 계속 리셋되어 마지막 입력 후 300ms가 지나야 API 호출
- API 과호출 방지 (타이핑 중 불필요한 요청 제거)

### QueryString 동기화 (`useSearchParams`)

```
URL: /?q=인셉션&page=2
         ↕ 양방향 동기화
State: query="인셉션", page=2
```

- 검색어 입력 시 URL 자동 업데이트
- 브라우저 뒤로가기/새로고침 시 검색 상태 복원
- 페이지 변경 시 `page` 파라미터 자동 반영

### 다크모드 (`hooks/useDarkMode.ts`)

```
초기값: localStorage → 없으면 시스템 설정 (prefers-color-scheme)
전환: <html> 태그에 "dark" 클래스 토글 + localStorage 저장
스타일: Tailwind CSS dark: 변형자 사용 (class 전략)
```

### 모달 팝업 (`components/MovieModal.tsx`)

- ESC 키 또는 배경 클릭으로 닫기
- 모달 열릴 때 `body` 스크롤 잠금 (`overflow: hidden`)
- backdrop 이미지 + 그라데이션 오버레이 (16:9 비율)
- 포스터, 장르 태그, 평점, 줄거리, 감독/출연진, 제작비/수익 표시

### 비동기 상태 관리 (`hooks/useMovieSearch.ts`)

- `loading`, `error`, `data` 3가지 상태로 관리
- `useEffect` 내에서 `cancelled` 플래그로 경쟁 조건(race condition) 방지
- 검색어가 빈 문자열이면 상태 초기화

## 학습 포인트

- **검색 debounce**: `useDebounce` 커스텀 훅으로 API 과호출 방지
- **Controlled Input**: React 상태로 입력값을 제어하는 패턴
- **QueryString 동기화**: `useSearchParams`로 URL ↔ 상태 양방향 바인딩
- **Bearer Token 인증**: TMDB API의 Authorization 헤더 방식
- **다크모드**: Tailwind CSS `dark:` 변형자 + `localStorage` + 시스템 설정 감지
- **모달 UX**: ESC 닫기, 배경 클릭 닫기, 스크롤 잠금, 이벤트 전파 차단
- **Race Condition 방지**: 비동기 요청에서 `cancelled` 플래그 패턴
- **Tailwind CSS v4**: `@custom-variant`으로 다크모드 설정
