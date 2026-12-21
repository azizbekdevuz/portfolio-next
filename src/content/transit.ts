import type { Locale } from "@/i18n/config";

export type Localized = Record<Locale, string>;
type T = Localized;
export const l = (en: string, ko: string, uz: string): Localized => ({ en, ko, uz });
const git = "https://github.com/azizbekdevuz";
export const email = "azizbek.dev.ac@gmail.com";
export const github = git;
export const linkedin = "https://www.linkedin.com/in/azizbek-arzikulov/";
export const resumeLanguage = (locale: Locale) => locale === "ko" ? "ko" : "en";
export const resumeHref = (language: ReturnType<typeof resumeLanguage>) => `/downloads/Azizbek-Resume-FullStack-${language}.pdf`;
export const lines = [
  { id: "product", number: "2", color: "#56f4a2", label: l("Product systems", "제품 개발", "Mahsulot tizimlari") },
  { id: "data", number: "4", color: "#55ceff", label: l("Data & real time", "데이터·실시간", "Maʼlumot va real vaqt") },
  { id: "tools", number: "6", color: "#ffba62", label: l("Applied AI & tools", "AI·개발 도구", "AI va vositalar") },
] as const;
export type LineId = (typeof lines)[number]["id"];

export type ProjectSlug = "trainium" | "dispatchyou" | "cv-import" | "latchops" | "rumi-ai" | "fishlinic" | "patchpilot" | "proofboard" | "nestar";

export type CaseProject = {
  slug: ProjectSlug; name: string; number: string; kind: T; summary: T;
  image: string; imageAlt: T; stack: string[]; accent: LineId;
  links: { label: T; url: string }[];
  details: { title: T; body: T }[];
};

type Project = CaseProject & { lines: LineId[]; x: number; y: number; label: "above" | "below" };

