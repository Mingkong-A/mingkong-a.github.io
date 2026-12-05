"use strict";

// 기술 스택: [표시 기호, 분야 이름, 기술 목록]
const skills = [
  ["⌨", "Languages", ["Python", "Java", "C", "SQL"]],
  ["‹/›", "Web & Backend", ["FastAPI", "Streamlit", "HTML", "CSS"]],
  ["▤", "Database", ["PostgreSQL", "Supabase"]],
  ["☁", "Infrastructure", ["Linux", "AWS EC2", "Docker", "Git", "GitHub"]],
  ["◇", "AI & Data", ["XGBoost", "SHAP", "Pandas"]],
  ["◎", "Security", ["CTF", "디지털 포렌식", "네트워크 분석"]],
];

// 프로젝트: 표시 순서는 이 배열의 순서를 따릅니다. 필드 설명은 README.md를 참고하세요.
const projects = [
  {
    title: "AI Disclosure Agent",
    type: "AI · Data",
    date: "2026.08–09",
    category: "ai software",
    tags: ["Python", "FastAPI", "AI"],
    key: "data",
    color: ["#e6efff", "#285aa5"],
    summary: "기업 공시 데이터를 활용한 AI 질의응답 시스템.",
    background: "제10회 미래에셋증권 AI Festival 참가 팀 프로젝트.",
    role: "복합 질의 처리, 다중 공시 집계, 수치 검증 및 단위 정규화, API 안정성 개선에 참여했습니다.",
    result: "팀 프로젝트의 세부 코드와 내부 자료는 비공개입니다.",
  },
  {
    title: "ATTEA 통합관리 시스템",
    type: "Software",
    date: "2026.06",
    category: "software infra",
    tags: ["Python", "Streamlit", "PostgreSQL"],
    key: "dashboard",
    color: ["#e7edf5", "#415f85"],
    summary: "동아리 운영 업무를 통합하는 관리 시스템.",
    background:
      "동아리 운영 과정에서 발생하는 부원, 재고, 예산 및 일정 관리 문제를 해결하기 위한 프로젝트.",
    role: "관리 기능과 데이터베이스 연동, 관리자 UI 및 로그인 오류 개선을 진행했습니다.",
    result:
      "운영 효율화를 위한 기능을 구현했습니다. 내부 저장소는 비공개입니다.",
  },
  {
    title: "Nutri.Me",
    type: "AI · Data",
    date: "2026.06–07",
    category: "ai software",
    tags: ["FastAPI", "XGBoost", "SHAP"],
    key: "pulse",
    color: ["#e5f3ed", "#24735e"],
    summary: "개인 건강정보 기반 영양제 추천 프로토타입.",
    background: "건강정보와 생활습관을 활용한 AI 분석 및 추천 서비스 기획.",
    role: "합성 데이터 기반 ML 모델, SHAP 분석 및 FastAPI 웹 프로토타입을 개발했습니다.",
    result:
      "합성 데이터 기반 실험용 프로토타입이며 실제 의료 서비스 또는 임상 검증 결과는 아닙니다.",
    link: "https://github.com/Mingkong-A/open_AI_test",
  },
  {
    title: "딥페이크 탐지 연구",
    type: "AI · Security",
    date: "2025",
    category: "ai security",
    tags: ["CNN", "Transformer", "FaceForensics++"],
    key: "scan",
    color: ["#eeeafa", "#6553a4"],
    summary: "얼굴 및 영상 조작을 탐지하는 AI 기술 연구.",
    background: "딥페이크 생성 유형과 영상 탐지 기술 분석.",
    role: "연구팀장으로 연구 방향과 팀원 역할을 조율하고 탐지 모델 및 공개 데이터셋을 조사했습니다.",
    result: "탐지 기술과 데이터셋, 실험 환경에 대한 연구 경험을 쌓았습니다.",
  },
  {
    title: "드론 사물인식 프로젝트",
    type: "Computer Vision",
    date: "2024.06",
    category: "ai software",
    tags: ["Drone", "Computer Vision"],
    key: "drone",
    color: ["#fff0da", "#916022"],
    summary: "연세-인텔 드론 경진대회 사물인식 부문 1위.",
    background: "2024 연세-인텔 드론 경진대회 사물인식 과제 참여.",
    role: "사물인식 부문 경진대회 과제를 수행했습니다.",
    result: "사물인식 부문 1위, 우수상 수상.",
  },
  {
    title: "AWS 클라우드 서버 구축",
    type: "Infrastructure",
    date: "개인 프로젝트",
    category: "infra",
    tags: ["AWS EC2", "Linux", "systemd"],
    key: "server",
    color: ["#e3eef9", "#28577e"],
    summary: "Linux 기반 멀티플레이 게임 서버 구축 및 운영.",
    background:
      "클라우드 환경에서 상시 접속 가능한 전용 서버를 구축하는 개인 프로젝트.",
    role: "EC2 인스턴스 구성, 보안 그룹 및 포트 설정, systemd 서비스 등록을 수행했습니다.",
    result: "게임 서버 구동과 운영 환경 구성 경험을 확보했습니다.",
  },
];
