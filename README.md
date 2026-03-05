# MovieSearch

TMDB API를 활용한 영화 검색 웹 애플리케이션입니다.

## 기술 스택

- React 18 + TypeScript
- Vite
- Tailwind CSS v4
- React Router v6
- TMDB API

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
├── api/tmdb.ts              # TMDB API 호출
├── types/movie.ts           # TypeScript 타입 정의
├── hooks/
│   ├── useDebounce.ts       # 검색 debounce 훅
│   └── useMovieSearch.ts    # 영화 검색 상태 관리 훅
├── components/
│   ├── SearchBar.tsx        # 검색 입력 (controlled input)
│   ├── MovieCard.tsx        # 영화 카드
│   ├── MovieList.tsx        # 영화 그리드 리스트
│   ├── Pagination.tsx       # 페이지네이션
│   └── Loading.tsx          # 로딩 스피너
├── pages/
│   ├── SearchPage.tsx       # 검색 페이지
│   └── MovieDetailPage.tsx  # 영화 상세 페이지
└── App.tsx                  # 라우터 설정
```

## 주요 기능

| 기능 | 설명 |
|---|---|
| 검색 Debounce | 300ms 대기 후 API 호출하여 과호출 방지 |
| React Router | `/` (검색), `/movie/:id` (상세) 라우팅 |
| QueryString 동기화 | `?q=batman&page=2` 형태로 URL에 검색 상태 반영 |
| Pagination | TMDB 페이지 기반 페이지네이션 |
| 코드 스플리팅 | `React.lazy` + `Suspense`로 상세 페이지 지연 로딩 |
| 한국어 지원 | TMDB API의 한국어 데이터 활용 |
| 배경 이미지 | 상세 페이지에서 backdrop 이미지 표시 |
| 출연/감독 정보 | credits API 연동으로 캐스팅 정보 제공 |

## 학습 포인트

- **검색 debounce**: 입력마다 API를 호출하지 않고 `useDebounce` 훅으로 지연 처리
- **Controlled Input**: React 상태로 입력값을 제어하는 패턴
- **URL 파라미터**: `useParams`로 동적 경로(`:id`) 처리
- **QueryString 동기화**: `useSearchParams`로 새로고침/뒤로가기 시 상태 유지
- **코드 스플리팅**: `React.lazy`를 사용한 번들 분리로 초기 로딩 최적화
- **Bearer Token 인증**: TMDB API의 Authorization 헤더 방식 이해
