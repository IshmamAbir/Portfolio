import blueprintLight from "@/assets/images/blueprint-light.webp";
import blueprintDark from "@/assets/images/blueprint-dark.webp";

// copied from AppSkillsCertificationAchievements.vue
export const technicalSkills = [
  { name: "Java", percentage: 90 },
  { name: "Golang", percentage: 90 },
  { name: "Springboot", percentage: 85 },
  { name: "VueJs 3", percentage: 70 },
  { name: "Vuetify 3", percentage: 80 },
  { name: "Mysql", percentage: 70 },
  { name: "Github", percentage: 90 },
  { name: "Github Action", percentage: 85 },
  { name: "Redis", percentage: 80 },
  { name: "Postgres", percentage: 70 },
  { name: "Docker", percentage: 65 },
];

// copied from AppEducation.vue
export const educations = [
  {
    id: 1,
    degree: "BSc in CSE",
    institute: "International Islamic University Chittagong",
    start_time: "Mar 2016",
    end_time: "Mar 2021",
    description_en:
      "I completed my 4-year Bachelor's degree in Computer Science and Engineering at the International Islamic University Chittagong. During my time there, I actively participated in programming contests and hackathons. I also collaborated on various team projects and gained valuable experience in team leadership. Throughout my studies, I developed several web applications, which allowed me to gather practical, hands-on experience in web development.",
    description_ja:
      "私はチッタゴンの国際イスラーム大学でコンピュータサイエンスおよび工学の4年間の学士号を取得しました。大学生活の中で、プログラミングコンテストやハッカソンに積極的に参加しました。また、チームでのプロジェクトにも取り組み、チームリーダーとしての経験も積みました。多くのウェブアプリケーションを開発し、ウェブ開発における実践的な経験を積むことができました。",
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC)",
    institute: "Notre Dame College, Dhaka",
    start_time: null,
    end_time: "2015",
    description_en:
      "I completed my Higher Secondary Certificate in Science from Notre Dame College, the top-ranked college in Bangladesh. During my time there, I experienced significant academic growth and had the opportunity to build connections with many talented individuals from across the country. These connections have since expanded globally, with many now leading industries around the world. Additionally, I actively participated in various co-curricular activities, including photography, sports, Olympiads, and more.",
    description_ja:
      "私はバングラデシュで最も評価の高い大学であるノートルダム・カレッジで理科の高等学校卒業証書を取得しました。そこでの学びを通じて、私は大きな学問的成長を遂げ、全国各地から集まった才能ある多くの人々と交流を深めました。これらのつながりは現在、世界中に広がり、多くがさまざまな業界でリーダーとして活躍しています。また、写真、スポーツ、オリンピアードなど、さまざまな課外活動にも積極的に参加しました。",
  },
  {
    id: 3,
    degree: "Secondary School Certificate (SSC)",
    institute: "St. Placid's High School, Chittagong",
    start_time: null,
    end_time: "2013",
    description_en:
      "I obtained my Secondary School Certificate in Science from St. Placid's High School, a renowned institution in Chittagong. In addition to my academic achievements, I actively participated in various sports competitions, including soccer, volleyball, table tennis, and basketball. I was also involved in several co-curricular activities, such as Scouts, the Red Cross, Science Olympiads, and many others.",
    description_ja:
      "私はチッタゴンの名門校であるセント・プラシッド高校で、理科の中等学校卒業証書を取得しました。学業の成果に加えて、サッカー、バレーボール、卓球、バスケットボールなど、さまざまなスポーツ競技に積極的に参加しました。また、スカウト活動や赤十字など、数多くの課外活動にも参加しました。",
  },
];

// copied from AppSkillsCertificationAchievements.vue
export const certifications = [
  {
    id: 1,
    title: "Complete Vue Developer Bootcamp",
    institute_name: "ZTM Academy (Udemy)",
    url: "https://www.udemy.com/certificate/UC-fb340153-d620-4bff-9f15-516e15b98583/",
    start_time: "Mar 2023",
    end_time: "Jul 2023",
    description_en:
      "This certification course from Udemy helped me to learn the basics of VueJs 3, a progressive javascript framework.",
    description_ja:
      "Udemyのこの認定コースは、プログレッシブJavaScriptフレームワークであるVueJs 3の基礎を学ぶのに役立ちました。",
  },
  {
    id: 2,
    title: "BJET Advanced Course",
    institute_name: "University of Miyazaki, Japan",
    url: "https://www.jica.go.jp/bangladesh/bangland/b-jet.html",
    start_time: "Oct 2022",
    end_time: "Dec 2022",
    description_en:
      "The BJET Advanced Course, conducted by the University of Miyazaki, is a continuation of the fully funded BJET Basic Course held in Japan. This program provides participants with hands-on experience through internships at Japanese companies, while simultaneously offering in-depth training in the Japanese language and work culture at University of Miyazaki.",
    description_ja:
      "宮崎大学が提供するBJETアドバンスコースは、日本で実施される全額支援のBJETベーシックコースを基礎として構成されています。このプログラムでは、日本企業でのインターンシップを通じて実践的な経験を積むと同時に、宮崎大学で日本語と日本のビジネス文化に関する包括的なトレーニングを受けることができます。",
  },
  {
    id: 3,
    title: "BJET Basic Course",
    institute_name: "BJET Center (Online Class)",
    url: "https://www.jica.go.jp/bangladesh/bangland/b-jet.html",
    start_time: "Apr 2022",
    end_time: "Sept 2022",
    description_en:
      "BJET (Bangladesh-Japan ICT Engineers’ Training Program) is a skills development initiative designed to prepare Bangladeshi ICT professionals for careers in Japan’s tech industry. The program offers training in Japanese language, business culture, and IT skills.",
    description_ja:
      "BJET（バングラデシュ・日本ICTエンジニア研修プログラム）は、バングラデシュのICT専門家が日本のテクノロジー業界で活躍できるよう育成することを目的としたスキル開発プログラムです。このプログラムでは、日本語、ビジネス文化、ITスキルの研修を提供しています。",
  },
  {
    id: 4,
    title: "Java From Basic to Professional",
    institute_name: "PONDIT",
    url: "https://pondit.com/",
    start_time: "May 2020",
    end_time: "Dec 2020",
    description_en:
      "Pondit is a Bangladesh-based online training platform dedicated to equipping learners with in-demand ICT and professional skills. Various courses are led by experienced mentors from leading software companies in Bangladesh, ensuring practical, industry-relevant training. Beyond courses, Pondit offers internships, industrial attachments, and workshops, fostering career readiness and bridging the gap between education and employment.",
    description_ja:
      "Ponditは、バングラデシュを拠点とするオンライントレーニングプラットフォームで、学習者に需要の高いICTスキルと専門スキルを身につけさせることに特化しています。バングラデシュの大手ソフトウェア企業出身の経験豊富なメンターが指導する様々なコースを通じて、実践的で業界に即したトレーニングを提供しています。コース以外にも、Ponditはインターンシップ、実務研修、ワークショップなどを提供し、キャリア準備を促進し、教育と就職のギャップを埋める支援を行っています。",
  },
  {
    id: 5,
    title: "Ultimate Java Development & Certification Course",
    institute_name: "EDUONIX ",
    url: "https://www.eduonix.com/certificate/1d146674ae",
    start_time: "May 2020",
    end_time: "Jul 2020",
    description_en:
      "Eduonix Learning Solutions is an e-learning platform, offering a wide range of online courses in technology, design, business, and personal development.",
    description_ja:
      "Eduonix Learning Solutions は、テクノロジー、デザイン、ビジネス、自己啓発の幅広いオンライン コースを提供する e ラーニング プラットフォームです。",
  },
  // ... other certifications
];