export const projects: Project[] = [
  {
    slug: "trainium", name: "Trainium", number: "01",
    kind: l("Independent product", "개인 프로젝트", "Mustaqil loyiha"),
    summary: l("A storefront with checkout, orders, inventory, and an admin app I deployed on a VPS.", "결제, 주문, 재고 관리와 관리자 화면을 갖춘 쇼핑몰을 개발해 VPS에 배포했습니다.", "Savdo sayti, toʻlov, buyurtma, zaxira va boshqaruv panelini VPSʼga joyladim."),
    image: "trainium", imageAlt: l("Trainium storefront", "Trainium 쇼핑몰 화면", "Trainium doʻkon sahifasi"),
    stack: ["Next.js", "PostgreSQL", "Stripe", "Docker"], lines: ["product", "data"], accent: "product", x: 45, y: 18.5, label: "above",
    links: [{ label: l("Visit site", "사이트", "Sayt"), url: "https://trainium.shop/en" }, { label: l("Source code", "소스 코드", "Kod"), url: git + "/trainium" }],
    details: [
      { title: l("Checkout records", "결제 기록", "Toʻlov yozuvlari"), body: l("I built the catalog, checkout and admin app. Orders retain the purchase-time item details and store payment references separately, so a catalog edit does not rewrite an order.", "상품 목록, 결제, 관리자 화면을 구현했습니다. 주문에는 구매 당시 상품 정보를 남기고 결제 참조값은 별도로 기록합니다.", "Katalog, toʻlov va admin panelini ishlab chiqdim. Buyurtma sotib olingan paytdagi mahsulot tafsilotlarini, toʻlov esa oʻz identifikatorini saqlaydi.") },
      { title: l("What the server verifies", "서버에서 확인하는 것", "Server nimani tekshiradi"), body: l("The Stripe route rejects carts with mixed currencies. The webhook verifies the raw request signature and looks up the payment reference before finalizing an order. Toss checkout runs in test mode.", "Stripe 요청은 여러 통화가 섞인 장바구니를 거부합니다. 웹훅은 원본 요청의 서명을 확인하며, 주문 확정 전에 결제 참조값을 조회합니다. 토스페이먼츠는 테스트 모드로 연결했습니다.", "Stripe yoʻli turli valyutalar aralashgan savatni rad etadi. Webhook imzoni tekshiradi va buyurtmani tasdiqlashdan oldin toʻlov identifikatorini qidiradi. Toss test rejimida ishlaydi.") },
      { title: l("Deployment", "배포", "Joylashtirish"), body: l("Nginx routes to the Next.js application and the separate Socket.IO service. PostgreSQL holds orders, inventory and notification records.", "Nginx가 Next.js 앱과 별도 Socket.IO 서비스로 요청을 전달합니다. PostgreSQL에 주문, 재고, 알림 데이터를 저장합니다.", "Nginx soʻrovlarni Next.js ilovasi va alohida Socket.IO xizmatiga yoʻnaltiradi. Buyurtmalar, zaxira va bildirishnomalar PostgreSQLʼda saqlanadi.") },
    ],
  },
  {
    slug: "dispatchyou", name: "DispatchYou", number: "02",
    kind: l("Client work · KARIO", "KARIO 고객사 작업", "Mijoz loyihasi · KARIO"),
    summary: l("A dispatch company site redesign, from responsive layouts to an assistant that answers from the site’s own content.", "화물 배차 업체 사이트의 반응형 화면을 개편하고 사이트 콘텐츠를 근거로 답하는 안내 도구를 추가했습니다.", "Yuk tashish kompaniyasi sayti: moslashuvchan sahifalar va sayt mazmunidan javob beruvchi yordamchi."),
    image: "dispatchyou", imageAlt: l("DispatchYou site from the merged source", "병합된 DispatchYou 사이트 화면", "DispatchYou sayti, birlashtirilgan koddan"),
    stack: ["HTML", "CSS", "JavaScript"], lines: ["product"], accent: "product", x: 17.6, y: 38.5, label: "below",
    links: [{ label: l("Merged PR", "병합된 PR", "Birlashtirilgan PR"), url: "https://github.com/duritj/dispatchyou/pull/1" }],
    details: [
      { title: l("My role", "담당 범위", "Mening vazifam"), body: l("I designed and implemented the redesign while freelancing for KARIO. The linked pull request contains the merged implementation. The screenshots were taken from that source.", "KARIO 프리랜서 업무로 디자인과 구현을 맡았습니다. 링크의 PR에서 병합된 구현을 확인할 수 있으며, 화면은 해당 소스를 실행해 캡처했습니다.", "KARIO uchun frilanser sifatida dizayn va kodni bajardim. Havoladagi PR birlashtirilgan kodni koʻrsatadi. Rasmlar shu koddan olindi.") },
      { title: l("Responsive behavior", "반응형 화면", "Moslashuvchan sahifa"), body: l("A constant header height keeps the mobile menu and equipment anchors aligned as scroll state changes. I added an enquiry assistant that retrieves answers from the site’s content.", "스크롤 상태가 바뀌어도 헤더 높이를 고정해 모바일 메뉴와 장비 링크가 제자리에 있도록 했습니다. 문의 안내 도구는 사이트 콘텐츠에서 답변 근거를 찾습니다.", "Sarlavha balandligi oʻzgarmaydi, shuning uchun mobil menyu va uskuna havolalari siljimaydi. Yordamchi javoblarni sayt mazmunidan oladi.") },
    ],
  },
  {
    slug: "cv-import", name: "CV Import", number: "03",
    kind: l("Research lab · Sejong", "세종대학교 연구실", "Sejong tadqiqot laboratoriyasi"),
    summary: l("A DOCX importer that flags discrepancies and lets an editor review a draft before it goes public.", "DOCX에서 추출한 항목의 불일치를 표시하고, 편집자가 초안을 검토한 뒤 발행할 수 있게 했습니다.", "DOCX importi tafovutlarni belgilaydi va nashrdan oldin qoralamani tahrirchiga koʻrsatadi."),
    image: "cv-import", imageAlt: l("CV import review in the research site’s admin interface", "연구 사이트 관리자 화면의 CV 검토", "Tadqiqot saytining CV tekshiruv oynasi"),
    stack: ["Next.js", "Prisma", "DOCX"], lines: ["product", "tools"], accent: "product", x: 70.4, y: 18.5, label: "above",
    links: [{ label: l("Research website", "연구 사이트", "Tadqiqot sayti"), url: "https://www.abolghasemsadeghi-n.com/" }, { label: l("Import workflow", "가져오기 가이드", "Import jarayoni"), url: git + "/dr-niaraki-website/blob/main/docs/admin-import-workflow.md" }],
    details: [
      { title: l("A real discrepancy", "건수가 어긋난 사례", "Tafovut misoli"), body: l("The import guide shows a CV heading that declared 52 patents while the parser extracted five entries. The review screen exposes the mismatch, section mapping and differences against the chosen baseline.", "가이드에는 CV 제목에 특허 52건이 적혀 있지만 파서가 5건을 추출한 예시가 있습니다. 검토 화면에 건수 경고와 항목 매핑, 기준본과의 차이를 표시합니다.", "Yoʻriqnomadagi misolda CV 52 ta patentni koʻrsatgan, parser esa beshta yozuv topgan. Tekshiruvda tafovut, boʻlimlar va tanlangan nusxaga nisbatan farqlar koʻrinadi.") },
      { title: l("Review and publish", "검토 및 발행", "Tekshirish va nashr"), body: l("I separated import, draft merge and publication. Safe Update can skip risky sections. Visitors continue to see the published version until the editor publishes the draft.", "가져오기, 초안 반영, 발행을 분리했습니다. 안전 업데이트에서 위험한 구간을 건너뛸 수 있으며, 편집자가 발행하기 전까지 공개 화면에는 기존 발행본이 표시됩니다.", "Import, qoralamaga qoʻshish va nashrni ajratdim. Xavfsiz yangilash muammoli boʻlimlarni oʻtkazib yuboradi. Tahrirchi nashr qilguncha avvalgi versiya koʻrinadi.") },
    ],
  },
  {
    slug: "latchops", name: "LatchOps", number: "04",
    kind: l("Independent rebuild · Daytona 1st place", "개인 리빌드 · Daytona 1위", "Mustaqil loyiha · Daytona 1-oʻrin"),
    summary: l("A CLI and review app that lets a second person approve a Git recovery plan before an isolated run.", "별도 검토자가 승인한 Git 복구 계획을 격리해서 실행하는 CLI와 웹 앱입니다.", "Git tiklash rejasini boshqa odam tasdiqlagach, alohida muhitda bajaruvchi CLI va veb ilova."),
    image: "latchops", imageAlt: l("LatchOps recovery review workspace", "LatchOps 복구 검토 화면", "LatchOps tiklash tekshiruvi"),
    stack: ["TypeScript", "Git", "Next.js"], lines: ["tools"], accent: "tools", x: 88, y: 37.5, label: "below",
    links: [{ label: l("Visit site", "사이트", "Sayt"), url: "https://latchops.dev/" }, { label: l("Source code", "소스 코드", "Kod"), url: git + "/LatchOps" }],
    details: [
      { title: l("From GitGuardian to LatchOps", "GitGuardian에서 LatchOps로", "GitGuardianʼdan LatchOpsʼga"), body: l("I rebuilt our Scoop AI Seoul Bowl track-winning GitGuardian prototype as an independent project. The current review workflow supports merge conflicts.", "Scoop AI Seoul Bowl 트랙에서 우승한 팀 프로토타입 GitGuardian을 개인 프로젝트로 재구현했습니다. 현재 검토 흐름은 병합 충돌을 지원합니다.", "Scoop AI Seoul Bowl yoʻnalishida gʻolib boʻlgan GitGuardian prototipini mustaqil loyiha sifatida qayta qurdim. Joriy jarayon merge conflictʼlar uchun ishlaydi.") },
      { title: l("Approval and execution", "승인과 실행", "Tasdiqlash va bajarish"), body: l("Review labels evidence and checks optional model explanations against it. A separate reviewer approves one plan. The runner recreates the incident in a temporary repository and verifies the result.", "검토 단계에서 근거를 정리하고, 모델 설명을 사용하는 경우 인용이 근거와 맞는지 확인합니다. 별도 검토자가 복구안을 승인하면 임시 저장소에서 실행하고 결과를 검증합니다.", "Tekshiruv dalillarni ajratadi va model izohini ular bilan solishtiradi. Alohida tekshiruvchi rejani tasdiqlaydi. Natija vaqtinchalik repozitoriyda tekshiriladi.") },
    ],
  },
  {
    slug: "rumi-ai", name: "Rumi AI", number: "05",
    kind: l("Research lab · Sejong", "세종대학교 연구실", "Sejong tadqiqot laboratoriyasi"),
    summary: l("A multilingual chat UI with streamed replies, a non-streaming fallback and a Persian right-to-left layout.", "스트리밍 응답, 일반 응답 대체 경로, 페르시아어 우→좌 화면을 갖춘 다국어 채팅 UI입니다.", "Oqimli javoblar, oddiy API zaxirasi va forscha oʻngdan chapga tartibli koʻp tilli chat."),
    image: "rumi", imageAlt: l("Persian right-to-left Rumi AI chat", "Rumi AI 페르시아어 우→좌 채팅", "Rumi AI forscha chat oynasi"),
    stack: ["Next.js", "FastAPI", "SSE"], lines: ["data", "tools"], accent: "tools", x: 54, y: 55, label: "below",
    links: [{ label: l("Frontend preview", "화면 프리뷰", "Frontend koʻrinishi"), url: "https://rumi-ai-online.vercel.app/" }, { label: l("Team source", "팀 소스 코드", "Jamoa kodi"), url: git + "/rumi-ai" }],
    details: [
      { title: l("My role", "담당 범위", "Mening vazifam"), body: l("I owned the Next.js interface and its integration with the team’s FastAPI service. The public frontend preview shows the layout. Backend-dependent features require the lab service.", "Next.js 화면과 팀의 FastAPI 서비스 연동을 맡았습니다. 공개 프리뷰에서 화면을 볼 수 있고, 서버 기능은 연구실 백엔드 연결이 필요합니다.", "Next.js interfeysi va jamoaning FastAPI xizmati bilan integratsiya meniki edi. Ochiq koʻrinishda interfeys bor. Server funksiyalari laboratoriya xizmatini talab qiladi.") },
      { title: l("When the stream drops", "스트림이 끊겼을 때", "Oqim uzilganda"), body: l("The client appends fragments to one assistant message. On stream failure, it requests a full response and updates the same message instead of creating a second reply.", "텍스트 조각을 같은 메시지에 이어 붙입니다. 스트림 오류가 나면 전체 응답을 요청해 기존 메시지를 갱신합니다.", "Mijoz matn boʻlaklarini bitta xabarga qoʻshadi. Oqim uzilsa, toʻliq javobni soʻrab, ayni xabarni yangilaydi.") },
    ],
  },
  {
    slug: "fishlinic", name: "Fishlinic", number: "06",
    kind: l("Team capstone · People’s Choice Award", "팀 캡스톤 · People’s Choice Award", "Jamoaviy loyiha · People’s Choice Award"),
    summary: l("A real-time aquarium dashboard for pH, temperature and dissolved oxygen.", "pH, 수온, 용존산소 측정값을 실시간으로 표시하는 수조 대시보드입니다.", "pH, harorat va erigan kislorodni real vaqtda koʻrsatuvchi akvarium paneli."),
    image: "fishlinic", imageAlt: l("Fishlinic water quality dashboard", "Fishlinic 수질 대시보드", "Fishlinic suv sifati paneli"),
    stack: ["Next.js", "PostgreSQL", "Socket.IO"], lines: ["data", "product"], accent: "data", x: 72.4, y: 85.5, label: "above",
    links: [{ label: l("Team source", "팀 소스 코드", "Jamoa kodi"), url: git + "/fishlinic" }],
    details: [
      { title: l("My contribution", "담당 범위", "Mening hissam"), body: l("I built the web layer on a five-person capstone team. I connected the team’s device readings to the dashboard, with PostgreSQL for stored readings and Socket.IO for updates.", "5인 팀에서 웹 개발을 맡았습니다. 장비 측정값을 PostgreSQL에 기록하고 Socket.IO로 대시보드에 갱신했습니다.", "Besh kishilik jamoada veb qismni qurdim. Qurilma oʻlchovlari PostgreSQLʼda saqlanadi, Socket.IO esa panelni yangilaydi.") },
      { title: l("First load and live updates", "첫 조회와 실시간 갱신", "Birinchi yuklash va yangilanish"), body: l("An HTTP endpoint returns the latest stored reading or a no-data response. The socket client supports WebSocket and polling for updates, with a bounded retry count.", "HTTP API가 최신 기록이나 데이터 없음 응답을 반환합니다. 소켓 클라이언트는 WebSocket과 폴링을 지원하며, 정해진 횟수만 재연결합니다.", "HTTP yoʻli soʻnggi yozuvni yoki maʼlumot yoʻqligini qaytaradi. Socket mijozi WebSocket va pollingʼni hamda cheklangan qayta urinishlarni qoʻllaydi.") },
    ],
  },
];

