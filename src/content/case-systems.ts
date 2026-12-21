import { l, type Localized, type ProjectSlug } from "./transit";

type Step = readonly [name: Localized, note: Localized];
type Lane = { label: Localized; steps: Step[] };
type Relation = readonly [parent: string, cardinality: string, child: string, foreignKey: string];

type ProjectSystem = {
  lanes: Lane[];
  source?: string;
  model?: { source?: string; relations: Relation[] };
};

const root = "https://github.com/azizbekdevuz/";
const trainium = `${root}trainium/blob/main/`;
const cv = `${root}dr-niaraki-website/blob/main/`;
const latch = `${root}LatchOps/blob/main/`;
const rumi = `${root}rumi-ai/blob/main/`;
const fish = `${root}fishlinic/blob/main/`;

const step = (name: Localized | string, note: Localized): Step => [typeof name === "string" ? l(name, name, name) : name, note];

export const caseSystems: Record<ProjectSlug, ProjectSystem> = {
  trainium: {
    source: `${trainium}README.md`,
    lanes: [
      { label: l("Checkout", "결제", "Toʻlov"), steps: [
        step("Next.js", l("Catalog, cart and currency check", "상품 목록, 장바구니, 통화 확인", "Katalog, savat va valyuta tekshiruvi")),
        step("Stripe", l("Payment intent and signed callback", "결제 인텐트와 서명된 콜백", "Payment Intent va imzolangan qayta chaqiruv")),
        step("Webhook", l("Verify signature and look up payment", "서명 검증 및 결제 기록 조회", "Imzoni tekshirish va toʻlovni qidirish")),
        step("PostgreSQL", l("Persist order and item snapshots", "주문과 구매 당시 상품 정보 저장", "Buyurtma va xarid paytidagi mahsulot maʼlumotlari")),
      ] },
      { label: l("Live notifications", "실시간 알림", "Jonli bildirishnomalar"), steps: [
        step("Next.js", l("Create notification record", "알림 레코드 생성", "Bildirishnoma yozuvini yaratish")),
        step("Socket.IO", l("Separate service broadcasts the update", "별도 서비스가 알림 전송", "Alohida xizmat yangilikni uzatadi")),
        step(l("Browser", "브라우저", "Brauzer"), l("Update the notification list", "알림 목록 갱신", "Bildirishnomalar roʻyxatini yangilash")),
      ] },
    ],
    model: { source: `${trainium}prisma/schema.prisma`, relations: [
      ["Product", "1 : 0..*", "ProductVariant", "productId"],
      ["Product", "1 : 0..1", "Inventory", "productId"],
      ["Order", "1 : 0..*", "OrderItem", "orderId"],
      ["Order", "0..1 : 0..*", "Payment", "orderId"],
    ] },
  },
  dispatchyou: {
    source: "https://github.com/duritj/dispatchyou/pull/1/files",
    lanes: [
      { label: l("Site assistant", "사이트 안내 도구", "Sayt yordamchisi"), steps: [
        step(l("Question", "질문", "Savol"), l("Chat panel or a suggested prompt", "채팅창 또는 추천 질문", "Chat oynasi yoki taklif qilingan savol")),
        step(l("Retrieve", "콘텐츠 검색", "Qidirish"), l("Find relevant published site content", "관련 사이트 콘텐츠 찾기", "Saytdagi tegishli mazmunni topish")),
        step(l("Compose", "답변 작성", "Javob tuzish"), l("Build the answer from those facts", "찾은 정보를 바탕으로 답변 작성", "Javobni topilgan faktlardan tuzish")),
        step(l("Answer", "답변", "Javob"), l("Show the answer and page links", "답변과 관련 페이지 링크 표시", "Javob va tegishli sahifa havolalarini koʻrsatish")),
      ] },
      { label: l("Enquiries", "문의 전달", "Murojaatlar"), steps: [
        step(l("Form", "문의 양식", "Murojaat shakli"), l("Collect the details and question", "연락처와 문의 내용 입력", "Aloqa maʼlumotlari va savolni olish")),
        step("EmailJS", l("Wait for provider acceptance", "이메일 서비스의 수락 확인", "Pochta xizmati qabul qilishini kutish")),
        step(l("Feedback", "전송 결과", "Natija"), l("Show delivery status in the interface", "화면에 전송 결과 표시", "Yuborish holatini ekranda koʻrsatish")),
      ] },
    ],
  },
  "cv-import": {
    source: `${cv}docs/admin-import-workflow.md`,
    lanes: [
      { label: l("Import and publish", "가져오기와 발행", "Import va nashr"), steps: [
        step("DOCX", l("Upload and queue the import", "문서 업로드 및 처리 대기", "Hujjatni yuklash va navbatga qoʻyish")),
        step(l("Parser", "파서", "Parser"), l("Map headings and flag count mismatches", "제목 매핑 및 건수 불일치 표시", "Sarlavhalarni moslash va tafovutlarni belgilash")),
        step(l("Review", "검토", "Tekshiruv"), l("Compare with the selected baseline", "선택한 기준본과 비교", "Tanlangan nusxa bilan taqqoslash")),
        step(l("Draft", "작업 초안", "Qoralama"), l("Merge safe sections, then inspect", "안전한 구간을 초안에 반영 후 확인", "Xavfsiz boʻlimlarni qoʻshish va koʻrib chiqish")),
        step(l("Publish", "발행", "Nashr"), l("Serve the published version publicly", "발행본을 공개 사이트에 반영", "Nashr qilingan nusxani ommaga koʻrsatish")),
      ] },
    ],
    model: { source: `${cv}prisma/schema.prisma`, relations: [
      ["UploadedFile", "1 : 0..*", "ContentImport", "uploadedFileId"],
      ["ContentImport", "0..1 : 0..*", "ContentVersion", "importId"],
      ["ContentVersion", "0..1 : 0..*", "ContentEvent", "versionId"],
    ] },
  },
  latchops: {
    source: `${latch}README.en.md#recovery-review`,
    lanes: [
      { label: l("Private Recovery Review", "비공개 복구 검토", "Yopiq tiklash tekshiruvi"), steps: [
        step("CLI", l("Capture a read-only Git snapshot", "읽기 전용 Git 스냅샷 수집", "Gitʼning faqat oʻqiladigan nusxasini olish")),
        step(l("Engines", "분석 엔진", "Tahlil modullari"), l("Classify conflict and build recovery options", "충돌 분류 및 복구안 생성", "Ziddiyatni tasniflash va tiklash variantlarini tuzish")),
        step(l("Evidence", "근거", "Dalil"), l("Review numbered facts and optional explanation", "번호가 붙은 근거와 선택적 설명 검토", "Raqamlangan dalillar va ixtiyoriy izohni koʻrish")),
        step(l("Approval", "승인", "Tasdiq"), l("A second person approves one plan", "별도 검토자가 복구안 하나를 승인", "Ikkinchi kishi bitta rejani tasdiqlaydi")),
        step(l("Verify", "실행·검증", "Bajarish va tekshirish"), l("Run in a temporary repo and check the result", "임시 저장소에서 실행 후 결과 확인", "Vaqtinchalik repozitoriyda bajarish va natijani tekshirish")),
      ] },
    ],
    model: { source: `${latch}apps/web/prisma/review.prisma`, relations: [
      ["ReviewIncident", "1 : 0..*", "EvidenceSnapshotRecord", "incidentId"],
      ["ReviewIncident", "1 : 0..*", "DecisionRecord", "incidentId"],
      ["ReviewIncident", "1 : 0..*", "ExecutionRecord", "incidentId"],
    ] },
  },
  "rumi-ai": {
    source: `${rumi}src/lib/api/stream-chat.ts`,
    lanes: [
      { label: l("Streaming response", "스트리밍 응답", "Oqimli javob"), steps: [
        step(l("Chat UI", "채팅 화면", "Chat oynasi"), l("Prompt, language and source scope", "질문, 언어, 자료 범위", "Savol, til va manba doirasi")),
        step("Next.js", l("Proxy through the chat API", "채팅 API에서 프록시", "Chat API orqali uzatish")),
        step("FastAPI", l("Return response fragments over SSE", "SSE로 응답 조각 전송", "Javob boʻlaklarini SSE orqali uzatish")),
        step(l("One reply", "답변 한 건", "Bitta javob"), l("Append chunks to the assistant bubble", "답변 말풍선 한 곳에 조각 추가", "Boʻlaklarni bitta xabarga qoʻshish")),
      ] },
      { label: l("Stream error", "스트림 오류", "Oqim xatosi"), steps: [
        step(l("Detect error", "오류 감지", "Xatoni aniqlash"), l("Handle a reported stream failure", "스트림 실패를 감지해 처리", "Oqim xatosini aniqlash")),
        step("/api/chat", l("Request the complete response", "전체 응답 다시 요청", "Toʻliq javobni soʻrash")),
        step(l("Same reply", "같은 답변", "Oʻsha javob"), l("Update the existing assistant bubble", "기존 답변 말풍선 갱신", "Mavjud xabarni yangilash")),
      ] },
    ],
    model: { source: `${rumi}backend/database_schema.sql`, relations: [
      ["users", "1 : 0..*", "chat_sessions", "user_id"],
      ["chat_sessions", "1 : 0..*", "messages", "session_id"],
      ["verses", "0..1 : 0..*", "messages", "verse_id"],
    ] },
  },
  fishlinic: {
    source: `${fish}app/services/socket.ts`,
    lanes: [
      { label: l("Initial reading", "첫 측정값 조회", "Birinchi oʻlchov"), steps: [
        step(l("Tank sensors", "수조 센서", "Akvarium sensorlari"), l("Collect pH, temperature and oxygen", "pH, 수온, 용존산소 측정", "pH, harorat va erigan kislorodni oʻlchash")),
        step("PostgreSQL", l("Store timestamped telemetry", "측정 시각과 함께 저장", "Oʻlchovlarni vaqt belgisi bilan saqlash")),
        step("HTTP API", l("Return the latest reading or no data", "최신 측정값 또는 데이터 없음 응답", "Soʻnggi yozuv yoki maʼlumot yoʻqligini qaytarish")),
      ] },
      { label: l("Live updates", "실시간 갱신", "Jonli yangilanishlar"), steps: [
        step("Socket.IO", l("Receive updates using WebSocket or polling", "WebSocket 또는 폴링으로 갱신 수신", "WebSocket yoki polling orqali yangilanish olish")),
        step(l("Dashboard", "대시보드", "Boshqaruv paneli"), l("Refresh the readings as events arrive", "이벤트 수신 시 측정값 갱신", "Hodisalar kelganda oʻlchovlarni yangilash")),
      ] },
    ],
    model: { source: `${fish}prisma/schema.prisma`, relations: [
      ["User", "0..1 : 0..*", "Telemetry", "userId"],
      ["User", "0..1 : 0..*", "FeederSchedule", "userId"],
      ["User", "0..1 : 0..*", "FeedLog", "userId"],
    ] },
  },
  patchpilot: {
    source: "https://github.com/Prithwis-2023/Patchpilot/blob/main/README.md",
    lanes: [
      { label: l("Review workflow", "단계별 검토", "Bosqichli tekshiruv"), steps: [
        step(l("Recording", "녹화 파일", "Video yozuv"), l("Attach video and context", "동영상과 재현 상황 입력", "Video va vaziyatni kiritish")),
        step("FastAPI", l("Accept the recording and return a structured analysis", "녹화 파일을 받아 구조화된 분석 결과 반환", "Videoni qabul qilib, tuzilmali tahlilni qaytarish")),
        step("Playwright", l("Present the browser check and its result", "브라우저 테스트와 결과 표시", "Brauzer tekshiruvi va natijasini koʻrsatish")),
        step(l("Report", "보고서", "Hisobot"), l("Review a patch suggestion and export the report", "수정 제안 검토 및 보고서 내보내기", "Tuzatish taklifini koʻrish va hisobotni eksport qilish")),
      ] },
    ],
  },
  proofboard: {
    source: "https://github.com/azizbekdevuz/proofboard#architecture",
    lanes: [
      { label: l("Verified participation", "인증 후 참여", "Tasdiqlangan ishtirok"), steps: [
        step("World App", l("Sign in with the wallet", "지갑으로 로그인", "Hamyon orqali kirish")),
        step("World ID", l("Request proof for the chosen action", "선택한 동작의 증명 요청", "Tanlangan amal uchun tasdiq soʻrash")),
        step("Next.js", l("Verify the proof on the server", "서버에서 증명 검증", "Tasdiqni serverda tekshirish")),
        step("PostgreSQL", l("Save the proof-use record and note change together", "증명 사용 기록과 게시글 변경을 함께 저장", "Tasdiq ishlatilishini va yozuv oʻzgarishini birga saqlash")),
      ] },
    ],
    model: { source: "https://github.com/azizbekdevuz/proofboard/blob/main/prisma/schema.prisma", relations: [
      ["Category", "1 : 0..*", "Note", "categoryId"],
      ["User", "1 : 0..*", "Note", "userId"],
      ["Note", "0..1 : 0..*", "Note", "parentId"],
      ["Note", "1 : 0..*", "NoteLike", "noteId"],
    ] },
  },
  nestar: {
    lanes: [
      { label: l("Property API", "매물 API", "Eʼlonlar APIʼsi"), steps: [
        step("Apollo", l("Route GraphQL queries to NestJS", "GraphQL 요청을 NestJS로 전달", "GraphQL soʻrovlarini NestJSʼga uzatish")),
        step("PropertyResolver", l("Handle listing queries and mutations", "매물 조회와 변경 요청 처리", "Eʼlonlarni koʻrish va oʻzgartirish amallarini qabul qilish")),
        step("PropertyService", l("Apply the listing logic", "매물 도메인 로직 실행", "Eʼlonlar mantiqini qoʻllash")),
        step("MongoDB", l("Store and query property documents using Mongoose", "Mongoose로 매물 문서를 저장하고 조회", "Mongoose bilan eʼlon hujjatlarini saqlash va qidirish")),
      ] },
      { label: l("Member account", "회원 계정", "Aʼzo hisobi"), steps: [
        step("MemberResolver", l("Accept signup or login input", "가입 또는 로그인 입력 받기", "Roʻyxatdan oʻtish yoki kirish maʼlumotini olish")),
        step("MemberService", l("Handle member identity and account details", "회원 식별 및 계정 정보 처리", "Aʼzo identifikatsiyasi va hisob maʼlumotini boshqarish")),
      ] },
    ],
    model: { relations: [
      ["Member", "1 : 0..*", "Property", "memberId"],
      ["Member", "1 : 0..*", "BoardArticle", "memberId"],
    ] },
  },
};