// copied from AppSkillsCertificationAchievements.vue
export const achievements = [
  {
    id: 1,
    title: "Banglalink Code for a cause 2.0 Hackathon",
    location: "Banglalink Headquarter, Dhaka, Bangladesh",
    url: "https://www.linkedin.com/posts/ishmam-abir_sdgabrhackathon-codeabrforabraabrcauseabr2-activity-6642770546260054016-zpB3/",
    achieve_time: "January 2020",
    description_en:
      "It was a national-level tech hackathon competition among students from across the country, and I secured fourth place.",
    description_ja:
      "これは全国の学生を対象とした技術系ハッカソンコンテストで、私は第4位を獲得しました。",
  },
  {
    id: 2,
    title: "IIUC Tech fest 2020",
    location: "International Islamic University, Chittagong,, Bangladesh",
    url: "https://www.linkedin.com/posts/ishmam-abir_techfest-contest-activity-6632335551154479104-ML17/",
    achieve_time: "March 2020",
    description_en:
      "At the IIUC Tech Fest 2020, I achieved notable success by securing the championship in the App Development Contest and earning the runner-up position in the Idea Generation Competition. These accomplishments reflect my strong technical skills and creative problem-solving abilities.",
    description_ja:
      "IIUCテックフェスト2020では、アプリ開発コンテストで優勝し、アイデア創出コンペティションで準優勝を獲得するという顕著な成果を収めました。これらの実績は、私の高度な技術力と創造的な問題解決能力を示しています。",
  },
  // ... other achievements
];

// copied from GptHeader.vue
// search social icons at https://feathericons.com/
export const socialItems = [
  {
    title: "GitHub",
    icon: "github",
    url: "https://github.com/IshmamAbir",
  },
  { title: "Mail", icon: "mail", url: "mailto:ishmam.cse@gmail.com" },
  {
    title: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/ishmam-abir/",
    primaryContact: true,
  },
  {
    title: "Youtube",
    icon: "youtube",
    url: "https://www.youtube.com/@ishmam_abir",
  },
  { title: "Dev.to", icon: "pocket", url: "https://dev.to/ishmam_abir" },
  {
    title: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/ishmam.abir",
  },
];

export const userData = {
  first_name_en: "Ishmam",
  middle_name_en: "Abir",
  last_name_en: "Chowdhury",
  first_name_ja: "イシュマム",
  middle_name_ja: "アビル",
  last_name_ja: "チョウドリ",
  designation_en: "Software Development Engineer",
  email: "ishmam.cse@gmail.com",
  designation_ja: "ソフトウェア開発エンジニア",
  hero_headline_en: "I build reliable backend systems.",
  hero_headline_ja: "安心して使えるバックエンドを作ります。",
  hero_summary_en:
    "Software engineer in Japan, working with Go, Java, and Vue to modernize complex business software.",
  hero_summary_ja:
    "日本で働くソフトウェアエンジニアです。Go、Java、Vueを使い、業務システムを使いやすく、保守しやすくしています。",
  ai_workbench_en: {
    introduction:
      "Alongside backend engineering, I work with AI agents, context engineering, workflow automation, and local language models. I’m learning how to check their results and control their actions when using them for development and everyday tasks.",
    areas: [
      {
        id: "development",
        title: "AI-assisted development",
        description: "Exploring coding agents for planning, implementation, and code review.",
        tools: ["Codex", "Gemini CLI", "Antigravity"],
      },
      {
        id: "automation",
        title: "Agents & context engineering",
        description: "Working with context engineering, agent workflows, and automation to give agents relevant instructions, knowledge, and tools.",
        tools: ["Hermes", "OpenClaw", "MCP"],
      },
      {
        id: "local-models",
        title: "Local LLM workflows",
        description: "I use Hermes with local LLMs: Ollama on Windows, and MLX models served through oMLX on Mac.",
        tools: ["Ollama", "oMLX", "MLX", "Gemma", "Qwen"],
      },
    ],
    practices: [
      {
        id: "goals",
        title: "Goals and evidence",
        description: "Before starting, define the task and its limits. Decide what an acceptable result looks like, check the result against those criteria, and keep evidence of the checks.",
      },
      {
        id: "evaluation",
        title: "Evaluation and review",
        description: "Test typical tasks, edge cases, and attempts to mislead the agent. Repeat the trials and have a person review the results. After changing the model, prompt, or tools, check that previously working tasks still pass.",
      },
      {
        id: "guardrails",
        title: "Guardrails and approval",
        description: "Enforce permissions, network restrictions, sandbox limits, and input checks outside the prompt. Ask for human approval before actions with a major impact, and give people a way to pause or stop the agent.",
      },
      {
        id: "context",
        title: "Context and trust",
        description: "Find the sources needed for the task, update outdated saved information, and carry decisions into the next session. Treat files, web pages, and tool results as untrusted input. Keep secrets out of prompts, logs, and external requests.",
      },
      {
        id: "recovery",
        title: "Tracing and recovery",
        description: "Record tool calls and errors, along with the versions of the model, prompt, and tools. Limit retries, time, and cost. Save checkpoints so you can recover unfinished work, and hand control back to a person when the agent cannot continue.",
      },
      {
        id: "improvement",
        title: "Learning from results",
        description: "Add failed tasks to the evaluation cases. Compare success rates, correction effort, time, and cost with a baseline. Keep a tested working version available while making changes.",
      },
    ],
  },
  ai_workbench_ja: {
    introduction:
      "バックエンドの開発に加えて、AIエージェント、コンテキスト設計、作業の自動化に取り組んでいます。パソコンで動く言語モデルも使っています。開発や毎日の作業に役立てるために、結果の確かめ方や動作を制限する方法を学んでいます。",
    areas: [
      {
        id: "development",
        title: "AIを使った開発",
        description: "計画、コードの作成、コードレビューで、AIエージェントの使い方を学んでいます。",
        tools: ["Codex", "Gemini CLI", "Antigravity"],
      },
      {
        id: "automation",
        title: "エージェントとコンテキスト設計",
        description: "エージェントに必要な情報や指示を整理するコンテキスト設計に取り組んでいます。作業の流れを整え、自動化にも活用しています。",
        tools: ["Hermes", "OpenClaw", "MCP"],
      },
      {
        id: "local-models",
        title: "ローカルLLMの利用環境",
        description: "HermesとローカルLLMを組み合わせて使っています。WindowsではOllama、MacではoMLXを使ってMLXモデルを動かしています。",
        tools: ["Ollama", "oMLX", "MLX", "Gemma", "Qwen"],
      },
    ],
    practices: [
      {
        id: "goals",
        title: "目的と結果の確認",
        description: "作業を始める前に、目的と作業の範囲を決めます。求める結果を決めてから、実際の結果が条件に合うかを確かめ、確認した記録を残します。",
      },
      {
        id: "evaluation",
        title: "評価とレビュー",
        description: "よくある作業や特別な条件のほか、エージェントをだます入力でもテストします。何度か試し、人も結果を確認します。モデルや指示、ツールを変えた後は、以前できた作業が今もできるかを確かめます。",
      },
      {
        id: "guardrails",
        title: "制限と承認",
        description: "使える権限、ネットワークへの接続、実行環境の制限、入力内容の確認は、指示文の外で管理します。影響の大きい操作の前に人の承認を求め、人が作業を一時停止したり、止めたりできるようにします。",
      },
      {
        id: "context",
        title: "情報の選択と安全",
        description: "作業に必要な情報を集め、保存した情報が古くなっていたら更新します。決めた内容は次の会話にも引き継ぎます。ファイル、ウェブページ、ツールの結果はそのまま信じず、秘密情報を指示文や記録、外部への送信に含めないようにします。",
      },
      {
        id: "recovery",
        title: "記録と復旧",
        description: "ツールを使った記録とエラーに加え、モデルや指示、ツールのバージョンを残します。やり直す回数、時間、費用の上限を決めます。途中の状態も保存し、失敗した作業をやり直せるようにします。続けられないときは人に引き継ぎます。",
      },
      {
        id: "improvement",
        title: "結果からの改善",
        description: "失敗した作業を評価用の例に加えます。成功率、修正の手間、時間、費用を基準と比べます。変更中も、動作を確認したバージョンを使えるように残します。",
      },
    ],
  },
  background_image: "files/bg-cover.jpg",
  center_image: blueprintLight,
  center_image_dark: blueprintDark,
  sidebar_image: "files/ishmam_sidebar.jpg",
  bottom_image: "files/contact/bottom_image.jpg",
  cv: "files/cv/ishmam_cv.pdf",
  banner_designation: {
    en: [
      "Software Engineer",
      "Web Developer",
      "Open Source Contributor",
      "Photographer ",
      "Videographer",
    ],
    ja: [
      "ソフトウェアエンジニア",
      "ウェブ開発者",
      "オープンソース貢献者",
      "写真家",
      "ビデオグラファー",
    ],
  },
  banner_introduction_en: `Backend-focused Software Engineer with 5 years of experience specializing in Golang, Clean Architecture, and legacy system modernization. Currently driving Digital Transformation (DX) in Japan's manufacturing sector by unifying complex legacy architectures into scalable, high-performance Go ecosystems. Proven track record of accelerating development workflows through agentic AI, improving productivity by automating repetitive tasks by ~30%, and optimizing systems for enterprise users.`,
  banner_introduction_ja: `ソフトウェア開発エンジニアとして約5年の経験を持ち、特にGolangを用いたクリーンアーキテクチャやレガシーシステムのモダナイゼーションに強みを持っています。現職の株式会社興電舎では、日本の製造業におけるDX（デジタルトランスフォーメーション）を推進するWebアプリケーションの、要件定義から運用保守までの一貫したフルサイクル開発を担当しております。複雑なレガシーシステムをスケーラブルなGolang基盤へと刷新し、エンタープライズユーザー向けにシステムの最適化を行いました。
        エージェントAIを導入して定型コーディング業務の~30%を自動化するなど、最新技術を用いたDX推進とチームの生産性向上に貢献してきました。さらに、プライベートと業務の両方において生成AIや自律型エージェントワークフローを積極的に活用し、自身の開発タスクにおいても~25%の生産性向上を実現するなど、継続的な自己研鑽と業務効率化に努めています。
        これまでの経験で培った技術力と問題解決能力を活かし、貴社の事業発展に貢献できると確信しております。`,
};

