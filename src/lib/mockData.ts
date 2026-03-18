import type { Board, Card, Member, Label } from '@/types/kanban';

const members: Member[] = [
  { id: 'm1', name: '김민수', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=minsu', email: 'minsu@example.com' },
  { id: 'm2', name: '이지은', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jieun', email: 'jieun@example.com' },
  { id: 'm3', name: '박서준', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=seojun', email: 'seojun@example.com' },
  { id: 'm4', name: '최유나', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yuna', email: 'yuna@example.com' },
];

const labels: Label[] = [
  { id: 'l1', name: '버그', color: 'red' },
  { id: 'l2', name: '기능', color: 'blue' },
  { id: 'l3', name: '개선', color: 'green' },
  { id: 'l4', name: '긴급', color: 'orange' },
  { id: 'l5', name: '디자인', color: 'purple' },
  { id: 'l6', name: '문서', color: 'yellow' },
  { id: 'l7', name: '테스트', color: 'gray' },
];

export const mockBoards: Board[] = [
  {
    id: 'board-1',
    title: '제품 개발',
    description: '핵심 제품 개발 및 기능 추가 관리',
    members: [members[0], members[1], members[2]],
    columns: [
      { id: 'col-1-1', boardId: 'board-1', title: 'To Do', color: '#6366f1', order: 0, cardLimit: 10 },
      { id: 'col-1-2', boardId: 'board-1', title: 'In Progress', color: '#f59e0b', order: 1, cardLimit: 5 },
      { id: 'col-1-3', boardId: 'board-1', title: 'Review', color: '#8b5cf6', order: 2, cardLimit: 3 },
      { id: 'col-1-4', boardId: 'board-1', title: 'Done', color: '#22c55e', order: 3 },
    ],
    createdAt: '2026-01-15T09:00:00Z',
  },
  {
    id: 'board-2',
    title: '마케팅 캠페인',
    description: 'Q1 마케팅 전략 및 캠페인 관리',
    members: [members[1], members[3]],
    columns: [
      { id: 'col-2-1', boardId: 'board-2', title: 'To Do', color: '#6366f1', order: 0 },
      { id: 'col-2-2', boardId: 'board-2', title: 'In Progress', color: '#f59e0b', order: 1 },
      { id: 'col-2-3', boardId: 'board-2', title: 'Review', color: '#8b5cf6', order: 2 },
      { id: 'col-2-4', boardId: 'board-2', title: 'Done', color: '#22c55e', order: 3 },
    ],
    createdAt: '2026-02-01T09:00:00Z',
  },
  {
    id: 'board-3',
    title: '디자인 시스템',
    description: '공통 디자인 시스템 컴포넌트 개발',
    members: [members[0], members[2], members[3]],
    columns: [
      { id: 'col-3-1', boardId: 'board-3', title: 'To Do', color: '#6366f1', order: 0 },
      { id: 'col-3-2', boardId: 'board-3', title: 'In Progress', color: '#f59e0b', order: 1 },
      { id: 'col-3-3', boardId: 'board-3', title: 'Review', color: '#8b5cf6', order: 2 },
      { id: 'col-3-4', boardId: 'board-3', title: 'Done', color: '#22c55e', order: 3 },
    ],
    createdAt: '2026-02-10T09:00:00Z',
  },
];

export const mockCards: Card[] = [
  // Board 1 - 제품 개발
  { id: 'card-1', columnId: 'col-1-1', title: '사용자 인증 시스템 구현', description: 'OAuth 2.0 기반 소셜 로그인 및 이메일 인증 구현', priority: 'high', labels: [labels[1], labels[3]], assignees: [members[0]], dueDate: '2026-03-25', createdAt: '2026-03-01T09:00:00Z', order: 0 },
  { id: 'card-2', columnId: 'col-1-1', title: '데이터베이스 스키마 설계', description: 'PostgreSQL 기반 테이블 구조 및 관계 설계', priority: 'medium', labels: [labels[1]], assignees: [members[1]], createdAt: '2026-03-02T09:00:00Z', order: 1 },
  { id: 'card-3', columnId: 'col-1-1', title: 'API 문서 작성', description: 'Swagger/OpenAPI 스펙 기반 REST API 문서화', priority: 'low', labels: [labels[5]], assignees: [members[2]], createdAt: '2026-03-03T09:00:00Z', order: 2 },
  { id: 'card-4', columnId: 'col-1-2', title: '결제 시스템 연동', description: 'Stripe API 연동 및 결제 플로우 구현', priority: 'urgent', labels: [labels[1], labels[3]], assignees: [members[0], members[1]], dueDate: '2026-03-20', createdAt: '2026-02-28T09:00:00Z', order: 0 },
  { id: 'card-5', columnId: 'col-1-2', title: '실시간 알림 기능', description: 'WebSocket 기반 실시간 푸시 알림 구현', priority: 'medium', labels: [labels[1]], assignees: [members[2]], createdAt: '2026-03-01T09:00:00Z', order: 1 },
  { id: 'card-6', columnId: 'col-1-3', title: '대시보드 UI 리팩토링', description: '성능 최적화 및 반응형 레이아웃 개선', priority: 'medium', labels: [labels[2], labels[4]], assignees: [members[1]], createdAt: '2026-02-25T09:00:00Z', order: 0 },
  { id: 'card-7', columnId: 'col-1-4', title: '로깅 시스템 구축', description: 'Winston + ELK 스택 기반 로그 수집 파이프라인', priority: 'low', labels: [labels[2]], assignees: [members[0]], createdAt: '2026-02-20T09:00:00Z', order: 0 },
  { id: 'card-8', columnId: 'col-1-4', title: 'CI/CD 파이프라인 설정', description: 'GitHub Actions 기반 자동 빌드/배포 구성', priority: 'high', labels: [labels[2]], assignees: [members[2]], createdAt: '2026-02-18T09:00:00Z', order: 1 },
  { id: 'card-9', columnId: 'col-1-4', title: '단위 테스트 작성', description: 'Jest + React Testing Library 기반 테스트 커버리지 80% 달성', priority: 'medium', labels: [labels[6]], assignees: [members[1]], createdAt: '2026-02-15T09:00:00Z', order: 2 },

  // Board 2 - 마케팅 캠페인
  { id: 'card-10', columnId: 'col-2-1', title: '소셜 미디어 콘텐츠 기획', description: '인스타그램, 트위터 월간 콘텐츠 캘린더 작성', priority: 'medium', labels: [labels[1]], assignees: [members[1]], createdAt: '2026-03-05T09:00:00Z', order: 0 },
  { id: 'card-11', columnId: 'col-2-1', title: '이메일 뉴스레터 디자인', description: '신규 구독자 환영 시리즈 및 주간 뉴스레터 템플릿', priority: 'low', labels: [labels[4]], assignees: [members[3]], createdAt: '2026-03-06T09:00:00Z', order: 1 },
  { id: 'card-12', columnId: 'col-2-1', title: 'SEO 키워드 분석', description: '경쟁사 분석 및 타겟 키워드 리스트 업데이트', priority: 'high', labels: [labels[2]], assignees: [members[1]], dueDate: '2026-03-22', createdAt: '2026-03-04T09:00:00Z', order: 2 },
  { id: 'card-13', columnId: 'col-2-2', title: '랜딩 페이지 A/B 테스트', description: '전환율 개선을 위한 헤드라인 및 CTA 변형 테스트', priority: 'high', labels: [labels[6], labels[2]], assignees: [members[3]], createdAt: '2026-03-01T09:00:00Z', order: 0 },
  { id: 'card-14', columnId: 'col-2-2', title: '인플루언서 협업 기획', description: '마이크로 인플루언서 10명 선정 및 협업 제안서 작성', priority: 'medium', labels: [labels[1]], assignees: [members[1]], createdAt: '2026-03-02T09:00:00Z', order: 1 },
  { id: 'card-15', columnId: 'col-2-3', title: '광고 크리에이티브 제작', description: 'Google Ads + Meta 광고 배너 및 영상 소재 제작', priority: 'urgent', labels: [labels[4], labels[3]], assignees: [members[3]], dueDate: '2026-03-19', createdAt: '2026-02-28T09:00:00Z', order: 0 },
  { id: 'card-16', columnId: 'col-2-4', title: '브랜드 가이드라인 업데이트', description: '컬러 팔레트, 타이포그래피, 로고 사용 규정 개정', priority: 'low', labels: [labels[4], labels[5]], assignees: [members[3]], createdAt: '2026-02-20T09:00:00Z', order: 0 },
  { id: 'card-17', columnId: 'col-2-4', title: 'Q4 캠페인 성과 보고서', description: '전분기 마케팅 성과 분석 및 인사이트 도출', priority: 'medium', labels: [labels[5]], assignees: [members[1]], createdAt: '2026-02-15T09:00:00Z', order: 1 },

  // Board 3 - 디자인 시스템
  { id: 'card-18', columnId: 'col-3-1', title: '아이콘 라이브러리 구축', description: 'SVG 기반 커스텀 아이콘 세트 24x24, 16x16 제작', priority: 'medium', labels: [labels[4]], assignees: [members[2]], createdAt: '2026-03-05T09:00:00Z', order: 0 },
  { id: 'card-19', columnId: 'col-3-1', title: '다크 모드 지원', description: '전체 컴포넌트 다크 모드 색상 토큰 및 전환 애니메이션', priority: 'high', labels: [labels[1], labels[4]], assignees: [members[0], members[3]], dueDate: '2026-03-28', createdAt: '2026-03-04T09:00:00Z', order: 1 },
  { id: 'card-20', columnId: 'col-3-1', title: '접근성 가이드 문서화', description: 'WCAG 2.1 AA 기준 접근성 체크리스트 및 구현 가이드', priority: 'low', labels: [labels[5]], assignees: [members[3]], createdAt: '2026-03-06T09:00:00Z', order: 2 },
  { id: 'card-21', columnId: 'col-3-2', title: '폼 컴포넌트 세트', description: 'Input, Select, Checkbox, Radio, Toggle 컴포넌트', priority: 'high', labels: [labels[1], labels[4]], assignees: [members[2]], createdAt: '2026-03-01T09:00:00Z', order: 0 },
  { id: 'card-22', columnId: 'col-3-2', title: '모달 & 다이얼로그 시스템', description: 'Alert, Confirm, Custom 모달 및 바텀시트 컴포넌트', priority: 'medium', labels: [labels[1]], assignees: [members[0]], createdAt: '2026-03-02T09:00:00Z', order: 1 },
  { id: 'card-23', columnId: 'col-3-3', title: '타이포그래피 스케일 정의', description: 'Heading, Body, Caption 등 텍스트 스타일 토큰 시스템', priority: 'medium', labels: [labels[4], labels[5]], assignees: [members[3]], createdAt: '2026-02-25T09:00:00Z', order: 0 },
  { id: 'card-24', columnId: 'col-3-4', title: '컬러 토큰 시스템', description: 'Semantic 컬러 토큰 및 팔레트 생성 도구 구현', priority: 'high', labels: [labels[4]], assignees: [members[0]], createdAt: '2026-02-18T09:00:00Z', order: 0 },
  { id: 'card-25', columnId: 'col-3-4', title: '버튼 컴포넌트', description: 'Primary, Secondary, Ghost, Link 변형 및 크기 옵션', priority: 'medium', labels: [labels[1], labels[4]], assignees: [members[2]], createdAt: '2026-02-15T09:00:00Z', order: 1 },
  { id: 'card-26', columnId: 'col-3-4', title: 'Storybook 설정', description: 'Storybook 7 설정 및 자동 문서화 플러그인 구성', priority: 'low', labels: [labels[2]], assignees: [members[0]], createdAt: '2026-02-10T09:00:00Z', order: 2 },
];