const name = (value: string): Localized => l(value, value, value);

export const experience: { start: string; end: string; name: Localized; role: Localized; work: Localized; cases: ProjectSlug[]; accent: LineId }[] = [
  { start: "2026-05", end: "2026-12", name: name("KARIO"), role: l("Freelance Web Developer", "프리랜서 웹 개발자", "Frilanser veb dasturchi"), work: l("Maintained the agency site and redesigned DispatchYou’s public site and enquiry assistant.", "에이전시 사이트를 운영하고 DispatchYou의 공개 사이트와 문의 안내 도구를 개편했습니다.", "Agentlik saytini yuritdim hamda DispatchYou sayti va murojaat yordamchisini qayta loyihaladim."), cases: ["dispatchyou"], accent: "product" },
  { start: "2025-10", end: "2026-09", name: l("Sejong University Research Lab", "세종대학교 연구실", "Sejong universiteti laboratoriyasi"), role: l("Full-Stack Development Intern", "풀스택 개발 인턴", "Full-stack amaliyotchi"), work: l("Built the research site’s CV review workflow and integrated the multilingual Rumi AI chat interface with the lab’s backend.", "연구 사이트의 CV 검토 흐름을 구축하고 다국어 Rumi AI 채팅 화면을 연구실 백엔드와 연결했습니다.", "Tadqiqot sayti uchun CV tekshiruv jarayonini yaratdim va koʻp tilli Rumi AI chatini laboratoriya backendiga uladim."), cases: ["cv-import", "rumi-ai"], accent: "data" },
  { start: "2025-12", end: "2026-04", name: name("EBIT"), role: l("AI Training Contract", "AI 코딩 과제 제작·평가", "AI kodlash vazifalarini baholash"), work: l("Wrote repository-based coding tasks and evaluated proposed patches against task requirements.", "기존 코드 저장소로 코딩 과제를 만들고 제안된 수정안이 요구사항을 충족하는지 검토했습니다.", "Repozitoriylar asosida kodlash vazifalarini tuzdim va taklif etilgan tuzatishlarni talablar boʻyicha baholadim."), cases: [], accent: "tools" },
  { start: "2022-05", end: "2023-12", name: name("POZITIV Denta"), role: l("Full-Stack Developer", "풀스택 개발자", "Full-stack dasturchi"), work: l("Built and launched the dental clinic’s website.", "치과 웹사이트 개발 및 배포.", "Stomatologiya klinikasining veb-saytini yaratdim va ishga tushirdim."), cases: [], accent: "product" },
];

