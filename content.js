/* Portfolio Bilingual Content Store (EN default / ZH-Hant)
   Shared media paths live in PORTFOLIO_SHARED so copy stays compact
   and never duplicates asset references. */

window.PORTFOLIO_SHARED = {
  caseMedia: {
    bridge: { concept: 'Bridge' },
    foundry: { concept: 'Foundry' },
    language: { concept: 'Language' }
  },
  craftMedia: {
    ehs: {
      cover: 'assets/ehs-hero.jpg',
      full: [
        'assets/ehs-hero-reel.html',
        'assets/ehs-overview-reel.html',
        'assets/ehs-process-reel.html',
        'assets/ehs-mark-reel.html'
      ]
    },
    ultrasports: { cover: 'assets/archive-ultrasports.jpg', full: ['assets/archive-ultrasports-full.jpg'] },
    ziv: { cover: 'assets/archive-ziv.jpg', full: ['assets/archive-ziv-full.jpg'] },
    sit: { cover: 'assets/archive-sit.jpg', full: ['assets/archive-sit-full.jpg'] },
    theone: { cover: 'assets/archive-theone.jpg', full: ['assets/archive-theone-full.jpg'] },
    'mobile-apps': { cover: 'assets/archive-mobile-apps.jpg', full: ['assets/archive-concall-full.jpg', 'assets/concall-flow-reel.html', 'assets/archive-sportsapp-full.jpg'] }
  }
};