// copied from AppProjects.vue
export const projects = [
  {
    id: 6,
    name: "Go Service Level Transaction",
    problem_en: "A purchase updates both stock and user balance. A failed operation must not leave a partial update.",
    problem_ja: "商品を買うと、在庫とユーザーの残高が変わります。途中で失敗したときは、両方の変更を戻す必要があります。",
    approach_en: "Pass a Gorm transaction through context inside a unit-of-work callback, so separate repository methods share one transaction.",
    approach_ja: "Gormのトランザクションをcontextで渡します。別々のデータ操作でも、一つのトランザクションを使える形にしました。",
    contribution_en: "Implemented a service-level transaction example that separates business coordination from repository updates.",
    contribution_ja: "業務の流れとデータ操作を分け、サービス層でトランザクションを管理するサンプルを作りました。",
    architecture_source: "https://github.com/IshmamAbir/Go-Service_Level_Transaction/blob/main/transaction/transaction.go",
    // PurchaseProduct coordinates cart, stock, and balance inside WithTx.
    // Source: Go-Service_Level_Transaction/user/usecase/userUsecase.go
    architecture_en: {
      scenario: "Purchase workflow example",
      nodes: [
        { name: "Purchase use case", detail: "PurchaseProduct · user, product, quantity", icon: "mdi-cart-outline", transfer: "Begin transaction" },
        { name: "Unit of work", detail: "WithTx · Gorm transaction in context", icon: "mdi-swap-vertical", transfer: "Share transaction with repositories" },
        { name: "Purchase updates", detail: "Add cart entry → reduce stock → deduct balance", icon: "mdi-package-variant-closed", transfer: "Read / write through Gorm" },
        { name: "PostgreSQL", detail: "Cart, product stock, and user balance", icon: "mdi-database-outline" },
      ],
      response: "Result or error returns to the caller",
      outcomes: [
        { name: "Success: commit", icon: "mdi-check-circle-outline" },
        { name: "Failure: rollback", icon: "mdi-undo-variant" },
      ],
    },
    architecture_ja: {
      scenario: "商品の購入処理の例",
      nodes: [
        { name: "購入の処理", detail: "PurchaseProduct · ユーザー、商品、数量", icon: "mdi-cart-outline", transfer: "トランザクションを始める" },
        { name: "一つの作業単位", detail: "WithTx · contextで共通のGorm処理を渡す", icon: "mdi-swap-vertical", transfer: "同じトランザクションを使う" },
        { name: "購入データの更新", detail: "カートに追加 → 在庫を減らす → 残高を減らす", icon: "mdi-package-variant-closed", transfer: "Gormでデータを読む・書く" },
        { name: "PostgreSQL", detail: "カート、商品の在庫、ユーザーの残高", icon: "mdi-database-outline" },
      ],
      response: "結果またはエラーを呼び出し元へ返す",
      outcomes: [
        { name: "成功：変更を保存", icon: "mdi-check-circle-outline" },
        { name: "失敗：変更を戻す", icon: "mdi-undo-variant" },
      ],
    },
    featured: true,
    featured_order: 2,
    summary_en:
      "Coordinating database transactions across the business logic layer to keep multi-table operations consistent.",
    summary_ja:
      "ビジネスロジック層でトランザクションを管理し、複数のテーブルを更新するときもデータの整合性を保ちます。",
    url: "https://github.com/IshmamAbir/Go-Service_Level_Transaction",
    img_url: "files/projects/github+golang.png",
    project_type: "OPEN_SOURCE",
    my_role_en: "",
    my_role_ja: "",
    description_en:
      "This project presents a comprehensive approach to managing transactions in the business logic layer of a Go application, ensuring data consistency and integrity during complex operations involving multiple database tables.",
    description_ja:
      "このプロジェクトでは、Go アプリケーションのビジネス ロジック層でトランザクションを管理し、複数のデータベース テーブルが関係する複雑な操作中にデータの一貫性と整合性を確保するための包括的なアプローチを紹介します。",
    technology_used: ["Golang", "Postgres", "Gorm", "Gorilla/Mux"],
  },
  {
    id: 5,
    name: "Clean Architecture Go",
    problem_en: "Keep HTTP handling, business rules, and database operations separate as a CRUD application grows.",
    problem_ja: "CRUDアプリが大きくなっても変更しやすいように、HTTPの処理、業務のルール、データ操作を分けます。",
    approach_en: "Inject repository-backed use cases into HTTP handlers, with user and company features organized in their own packages.",
    approach_ja: "ユーザーと会社の機能を別のパッケージに分け、HTTPの処理からユースケース、データ操作へつなぎました。",
    contribution_en: "Built a reusable Go CRUD example with a Vue/Vuetify interface and a PostgreSQL data layer.",
    contribution_ja: "Go、Vue、Vuetify、PostgreSQLを使い、ほかの開発でも参考にできるCRUDアプリを作りました。",
    architecture_source: "https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres/blob/main/backend.go",
    architecture_en: {
      scenario: "User / company CRUD request",
      nodes: [
        { name: "Web interface", detail: "Vue 3 · Vuetify", icon: "mdi-web", transfer: "HTTP / JSON request" },
        { name: "HTTP handlers", detail: "Gorilla Mux · user / company routes", icon: "mdi-code-braces", transfer: "Call a use case" },
        { name: "Use cases", detail: "User / company application logic", icon: "mdi-cog-outline", transfer: "Call the repository" },
        { name: "Repositories", detail: "Gorm · data access", icon: "mdi-server", transfer: "SQL query / update" },
        { name: "PostgreSQL", detail: "Users and companies", icon: "mdi-database-outline" },
      ],
      response: "Data or error returns through the same layers",
    },
    architecture_ja: {
      scenario: "ユーザー・会社データの登録・取得・更新・削除",
      nodes: [
        { name: "Web画面", detail: "Vue 3 · Vuetify", icon: "mdi-web", transfer: "HTTP / JSONでリクエスト" },
        { name: "HTTPの処理", detail: "Gorilla Mux · ユーザーと会社のルート", icon: "mdi-code-braces", transfer: "ユースケースを呼ぶ" },
        { name: "ユースケース", detail: "ユーザー・会社の処理", icon: "mdi-cog-outline", transfer: "リポジトリを呼ぶ" },
        { name: "リポジトリ", detail: "Gorm · データの読み書き", icon: "mdi-server", transfer: "SQLでデータを読む・更新する" },
        { name: "PostgreSQL", detail: "ユーザーと会社のデータ", icon: "mdi-database-outline" },
      ],
      response: "同じ流れを通って、データまたはエラーを画面へ返す",
    },
    featured: true,
    featured_order: 1,
    summary_en:
      "A Go backend organized around clear application boundaries, with PostgreSQL, API documentation, and Docker.",
    summary_ja:
      "アプリケーションの役割を分けたGoのバックエンドです。PostgreSQL、APIのドキュメント、Dockerを使っています。",
    url: "https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres",
    img_url: "files/projects/github+golang.png",
    project_type: "OPEN_SOURCE",
    my_role_en: "",
    my_role_ja: "",
    description_en:
      "This project showcases a backend architecture built with Golang without relying on any external frameworks. It implements Clean Architecture principles to ensure maintainability and scalability. Key features include API routing, API documentation powered by go-swagger, ORM integration with Gorm, and PostgreSQL for data storage. This setup can serve as an ideal template for backend development in Golang, providing a robust, framework-free solution for scalable web applications.",
    description_ja:
      "このプロジェクトは、外部フレームワークを使用せずに構築されたGolangのバックエンドアーキテクチャを示しています。クリーンアーキテクチャの原則を適用し、メンテナンス性とスケーラビリティを確保しています。主な特徴として、APIルーティング、go-swaggerによるAPIドキュメンテーション、Gormを用いたORM統合、およびPostgreSQLによるデータストレージを実装しています。このセットアップは、Golangを使用したバックエンド開発に最適なテンプレートとなり、スケーラブルなウェブアプリケーションの構築に貢献します。",
    technology_used: [
      "Golang",
      "Postgres",
      "Go-Swagger",
      "Gorm",
      "Gorilla/Mux",
      "Docker",
      "Vue.js",
      "Vuetify",
    ],
  },
  {
    id: 8,
    name: "gRPC Banking System",
    problem_en: "Expose banking operations through HTTP and gRPC while handling background work separately.",
    problem_ja: "銀行の処理をHTTPとgRPCから使えるようにし、時間がかかる作業を別の処理に分けます。",
    approach_en: "Run gRPC and Gateway servers over the bank service, use a sqlc store for PostgreSQL, and distribute Asynq jobs through Redis.",
    approach_ja: "gRPCとGatewayから同じサービスを使います。PostgreSQLの操作にはsqlcを使い、RedisとAsynqで別の作業を実行します。",
    contribution_en: "Built a Go banking backend combining typed API contracts, database access, and asynchronous email tasks.",
    contribution_ja: "Goで銀行システムのバックエンドを作り、API、データ操作、メールの送信処理を組み合わせました。",
    architecture_source: "https://github.com/IshmamAbir/go-advance/blob/main/main.go",
    // Gateway registers the service directly; HTTP does not forward through gRPC.
    // CreateUserTx invokes AfterCreate inside the transaction. The worker uses a demo recipient.
    // Sources: go-advance/gapi/rpc_create_user.go, db/sqlc/tx_create_user.go,
    // worker/task_send_verify_email.go, and main.go.
    architecture_en: {
      scenario: "Create a user and queue a verification email",
      nodes: [
        { name: "gRPC or HTTP Gateway", detail: "Two entry points · Protocol Buffers contract", icon: "mdi-web", transfer: "CreateUser request" },
        { name: "Bank service", detail: "gapi · validate input and hash password", icon: "mdi-cog-outline", transfer: "Call CreateUserTx" },
        { name: "Data access", detail: "sqlc / pgx · transaction + AfterCreate callback", icon: "mdi-code-braces", transfer: "Insert user data" },
        { name: "PostgreSQL", detail: "User record", icon: "mdi-database-outline" },
      ],
      response: "CreateUser response or error returns to the client",
      background: {
        trigger: "CreateUserTx → AfterCreate queues a username task",
        nodes: [
          { name: "Asynq / Redis", detail: "10 s processing delay · retry queue", icon: "mdi-tray-full" },
          { name: "Task processor", detail: "Read user · save verification record", icon: "mdi-server" },
          { name: "Gmail sender", detail: "Verification email demo", icon: "mdi-email-outline" },
        ],
      },
    },
    architecture_ja: {
      scenario: "ユーザーを登録し、確認メールの作業を予約する",
      nodes: [
        { name: "gRPCまたはHTTP Gateway", detail: "二つの入口 · Protocol BuffersでAPIを定義", icon: "mdi-web", transfer: "CreateUserのリクエスト" },
        { name: "銀行のサービス", detail: "gapi · 入力を確認し、パスワードをハッシュ化", icon: "mdi-cog-outline", transfer: "CreateUserTxを呼ぶ" },
        { name: "データ操作", detail: "sqlc / pgx · トランザクションとAfterCreate", icon: "mdi-code-braces", transfer: "ユーザーのデータを保存" },
        { name: "PostgreSQL", detail: "ユーザーのデータ", icon: "mdi-database-outline" },
      ],
      response: "CreateUserの結果またはエラーを返す",
      background: {
        trigger: "CreateUserTx → AfterCreateでユーザー名をキューへ送る",
        nodes: [
          { name: "Asynq / Redis", detail: "10秒後に処理 · 失敗したら再実行", icon: "mdi-tray-full" },
          { name: "バックグラウンド処理", detail: "ユーザーを取得 · メール確認用のデータを保存", icon: "mdi-server" },
          { name: "Gmailの送信処理", detail: "確認メールを送るデモ", icon: "mdi-email-outline" },
        ],
      },
    },
    featured: true,
    featured_order: 3,
    summary_en:
      "A banking backend with typed gRPC APIs, token-based authentication, and asynchronous background jobs.",
    summary_ja:
      "gRPCのAPI、トークン認証、バックグラウンド処理を備えた銀行システムのバックエンドです。",
    url: "https://github.com/IshmamAbir/go-advance",
    img_url: "files/projects/github+golang.png",
    project_type: "OPEN_SOURCE",
    my_role_en: "",
    my_role_ja: "",
    description_en:
      "Engineered a banking system backend using gRPC and Protocol Buffers for type-safe API contracts, utilizing sqlc for high-performance DB operations. Integrated gRPC-Gateway for simultaneous RESTful API support and implemented robust PASETO token-based authentication. Designed an asynchronous task processing pipeline using Redis and Asynq for background jobs, ensuring graceful shutdown via errgroup.",
    description_ja:
      "GolangとgRPCを使用して構築された銀行システムのバックエンド。Protocol BuffersでAPI定義を行い、DB操作には高性能なsqlcを採用。gRPC-Gatewayを統合してRESTful APIにも同時対応し、PASETOによる堅牢なトークン認証を実装。RedisとAsynqを用いた非同期タスク処理（バックグラウンドワーカー）を構築し、errgroupを利用したグレースフルシャットダウンを実現。",
    technology_used: ["Golang", "gRPC", "Protocol Buffers", "PostgreSQL", "Redis", "Asynq", "sqlc", "Docker"],
  },
  {
    id: 4,
    name: "Matrix Platform Limited",
    summary_en:
      "A complete company website for a garments manufacturer, from planning through deployment and maintenance.",
    summary_ja:
      "衣料品メーカーの会社サイトです。計画から公開、保守まで担当しました。",
    url: "https://matrixapparels.com/",
    img_url: "files/projects/matrix_apparels.png",
    project_type: "freelance_work",
    my_role_en:
      "Planning, Requirement Analysis, Designing, Frontend Design, Deployment, Maintenance.",
    my_role_ja: "計画、要件分析、設計、フロントエンドデザイン、展開、保守。",
    description_en:
      "Matrix Apparels Limited is an export-oriented knit & woven garments factory located in Dhaka. Their portfolio website was constructed using the design they provided. I am responsible for the entire project, from start to deployment.",
    description_ja:
      "Matrix Apparels Limitedはダッカに位置する輸出志向のニットおよび織物衣料品工場です。彼らのポートフォリオウェブサイトは、提供されたデザインを使用して構築されました。私はこのプロジェクトの開始から展開まで、すべての責任を負っています。",
    technology_used: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Web Hosting",
      "Github Pages",
    ],
  },
  {
    id: 3,
    name: "Décor Supplier UK",
    summary_en:
      "Frontend development for a UK home décor store, built around the client's requirements.",
    summary_ja:
      "イギリスのインテリア商品の通販サイトです。お客様の要望に合わせて画面を開発しました。",
    url: "https://decorsupplier.co.uk/",
    img_url: "files/projects/decor_supplier.jpeg",
    project_type: "freelance_work",
    my_role_en:
      "Planning, Meeting with the client, Requirement Analysis, Designing, Frontend Design & Modification.",
    my_role_ja:
      "計画、クライアントとのミーティング、要件分析、設計、フロントエンドデザインおよび修正。",
    description_en:
      "Décor Supplier UK is an online e-commerce store in the United Kingdom that sells home decorator items. It was created with DotNet, Angular, and Firebase.  My responsibility was to create the user interface and build the frontend according to the client's requirements.",
    description_ja:
      "Décor Supplier UKは、イギリスに拠点を置くオンラインのホームデコレーターアイテムを販売するeコマースストアです。このサイトはDotNet、Angular、Firebaseを使用して作成されました。私の責任は、クライアントの要件に従ってユーザーインターフェースを作成し、フロントエンドを構築することでした。",
    technology_used: ["Angular", "Firebase", "DotNet", "Firebase", "Bootstrap"],
  },
  {
    id: 7,
    name: "Weather Web App",
    summary_en:
      "A Vue weather application integrating OpenWeather data, developed and deployed as a technical interview project.",
    summary_ja:
      "OpenWeatherのデータを表示するVueの天気アプリです。採用試験の課題として開発し、公開しました。",
    url: "https://weather-webapp-kodensya.netlify.app/#/",
    img_url: "files/projects/weather-webapp.jpeg",
    project_type: "personal",
    my_role_en:
      "Requirement Analysis, Template Designing, Frontend Development,API Integration, Testing, Deployment.",
    my_role_ja:
      "要件分析、テンプレートデザイン、フロントエンド開発、API統合、テスト、展開。",
    description_en:
      "This project was the Technical Test for Kodensya.During the interview process, I was asked to build a weather web app using VueJs 3, OpenWeather API to get weather data and show it on the UI. I was responsible for the entire project, from start to deployment.",
    description_ja:
      "このプロジェクトは、Kodensyaの技術テストでした。面接の過程で、VueJs 3を使って天気のウェブアプリを作成し、OpenWeather APIを使って天気データを取得し、UIに表示するように指示されました。私はプロジェクトの開始から展開まで、全ての工程を担当しました。",
    technology_used: ["VueJs 3", "OpenWeather API", "Netlify", "Bootstrap"],
  },
  {
    id: 2,
    name: "Spring Security Authentication App",
    summary_en:
      "Role-based authentication and account management using Java, Spring Boot, and Spring Security.",
    summary_ja:
      "Java、Spring Boot、Spring Securityで作った、権限ごとの認証とアカウント管理のアプリです。",
    url: "https://github.com/IshmamAbir/Authentication-App-Spring-Security",
    img_url: null,
    project_type: "personal",
    my_role_en:
      "Planning, Requirement Analysis, Designing, Backend Development, Frontend Designing, Testing",
    my_role_ja:
      "計画、要件分析、設計、バックエンド開発、フロントエンドデザイン、テスト",
    description_en:
      "This is the implementation of role-based authentication and authorization (RBAC) project built with Spring security.  Users can view and modify their personal information by registering and logging in.  The administrator can access all user data by logging in.  I perform the entire implementation by myself.  This project implements CRUD functionality, relational mapping, and spring security authentication.",
    description_ja:
      "これは、Spring Securityを使用して構築されたロールベースの認証と認可（RBAC）プロジェクトの実装です。ユーザーは登録してログインすることで、個人情報の表示と変更ができます。管理者はログインすることで、すべてのユーザーデータにアクセスできます。このプロジェクトの実装はすべて自分で行いました。このプロジェクトはCRUD機能、リレーショナルマッピング、Spring Security認証を実装しています。",
    technology_used: [
      "Java",
      " Spring Boot",
      "Spring Security",
      "Thymeleaf",
      "MySQL Database",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
  },
  {
    id: 1,
    name: "COVID-19 Tracker",
    summary_en:
      "An Angular application presenting country-level COVID-19 reports from a public API.",
    summary_ja:
      "公開APIを使い、国ごとのCOVID-19の情報を表示するAngularのアプリです。",
    url: "https://covid19-tracker-31b45.web.app",
    img_url: "files/projects/covid_tracker.png",
    project_type: "personal",
    my_role_en:
      "Planning, Requirement Analysis, Designing, Frontend Design, Deployment, Maintenance.",
    my_role_ja: "計画、要件分析、設計、フロントエンドデザイン、展開、保守",
    description_en:
      "A basic single page application (SPA) that allows users to pick any country and see the country's overall covid report.",
    description_ja: "",
    technology_used: [
      "Angular 9",
      "Firebase",
      "HTML",
      "CSS",
      "Bootstrap",
      "Web API",
    ],
  },
  // {
  //   id: 2,
  //   name: "",
  //   url: "",
  //   img_url: null,
  //   project_type: "",
  //   my_role_en: "",
  //   my_role_ja: "",
  //   description_en: "",
  //   description_ja: "",
  //   technology_used: [""],
  // },
];