export const education = {
  school: l("Sejong University", "세종대학교", "Sejong universiteti"),
  degree: l("Computer Science & Engineering", "컴퓨터공학과", "Kompyuter fanlari va muhandislik"),
  expected: l("Expected February 2027", "2027년 2월 졸업 예정", "2027-yil fevralda kutilmoqda"),
};

export const copy = {
  name: l("Azizbek Arzikulov", "아지즈벡 아르지쿨로프", "Azizbek Arzikulov"),
  location: l("Seoul, South Korea", "대한민국 서울", "Seul, Janubiy Koreya"),
  role: l("Full-Stack Engineer", "풀스택 개발자", "Full-stack dasturchi"),
  intro: l("I build storefronts, admin tools, and web apps with live data.", "고객이 쓰는 웹사이트부터 운영 화면과 서버까지 개발합니다.", "Mijozlar ishlatadigan veb-saytlar, boshqaruv panellari va server xizmatlarini yarataman."),
  work: l("Work", "프로젝트", "Loyihalar"),
  selected: l("Selected work", "주요 프로젝트", "Tanlangan loyihalar"),
  experience: l("Experience", "경력", "Tajriba"),
  contact: l("Contact", "연락처", "Aloqa"),
  email: l("Email me", "이메일", "Email yozish"),
  resume: l("Résumé", "이력서", "Rezyume"),
  map: l("Project map", "프로젝트 노선도", "Loyihalar xaritasi"),
  mapGuide: l("Select a station or filter by line.", "역을 선택하거나 노선별로 살펴보세요.", "Bekatni yoki yoʻnalishni tanlang."),
  all: l("All lines", "전체 노선", "Barcha yoʻnalishlar"),
  open: l("View case study", "사례 보기", "Loyiha tafsilotlari"),
  back: l("Back to the map", "노선도로 돌아가기", "Xaritaga qaytish"),
  skip: l("Skip to content", "본문으로 이동", "Asosiy qismga oʻtish"),
};
