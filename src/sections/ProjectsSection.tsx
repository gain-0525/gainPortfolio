import { useState } from "react";
import MuseAi from "../assets/MuseAi.png";
import myformreform from "../assets/내폼리폼.jpg";
import actionary from "../assets/웹2팀 썸네일 1.png";
import unitrip from "../assets/Unitrip.png";
import snorose from "../assets/Snorose.png";
import MuseAi1 from "../assets/MuseAi (1).png";
import MuseAi2 from "../assets/MuseAi (2).png";
import MuseAi3 from "../assets/MuseAi (3).png";
import MuseAi4 from "../assets/MuseAi (4).png";
import chating1 from "../assets/chating1.png";
import chating2 from "../assets/chating2.png";
import chating3 from "../assets/chating3.png";
import chating4 from "../assets/chating4.png";
import chating7 from "../assets/chating7.png";
import chating8 from "../assets/chating8.png";
import chating9 from "../assets/chating9.png";
import profile1 from "../assets/profile1.png";
import profile2 from "../assets/profile2.png";
import profile3 from "../assets/profile3.png";
import profilefeed from "../assets/profilefeed.png";
import review from "../assets/20260515_010849.png";
import Actionary1 from "../assets/MAIN.png";
import MYPAGE from "../assets/MY PAGE.png";
import actionary2 from "../assets/공부량.png";
import actionary3 from "../assets/POST_WHOLE.png";
import actionary4 from "../assets/File Document page.png";
import actionary5 from "../assets/SIDE BAR.png";
import UNITRIP1 from "../assets/UNITRIP1.png";
import UNITRIP2 from "../assets/UNITRIP2.png";
import UNITRIP3 from "../assets/UNITRIP3.png";
import BMS from "../assets/BMS.png";
import BMS1 from "../assets/BMS1.png";
import BMS2 from "../assets/BMS2.png";
import BMS3 from "../assets/BMS3.png";
import BMS4 from "../assets/BMS4.png";
import BMS5 from "../assets/BMS5.png";
import BMS6 from "../assets/BMS6.png";
import Goorm from "../assets/goorm.png";
import KHP from "../assets/KHP.png";
import KHP1 from "../assets/KHP1.png";
import KHP2 from "../assets/KHP2.png";
import KHP3 from "../assets/KHP3.png";
import KHP4 from "../assets/KHP4.png";
import KHP5 from "../assets/KHP5.png";
import cashflowmate from "../assets/캐시플로우 메이트 현금흐름 대시보드.png";
import CASHFLOW_1 from "../assets/CASHFLOW_1.png";
import CASHFLOW_2 from "../assets/CASHFLOW_2.png";
import CASHFLOW_3 from "../assets/CASHFLOW_3.png";
import CASHFLOW_4 from "../assets/CASHFLOW_4.png";
import CASHFLOW_5 from "../assets/CASHFLOW_5.png";
import CASHFLOW_6 from "../assets/CASHFLOW_6.png";
import Allways from "../assets/Allways.png";
import Allways1 from "../assets/Allways_1.png";
import Allways2 from "../assets/Allways_2.png";
import { type Project } from "../type";

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const projects = [
    {
      title: "Snorose",
      service: "숙명여자대학교 구성원을 위한 커뮤니티",
      role: "Frontend Developer · Editor / Migration TF",
      team: "팀 프로젝트 · 서비스 운영",
      buttonText: "서비스 보기",
      description:
        "3만 명 이상의 사용자가 이용하는 숙명여자대학교 커뮤니티입니다. 프론트엔드 개발과 운영에 참여하며 에디터 개선, 기존 게시글 호환성 대응, 공통 아이콘 패키지 배포와 QA를 진행하고 있습니다.",

      image: snorose,

      links: {
        demo: "https://www.snorose.com/",
        github: "https://github.com/snorose/snorose-front",
        npm: "https://www.npmjs.com/package/@snorose/icons",
      },

      highlights: [
        "학교 구성원 대상 커뮤니티 게시판",
        "시험 후기 및 학습 자료 공유",
        "외부 업체와 연계한 이벤트",
      ],

      contributions: [
        "Tiptap 기반 에디터 도입 및 읽기 전용 에디터 구성",
        "기존 게시글의 HTML 서식과 iframe 콘텐츠 표시 문제 대응",
        "운영 중 오류 수정과 브라우저별 QA",
        "카테고리 칩 등 UI 일관성 개선",
        "공통 아이콘을 재사용할 수 있도록 @snorose/icons 패키지를 구성하고 npm에 배포",
        "아이콘 사용 규칙과 문서 정리 및 패키지 자동 업데이트 기능 구현",
      ],

      troubleshooting: [
        {
          problem:
            "기존 게시글을 마이그레이션하는 과정에서 일부 HTML 서식과 iframe 콘텐츠가 정상적으로 표시되지 않는 문제가 발생했습니다.",
          solution:
            "Tiptap 기반 에디터를 도입하고, 기존 콘텐츠를 표현하는 데 필요한 확장 기능과 읽기 전용 에디터를 구성했습니다. 문제가 발생한 게시글을 대상으로 표시 상태를 점검하며 수정했습니다.",
          result:
            "기존 게시글의 서식과 iframe 콘텐츠 표시를 개선하고, 반복적인 QA로 호환성을 확인했습니다.",
        },
      ],
    },
    {
      title: "MuseAI",
      service: "외국인 방문객을 위한 다국어 유물 해설 서비스",
      context: "디지털 인문학 콘텐츠 개발 연구 발표회",
      role: "팀장 · 기획 · 개발",
      team: "팀 프로젝트",
      stacks: [
        "React",
        "TypeScript",
        "Netlify",
        "OpenAI API",
        "TTS",
        "TailwindCSS",
      ],
      description:
        "한국을 방문한 외국인이 원하는 언어로 유물 정보를 이해할 수 있도록 돕는 웹 서비스입니다. 유물명·코드로 검색하고, AI 기반 다국어 해설과 TTS 음성 안내, 동화 형식의 시각 콘텐츠를 제공합니다.",
      buttonText: "서비스 보기",

      image: MuseAi,

      links: {
        demo: "https://museai2.netlify.app/",
        github: "https://github.com/gain-0525/MuseAI/tree/main",
      },

      // 서비스의 주요 기능
      highlights: [
        "유물명·유물 코드 기반 검색",
        "사용자가 선택한 언어로 유물 정보 제공",
        "TTS 기반 음성 안내",
        "유물 정보를 재구성한 동화 형식의 시각 콘텐츠",
      ],

      // 직접 담당한 내용
      contributions: [
        "외국인 방문객을 위한 유물 해설 서비스 기획 및 팀 리딩",
        "유물 검색과 언어 선택 등 프론트엔드 화면 구현",
        "OpenAI API를 활용한 다국어 번역 및 TTS 기능 구현",
      ],
      troubleshooting: [
        {
          problem:
            "다국어 번역 기능에서 유물 설명은 번역되지만 제목은 원문으로 남는 문제가 발생했습니다.",
          solution:
            "서버 함수의 번역 요청 데이터를 확인한 결과, 제목과 설명을 결합한 변수를 생성했지만 실제 API 요청에는 설명만 전달하고 있었습니다. 요청에 제목과 설명을 함께 전달하도록 수정했습니다.",
          result:
            "유물 제목과 설명이 모두 선택한 언어로 번역되는 것을 확인했습니다.",
        },
      ],

      details: [
        {
          image: MuseAi1,
          description:
            "유물명 또는 유물 코드로 해설을 확인할 유물을 검색합니다.",
        },
        {
          image: MuseAi2,
          description: "유물 해설을 제공받을 언어를 입력합니다.",
        },
        {
          image: MuseAi3,
          description:
            "선택한 언어로 유물 정보를 확인하고 TTS 음성 안내를 이용합니다.",
        },
        {
          image: MuseAi4,
          description:
            "유물 정보를 동화 형식으로 재구성한 이미지 콘텐츠를 제공합니다.",
        },
      ],
    },

    {
      title: "내폼리폼",
      service: "스포츠 의류 리폼 거래 플랫폼",
      context: "UMC 9th Demo Day 최우수상",
      role: "Frontend Developer · 실시간 채팅 및 결제 연동",
      team: "팀 프로젝트",
      description:
        "스포츠 의류의 리폼 아이디어를 공유하고, 사용자와 리폼러가 상담부터 견적 확인, 결제까지 진행할 수 있는 플랫폼입니다.",
      buttonText: "시연 영상",

      image: myformreform,

      stacks: [
        "React",
        "TypeScript",
        "Vite",
        "React Router",
        "Axios",
        "TanStack Query",
        "Zustand",
        "Socket.IO",
      ],

      links: {
        demo: "https://www.youtube.com/watch?v=sx-1-4nXg8c",
        github: "https://github.com/UMC-9th-project/myform-reform-FE",
      },

      // 서비스 주요 기능
      highlights: [
        "일반 사용자와 리폼러의 역할별 서비스 제공",
        "실시간 채팅을 통한 리폼 상담 및 이미지 공유",
        "요청서·견적서 확인과 채팅 내 결제",
        "리폼러 프로필·판매글 조회 및 구매 후기 작성",
      ],

      // 직접 담당한 기능
      contributions: [
        "Socket.IO 기반 실시간 채팅 및 메시지 읽음 상태 동기화",
        "이전 메시지 조회를 위한 무한 스크롤 구현",
        "낙관적 UI를 적용한 메시지 전송과 로딩·오류 상태 처리",
        "채팅 내 요청서·견적서와 결제 흐름 구현",
        "PG 결제 연동 및 결제 상태에 따른 화면 처리",
      ],

      details: [
        {
          image: chating1,
          description: "리폼러 -> 일반 사용자에게 견적서 전송",
        },

        {
          image: chating2,
          description: "견적서 상세 조회",
        },
        {
          image: chating3,
          description: "일반 사용자가 견적서 수락 시, 결제창 전송",
        },
        {
          image: chating4,
          description: "결제 완료 시, 결제완료 카드 전송",
        },
        {
          image: chating7,
          description: "일반 사용자 -> 리폼러에게 먼저 메시지 전송",
        },
        {
          image: chating8,
          description: "일반 사용자 -> 리폼러에게 요청서 작성",
        },
        {
          image: chating9,
          description: "일반 채팅으로 이미지 전송 가능",
        },
        {
          image: profile1,
          description: "리폼러 프로필 화면, 우측에 판매글 작성 버튼 존재",
        },
        {
          image: profile2,
          description: "리폼러가 작성한 판매글 (완제품)",
        },
        {
          image: profile3,
          description: "리폼러 프로필 및 피드 수정",
        },
        {
          image: profilefeed,
          description: "리폼러 피드 조회 가능",
        },
        {
          image: review,
          description: "마이페이지에서 리뷰는 구매자만 작성 가능",
        },
      ],
    },

    {
      title: "Actionary",
      service: "학습과 목표 달성을 돕는 생산성 플랫폼",
      context: "SOLUX 30기 2차 프로젝트",
      role: "Frontend Leader",
      team: "팀 프로젝트 · 프론트엔드 3명",
      description:
        "화상 스터디, 투두 리스트, 커뮤니티와 AI PDF 요약을 제공하는 학습 습관 관리 플랫폼입니다. 공부 시간과 목표 달성 현황을 시각화해 꾸준한 학습을 돕습니다.",
      buttonText: "시연 영상",

      image: actionary,

      stacks: [
        "React",
        "TypeScript",
        "Vite",
        "TanStack Query",
        "Axios",
        "React Router",
        "Tiptap",
        "React Calendar",
        "CSS",
      ],

      links: {
        demo: "https://www.youtube.com/watch?v=J9DtaF-04sI",
        github: "https://github.com/gain-0525/30th_2_solux_Actionary_frontend",
      },

      highlights: [
        "실시간 화상 스터디",
        "투두 리스트 및 학습 기록 관리",
        "공부 시간의 캘린더 시각화",
        "커뮤니티 게시판",
        "AI 기반 PDF 요약",
      ],

      contributions: [
        "메인 화면과 사이드바 UI 구현",
        "마이페이지의 사용자 정보 수정 기능 구현",
        "투두 리스트 관련 기능 및 사이드바 내 할 일 조회 구현",
        "알림 확인 기능 구현",
        "공부 시간을 캘린더로 시각화",
        "커뮤니티 게시글 작성 및 목록 조회 기능 구현",
        "AI 기반 PDF 요약 기능 구현",
      ],

      troubleshooting: [
        {
          problem:
            "게시글 작성 후 전체 목록으로 돌아오면 새 게시글이 표시되지 않고, 브라우저를 새로고침해야 확인할 수 있는 문제가 발생했습니다.",
          solution:
            "TanStack Query를 활용해 게시글 목록의 서버 상태와 갱신 흐름을 관리하고, 게시글 작성 이후 최신 데이터가 목록에 반영되도록 수정했습니다.",
          result:
            "게시글 작성 후 목록으로 돌아왔을 때 새로고침 없이 작성한 게시글을 확인할 수 있도록 개선했습니다.",
        },
      ],

      details: [
        {
          image: Actionary1,
          description: "주요 기능과 학습 현황을 확인하는 메인 화면",
        },
        {
          image: MYPAGE,
          description: "사용자 정보를 확인하고 수정하는 마이페이지",
        },
        {
          image: actionary2,
          description: "공부 시간을 캘린더로 시각화한 화면",
        },
        {
          image: actionary3,
          description: "커뮤니티 게시글 목록 화면",
        },
        {
          image: actionary4,
          description: "학습 자료의 핵심 내용을 제공하는 AI PDF 요약 화면",
        },
        {
          image: actionary5,
          description: "할 일과 알림 등을 확인하는 사이드바",
        },
      ],
    },
    {
      title: "UniTrip",
      service: "대학생의 여행 경험을 공유하는 리뷰 플랫폼",
      context: "SOLUX 30기 1차 프로젝트",
      role: "Frontend Developer",
      team: "팀 프로젝트",
      description:
        "MT, 교환학생, 휴학 여행, 계절학기 등 대학생의 다양한 여정을 기록하고 공유하는 여행 리뷰 플랫폼입니다.",
      buttonText: "시연 영상",

      image: unitrip,

      stacks: [
        "React",
        "TypeScript",
        "Vite",
        "Axios",
        "React Router",
        "CSS",
        "AWS S3",
      ],

      links: {
        demo: "https://tv.kakao.com/v/457248713",
        github: "https://github.com/gain-0525/30th_1_Merge_UniTrip_Frontend",
      },

      highlights: [
        "대학생 인증 기반 회원가입",
        "여행 경험과 리뷰 공유",
        "MT에서 활용할 수 있는 룰렛",
        "사용자 정보 관리",
      ],

      contributions: [
        "메인 화면 UI 및 관련 기능 구현",
        "대학생 인증 기반 회원가입 기능 구현",
        "회원 정보 수정 및 회원 탈퇴 기능 구현",
        "MT용 룰렛 기능 구현",
      ],

      troubleshooting: [
        {
          problem:
            "회원 탈퇴 기능의 API 연동 과정에서 인증 헤더 형식 오류를 수정했습니다. 요청 코드에 따라 토큰 앞에 불필요한 문자가 포함되거나 Bearer 접두사가 누락되어 있었습니다.",
          solution:
            "회원 탈퇴 API 함수와 관련 화면의 요청 코드를 확인하고, Authorization 헤더를 Bearer 토큰 형식으로 통일했습니다. 토큰 앞뒤 공백도 제거하도록 수정했습니다.",
          result:
            "관련 요청 코드의 인증 헤더 형식을 일치시키고, 불필요한 문자와 Bearer 누락 문제를 제거했습니다.",
        },
      ],

      details: [
        {
          image: UNITRIP1,
          description: "여행 콘텐츠를 탐색하는 메인 화면",
        },
        {
          image: UNITRIP2,
          description: "MT에서 활용할 수 있는 룰렛 화면",
        },
        {
          image: UNITRIP3,
          description: "사용자 정보를 수정하는 화면",
        },
      ],
    },
    {
      title: "BMS",
      service: "사내 업무 데이터 통합 조회 시스템",
      context: "구름 하계 인턴십",
      role: "Frontend Developer · Google Apps Script 연동",
      team: "인턴 실무 프로젝트",
      buttonText: "서비스 보기",
      description:
        "구름의 사내 업무 관리 시스템을 개선한 프로젝트입니다. 프론트엔드를 분리·배포하고, Google Sheets 기반 업무 데이터를 권한에 따라 등록하고 통합 조회할 수 있도록 구현했습니다.",

      image: Goorm,

      stacks: [
        "React",
        "TypeScript",
        "Vite",
        "Google Apps Script",
        "Google Sheets",
        "Vercel",
      ],

      links: {
        demo: "https://bms-nu-eight.vercel.app/",
        github: "",
      },

      highlights: [
        "접근 권한 확인을 통한 로그인 및 시트 등록",
        "여러 업무 시트의 데이터 통합 조회",
        "시트별·연도별 데이터 조회",
        "대관 일정 확인 및 부트캠프 예상 그래프 제공",
      ],

      contributions: [
        "기존 시스템의 프론트엔드 분리 및 Vercel 배포",
        "Google Apps Script를 활용한 업무 데이터 수집·가공 및 화면 연동",
        "로그인과 시트 등록 과정의 접근 권한 확인 기능 구현",
        "여러 시트 통합 조회 및 개별 시트·연도별 조회 기능 구현",
        "대관 캘린더 조회와 부트캠프 예상 그래프 추가",
      ],
      troubleshooting: [
        {
          problem:
            "프론트엔드를 분리하는 과정에서 Google 로그인 성공 여부만으로는 BMS 이용 권한을 구분하기 어려웠고, 등록한 데이터 소스를 사용자별로 관리할 필요가 있었습니다.",
          solution:
            "Apps Script 요청에 전달되는 ID Token을 검증하도록 수정하고, 데이터 소스 저장과 조회를 사용자 기준으로 분리했습니다. 기존 데이터 소스도 사용자별 저장 구조로 이전했습니다.",
          result:
            "사용자별 데이터 소스 저장·조회와 관련 조회 함수의 동작을 확인하고, 기존 데이터 소스를 새 구조에서 이용할 수 있도록 수정했습니다.",
        },
      ],

      details: [
        {
          image: BMS6,
          description: "Google Sheets 접근 권한을 확인하는 로그인 화면",
        },
        {
          image: BMS,
          description: "열람 권한을 확인한 뒤 조회 대상 시트를 등록하는 화면",
        },
        {
          image: BMS1,
          description: "등록한 여러 시트의 데이터를 통합 조회하는 화면",
        },
        {
          image: BMS2,
          description: "개별 시트의 데이터를 조회하는 화면",
        },
        {
          image: BMS3,
          description: "연도별 데이터를 조회하는 화면",
        },
        {
          image: BMS4,
          description: "대관 일정을 캘린더로 확인하는 화면",
        },
        {
          image: BMS5,
          description: "부트캠프 예상 그래프를 제공하는 화면",
        },
      ],
    },
    {
      title: "KHP Landing Page",
      context: "Goorm 2026 Summer Internship",
      role: "Frontend",
      description: "KHP 랜딩 페이지 제작",
      buttonText: "Link",

      image: Goorm,

      links: {
        demo: "https://khp-landing-page.vercel.app/",
        github: "https://github.com/gain-0525/KHP_landingPage",
      },

      highlights: [
        "KHP 랜딩 페이지 제작",
        "KHP 소개, KHP 서비스 소개, KHP 서비스 이용 방법, KHP 서비스 이용 후기 등 다양한 섹션 구성",
      ],
      details: [
        {
          image: KHP,
          description: "메인 화면",
        },

        {
          image: KHP1,
          description: "KHP 사업 소개 페이지",
        },
        {
          image: KHP2,
          description: "공간 소개 페이지",
        },
        {
          image: KHP3,
          description: "KHP 공지사항 페이지",
        },
        {
          image: KHP4,
          description: "KHP 서비스 FAQ 페이지",
        },
        {
          image: KHP5,
          description: "KHP 서비스 야간 모드 제공",
        },
      ],
    },
    {
      title: "CashFlow Mate",
      context: "SW MVP 경진대회 대상 수상",
      role: "FullStack",
      description:
        "소상공인을 위한 매출·정산·대사·지출 관리 및 현금흐름 예측 통합 플랫폼",
      buttonText: "Link",

      image: cashflowmate,

      links: {
        demo: "https://cash-flow-mate-frontend.vercel.app/",
        github: "https://github.com/gain-0525/CashFlow-Mate-Frontend",
      },

      highlights: [
        "매출 및 정산 내역 관리",
        "매출·정산 데이터 대사",
        "지출 내역 관리",
        "현금흐름 예측",
        "자금흐름 캘린더",
        "재무 현황 대시보드",
      ],
      period: "2026.10.12 - 2026.10.18",
      team: "개인 프로젝트",
      stacks: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Java 21",
        "Spring Boot",
        "Spring Data JPA",
        "MySQL",
        "AWS EC2",
        "Vercel",
      ],
      contributions: [
        "프론트엔드부터 백엔드, 데이터베이스 설계 및 배포까지 단독 수행",
        "매출·정산 CSV 업로드 및 업로드 오류 내역 관리 구현",
        "매출·정산 데이터를 대조하여 금액 불일치와 누락 내역을 구분",
        "지출 관리와 재무 현황 대시보드 구현",
      ],
      troubleshooting: [
        {
          problem:
            "정산 CSV 업로드 중 잘못된 날짜로 인해 500 오류가 발생했습니다. 오류 이전에 처리된 거래는 DB에 저장됐지만, 마지막 단계의 업로드 건수 갱신이 실행되지 않아 실제 저장 데이터와 처리 이력이 불일치했습니다.",
          solution:
            "날짜 변환 예외를 행 단위로 처리하여 오류 행이 있어도 다음 행을 처리하도록 수정했습니다. 실패한 행의 번호·오류 원인·원본 데이터를 기록하고, 처리 종료 후 전체·성공·실패 건수와 오류 목록을 조회할 수 있도록 구현했습니다.",
          result:
            "중복 거래 2건과 잘못된 날짜 1건이 포함된 CSV로 재검증하여, 처리 중단 없이 전체 3건·성공 0건·실패 3건과 각 오류 내역이 기록되는 것을 확인했습니다.",
        },
      ],
      details: [
        {
          image: CASHFLOW_1,
          description: "대시보드",
        },

        {
          image: CASHFLOW_2,
          description: "매출 관리 페이지",
        },
        {
          image: CASHFLOW_3,
          description: "정산 관리 페이지",
        },
        {
          image: CASHFLOW_4,
          description: "대사 관리 페이지",
        },
        {
          image: CASHFLOW_5,
          description: "지출 관리 페이지",
        },
        {
          image: CASHFLOW_6,
          description: "현금흐름 예측 페이지",
        },
      ],
    },

    {
      title: "All ways",
      service: "접근성 점검 로봇과 지도 기반 경로 안내 서비스",
      context: "캡스톤 디자인",
      role: "로봇 모터 제어 · 센서 연동 · 웹앱 연동",
      team: "팀 프로젝트",
      description:
        "카메라 기반 자율주행 로봇으로 이동 경로의 유효폭·경사·장애물 정보를 수집하고, 지도형 웹앱과 연결하는 접근성 점검 프로젝트입니다.",

      image: Allways,
      buttonText: "시연 영상",

      stacks: [
        "Python",
        "PyTorch",
        "OpenCV",
        "Raspberry Pi",
        "Linux",
        "I2C",
        "GPIO",
      ],

      links: {
        demo: "",
        github: "",
      },

      highlights: [
        "카메라 영상 기반 CNN 조향값 예측",
        "좌우 바퀴 속도 차이를 이용한 방향 제어",
        "거리 센서와 IMU를 활용한 접근성 정보 수집",
        "지도 기반 웹앱과 수집 데이터 연동",
      ],

      contributions: [
        "좌우 바퀴 속도 차이를 이용한 스키드 스티어링 제어",
        "4개 바퀴의 모터 동작 점검 및 좌우 속도 비율 조정",
        "거리 센서와 IMU 연결 및 I2C 통신 상태 점검",
        "RealVNC·SSH를 활용한 원격 실행과 주행 테스트",
        "카메라 학습 데이터 수집 및 CNN 모델 학습·실행 과정 참여",
        "로봇 수집 데이터와 웹앱 연동 작업",
      ],
      troubleshooting: [
        {
          problem:
            "주행 테스트 중 로봇이 직진하지 않고 우측으로 쏠리는 현상이 발생했습니다. 모델의 예측 조향값을 적용하더라도 실제 바퀴 움직임이 의도한 방향과 달라 주행에 어려움이 있었습니다.",
          solution:
            "4개 바퀴의 모터 동작과 조향값이 좌우 바퀴 속도로 변환되는 과정을 점검했습니다. 좌우 바퀴의 속도 비율과 기본 주행 속도를 조정하고, 실제 코스에서 반복 주행하며 움직임을 확인했습니다.",
          result:
            "우측으로 쏠리는 현상을 개선했으며, 카메라 기반 모델의 예측 조향값을 모터 제어에 적용해 실제 코스에서 자율주행이 진행되는 것을 확인했습니다.",
        },
      ],

      details: [
        {
          image: Allways1,
          description:
            "하드웨어 구성입니다. 프로젝트에서 하드웨어 조립을 담당했습니다.",
        },
        {
          image: Allways2,
          description:
            "카메라 이미지 286장을 훈련·검증·시험 데이터로 나누어 PyTorch 기반 NVIDIA CNN 모델을 학습했습니다. 이미지에서 조향값을 예측하도록 학습하고, 학습·검증 손실의 변화를 확인했습니다.",
        },
      ],
    },
  ];

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-24 bg-[#FDFCFA] px-6 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-6 text-lg font-bold tracking-[0.14em] text-[#4263EB]">
            PROJECTS
          </p>

          <h2
            id="projects-heading"
            className="break-keep text-[30px] font-extrabold leading-[1.4] tracking-[-0.04em] text-[#252525] sm:text-[38px]"
          >
            직접 만들고 개선한 서비스입니다.
          </h2>

          <p className="mt-4 break-keep text-base leading-8 text-[#686862] sm:text-lg">
            프로젝트별 담당 역할과 구현 과정, 결과를 소개합니다.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {projects.map((project) => {
              const hasGithub = /^https?:\/\//.test(project.links.github);

              return (
                <article
                  key={project.title}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white"
                >
                  {/* 대표 이미지 */}
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#EEEFF3] bg-[#F1F3F8]">
                    <img
                      src={project.image}
                      alt={`${project.title} 대표 화면`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* 내용 */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {project.context && (
                      <p className="mb-2 text-xs font-semibold leading-5 text-[#4263EB]">
                        {project.context}
                      </p>
                    )}

                    <h3 className="text-2xl font-bold tracking-tight text-[#252525]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium leading-6 text-[#77776F]">
                      {project.role}
                    </p>

                    <p className="mt-4 break-keep text-base leading-7 text-[#686862]">
                      {project.description}
                    </p>

                    {/* 버튼 */}
                    <div className="mt-auto pt-7">
                      <div className="flex flex-wrap items-center gap-3 border-t border-[#EEEFF3] pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="rounded-lg bg-[#4263EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3451C6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                        >
                          자세히 보기
                          <span aria-hidden="true" className="ml-2">
                            →
                          </span>
                        </button>

                        {project.links.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#686862] transition-colors hover:bg-[#F5F7FC] hover:text-[#4263EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                          >
                            {project.buttonText === "시연 영상"
                              ? "시연 영상"
                              : "사이트"}
                            <span aria-hidden="true" className="ml-1">
                              ↗
                            </span>
                          </a>
                        )}

                        {hasGithub && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#686862] transition-colors hover:bg-[#F5F7FC] hover:text-[#4263EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                          >
                            GitHub
                            <span aria-hidden="true" className="ml-1">
                              ↗
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FDFCFA] shadow-xl"
          >
            {/* 고정 상단 */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EC] px-6 py-4 sm:px-10">
              <p className="text-xs font-bold tracking-[0.14em] text-[#4263EB]">
                PROJECT DETAIL
              </p>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="프로젝트 상세 닫기"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-[#686862] hover:bg-[#EDF1FF] hover:text-[#4263EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4263EB]"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            {/* 스크롤 영역 */}
            <div className="overflow-y-auto overscroll-contain p-6 sm:p-10">
              {selectedProject.context && (
                <p className="mb-3 text-sm font-medium text-[#4263EB]">
                  {selectedProject.context}
                </p>
              )}

              <h2
                id="project-modal-title"
                className="text-3xl font-bold tracking-tight text-[#252525] sm:text-4xl"
              >
                {selectedProject.title}
              </h2>

              <p className="mt-5 break-keep text-base leading-8 text-[#686862]">
                {selectedProject.description}
              </p>

              {/* 기본 정보 */}
              <dl className="mt-8 space-y-5 rounded-xl border border-[#E5E7EC] bg-white p-5 sm:p-6">
                {[
                  { label: "기간", value: selectedProject.period },
                  { label: "개발 형태", value: selectedProject.team },
                  { label: "담당 역할", value: selectedProject.role },
                ].map(
                  (item) =>
                    item.value && (
                      <div
                        key={item.label}
                        className="grid gap-1.5 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4"
                      >
                        <dt className="text-sm text-[#77776F]">{item.label}</dt>
                        <dd className="text-sm leading-6 text-[#252525]">
                          {item.value}
                        </dd>
                      </div>
                    ),
                )}

                {!!selectedProject.stacks?.length && (
                  <div className="grid gap-2 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-sm text-[#77776F]">기술 스택</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {selectedProject.stacks.map((stack) => (
                          <li
                            key={stack}
                            className="rounded-md bg-[#EDF1FF] px-2.5 py-1 text-xs font-medium text-[#4263EB]"
                          >
                            {stack}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
              </dl>

              {/* 관련 링크 */}
              <div className="mt-5 flex flex-wrap gap-3">
                {selectedProject.links.demo && (
                  <a
                    href={selectedProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#4263EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3451C6]"
                  >
                    {selectedProject.buttonText === "시연 영상"
                      ? "시연 영상"
                      : "서비스 보기"}{" "}
                    ↗
                  </a>
                )}

                {/^https?:\/\//.test(selectedProject.links.github) && (
                  <a
                    href={selectedProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#DDDFE5] bg-white px-4 py-2.5 text-sm font-semibold text-[#45453F] hover:border-[#4263EB] hover:text-[#4263EB]"
                  >
                    GitHub ↗
                  </a>
                )}
                {selectedProject.links.npm && (
                  <a
                    href={selectedProject.links.npm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#DDDFE5] bg-white px-4 py-2.5 text-sm font-semibold text-[#45453F] transition-colors hover:border-[#4263EB] hover:text-[#4263EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
                  >
                    npm 패키지 ↗
                  </a>
                )}
              </div>

              {/* 담당 기능 / 기존 주요 기능 */}
              <section className="mt-10">
                <h3 className="text-xl font-bold text-[#252525]">
                  {selectedProject.contributions?.length
                    ? "담당 기능"
                    : "주요 기능"}
                </h3>

                <ul className="mt-4 space-y-3">
                  {(selectedProject.contributions?.length
                    ? selectedProject.contributions
                    : selectedProject.highlights
                  ).map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-base leading-7 text-[#686862]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4263EB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 문제 해결 */}
              {!!selectedProject.troubleshooting?.length && (
                <section className="mt-10">
                  <h3 className="text-xl font-bold text-[#252525]">
                    문제 해결 과정
                  </h3>

                  <div className="mt-4 space-y-4">
                    {selectedProject.troubleshooting.map((item, index) => (
                      <div
                        key={index}
                        className="space-y-4 rounded-xl border border-[#E5E7EC] bg-white p-5"
                      >
                        {[
                          { label: "문제", value: item.problem },
                          { label: "해결", value: item.solution },
                          { label: "결과", value: item.result },
                        ].map(
                          (row) =>
                            row.value && (
                              <div key={row.label}>
                                <p className="text-sm font-semibold text-[#4263EB]">
                                  {row.label}
                                </p>
                                <p className="mt-1 text-base leading-7 text-[#686862]">
                                  {row.value}
                                </p>
                              </div>
                            ),
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 화면 이미지 */}
              <section className="mt-10">
                <h3 className="text-xl font-bold text-[#252525]">주요 화면</h3>

                <div className="mt-5 space-y-8">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} 대표 화면`}
                    className="h-auto w-full rounded-xl border border-[#E5E7EC]"
                  />

                  {selectedProject.details?.map((detail, index) => (
                    <figure key={index}>
                      <img
                        src={detail.image}
                        alt={detail.description}
                        loading="lazy"
                        className="h-auto w-full rounded-xl border border-[#E5E7EC]"
                      />
                      <figcaption className="mt-3 text-sm leading-7 text-[#686862]">
                        {detail.description}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsSection;