// copied from JobExperiences.vue
export const JobExperiences = [
  {
    id: 1,
    position: "Software Development Engineer",
    company_name: "Kodensya Co. Ltd (株式会社興電舎)",
    summary_en:
      "Developing manufacturing business software in Go and Vue, from database design and legacy modernization to deployment and maintenance.",
    summary_ja:
      "GoとVueで製造業の業務システムを開発しています。データベースの設計、古いシステムの改善、公開、保守まで担当しています。",
    company_website: "https://kodensya.co.jp/",
    start_time: "Jan 2023",
    end_time: null,
    company_location_en: "Nobeoka, Miyazaki, Japan",
    company_location_ja: "宮崎県宮崎市",
    display_location_en: "Japan",
    display_location_ja: "日本",
    short_description_en:
      "I am currently working as a Software Development Engineer at Kodensya Co Ltd (株式会社興電舎). My main responsibilities include: Designing, coding, testing, and debugging company's core web applications. See details page for the complete technical details.",
    short_description_ja:
      "株式会社興電舎でソフトウェア開発エンジニアとして働いています。主な業務は、会社のコアとなるWebアプリケーションの設計、コーディング、テスト、デバッグです。技術的な詳細については、詳細ページをご覧ください。",
    description_en: `
            <P>
            Kodensha Co., Ltd., established in 1949 and headquartered in Miyazaki, Japan, has long been recognized for its expertise in electrical facility construction and the sale of industrial electrical equipment.
            <br>
            In recent years, the company has expanded into the IT sector, offering innovative software solutions to support Digital Transformation (DX). By integrating advanced technology with its engineering roots, Kodensha is committed to driving efficiency, safety, and modernization across industries.
            <P>
            <h4>Job Description</h4>
            <p>
              At Kodensya, i was responsible for complete lifecycle of database design, designing, developing & maintaining their system software, upgrading their old softwares and create modularity with their new software.
              <br>
              I have implemented clean architecture using golang on this project without using any framework. Also, applied multi-module architecture so that old softwares can easily merged as a module to the current system as well as new modules can be introduced easily without modifying the whole systems in the backend. 
              Also, I designed the frontend using Vuetify 3, a vueJs component framework and updated it to be user friendly.
              <br>
              This web application is currently live. We designed and implemented a 80+ table normalized database system for modules including Ledger Management, Status Monitoring, Inventory, and QR Access Control. The system is widely used internally by all employees and externally by ~13 client companies, and we are developing new features to further scale this project.  
            </p>
              <h4>Technology Used</h4>
              <P>
                Technology I got used here to level up my knowledge are given below
                
                <h6>Backend Responsibilities</h6>
                <ul>
                  <li>
                    R&D for new web application using <b>Golang</b> as backend.
                  </li>
                  <li>
                    Database design & ER diagram creation for the backend while keeping in mind the modularity of the system.
                  </li>
                  <li>
                    Designed and implemented <a href="https://github.com/IshmamAbir/bakery-multimodule-golang" target="_blank">Multi Module Architecture</a> in the backend.
                  </li>
                  <li>
                    Applied <a href="https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres" target="_blank">Clean Architecture</a> in the backend without using any kind of framework.
                  </li>
                  <li>
                    <a href="https://gorm.io/index.html" target="_blank">Gorm</a> as the Full-Featured ORM library for golang.
                  </li>
                  <li>
                    <a href="https://github.com/gorilla/mux" target="_blank">Gorilla mux</a> as HTTP router.
                  </li>
                  <li>
                    Implemented <a href="https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres/tree/swagger-golang" target="_blank">Go Swagger</a> for API documentations and command line formatter and documentations generator in multi module project
                  </li>
                  <li>
                    Optimised Uploaded image size by compressing to smaller size, adding watermark to uploaded image. Added a demo <a href="https://github.com/IshmamAbir/photo-optimize-go" target="_blank">here</a>
                  </li>
                  <li>
                    Use of <a href="https://github.com/IshmamAbir/TimescaleDB-Golang" target="_blank">timescaledb</a> for time series data.
                  </li>
                  <li>
                    Implemented <a href="https://github.com/IshmamAbir/Go-Service_Level_Transaction" target="_blank">service level transaction</a> for data consistency in database.
                  </li>
                  <li>
                    Implemented <a href="https://xuri.me/excelize/" target="_blank">Go-Excelize</a> library for creating excel file in the backend.
                  </li>
                </ul>
                <h6>Frontend Responsibilities</h6>
                <ul>
                  <li>
                    Responsible for Vue version upgrade from Vue 2 to Vue 3.
                  </li>
                  <li>
                    Responsible for implementing Vuetify 3 on the new project. 
                  </li>
                  <li>
                    Introduced to <a href="https://pinia.vuejs.org/" target="_blank">pinia</a>, a state management library for Vue in the new project.
                  </li>
                  <li>
                    Introduced <a href="https://vite.dev/" target="_blank">vite</a>, a modern, fast, and lightweight build tool for Vue which is faster and more efficient and loads faster then previous softwares.
                  </li>
                  <li>
                    Implemented our own pdf reader component to read & control pdf actions in the application. 
                  </li>
                  <li>
                    Created & implemented a <a href="https://github.com/IshmamAbir/vue-dxf-viewer" target="_blank">dxf file(.DXF) viewer</a> to view Autocad files & control the layers of the file in the web.
                  </li>
                  <li>
                    other libraries like vue-router, vue3-toastify, vue-chartjs, v-phone-input, vue-qrcode, vue-uuid implement in the frontend. 
                  </li>
                </ul>
                
                <h6>Server Responsibilities</h6>
                <ul>
                  <li>
                    Responsible to create a <a href="https://dev.to/ishmam_abir/set-up-your-own-local-gitlab-server-self-hosted-gitlab-4d1" target="_blank">Gitlab local server</a> to maintain version controlling of the company's codebase & dockerize to company server.
                  </li>
                  <li>
                    Maintaining database, redis build file container at company's server.
                  </li>
                </ul>
              </p>
            `,
    description_ja: `
            <P>
              株式会社コデンシャは、1949年に設立され、日本の宮崎市に本社を構え、長年にわたり電気設備工事および産業用電気機器の販売において高い専門性を誇っています。
              <br>
              近年では、IT分野にも進出し、デジタルトランスフォーメーション（DX）を支援する革新的なソフトウェアソリューションを提供しています。先進技術とエンジニアリングのノウハウを融合させることで、業界全体の効率化、安全性、近代化の推進に取り組んでいます。
            </P>
            <h4>職務内容</h4>
            <p>
              コデンシャでは、データベース設計のライフサイクル全体を担当し、システムソフトウェアの設計、開発、保守、旧ソフトウェアのアップグレード、新ソフトウェアとのモジュール化を行いました。
              <br>
              このプロジェクトでは、フレームワークを使用せずにGolangを使ってクリーンアーキテクチャを実装しました。また、マルチモジュールアーキテクチャを適用し、既存の旧ソフトウェアをモジュールとして統合しやすくし、新しいモジュールも既存のシステム全体を修正せずに導入できる構成にしました。
              フロントエンドはVuetify 3（Vue.jsのコンポーネントフレームワーク）を使用して設計し、ユーザーフレンドリーなUIへと更新しました。
              <br>
              このWebアプリケーションは現在稼働中で、台帳管理、状態監視、在庫管理、QRコードによる権限管理を含む80以上の正規化されたテーブル群の設計・実装を行いました。社内の全従業員に広く利用されるとともに、約13の顧客企業へも提供しており、さらにスケーラビリティを高めるための新機能やモジュールの開発も進めています。
            </p>
            <h4>使用技術</h4>
            <P>
              このプロジェクトで習得・活用した技術は以下の通りです。

              <h6>バックエンドの担当範囲</h6>
              <ul>
                <li>
                  バックエンドとして<b>Golang</b>を用いた新規WebアプリケーションのR&D。
                </li>
                <li>
                  システムのモジュール性を考慮したデータベース設計およびER図の作成。
                </li>
                <li>
                  バックエンドに<a href="https://github.com/IshmamAbir/bakery-multimodule-golang" target="_blank">マルチモジュールアーキテクチャ</a>を設計・実装。
                </li>
                <li>
                  フレームワークを使わずに<a href="https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres" target="_blank">クリーンアーキテクチャ</a>を適用。
                </li>
                <li>
                  Golang用の高機能ORMライブラリである<a href="https://gorm.io/index.html" target="_blank">Gorm</a>を使用。
                </li>
                <li>
                  HTTPルーターとして<a href="https://github.com/gorilla/mux" target="_blank">Gorilla mux</a>を使用。
                </li>
                <li>
                  APIドキュメントとコマンドラインフォーマッター生成のために、マルチモジュールプロジェクト内で<a href="https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres/tree/swagger-golang" target="_blank">Go Swagger</a>を実装。
                </li>
                <li>
                  画像アップロード時に画像サイズを圧縮し、透かしを追加することで最適化。デモは<a href="https://github.com/IshmamAbir/photo-optimize-go" target="_blank">こちら</a>。
                </li>
                <li>
                  時系列データ用に<a href="https://github.com/IshmamAbir/TimescaleDB-Golang" target="_blank">TimescaleDB</a>を使用。
                </li>
                <li>
                  データベースの整合性を保つために<a href="https://github.com/IshmamAbir/Go-Service_Level_Transaction" target="_blank">サービスレベルトランザクション</a>を実装。
                </li>
                <li>
                  バックエンドで Excel ファイルを作成するための <a href="https://xuri.me/excelize/" target="_blank">Go-Excelize</a> ライブラリを実装しました。
                </li>
              </ul>
              <h6>フロントエンドの担当範囲</h6>
              <ul>
                <li>
                  Vue 2 から Vue 3 へのバージョンアップを担当。
                </li>
                <li>
                  新プロジェクトに Vuetify 3 を導入。
                </li>
                <li>
                  新プロジェクトで Vue の状態管理ライブラリである<a href="https://pinia.vuejs.org/" target="_blank">Pinia</a>を導入。
                </li>
                <li>
                  高速で軽量なビルドツール<a href="https://vite.dev/" target="_blank">Vite</a>を導入し、旧システムよりも高速な読み込みを実現。
                </li>
                <li>
                  PDFの読み込みおよび操作制御のための独自PDFビューアコンポーネントを実装。
                </li>
                <li>
                  AutoCADファイル(.DXF)の表示とレイヤー操作を可能にする<a href="https://github.com/IshmamAbir/vue-dxf-viewer" target="_blank">DXFビューア</a>を作成・導入。
                </li>
                <li>
                  その他ライブラリ：vue-router、vue3-toastify、vue-chartjs、v-phone-input、vue-qrcode、vue-uuidなどをフロントエンドに実装。
                </li>
              </ul>

              <h6>サーバー関連の担当範囲</h6>
              <ul>
                <li>
                  会社のコードベースのバージョン管理とDocker化のために、<a href="https://dev.to/ishmam_abir/set-up-your-own-local-gitlab-server-self-hosted-gitlab-4d1" target="_blank">ローカルGitLabサーバー</a>を構築。
                </li>
                <li>
                  会社サーバーでのデータベース・Redis・ビルドファイルコンテナの管理。
                </li>
              </ul>
            </P>
            `,
    img_url: "",
  },
  {
    id: 2,
    position: "Associate Software Engineer-L2",
    summary_en:
      "Developed Java and Spring Boot APIs for a loyalty platform, covering requirements, database design, reporting, and code review.",
    summary_ja:
      "ポイント管理システムのAPIをJavaとSpring Bootで開発しました。要件の確認、データベースの設計、帳票、コードレビューを担当しました。",
    company_name: "Brain Station 23 PLC",
    company_website: "https://brainstation-23.com/",
    start_time: "Jan 2022",
    end_time: "Aug 2022",
    company_location_en: "Dhaka, Bangladesh",
    company_location_ja: "ダッカ、 バングラデシュ",
    short_description_en:
      "I got promoted to the Level 2 Associate Software Engineer at Brain Station 23. See details page for the complete technical details.",
    short_description_ja:
      "私は Brain Station 23 でレベル 2 アソシエイト ソフトウェア エンジニアに昇進しました。完全な技術的詳細については、詳細ページをご覧ください。",
    description_en: `
            <p>
              Brain Station 23 is a top software development company from Bangladesh, providing custom software, web and mobile apps, and cloud solutions. Serving global clients across various industries, it leverages modern technologies and agile methods to deliver secure, scalable, and innovative digital solutions that drive business transformation.
              <br>
              I was promoted to Level 2 Associate Software Engineer within just four months of joining as a Level 1. This was a significant achievement for me, especially considering that I was working at the largest software company in Bangladesh and competing with highly talented engineers from across the country.
            </p>
            <h4>Job Responsibilities</h4>
            <p>
              I was responsible for developing the backend of a loyalty point management system (similar to Rakuten/PayPay points) where users gain points based on the amount spent through the main apps & admins manages the point acquisition. Point reward setting, point management, point redeem & point campaign managements can be done through the system.
              <br>
              Main responsibilities include:
              <ul>
                <li>
                  Developing well maintained apis using Java Spring Boot.
                </li>
                <li>
                  Responsible for complete story's requirement analysis, database design & create well organized apis.
                </li>
                <li>
                  Creating MVP products with proper architecture. Implement database normalization.
                </li>
                <li>
                  Maintaining code quality through code reviews and code refactoring.
                </li>
                <li>
                  Creating report design and implementing apis using Jasper Report.
                </li>
                <li>
                  Designing, coding, testing, and debugging client's web applications.
                </li>
              </ul>
            </p>
            <h6>Framework, Tools & Technologies</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Jasper Report
              </li>
              <li>
                Liquibase
              </li>
              <li>
                Git
              </li>
              <li>
                MySQL
              </li>
              <li>
                Trello
              </li>
            </ul>
            `,
    description_ja: `
            <p>
              Brain Station 23はバングラデシュ発のトップソフトウェア開発企業であり、カスタムソフトウェア、Webおよびモバイルアプリ、クラウドソリューションを提供しています。さまざまな業界のグローバルクライアントにサービスを提供し、最新技術とアジャイル手法を活用して、安全でスケーラブルかつ革新的なデジタルソリューションを提供し、ビジネスの変革を推進しています。
              <br>
              入社からわずか4か月で、アソシエイトソフトウェアエンジニア レベル1からレベル2へ昇進しました。バングラデシュ最大のソフトウェア企業で、全国から集まった優秀なエンジニアたちと競い合う中での昇進は、私にとって非常に大きな成果でした。
            </p>
            <h4>職務内容</h4>
            <p>
              楽天ポイントやPayPayポイントなどのロイヤルティポイント管理システムのバックエンド開発を担当しました。このシステムでは、ユーザーが主要アプリでの支出額に応じてポイントを獲得し、管理者がポイント獲得を管理します。ポイント報酬の設定、ポイント管理、ポイント交換、ポイントキャンペーンの管理はすべてこのシステムを通じて行うことができます。
              <br>
              主な職務内容は以下の通りです：
              <ul>
                <li>
                  Java Spring Bootを使用して保守性の高いAPIを開発する。
                </li>
                <li>
                  ストーリーの要件分析、データベース設計、整理されたAPIの作成を担当する。
                </li>
                <li>
                  適切なアーキテクチャを用いたMVP製品の作成と、データベースの正規化を実装する。
                </li>
                <li>
                  コードレビューやリファクタリングを通じてコード品質を維持する。
                </li>
                <li>
                  Jasper Reportを使用して帳票の設計およびAPIを実装する。
                </li>
                <li>
                  クライアントのWebアプリケーションの設計、コーディング、テスト、およびデバッグを行う。
                </li>
              </ul>
            </p>
            <h6>使用フレームワーク・ツール・技術</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Jasper Report
              </li>
              <li>
                Liquibase
              </li>
              <li>
                Git
              </li>
              <li>
                MySQL
              </li>
              <li>
                Trello
              </li>
            </ul>
            `,
    img_url: "files/company/Brain-Station-23.jpg",
  },
  {
    id: 3,
    position: "Associate Software Engineer-L1",
    summary_en:
      "Built and maintained loyalty-platform backend features with Java, Spring Boot, and MySQL.",
    summary_ja:
      "Java、Spring Boot、MySQLを使い、ポイント管理システムのバックエンド機能を開発、保守しました。",
    company_name: "Brain Station 23 PLC",
    company_website: "https://brainstation-23.com/",
    start_time: "Sept 2021",
    end_time: "Dec 2021",
    company_location_en: "Dhaka, Bangladesh",
    company_location_ja: "ダッカ、 バングラデシュ",
    short_description_en:
      "I began my professional career as a full-time Associate Software Engineer at Brain Station 23 in 2021. It was a hybrid workplace, where I worked both remotely and onsite. Please refer to the details page for complete technical information.",
    short_description_ja:
      "私は2021年にBrain Station 23でフルタイムのアソシエイトソフトウェアエンジニアとしてキャリアをスタートしました。そこはハイブリッドな職場で、リモートワークとオフサイトワークの両方を行いました。完全な技術的詳細については、詳細ページをご覧ください。",
    description_en: `
            <p>
              Brain Station 23 is a top software development company from Bangladesh, providing custom software, web and mobile apps, and cloud solutions. Serving global clients across various industries, it leverages modern technologies and agile methods to deliver secure, scalable, and innovative digital solutions that drive business transformation.
            </p>
            <h4>Job Responsibilities</h4>
            <p>
              I was responsible for developing the backend of a loyalty point management system (similar to Rakuten/PayPay points) where users gain points based on the amount spent through the main apps & admins manages the point acquisition. Point reward setting, point management, point redeem & point campaign managements can be done through the system.
              <br>
              Main responsibilities include:
              <ul>
                <li>
                  Developing well maintained apis using Java Spring Boot.
                </li>
                <li>
                  Maintaining code quality through code reviews and code refactoring.
                </li>
                <li>
                  Creating report design and implementing apis using Jasper Report.
                </li>
                <li>
                  Designing, coding, testing, and debugging client's web applications.
                </li>
              </ul>
            </p>
            <h6>Framework, Tools & Technologies</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Jasper Report
              </li>
              <li>
                Liquibase
              </li>
              <li>
                MySQL
              </li>
              <li>
                Trello
              </li>
            </ul>
            `,
    description_ja: `
            <p>
              Brain Station 23 は、バングラデシュを代表する大手ソフトウェア開発会社であり、カスタムソフトウェア、Web・モバイルアプリ、クラウドソリューションを提供しています。さまざまな業界のグローバルクライアントにサービスを提供し、最新技術とアジャイル手法を活用して、安全でスケーラブル、かつ革新的なデジタルソリューションを提供し、ビジネスの変革を支援しています。
            </p>
            <h4>職務内容</h4>
            <p>
              楽天ポイントやPayPayポイントなどのロイヤルティポイント管理システムのバックエンド開発を担当しました。このシステムでは、ユーザーが主要アプリでの支出額に応じてポイントを獲得し、管理者がポイント獲得を管理します。ポイント報酬の設定、ポイント管理、ポイント交換、ポイントキャンペーンの管理はすべてこのシステムを通じて行うことができます。
              <br>
              主な担当業務は以下の通りです：
              <ul>
                <li>
                  Java Spring Boot を使用した保守性の高い API の開発。
                </li>
                <li>
                  コードレビューとリファクタリングを通じたコード品質の維持。
                </li>
                <li>
                  Jasper Report を用いた帳票設計と API の実装。
                </li>
                <li>
                  クライアントの Web アプリケーションの設計、コーディング、テスト、およびデバッグ。
                </li>
              </ul>
            </p>
            <h6>使用フレームワーク・ツール・技術</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Jasper Report
              </li>
              <li>
                Liquibase
              </li>
              <li>
                MySQL
              </li>
              <li>
                Trello
              </li>
            </ul>
            `,
    img_url: "files/company/Brain-Station-23.jpg",
  },
  {
    id: 4,
    position: "Freelance Web Developer (Contract based)",
    summary_en:
      "Delivered websites and web applications for clients, working across frontend development and backend integration.",
    summary_ja:
      "お客様向けのウェブサイトやアプリを作りました。画面の開発とバックエンドとの連携を担当しました。",
    company_name: "BroTech IT Ltd.",
    company_website: "https://www.linkedin.com/company/brotech-it/",
    start_time: "Apr 2020",
    end_time: "Jan 2021",
    company_location_en: "Chittagong, Bangladesh",
    company_location_ja: "チッタゴン、 バングラデシュ",
    short_description_en:
      "My responsibility was to build a website for a client using HTML, CSS, Bootstrap and JavaScript. I also worked on the backend using Node.js. Please refer to the details page for complete technical information.",
    short_description_ja:
      "私の責任は、HTML、CSS、Bootstrap、JavaScriptを使用してクライアントのウェブサイトを構築することでした。また、Node.jsを使用してバックエンドの開発にも取り組みました。完全な技術的詳細については、詳細ページをご覧ください。",
    description_en: `
            <p>
              BroTech is a startup technology company based in Chittagong, Bangladesh. I was responsible for developing websites and web applications on a contract basis, tailored to meet individual client requirements.
            </p>
            <h6>Framework, Tools & Technologies</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Angular 
              </li>
              <li>
                HTML
              </li>
              <li>
                CSS
              </li>
              <li>
                Bootstrap
              </li>
              <li>
                Firebase
              </li>
            </ul>
            `,
    description_ja: `
            <p>
              BroTechは、バングラデシュ・チッタゴンに拠点を置くスタートアップのテクノロジー企業です。私は契約ベースで、クライアントの要望に応じたWebサイトおよびWebアプリケーションの開発を担当していました。
            </p>
            <h6>使用フレームワーク・ツール・技術</h6>
            <ul>
              <li>
                Java Spring Boot
              </li>
              <li>
                Angular 
              </li>
              <li>
                HTML
              </li>
              <li>
                CSS
              </li>
              <li>
                Bootstrap
              </li>
              <li>
                Firebase
              </li>
            </ul>
            `,
    img_url: "",
  },
];
