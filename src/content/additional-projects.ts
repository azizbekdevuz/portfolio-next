import { l, projects, type CaseProject } from "./transit";

export const additionalProjects: CaseProject[] = [
  {
    slug: "patchpilot", name: "PatchPilot", number: "07", accent: "tools",
    kind: l("Team hackathon project", "해커톤 팀 프로젝트", "Hakaton jamoa loyihasi"),
    summary: l("A reviewable workflow that turns a UI bug recording into a report, browser test results, and a proposed fix.", "UI 버그 녹화에서 보고서, 브라우저 테스트 결과, 수정 제안까지 검토할 수 있는 도구입니다.", "Interfeys xatosi videosidan hisobot, brauzer test natijalari va tuzatish taklifini tayyorlovchi jarayon."),
    image: "patchpilot", imageAlt: l("PatchPilot homepage", "PatchPilot 홈페이지", "PatchPilot bosh sahifasi"),
    stack: ["Next.js", "FastAPI", "Gemini", "Playwright"],
    links: [
      { label: l("Project repository", "프로젝트 저장소", "Loyiha repozitoriysi"), url: "https://github.com/Prithwis-2023/Patchpilot" },
      { label: l("Frontend redesign commit", "프런트엔드 개편 커밋", "Frontend dizayni kommiti"), url: "https://github.com/Prithwis-2023/Patchpilot/commit/48cd455" },
    ],
    details: [
      { title: l("My contribution", "담당 범위", "Mening hissam"), body: l("I redesigned the frontend and integrated the staged workflow with the team’s backend. The repository history shows the redesign and integration changes.", "프런트엔드를 개편하고 단계별 화면을 팀의 백엔드와 연결했습니다. 저장소 이력에서 개편과 연동 변경을 확인할 수 있습니다.", "Frontendni qayta loyihaladim va bosqichli jarayonni jamoa backendi bilan bogʻladim. Oʻzgarishlar repozitoriy tarixida koʻrinadi.") },
      { title: l("Review at each stage", "단계마다 검토", "Har bosqichda tekshirish"), body: l("The interface displays the analysis, expected test behavior, execution result, and patch suggestion as distinct artifacts so an engineer can inspect each before moving on.", "분석, 예상 테스트 동작, 실행 결과, 수정 제안을 각각 보여 주어 다음 단계 전에 확인할 수 있습니다.", "Interfeys tahlil, testning kutilgan xatti-harakati, bajarish natijasi va tuzatish taklifini alohida koʻrsatadi.") },
    ],
  },
  {
    slug: "proofboard", name: "ProofBoard", number: "08", accent: "product",
    kind: l("World App mini app", "World App 미니 앱", "World App mini ilovasi"),
    summary: l("A category-based Q&A board with World ID checks for posting and other actions.", "글 작성 등 주요 동작에 World ID 인증을 적용한 카테고리형 질의응답 게시판입니다.", "Yozish kabi amallar uchun World ID tekshiruviga ega boʻlimli savol-javob taxtasi."),
    image: "proofboard-landing", imageAlt: l("ProofBoard landing page", "ProofBoard 첫 화면", "ProofBoard bosh sahifasi"),
    stack: ["Next.js", "World ID", "Prisma", "PostgreSQL"],
    links: [
      { label: l("Project repository", "프로젝트 저장소", "Loyiha repozitoriysi"), url: "https://github.com/azizbekdevuz/proofboard" },
      { label: l("Live entry page", "공개 첫 화면", "Ochiq bosh sahifa"), url: "https://proofboard.vercel.app" },
    ],
    details: [
      { title: l("Browse, then participate", "둘러보기와 참여", "Avval koʻrish, keyin qatnashish"), body: l("The board groups questions by category. Posting a note or accepting an answer uses a World App flow with an action-specific proof.", "게시판은 질문을 카테고리별로 정리합니다. 글을 쓰거나 답변을 채택할 때는 동작별 인증이 포함된 World App 흐름을 사용합니다.", "Taxta savollarni boʻlimlarga ajratadi. Yozuv qoʻshish yoki javobni qabul qilish World Appʼda amalga xos tasdiqni talab qiladi.") },
      { title: l("Proof and write together", "인증 기록과 데이터 변경", "Tasdiq va yozuv birga"), body: l("The server verifies a submitted proof and records its use in the same database transaction as the note change.", "서버가 제출된 증명을 검증합니다. 증명 사용 기록과 게시글 변경을 같은 데이터베이스 트랜잭션에 저장합니다.", "Server yuborilgan tasdiqni tekshiradi. Uning ishlatilishi va yozuv oʻzgarishi bitta baza tranzaksiyasida saqlanadi.") },
    ],
  },
  {
    slug: "nestar", name: "Nestar", number: "09", accent: "data",
    kind: l("Backend reference project", "백엔드 레퍼런스 프로젝트", "Backend namunaviy loyihasi"),
    summary: l("A NestJS back end for property listings with GraphQL, member accounts, and MongoDB document models.", "GraphQL, 회원 계정, MongoDB 문서 모델을 갖춘 부동산 목록용 NestJS 백엔드입니다.", "Koʻchmas mulk eʼlonlari uchun GraphQL, aʼzo hisoblari va MongoDB hujjat modellariga ega NestJS backend."),
    image: "nestar", imageAlt: l("Nestar API module diagram", "Nestar API 모듈 구조도", "Nestar API modullari chizmasi"),
    stack: ["NestJS", "GraphQL", "Apollo", "MongoDB", "Mongoose"],
    links: [],
    details: [
      { title: l("Feature modules", "기능별 모듈", "Funksiya modullari"), body: l("Member and property resolvers delegate to their own services. Comments, follows, likes, views, and articles live in their own modules.", "회원 및 매물 리졸버는 각 서비스에 처리를 위임합니다. 댓글, 팔로우, 좋아요, 조회, 게시글은 기능별 모듈로 구성했습니다.", "Aʼzo va eʼlon rezolverlari alohida xizmatlarga murojaat qiladi. Izohlar, kuzatuvlar, layklar, koʻrishlar va maqolalar oʻz modullariga ega.") },
      { title: l("Backend evidence", "백엔드 근거 자료", "Backend dalillari"), body: l("The walkthrough diagrams summarize the module configuration, GraphQL operations, and Mongoose model relationships in the reference implementation.", "구현의 모듈 구성, GraphQL 작업, Mongoose 모델 관계를 구조도로 정리했습니다.", "Chizmalar namunaviy koddagi modul tuzilishi, GraphQL amallari va Mongoose model aloqalarini koʻrsatadi.") },
    ],
  },
];

export const allProjects = [...projects, ...additionalProjects];