window.PORTFOLIO_CONTENT = {
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Coh Tsai · Product Design, Systems & Craft',
      description: 'Coh Tsai, Senior Product Designer rooted in visual craft, continuously evolving across UI/UX, design systems, and AI-native product building.'
    },
    hero: {
      lead: 'Visual craft is where it began. From brand and visual direction to UI/UX, design systems, and code, intuition guides each idea deeper until it becomes a real, working product. As mediums shift, one question remains: how form, logic, and experience coexist.'
    },
    work: {
      readCase: '+',
      closeCase: '−',
      nextBtn: 'Next Case ↓',
      foldBtn: 'Close ↑'
    },
    craft: {
      unfold: '+',
      fold: '−',
      progressLabel: 'Reading Progress',
      nextBtn: 'Next Work ↓',
      foldBtn: 'Fold ↑'
    },
    about: {
      copyLabel: 'didicoh@gmail.com',
      copiedLabel: 'Copied · didicoh@gmail.com'
    },
    caseStudies: [
      {
        id: 'bridge',
        title: 'Design to Production Code',
        subtitle: 'Starting from UI refinement, I helped evolve a fast-moving early POC into a cohesive, release-ready product across UX, QA, and production code.',
        facts: [
          { label: 'Starting Point', value: 'Early AI-assisted POC ready to transition toward production' },
          { label: 'My Scope', value: 'UI Entry → UX/IA · QA · Full-Stack PRs · Admin Guide Automation' },
          { label: 'Team Impact', value: 'Earned RD alignment on UI/UX rigor and Design System adoption' }
        ],
        notes: [
          'The product began as a fast-moving POC built to validate core feasibility. As it prepared for real customer delivery, the next challenge was turning rapid prototype screens into a coherent experience with dependable workflows, complete edge-case handling, and production-grade stability.',
          'Joining initially to refine the interface, I leaned into the full product picture, mapping structural UX gaps, clarifying missing functional logic, running hands-on QA across edge cases, and partnering directly with engineers to close each issue.',
          'I contributed frontend, backend API, and report-export PRs directly in code, and built an automated Admin Guide pipeline that scans newly merged PRs daily, accumulating a rolling draft PR until human review publishes it live. Delivering alongside engineering steadily moved the product toward release while building genuine team-wide buy-in for Design Systems and UI/UX craft.'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            tag: 'Product Reel',
            titlePrimary: 'From early prototype,',
            titleMuted: 'to a real, shippable product.',
            embedUrl: 'assets/motus-reel.html',
            footnote: 'Live de-identified HTML reel · Hover to pause or switch views'
          },
          {
            type: 'editorial-hero',
            tag: 'UI → Code',
            titlePrimary: 'Started at the interface,',
            titleMuted: 'shipped directly in code.',
            embedUrl: 'assets/bridge-code-reel.html',
            footnote: 'Interactive scope-to-PR reel · Hover any layer or PR to inspect'
          },
          {
            type: 'editorial-hero',
            tag: 'Admin Guide CI',
            titlePrimary: 'Docs that move with code,',
            titleMuted: 'drafted automatically every day.',
            embedUrl: 'assets/bridge-docs-reel.html',
            aspectRatio: '16 / 13.4',
            footnote: 'Daily PR scan stacking onto one rolling draft PR until human review publishes live'
          }
        ]
      },
      {
        id: 'foundry',
        title: 'AI-Native Design Toolchain',
        subtitle: 'Two practical design tools and a modular skill layer, independently built from scratch without an engineering background to connect Design Systems, prototyping, and QA.',
        facts: [
          { label: 'Ownership', value: 'Independently conceived & built · Designer with no engineering background' },
          { label: 'Tools Built', value: 'Prototype Builder · UI Review · Atomic Skills' },
          { label: 'Design Principle', value: 'Automate code-level inspection; preserve human visual judgment' }
        ],
        notes: [
          'When AI prototypes live outside the Design System, their value often ends at early demos. Prototype Builder packages compiled production components into a zero-install sandbox, enabling teams to explore directions and align on flows rapidly while keeping the production codebase clean.',
          'Rapid AI-assisted builds can easily introduce subtle token, spacing, and pattern drift that is time-consuming to audit manually. By recombining system rules into a URL-driven auditor, DOM-level evidence is gathered automatically in one report, while designers stay in charge of final judgment so every Jira ticket is verified and actionable.',
          'Recurring operational steps, including authentication, route traversal, Figma-to-Docs sync, Confluence reporting, and Jira filing, are structured as independent Atomic Skills so new tools can be composed cleanly without duplicating scripts.'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            num: '001',
            chapter: 'Tool 01',
            brand: 'Prototype Builder',
            tag: 'Prototype Builder',
            titlePrimary: 'A real-component sandbox,',
            titleMuted: 'built to explore freely.',
            embedUrl: 'assets/kit-reel.html',
            footnote: 'De-identified live sandbox reel · Hover to pause or switch scenes'
          },
          {
            type: 'editorial-hero',
            num: '002',
            chapter: 'Tool 02',
            brand: 'UI Review',
            tag: 'UI Review',
            titlePrimary: 'Let machines scan the DOM.',
            titleMuted: 'Leave the judgment to humans.',
            embedUrl: 'assets/review-reel.html',
            footnote: 'Live inspection simulation · Automated DOM drift detection + human verification'
          },
          {
            type: 'editorial-toolchain',
            num: '003',
            chapter: 'Toolchain',
            chapterSoft: true,
            brand: 'Atomic Skills',
            tag: 'Modular Layer',
            titlePrimary: 'Shared atomic skills,',
            titleMuted: 'rewired across every tool.',
            defaultTool: 1,
            tools: [
              { kicker: 'Tool 01', name: 'Prototype Builder', skills: [2, 3, 5] },
              { kicker: 'Tool 02', name: 'UI Review', skills: [0, 1, 2, 4, 5] },
              { kicker: 'Pipeline', name: 'Living Docs', skills: [0, 1, 3, 5] }
            ],
            skills: [
              { name: 'Auto-Login', sub: 'Session auth' },
              { name: 'Route Crawl', sub: 'Sitemap nav' },
              { name: 'DOM Measure', sub: 'Tokens & gaps' },
              { name: 'Figma Sync', sub: 'Specs & vars' },
              { name: 'Jira Engine', sub: 'Evidence tickets' },
              { name: 'Wiki Publish', sub: 'Docs & tables' }
            ],
            hint: 'Hover or click any tool above to trace its shared skills',
            countLabel: '6 atomic engines · 0 duplicate glue'
          }
        ]
      },
      {
        id: 'language',
        title: 'Cross-Product Design System',
        subtitle: 'Turning an inherited component library into a shared, AI-readable system of record.',
        facts: [
          { label: 'Role', value: 'Design System Owner · Guideline & Docs Architect' },
          { label: 'Scope', value: 'Cross-Product Guidelines · Design & Frontend Alignment' },
          { label: 'Pipeline', value: 'Figma Specs · Fumadocs Site · figma-to-docs Skill' }
        ],
        notes: [
          'Stepped into a mature component library that was ready for formal documentation and tighter alignment with frontend code. Components looked consistent on the surface, yet subtle differences in definition made cross-product adoption ambiguous. Partnered closely with product designers and frontend engineers to establish shared taxonomy, anatomy, and usage guidelines from the ground up.',
          'As AI became part of daily engineering workflows, static guidelines inside Figma alone were no longer enough for engineers or coding agents to reference directly. Partnered with frontend engineering to bring the guidelines onto a live Fumadocs site, then built the figma-to-docs skill to keep Figma specs and published docs aligned in both directions.'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            tag: 'Component Specimen',
            titlePrimary: 'One design system, ',
            titleMuted: 'defined down to every detail.',
            embedUrl: 'assets/language-reel.html',
            footnote: 'Live component specimen · Hover to pause · Switch between Specimen, X-Ray Anatomy, and Spec Contract'
          },
          {
            type: 'editorial-hero',
            tag: 'Design ↔ Code',
            titlePrimary: 'Not just the same look, ',
            titleMuted: 'the exact same rules underneath.',
            embedUrl: 'assets/align-reel.html',
            footnote: 'Designers, frontend, and product squads converging on one shared rulebook'
          },
          {
            type: 'editorial-hero',
            tag: 'figma-to-docs',
            titlePrimary: 'Guidelines in Figma, ',
            titleMuted: 'synced live for teams and AI.',
            embedUrl: 'assets/sync-reel.html',
            footnote: 'Two-way sync between Figma guidelines and live docs · Including merged RD doc PRs'
          }
        ]
      }
    ],
    craftWorks: [
      {
        id: 'ehs',
        title: 'Enterprise EHS & Carbon Identity',
        desc: 'Industrial EHS teams needed faster visibility across multi-site safety KPIs and regulatory audits than traditional table-heavy systems could offer. Collaborated across U.S., TW, and CN teams to reshape the web and mobile workflows around scannable risk cards, and extended the visual language into a dedicated carbon-management brand mark.'
      },
      {
        id: 'ultrasports',
        title: 'Ultra Sports',
        desc: 'In-play sports interfaces move fast, where dense odds and tight match lists leave little room for hesitation. Designed a high-clarity match card system that pairs live scores with confident, high-contrast tap targets across both light and dark modes.'
      },
      {
        id: 'ziv',
        title: 'Liv / Giant',
        desc: 'Performance cycling campaigns often emphasized technical specs over everyday riding joy, leaving room to invite more women into the sport. Crafted a warm editorial campaign that shifts the spotlight from raw frame numbers to the rhythm, confidence, and freedom of the ride.'
      },
      {
        id: 'sit',
        title: 'Study in Taiwan',
        desc: 'Prospective international students exploring Taiwan needed one clear doorway across university listings, scholarships, and campus life guides. Unified national education resources into four intuitive journeys (Study, Live, Love, and Chinese Learning) so English-taught programs stand out from the very first screen.'
      },
      {
        id: 'theone',
        title: 'The One Travel',
        desc: 'Bespoke cultural travel calls for storytelling that matches the depth of the journey itself, rather than dense package grids. Reimagined discovery around curated editorial themes and unhurried visual pacing, keeping itinerary search one click away while letting atmosphere inspire exploration.'
      },
      {
        id: 'mobile-apps',
        title: 'Mobile App Concepts',
        desc: 'Everyday mobile tools shine most when time is tight, whether joining a call effortlessly or reading athletic readiness at a glance. Explored a one-tap meeting flow with instant room-code lookup alongside a running dashboard that translates VO2max and fatigue signals into clear race predictions.'
      }
    ]
  },

  zh: {
    htmlLang: 'zh-Hant',
    meta: {
      title: 'Coh Tsai · 產品設計、設計系統與視覺工藝',
      description: 'Coh Tsai，從視覺工藝出發的資深產品設計師，橫跨 UI/UX、設計系統治理與 AI 輔助產品建構。'
    },
    hero: {
      lead: '視覺，是我創作的起點。從品牌與畫面，延伸至 UI/UX、設計系統與程式，順著直覺往深處推演，直到化為真實可用的產品。媒介持續轉換，始終探問的仍是形式、邏輯與體驗如何彼此共生。'
    },
    about: {
      copyLabel: 'didicoh@gmail.com',
      copiedLabel: '已複製 · didicoh@gmail.com'
    },
    caseStudies: [
      {
        id: 'bridge',
        title: 'Design to Production Code',
        subtitle: '從介面梳理出發，一路延伸至使用流程、功能邏輯與程式碼交付，協助早期驗證原型穩健成長為可交付客戶的正式產品。',
        facts: [
          { label: 'Starting Point', value: '以速度驗證概念的早期 POC，正邁向正式產品階段' },
          { label: 'My Scope', value: 'UI 切入 → UX／IA · QA · 前後端 PR · Admin Guide 自動化' },
          { label: 'Team Impact', value: '透過實質交付建立工程信任，推動團隊擁抱設計系統與 UX 紀律' }
        ],
        notes: [
          '這項產品起步於以速度驗證可行性的早期 AI 輔助原型。當團隊準備邁向實際客戶交付，關鍵課題隨之浮現，如何為快速成形的畫面補齊一致的系統結構、流暢的操作動線與完整的邊界處理，讓原型真正具備上市水準。',
          '初期雖以 UI 優化加入，我選擇順著介面脈絡往深處探索，系統性盤點資訊架構與流程斷點、釐清尚未補齊的功能邏輯，並親身投入 QA 測試邊界情境，與工程師並肩將每個環節逐一落實。',
          '除了直接提交前端介面、後端 API 與報表輸出的程式碼 PR，我也建置了 Admin Guide 自動化更新機制，每日掃描新合併的 PR、持續累積至同一張草稿 PR，經人工確認即可同步上線。這段並肩實作不只推進產品成熟度，更讓工程團隊切身感受到設計系統與 UI/UX 紀律帶來的長期效益。'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            tag: 'Product Reel',
            titlePrimary: '從早期原型，',
            titleMuted: '走向正式產品。',
            embedUrl: 'assets/motus-reel.html',
            footnote: '去識別化介面動態展示 · 滑鼠移入可暫停或切換畫面'
          },
          {
            type: 'editorial-hero',
            tag: 'UI → Code',
            titlePrimary: '從介面設計出發，',
            titleMuted: '延伸至程式碼交付。',
            embedUrl: 'assets/bridge-code-reel.html',
            footnote: '介面到程式碼的實際交付 · 滑鼠移入可檢視對應層級與 PR'
          },
          {
            type: 'editorial-hero',
            tag: 'Admin Guide CI',
            titlePrimary: '每日追蹤程式改版，',
            titleMuted: '自動整理文件草稿。',
            embedUrl: 'assets/bridge-docs-reel.html',
            aspectRatio: '16 / 13.4',
            footnote: '每日掃描新合併的 PR 並累積草稿，經人工審核後同步發布'
          }
        ]
      },
      {
        id: 'foundry',
        title: 'AI-Native Design Toolchain',
        subtitle: '在沒有工程背景的起點上，自主鑽研架構並獨立開發兩套實戰工具與模組化技能層，讓設計系統、原型探索與品質審查順暢銜接。',
        facts: [
          { label: 'Ownership', value: '無工程背景獨立研發 · 從架構探索到實際上線' },
          { label: 'Tools Built', value: 'Prototype Builder · UI Review · Atomic Skills' },
          { label: 'Design Principle', value: '程式碼層級的精準比對交給機器，視覺判斷與決策留給人眼' }
        ],
        notes: [
          '若 AI 原型與設計系統各自獨立，成果往往停留在前期提案，難以延續到正式開發。Prototype Builder 打包編譯後的正式元件為免安裝沙盒，讓團隊在不影響正式程式碼的前提下，流暢比較設計方向並對齊互動規格。',
          '快速迭代的 AI 生成介面容易累積細微的 Token、間距與元件偏移，單靠人工逐頁檢視相當耗時。我整合設計規範打造輸入網址即可執行的巡檢工具，由程式自動擷取 DOM 證據並產出報告，再交由設計師把關複核，確保每一張進入 Jira 的議題都精準可解。',
          '自動登入、頁面巡覽、Figma 規格同步、Confluence 彙整與 Jira 開票等高頻作業，全部拆解為獨立的 Atomic Skills。未來開發新工具時能直接組合呼叫，讓整套工作流保持輕盈且易於擴充。'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            num: '001',
            chapter: 'Tool 01',
            brand: 'Prototype Builder',
            tag: 'Prototype Builder',
            titlePrimary: '以正式元件建置沙盒，',
            titleMuted: '獨立驗證設計方案。',
            embedUrl: 'assets/kit-reel.html',
            footnote: '去識別化沙盒操作展示 · 滑鼠移入可暫停或切換場景'
          },
          {
            type: 'editorial-hero',
            num: '002',
            chapter: 'Tool 02',
            brand: 'UI Review',
            tag: 'UI Review',
            titlePrimary: '讓程式執行細部比對，',
            titleMuted: '保留設計師的最終判斷。',
            embedUrl: 'assets/review-reel.html',
            footnote: '自動化巡檢模擬 · 程式擷取樣式偏移後交由設計師複核'
          },
          {
            type: 'editorial-toolchain',
            num: '003',
            chapter: 'Toolchain',
            chapterSoft: true,
            brand: 'Atomic Skills',
            tag: 'Modular Layer',
            titlePrimary: '以共用 Atomic Skills，',
            titleMuted: '串連跨工具工作流。',
            defaultTool: 1,
            tools: [
              { kicker: 'Tool 01', name: 'Prototype Builder', skills: [2, 3, 5] },
              { kicker: 'Tool 02', name: 'UI Review', skills: [0, 1, 2, 4, 5] },
              { kicker: 'Pipeline', name: 'Living Docs', skills: [0, 1, 3, 5] }
            ],
            skills: [
              { name: 'Auto-Login', sub: '自動登入' },
              { name: 'Route Crawl', sub: '頁面巡覽' },
              { name: 'DOM Measure', sub: '間距與 Token' },
              { name: 'Figma Sync', sub: '規格同步' },
              { name: 'Jira Engine', sub: '自動開票' },
              { name: 'Wiki Publish', sub: '文件發布' }
            ],
            hint: '滑鼠移過或點擊上方工具，查看各自呼叫的共用 Skills',
            countLabel: '6 組原子技能 · 零重複腳本'
          }
        ]
      },
      {
        id: 'language',
        title: 'Cross-Product Design System',
        subtitle: '接手一套成熟的既有元件庫，從零建立完整規範與雙向同步機制，讓設計、工程與 AI 擁有共同的語言基準。',
        facts: [
          { label: 'Role', value: 'Design System Owner · 規範制定與文件架構' },
          { label: 'Scope', value: '跨產品元件規範 · 設計與前端對齊' },
          { label: 'Pipeline', value: 'Figma 規格 · Fumadocs 文件站 · figma-to-docs Skill' }
        ],
        notes: [
          '接手這套視覺已臻成熟的元件庫時，正式規範尚未成文，設計與開發在長期協作中各自累積了些微認知差異。元件外觀雖看似一致，底層定義卻容易在跨產品應用時產生解讀落差。我與各產品設計師及前端工程師深入對話、反覆對齊，從零梳理出清晰的分類法、元件結構與使用準則，讓整個組織回到同一套設計語言。',
          '隨著 AI 融入日常開發流程，僅存於 Figma 內的規範已難以滿足工程查閱與 AI 讀取的需求。我與前端夥伴協力建置 Fumadocs 線上文件站，並自主開發 figma-to-docs skill，建立雙向同步機制，讓設計規範隨產品演進持續保持最新狀態。'
        ],
        storyPlates: [
          {
            type: 'editorial-hero',
            tag: 'Component Specimen',
            titlePrimary: '梳理核心元件系統，',
            titleMuted: '明確定義每個細節與規格。',
            embedUrl: 'assets/language-reel.html',
            footnote: '互動元件標本 · 滑鼠移入暫停 · 可切換標本、X-Ray 解剖與規格契約'
          },
          {
            type: 'editorial-hero',
            tag: 'Design ↔ Code',
            titlePrimary: '從外觀一致，',
            titleMuted: '走向設計與開發的規範對齊。',
            embedUrl: 'assets/align-reel.html',
            footnote: '設計、前端與各產品團隊收斂成同一套共用規則'
          },
          {
            type: 'editorial-hero',
            tag: 'figma-to-docs',
            titlePrimary: '雙向同步 Figma 規範，',
            titleMuted: '打造團隊與 AI 共讀的文件。',
            embedUrl: 'assets/sync-reel.html',
            footnote: 'Figma 與線上文件雙向同步 · RD 合併的 PR 更新也會同步回寫'
          }
        ]
      }
    ],
    craftWorks: [
      {
        id: 'ehs',
        title: 'Enterprise EHS & Carbon Identity',
        desc: '工業環安衛團隊需要跨廠區即時掌握安全指標與法規稽核進度，傳統以長表格為主的架構難以支撐高效率追蹤。我與美、台、中三地團隊合作，以高辨識度的風險卡片重構網頁與行動端監控動線，並延伸這套視覺語彙，為碳管理產品打造專屬品牌識別。'
      },
      {
        id: 'ultrasports',
        title: 'Ultra Sports',
        desc: '即時體育賽事介面節奏緊湊，動態賠率與密集賽程高度考驗行動端的閱讀清晰度。透過重新梳理每張賽程卡片的視覺層級，讓即時比數與高對比互動按鈕一目了然，並同步規劃淺、深雙模式，帶來俐落直覺的操作體驗。'
      },
      {
        id: 'ziv',
        title: 'Liv / Giant',
        desc: '性能自行車行銷多半聚焦於硬體規格與競技數據，為女性騎士開拓更友善的對話方式成了關鍵契機。這檔形象企劃以輕盈的編輯視角切入，把焦點從冰冷規格轉向騎乘的節奏與自在，展現性能單車更貼近生活的一面。'
      },
      {
        id: 'sit',
        title: 'Study in Taiwan',
        desc: '為協助國際學生更順利認識台灣高教環境，需要一個整合校系資訊、獎學金制度與在地生活的單一入口。我們彙整國家級教育資源，歸納出 Study、Live、Love 與 Chinese Learning 四大探索主軸，讓全英語學程與申請路徑從首頁便清晰可循。'
      },
      {
        id: 'theone',
        title: 'The One Travel',
        desc: '高端主題旅遊講求文化底蘊與氛圍感，比傳統行程表更需要從容的敘事節奏。改以策展主題與雜誌般的閱讀韻律引導探索，讓故事先行觸動旅人，同時保留一步直達的行程搜尋入口，兼顧品牌格調與轉換效率。'
      },
      {
        id: 'mobile-apps',
        title: 'Mobile App Concepts',
        desc: '高頻使用的行動工具，在分秒必爭的情境下最能展現設計價值。這兩組概念探索分別聚焦於簡化入會動線的一鍵會議與房號快查，以及整合 VO2max 與疲勞指標的運動儀表板，讓跑者一眼掌握體能狀態與完賽預測。'
      }
    ]
  }
};
