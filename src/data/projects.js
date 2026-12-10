import RunUsThumbnail from "../assets/RunUs.png";
import PillSooThumbnail from "../assets/PillSoo.png";
import MusicThumbnail from "../assets/Music.png";
import GflexThumbnail from "../assets/Gflex.png";
import JumokThumbnail from "../assets/Jumok.svg";

const screenshots = (dir, count, ext) =>
  Array.from({ length: count }, (_, index) => `/assets/${dir}/image${index}.${ext}`);

export const projects = [
  {
    id: "jumok",
    title: "주목",
    type: "personal",
    summary: "공시(DART)·공공데이터 시세를 한 화면에 모은 관심종목 서비스 (웹·모바일웹)",
    thumbnail: JumokThumbnail,
    images: [],
    period: "2026.12 (개인 프로젝트, 운영 중)",
    link: "https://github.com/koohyunwoo1/Toy-Project",
    site: "https://jumok.duckdns.org",
    skills: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "zustand",
      "lightweight-charts",
      "DART Open API",
      "공공데이터포털 API",
      "Kakao OAuth",
    ],
    tools: ["Oracle Cloud", "Nginx", "PM2", "GitHub Actions", "Neon"],
    team: "1명 (개인 프로젝트)",
    roles: ["기획", "프론트엔드", "백엔드", "배포·운영"],
    features: [
      {
        title: "배포 · 인프라 (월 0원 운영)",
        items: [
          "Oracle Cloud(Ubuntu) 서버에 Nginx 리버스 프록시 + PM2로 React/Express 직접 배포, Let's Encrypt로 HTTPS 적용",
          "화면과 API를 같은 도메인으로 묶어 httpOnly·Secure·SameSite 쿠키 인증 문제를 해결하고, 백엔드는 127.0.0.1에만 바인딩",
          "GitHub Actions로 PR 검사(lint·build) 및 master 머지 시 자동 배포, 배포 전용 SSH 키는 deploy.sh만 실행하도록 권한 최소화",
          "SSH 키 전용 인증, fail2ban, 자동 보안 업데이트 등 서버 보안 기본 설정",
        ],
      },
      {
        title: "공공데이터 시세 · 차트",
        items: [
          "공공데이터포털(금융위원회) 주식·ETF·ETN·지수 시세 API로 종가·등락률·일봉 캔들 차트(1개월~전체) 구현",
          "종목마다 호출하지 않고 전 종목 스냅샷(약 4,400건)을 한 번 받아 30분 캐시 → 관심종목·등락률 순위·시총 상위가 같은 데이터 사용",
          "주가 탭: 지수 4종, 등락률 상위·하위, 코스피·코스닥 업종 지수 기반 업종별 등락",
          "공공누리 제4유형(변경 금지) 조건에 맞춰 원래 값을 그대로 표시하고, 화면마다 출처·기준일 표기",
        ],
      },
      {
        title: "DART 공시 수집 · 원문 보기",
        items: [
          "관심종목 공시를 서버 시작 직후 + 60분마다 자동 수집, UNNEST로 한 번의 쿼리에 일괄 저장",
          "공시 원문(zip → XML)이 euc-kr로 선언됐지만 실제로는 UTF-8인 문제를 찾아 UTF-8 우선 → EUC-KR 순으로 디코딩",
          "외부 HTML을 화이트리스트 방식으로 재구성해 XSS를 막고 DB에 캐시한 뒤 사이트 안에서 표시",
        ],
      },
      {
        title: "검색 · 회원 · 커뮤니티",
        items: [
          "초성(ㅅㅅㅈㅈ)·별칭(삼전)·부분 일치 + 시가총액 순 정렬 한글 종목 검색, 어느 화면에서든 '/' 키로 검색",
          "JWT httpOnly 쿠키 + 카카오 OAuth(state로 CSRF 방지) 로그인, 로그인 후 원래 페이지로 복귀",
          "종목 토론방·자유게시판(글·댓글·좋아요), 경제 캘린더(관심종목 공시 + 금통위·FOMC)",
          "다크/라이트 테마(디자인 토큰), 720px 이하 하단 탭바 등 모바일웹 대응",
        ],
      },
      {
        title: "고민하고 해결한 것",
        items: [
          "기능보다 출처: 비공식 시세 수집의 약관·재배포 문제를 확인하고 공공데이터로 전면 교체, 실시간·분봉 기능은 덜어냄",
          "공공데이터 문서와 달리 오퍼레이션 이름에 _V2 접미사가 필요하다는 것을 직접 요청해 보며 찾아냄",
          "재배포(PM2 재시작)마다 타이머가 초기화되어 수집 배치가 한 번도 돌지 않던 문제를 PM2 로그로 찾아 수정",
          "운영 .env URL 오타가 악성 도메인 리다이렉트로 이어진 장애를 리다이렉트 경로 추적으로 해결",
          "회원 탈퇴 시 CASCADE로 어긋나는 좋아요·댓글 수를 같은 트랜잭션에서 먼저 보정",
        ],
      },
    ],
  },
  {
    id: "runus",
    title: "RunUs",
    summary: "위치 기반 실시간 개인·팀 러닝 서비스",
    thumbnail: RunUsThumbnail,
    images: screenshots("RunUs", 6, "gif"),
    period: "2024.07.05 - 2024.08.16 (6주)",
    link: "https://github.com/koohyunwoo1/RunUs",
    skills: ["JavaScript", "React", "Context API", "Geolocation API", "OpenWeatherMap API"],
    tools: ["Visual Studio", "MySQL"],
    team: "7명 (백엔드 5명, 프론트엔드 2명)",
    roles: ["기획", "프론트엔드 팀장"],
    features: [
      {
        title: "메인 페이지",
        items: [
          "현재 위치 정보를 지도로 표시",
          "OpenWeatherMap API를 이용해 현재 위치의 날씨예보를 렌더링",
        ],
      },
      {
        title: "리포트 페이지",
        items: [
          "recharts로 월별 운동 거리 데이터를 그래프로 시각화",
          "다양한 운동 모드를 기준으로 필터링 기능 구현",
          "상단 이동 버튼 추가",
          "무한 스크롤로 리포트 데이터를 나눠서 렌더링",
        ],
      },
      {
        title: "러닝 페이지",
        items: [
          "Geolocation API를 활용하여 사용자의 이동 경로를 실시간으로 추적하고 거리 변화 반영",
          "위치 튐 현상 해결을 위한 알고리즘 개발, 위치 오차를 5m 이내로 개선",
          "팀 러닝 모드에서 WebSocket을 이용하여 팀원의 위치를 실시간으로 지도에 렌더링",
          "운동 시작 전 3-2-1 카운트다운 화면 구현",
          "QR 코드 스캔으로 팀 방에 입장하는 기능 구현",
        ],
      },
    ],
  },
  {
    id: "pillsoo",
    title: "PillSoo",
    summary: "OCR·맞춤 추천 기반 영양제 검색 앱",
    thumbnail: PillSooThumbnail,
    images: screenshots("PillSoo", 7, "jpg"),
    period: "2024.08.26 - 2024.10.11 (7주)",
    link: "https://github.com/koohyunwoo1/Pillsoo",
    skills: ["TypeScript", "React Native", "Redux", "Google Vision API"],
    tools: ["Visual Studio", "MySQL"],
    team: "6명 (백엔드 4명, 프론트엔드 2명)",
    roles: ["기획", "프론트엔드 팀장"],
    features: [
      {
        title: "검색 페이지",
        items: [
          "키 입력에 따라 영양제 검색 결과를 실시간으로 렌더링",
          "무한 스크롤로 검색 결과를 나눠 불러와 초기 로딩 시간 단축",
        ],
      },
      {
        title: "영양제 상세 페이지",
        items: [
          "영양제 상세 정보(효능, 주의사항, 유통기한 등) 렌더링",
          "‘복용중’ 클릭 시 해당 영양제를 위시 리스트로 자동 전송",
          "‘위시 리스트 담기’ 클릭 시 위시 리스트에 추가",
        ],
      },
      {
        title: "위시 리스트/복용중인 페이지",
        items: [
          "위시 리스트와 복용 중인 영양제 목록 화면 구현",
          "‘구매하러 가기’ 버튼으로 네이버 쇼핑 검색 결과에 바로 연결",
        ],
      },
      {
        title: "영양제 추천 페이지",
        items: [
          "사용자 건강 상태 기반 맞춤 영양제 추천 화면 구현",
          "건강 카테고리별 추천 영양제를 가로 슬라이드로 탐색하는 UI 구현",
          "건강 상태를 텍스트로 입력하면 맞는 영양제를 추천하는 기능과 대기 중 로딩 스피너 구현",
          "Google Vision API OCR로 영양제 로고·이름을 스캔해 자동 검색",
          "OCR 인식이 틀린 경우 텍스트를 직접 수정할 수 있는 입력 단계 추가",
        ],
      },
    ],
  },
  {
    id: "music",
    title: "Music",
    summary: "음악 게임과 실시간 채팅을 제공하는 음악 플랫폼",
    thumbnail: MusicThumbnail,
    images: screenshots("Music", 4, "png"),
    period: "2024.10.14 - 2024.11.19 (6주)",
    link: "https://github.com/koohyunwoo1/Music_platform_JaeGuSong",
    skills: ["TypeScript", "React"],
    tools: ["Visual Studio", "MySQL"],
    team: "5명 (백엔드 2명, 프론트엔드 3명)",
    roles: ["기획", "프론트엔드"],
    features: [
      {
        title: "게임 페이지",
        items: [
          "Tone.js로 음정을 재생하고 맞히는 절대음감 게임 구현",
          "드럼 패턴을 듣고 따라 치는 리듬 게임 구현",
          "목소리 음높이(옥타브)로 조작해 음표를 피하는 게임 구현",
        ],
      },
      {
        title: "채팅",
        items: [
          "Spring WebFlux 기반 실시간 1:1 채팅 구현",
          "참여 중인 채팅방 목록 실시간 갱신",
          "채팅방 나가기 시 목록에서 즉시 제거",
        ],
      },
    ],
  },
  {
    id: "gflex",
    title: "Gflex",
    summary: "기분·무드 기반 영화 추천 서비스",
    thumbnail: GflexThumbnail,
    images: screenshots("Gflex", 12, "png"),
    period: "2024.05.16 - 2024.05.24 (1주)",
    link: "https://github.com/koohyunwoo1/G-flex",
    skills: ["JavaScript", "Vue"],
    tools: ["Visual Studio"],
    team: "2명 (백엔드 1명, 프론트엔드 1명)",
    roles: ["기획", "프론트엔드"],
    features: [
      {
        title: "메인 페이지",
        items: [
          "추천 Top 10 영화 캐러셀 구현",
          "영화 검색 바 구현",
        ],
      },
      {
        title: "영화 상세 페이지",
        items: [
          "영화 상세 정보 렌더링",
          "좋아요 토글 및 카운트 갱신",
        ],
      },
      {
        title: "무드/기분별 영화 선택 페이지",
        items: [
          "기분·무드 태그 선택 UI 구현",
          "선택한 태그로 영화를 검색하고 결과 위치로 자동 스크롤",
        ],
      },
    ],
  },
];
