import { l, type Localized, type ProjectSlug } from "./transit";

export type Capture = {
  src: string;
  label: Localized;
  note: Localized;
};

const capture = (file: string, label: Localized, note: Localized): Capture => ({
  src: `/work/${file}.webp`, label, note,
});

const archived = (file: string, label: Localized, note: Localized) => capture(`evidence/${file}`, label, note);

type Highlight = { value: string; label: Localized; source?: string };

export const caseEvidence: Record<ProjectSlug, { highlight: Highlight; captures: Capture[] }> = {
  trainium: {
    highlight: { value: "2", label: l("Payment integrations · Stripe and Toss test mode", "결제 연동 · Stripe 및 Toss 테스트 모드", "Toʻlov integratsiyasi · Stripe va Toss test rejimi"), source: "https://github.com/azizbekdevuz/trainium#readme" },
    captures: [
      capture("trainium", l("Storefront", "쇼핑몰", "Doʻkon"), l("The localized storefront introduces the catalog.", "현지화된 쇼핑몰에서 상품을 둘러볼 수 있습니다.", "Mahalliylashtirilgan doʻkon katalogga olib boradi.")),
      archived("train-catalog", l("Catalog filters", "상품 필터", "Katalog filtrlari"), l("Browse product cards using filters and sorting.", "필터와 정렬로 상품을 탐색합니다.", "Mahsulotlarni filtr va saralash orqali topish mumkin.")),
      archived("train-cart", l("Cart", "장바구니", "Savat"), l("Review quantities, line items and the order total before checkout.", "결제 전에 상품, 수량, 주문 합계를 확인합니다.", "Toʻlovdan oldin mahsulotlar, soni va jami narx koʻrinadi.")),
      archived("train-checkout", l("Payment options", "결제 수단", "Toʻlov usullari"), l("Checkout shows the order summary and the payment provider options.", "결제 단계에서 주문 요약과 결제 수단을 표시합니다.", "Toʻlov oynasi buyurtma xulosasi va xizmat variantlarini koʻrsatadi.")),
      archived("train-toss", l("Domestic checkout", "국내 결제", "Mahalliy toʻlov"), l("The Toss test checkout shows domestic payment options for a KRW order.", "원화 주문의 Toss 테스트 결제에서 국내 결제 수단을 확인할 수 있습니다.", "Toss test toʻlov oynasida vondagi buyurtma uchun mahalliy toʻlov usullari koʻrinadi.")),
      capture("trainium-admin", l("Order management", "주문 관리", "Buyurtma boshqaruvi"), l("Admin order detail brings the purchase together in one record.", "관리자 주문 상세에서 구매 내역을 한 화면에서 확인합니다.", "Admin oynasida xarid tafsilotlari bitta yozuvda koʻrinadi.")),
      archived("train-inventory", l("Inventory", "재고", "Zaxira"), l("The admin catalog lists products with their stock and status.", "관리자 상품 목록에서 재고와 상태를 확인합니다.", "Admin katalogi mahsulotlar zaxirasi va holatini koʻrsatadi.")),
      archived("train-notifications", l("Notifications", "알림", "Bildirishnomalar"), l("The admin interface includes a notification composer.", "관리자 화면에 알림 작성 도구가 있습니다.", "Admin panelida bildirishnoma yozish oynasi mavjud.")),
      archived("train-analytics", l("Analytics", "분석", "Tahlil"), l("An admin view for reviewing store activity.", "쇼핑몰 운영 현황을 살펴보는 관리자 화면입니다.", "Doʻkon faolligini koʻrish uchun admin oynasi.")),
      archived("train-mobile", l("Mobile catalog", "모바일 상품 목록", "Mobil katalog"), l("The storefront filters and product cards adapt to a phone screen.", "상품 필터와 카드가 휴대전화 화면에 맞게 배치됩니다.", "Filtrlar va mahsulot kartalari telefon ekraniga moslashadi.")),
    ],
  },
  dispatchyou: {
    highlight: { value: "20", label: l("Static pages documented in the merged source", "병합 소스에 문서화된 정적 페이지", "Birlashtirilgan kodda hujjatlashtirilgan statik sahifalar"), source: "https://github.com/duritj/dispatchyou/blob/8db8353/README.md" },
    captures: [
      capture("dispatchyou", l("Desktop redesign", "데스크톱 개편", "Desktop dizayni"), l("The homepage establishes the shared navigation and visual system.", "홈페이지에 공통 탐색과 디자인 시스템을 적용했습니다.", "Bosh sahifada umumiy navigatsiya va dizayn tizimi ishlatilgan.")),
      capture("dispatch-mobile", l("Mobile redesign", "모바일 개편", "Mobil dizayn"), l("The same redesign rendered at a phone width.", "같은 개편안을 휴대전화 너비에서 본 화면입니다.", "Oʻsha dizayn telefon ekranida.")),
      archived("dispatch-services", l("Service overview", "서비스 안내", "Xizmatlar"), l("A dedicated landing page introduces the carrier dispatch services.", "별도 서비스 페이지에서 운송업체용 배차 서비스를 안내합니다.", "Alohida sahifa tashuvchilar uchun dispetcherlik xizmatlarini tanishtiradi.")),
      archived("dispatch-equipment", l("Equipment detail", "장비 상세", "Uskuna tafsilotlari"), l("A dedicated refrigerated trailer page in the equipment family.", "장비 안내 중 냉장 트레일러 상세 페이지입니다.", "Uskunalar boʻlimidagi sovutkichli tirkama sahifasi.")),
      archived("dispatch-assistant", l("Site assistant", "사이트 안내 도구", "Sayt yordamchisi"), l("An equipment question returns an answer and a link to the relevant site page.", "장비 질문에 답하고 관련 페이지를 연결합니다.", "Uskuna haqidagi savolga javob va tegishli sahifa havolasi chiqadi.")),
      archived("dispatch-faq", l("Expandable FAQ", "펼쳐 보는 FAQ", "Ochiladigan savol-javoblar"), l("The homepage reveals answers in place when a visitor opens a question.", "방문자가 질문을 선택하면 홈페이지에서 바로 답변이 펼쳐집니다.", "Tashrifchi savolni ochganda javob bosh sahifaning oʻzida chiqadi.")),
      archived("dispatch-contact", l("Contact form", "문의 양식", "Murojaat shakli"), l("Carriers can prepare an enquiry from the responsive contact page.", "운송업체는 반응형 문의 페이지에서 보낼 내용을 작성할 수 있습니다.", "Tashuvchilar moslashuvchan aloqa sahifasida murojaat yozishi mumkin.")),
    ],
  },
  "cv-import": {
    highlight: { value: "52 → 5", label: l("Patents declared vs. extracted in the documented mismatch", "문서화된 사례의 특허 표기 건수와 추출 건수", "Hujjatdagi patentlar soni va parser topgan yozuvlar"), source: "https://github.com/azizbekdevuz/dr-niaraki-website/blob/main/docs/admin-import-workflow.md" },
    captures: [
      capture("cv-import", l("Import candidate", "가져오기 결과", "Import natijasi"), l("An editor can inspect parser output before merging it into a draft.", "편집자가 초안 반영 전 파싱 결과를 살펴봅니다.", "Tahrirchi qoralamaga qoʻshishdan oldin parser natijasini koʻradi.")),
      archived("cv-upload", l("Upload DOCX", "DOCX 업로드", "DOCX yuklash"), l("The upload screen starts a new import from a CV file.", "업로드 화면에서 CV 파일을 새로 가져옵니다.", "Yuklash oynasi CV faylidan yangi importni boshlaydi.")),
      capture("cv-review", l("Advisory review settings", "검토 보조 설정", "Tekshiruv yordamchisi sozlamalari"), l("The editor can enable optional AI suggestions and choose a configured provider.", "편집자가 선택형 AI 제안 기능을 켜고 구성된 서비스를 선택할 수 있습니다.", "Tahrirchi ixtiyoriy AI tavsiyalarini yoqishi va sozlangan xizmatni tanlashi mumkin.")),
      archived("cv-history", l("Upload history", "업로드 이력", "Yuklash tarixi"), l("Prior uploads show import status and warning counts.", "이전 업로드 기록에 가져오기 상태와 경고 건수가 표시됩니다.", "Oldingi fayllar import holati va ogohlantirishlar soni bilan koʻrinadi.")),
      archived("cv-published", l("Publish history", "발행 이력", "Nashr tarixi"), l("The admin lists the versions that have been published.", "관리자 화면에 발행된 버전이 표시됩니다.", "Admin panelida nashr qilingan nusxalar roʻyxati koʻrinadi.")),
      archived("cv-publications", l("Public research view", "공개 연구실적", "Ochiq tadqiqot sahifasi"), l("Visitors browse the published research and filter the publications.", "방문자는 공개된 연구 성과를 열람하고 논문을 필터링합니다.", "Tashrifchilar eʼlon qilingan tadqiqotlarni koʻradi va nashrlarni filtrlaydi.")),
      archived("cv-publications-mobile", l("Mobile publication filters", "모바일 논문 필터", "Mobil nashr filtrlari"), l("The public publications list keeps its search and filters accessible on a phone.", "휴대전화에서도 공개 논문 목록의 검색과 필터를 사용할 수 있습니다.", "Ochiq nashrlar roʻyxatidagi qidiruv va filtrlar telefonda ham ishlaydi.")),
    ],
  },
  latchops: {
    highlight: { value: "21/21", label: l("Cases passed in the archived deterministic evaluation", "보관된 결정론적 평가 통과 사례", "Arxivdagi deterministik baholashda oʻtgan holatlar"), source: "https://github.com/azizbekdevuz/LatchOps/blob/main/docs/submission/results/EVAL_DETERMINISTIC.md" },
    captures: [
      archived("latch-evidence", l("Evidence review", "근거 검토", "Dalillarni tekshirish"), l("A local merge-conflict fixture shows numbered evidence and a deterministic inspection summary.", "로컬 병합 충돌 예제에서 번호가 붙은 근거와 규칙 기반 점검 요약을 볼 수 있습니다.", "Mahalliy merge conflict misolida raqamlangan dalillar va qoidalarga asoslangan tekshiruv xulosasi koʻrinadi.")),
      archived("latch-approval", l("Human approval", "검토자 승인", "Inson tasdigʻi"), l("In the local demo, a second reviewer records a decision and its reason before execution.", "로컬 시연에서 별도 검토자가 실행 전에 승인과 사유를 기록합니다.", "Mahalliy demoda ikkinchi tekshiruvchi bajarishdan oldin qaror va uning sababini yozadi.")),
      archived("latch-isolated-run", l("Isolated run", "격리 실행", "Alohida muhitda bajarish"), l("The approved S09 recovery ran in a temporary Git repository. The log shows each command, its source, and its exit code.", "승인된 S09 복구안을 임시 Git 저장소에서 실행했습니다. 로그에서 각 명령의 출처와 종료 코드를 확인할 수 있습니다.", "Tasdiqlangan S09 tiklash rejasi vaqtinchalik Git repozitoriysida bajarildi. Jurnal har bir buyruq, uning manbasi va chiqish kodini koʻrsatadi.")),
      archived("latch-verified-result", l("Verified result", "검증 결과", "Tekshirilgan natija"), l("Unmerged paths dropped from one to zero, the merge ended, and the audit trail recorded execution.completed.", "병합되지 않은 경로가 1개에서 0개로 줄고 병합이 종료됐습니다. 감사 로그에 실행 완료 이벤트가 남았습니다.", "Birlashtirilmagan yoʻllar soni bittadan nolga tushdi, birlashtirish yakunlandi va audit jurnalida bajarish tugagani qayd etildi.")),
      archived("latch-intake", l("Snapshot intake", "스냅샷 가져오기", "Nusxani import qilish"), l("The incident room accepts a Git snapshot for analysis.", "사고 분석 화면에 Git 스냅샷을 올릴 수 있습니다.", "Hodisa oynasi tahlil uchun Git nusxasini qabul qiladi.")),
      archived("latch-incident", l("Incident summary", "사고 요약", "Hodisa xulosasi"), l("The incident room classifies the merge conflict and surfaces repository context.", "사고 화면에서 병합 충돌 유형과 저장소 상태를 확인합니다.", "Hodisa oynasida birlashtirish ziddiyati va repozitoriy holati koʻrinadi.")),
      capture("latchops", l("Conflict inspection", "충돌 구간 확인", "Ziddiyatni koʻrish"), l("Review the base, ours and theirs variants together.", "기준, 현재 브랜치, 상대 브랜치 버전을 한곳에서 비교합니다.", "Asos, joriy tarmoq va boshqa tarmoq nusxalarini taqqoslash.")),
      archived("latch-plan", l("Advisory plan", "복구 권장안", "Tiklash rejasi"), l("The incident room presents ordered recovery steps for the detected conflict.", "감지된 충돌에 대한 복구 절차를 순서대로 보여 줍니다.", "Aniqlangan ziddiyat uchun tiklash qadamlari tartib bilan chiqadi.")),
      archived("latch-verify", l("Follow-up verification", "후속 검증", "Keyingi tekshiruv"), l("The public incident room accepts a follow-up snapshot for verification.", "공개 사고 분석 화면에서 후속 스냅샷으로 결과를 확인할 수 있습니다.", "Ochiq hodisa oynasi natijani tekshirish uchun keyingi nusxani qabul qiladi.")),
      {
        src: "/certificates/scoopai.webp",
        label: l("Prototype award", "프로토타입 수상", "Prototip mukofoti"),
        note: l("Scoop AI prize for the team’s original GitGuardian prototype, which preceded LatchOps.", "LatchOps의 출발점이 된 팀 프로젝트 GitGuardian의 Scoop AI 수상 기록입니다.", "LatchOpsʼdan avval yaratilgan jamoaviy GitGuardian prototipining Scoop AI mukofoti."),
      },
    ],
  },
  "rumi-ai": {
    highlight: { value: "3", label: l("UI languages · English, Korean and Persian", "지원 언어 · 영어, 한국어, 페르시아어", "Interfeys tillari · inglizcha, koreyscha va forscha"), source: "https://github.com/azizbekdevuz/rumi-ai#readme" },
    captures: [
      capture("rumi", l("Persian layout", "페르시아어 화면", "Forscha tartib"), l("The chat interface and its controls adapt to right-to-left reading.", "채팅 화면과 조작 요소가 오른쪽에서 왼쪽으로 읽는 방향에 맞게 배치됩니다.", "Chat va boshqaruv elementlari oʻngdan chapga oʻqishga moslashadi.")),
      archived("rumi-english", l("English chat", "영어 채팅", "Inglizcha chat"), l("The English layout shows suggested prompts before the first question.", "영어 화면에서 첫 질문 전에 추천 질문을 볼 수 있습니다.", "Inglizcha oynada birinchi savoldan oldin takliflar chiqadi.")),
      archived("rumi-streaming", l("Waiting for a reply", "답변 대기 상태", "Javobni kutish"), l("After sending a prompt, the assistant bubble shows a pending state before the response arrives.", "질문을 보낸 뒤 응답이 도착하기 전까지 말풍선에 대기 상태가 표시됩니다.", "Savol yuborilgach, javob kelguniga qadar yordamchi xabari kutish holatini koʻrsatadi.")),
      archived("rumi-response", l("Response view", "답변 화면", "Javob oynasi"), l("A Persian conversation shows the reply and its verse in the chat panel.", "페르시아어 채팅에 답변과 인용된 시구가 표시됩니다.", "Forscha suhbatda javob va sheʼr parchasi chat oynasida chiqadi.")),
      archived("rumi-history", l("Conversation history", "대화 기록", "Suhbat tarixi"), l("Prior sessions can be reopened from the history drawer.", "기록 패널에서 이전 대화를 다시 열 수 있습니다.", "Tarix paneli orqali avvalgi suhbatni qayta ochish mumkin.")),
      archived("rumi-mobile", l("Korean mobile chat", "한국어 모바일 채팅", "Koreyscha mobil chat"), l("The Korean chat layout at phone width.", "휴대전화 너비에서 본 한국어 채팅 화면입니다.", "Telefon ekranidagi koreyscha chat oynasi.")),
    ],
  },
  fishlinic: {
    highlight: { value: "3", label: l("Core water readings · pH, temperature, dissolved oxygen", "핵심 수질 지표 · pH, 수온, 용존산소", "Suv koʻrsatkichlari · pH, harorat, erigan kislorod"), source: "https://github.com/azizbekdevuz/fishlinic/blob/main/prisma/schema.prisma" },
    captures: [
      capture("fishlinic", l("Live dashboard", "실시간 대시보드", "Jonli panel"), l("The web layer presents the latest water readings from the team’s hardware.", "팀이 만든 장비의 최신 수질 측정값을 웹 화면에 표시합니다.", "Jamoa qurilmasidan kelgan soʻnggi suv oʻlchovlari veb panelda koʻrinadi.")),
      archived("fish-mobile", l("Mobile dashboard", "모바일 대시보드", "Mobil panel"), l("Water-quality cards arranged for a narrow screen.", "좁은 화면에 맞게 배치한 수질 지표 카드입니다.", "Suv sifati kartalari tor ekranga mos joylashgan.")),
      archived("fish-settings", l("Dashboard settings", "대시보드 설정", "Panel sozlamalari"), l("The settings screen exposes temperature units, time ranges, and refresh preferences.", "설정 화면에서 온도 단위, 조회 기간, 갱신 방식을 선택할 수 있습니다.", "Sozlamalar oynasida harorat birligi, vaqt oraligʻi va yangilanish tartibi tanlanadi.")),
      archived("fish-assistant", l("Team assistant view", "팀 프로젝트 안내 도구", "Jamoa yordamchisi"), l("The capstone interface also included an aquarium assistant page.", "캡스톤 프로젝트에 수조 관리용 안내 화면도 포함했습니다.", "Jamoaviy loyihada akvarium yordamchisi sahifasi ham bor edi.")),
      archived("fish-setup", l("Physical prototype", "하드웨어 프로토타입", "Qurilma prototipi"), l("The capstone demo connected dashboard screens to the team’s aquarium setup.", "캡스톤 시연에서 대시보드와 팀의 실제 수조 장비를 연결했습니다.", "Namoyishda boshqaruv panellari jamoaning haqiqiy akvarium qurilmasiga ulandi.")),
      {
        src: "/certificates/pplchoice.webp",
        label: l("People’s Choice Award", "관객상", "Tomoshabinlar tanlovi mukofoti"),
        note: l("Sejong University awarded the certificate to the Smart Aquarium System capstone team.", "세종대학교에서 스마트 수조 시스템 캡스톤 팀에 수여한 상장입니다.", "Sejong universiteti sertifikatni aqlli akvarium tizimini yaratgan jamoaga topshirgan."),
      },
    ],
  },
  patchpilot: {
    highlight: { value: "6", label: l("Review stages shown in the sample workflow", "샘플 워크플로에서 확인할 수 있는 검토 단계", "Namuna jarayonidagi koʻrib chiqish bosqichlari"), source: "https://github.com/Prithwis-2023/Patchpilot#readme" },
    captures: [
      capture("patchpilot", l("Project overview", "프로젝트 소개", "Loyiha koʻrinishi"), l("The team’s homepage presents its recording-to-report workflow.", "팀 홈페이지에서 녹화부터 보고서까지의 흐름을 소개합니다.", "Jamoa bosh sahifasi videodan hisobotgacha boʻlgan jarayonni tanishtiradi.")),
      archived("patch-intake", l("Recording intake", "녹화 입력", "Videoni yuklash"), l("The sample workflow starts with a recording and its supporting context.", "샘플 흐름은 녹화 파일과 관련 상황을 입력하는 단계에서 시작합니다.", "Namuna jarayoni video va unga tegishli vaziyatni kiritishdan boshlanadi.")),
      archived("patch-analysis", l("Structured analysis", "구조화된 분석", "Tuzilmali tahlil"), l("The analysis screen organizes the sample recording into an issue summary and a timeline.", "분석 화면에서 샘플 녹화를 오류 요약과 시간 순서로 정리합니다.", "Tahlil oynasi namuna videoni xato xulosasi va voqealar ketma-ketligiga ajratadi.")),
      archived("patch-test", l("Test review", "테스트 검토", "Testni tekshirish"), l("Sample mode displays the browser check for a demo UI crash.", "샘플 모드에서 데모 UI 중단에 대한 브라우저 테스트를 확인할 수 있습니다.", "Namuna rejimi demo interfeysidagi uzilish uchun brauzer testini koʻrsatadi.")),
      archived("patch-results", l("Sample result", "샘플 결과", "Namuna natijasi"), l("The sample result shows a failing check with status, timing, and test output.", "샘플 결과에 실패 상태, 소요 시간, 테스트 출력이 표시됩니다.", "Namuna natijasi muvaffaqiyatsiz tekshiruvning holati, vaqti va chiqishini koʻrsatadi.")),
      archived("patch-review", l("Proposed fix", "수정 제안", "Tuzatish taklifi"), l("The sample workflow presents a proposed change for review.", "샘플 워크플로는 검토할 수정안을 보여 줍니다.", "Namuna jarayoni tekshirish uchun tuzatish taklifini koʻrsatadi.")),
      archived("patch-export", l("Export report", "보고서 내보내기", "Hisobotni eksport qilish"), l("The export stage collects the sample findings into a report.", "내보내기 단계에서 샘플 분석 결과를 보고서로 모읍니다.", "Eksport bosqichi namuna xulosalarini bitta hisobotga yigʻadi.")),
    ],
  },
  proofboard: {
    highlight: { value: "6", label: l("Categories in the project’s demo seed", "프로젝트 데모의 초기 카테고리", "Loyiha demosidagi boshlangʻich boʻlimlar"), source: "https://github.com/azizbekdevuz/proofboard/blob/main/prisma/seed.ts" },
    captures: [
      capture("proofboard-landing", l("Mini app entry", "미니 앱 시작 화면", "Mini ilova bosh sahifasi"), l("The public landing page presents World App sign-in and the demo entry point.", "공개 첫 화면에서 World App 로그인과 데모 진입점을 확인할 수 있습니다.", "Ochiq bosh sahifa World App orqali kirish va demo havolasini koʻrsatadi.")),
      archived("proofboard-demo-categories", l("Demo categories", "데모 카테고리", "Demo toifalari"), l("The running category browser shows all six topics from the project’s local database seed.", "로컬 데이터베이스에 프로젝트 데모 데이터를 넣고 실행한 화면에 여섯 개 카테고리가 표시됩니다.", "Ishlayotgan toifalar oynasida loyihaning mahalliy demo bazasidagi oltita mavzu koʻrinadi.")),
      archived("proofboard-demo-question", l("Question and accepted answer", "질문과 채택된 답변", "Savol va qabul qilingan javob"), l("The local Business board displays a demo question, its replies, and the accepted answer highlighted in green.", "로컬 Business 게시판에서 데모 질문과 답변을 확인할 수 있으며, 채택된 답변은 녹색으로 표시됩니다.", "Mahalliy Business taxtasida demo savol va javoblar chiqadi. Qabul qilingan javob yashil rang bilan ajratilgan.")),
      archived("proofboard-board", l("Live question board", "공개 질문 게시판", "Jonli savollar taxtasi"), l("The public Business board displays posted questions, replies, and the posting requirement for World App.", "공개 Business 게시판에서 질문, 답변, 글 작성에 필요한 World App 안내를 볼 수 있습니다.", "Ochiq Business taxtasida savollar, javoblar va yozish uchun World App talabi koʻrinadi.")),
      archived("proofboard-actions", l("Verified action diagram", "동작 인증 흐름도", "Tasdiqlangan amal chizmasi"), l("The source shows how a World ID proof reaches the Next.js server before the database write.", "World ID 증명이 저장 전에 Next.js 서버에 전달되는 과정을 소스에서 확인했습니다.", "Kod World ID tasdigʻi yozuv saqlanishidan oldin Next.js serveriga qanday yetishini koʻrsatadi.")),
      archived("proofboard-notes", l("Question and answer model", "질문과 답변 모델", "Savol-javob modeli"), l("Questions and answers share the Note model. An answer refers back to its question through parentId.", "질문과 답변은 Note 모델을 공유합니다. 답변은 parentId로 원래 질문을 참조합니다.", "Savol va javoblar Note modelidan foydalanadi. Javob parentId orqali savoliga bogʻlanadi.")),
    ],
  },
  nestar: {
    highlight: { value: "2", label: l("NestJS application targets · API and batch", "NestJS 애플리케이션 구성 · API와 배치", "NestJS ilovalari · API va paketli ishlov") },
    captures: [
      capture("nestar", l("Service topology", "서비스 구성도", "Xizmatlar tuzilishi"), l("Source-derived diagram of the GraphQL entry point, persistence layer, and two NestJS application targets.", "소스를 바탕으로 GraphQL 진입점, 데이터 저장 계층, 두 NestJS 애플리케이션을 정리했습니다.", "Kod asosidagi chizmada GraphQL kirish nuqtasi, maʼlumot saqlash qatlami va ikkita NestJS ilovasi koʻrsatilgan.")),
      archived("nestar-operations", l("GraphQL operations", "GraphQL 작업", "GraphQL amallari"), l("Selected query and mutation names from the property and member resolvers.", "매물 및 회원 리졸버의 주요 조회·변경 작업 이름입니다.", "Eʼlon va aʼzo rezolverlaridagi tanlangan soʻrov va oʻzgartirish amallari.")),
      archived("nestar-model", l("Document relationships", "문서 관계", "Hujjat aloqalari"), l("The property and article models each reference a member by ObjectId.", "매물과 게시글 모델은 각각 ObjectId로 회원을 참조합니다.", "Eʼlon va maqola modellari aʼzoga ObjectId orqali murojaat qiladi.")),
    ],
  },
};

export const caseLabels = {
  gallery: l("Walkthrough & evidence", "주요 화면과 근거", "Asosiy ekranlar va dalillar"),
  capture: l("Project capture", "프로젝트 캡처", "Loyiha tasviri"),
  architecture: l("System architecture", "시스템 구조", "Tizim arxitekturasi"),
  model: l("Selected entity relationships", "주요 데이터 관계", "Asosiy maʼlumotlar aloqalari"),
  source: l("Implementation source", "구현 근거", "Amalga oshirish manbasi"),
  schema: l("Schema source", "스키마 소스", "Sxema manbasi"),
  decisions: l("Engineering decisions", "설계 결정", "Muhandislik qarorlari"),
  open: l("Enlarge capture", "화면 확대", "Tasvirni kattalashtirish"),
  close: l("Close capture", "화면 닫기", "Tasvirni yopish"),
  previous: l("Previous capture", "이전 화면", "Oldingi tasvir"),
  next: l("Next capture", "다음 화면", "Keyingi tasvir"),
  nextProject: l("Next project", "다음 프로젝트", "Keyingi loyiha"),
  more: l("More case studies", "다른 프로젝트 사례", "Boshqa loyiha tafsilotlari"),
};
