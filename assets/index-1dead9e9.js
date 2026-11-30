import{d as q,m as S,a as Q,c as Z}from"./pinia-ce1007a4.js";import{L as l,M as e,X as h,aX as o,J as _,ay as r,ak as j,Y as d,bk as u,F as f,aH as y,bp as A,W as K,aC as D,az as C,aJ as g,I as k,am as P,d as X,H as ee}from"./@vue-d105c53f.js";import{c as te}from"./vue-i18n-3e950c1d.js";import{V as $,a as B,b as J,c as V,d as ie,e as se,f as oe,g as ae,h as ne,i as E,j as G,k as re,l as le,m as ce}from"./vuetify-0325227e.js";/* empty css             */import{c as de,a as pe}from"./vue-router-dd0b3a96.js";import{A as he}from"./@duskmoon-ea0cd7fd.js";import{V as me}from"./vue3-pdf-app-abd39b1c.js";import"./@intlify-928cb664.js";import"./vue-8fe18027.js";(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))m(a);new MutationObserver(a=>{for(const c of a)if(c.type==="childList")for(const s of c.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&m(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const c={};return a.integrity&&(c.integrity=a.integrity),a.referrerPolicy&&(c.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?c.credentials="include":a.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function m(a){if(a.ep)return;a.ep=!0;const c=n(a);fetch(a.href,c)}})();const ue=[{name:"Java",percentage:90},{name:"Golang",percentage:90},{name:"Springboot",percentage:85},{name:"VueJs 3",percentage:70},{name:"Vuetify 3",percentage:80},{name:"Mysql",percentage:70},{name:"Github",percentage:90},{name:"Github Action",percentage:85},{name:"Redis",percentage:80},{name:"Postgres",percentage:70},{name:"Docker",percentage:65}],_e=[{id:1,degree:"BSc in CSE",institute:"International Islamic University Chittagong",start_time:"Mar 2016",end_time:"Mar 2021",description_en:"I completed my 4-year Bachelor's degree in Computer Science and Engineering at the International Islamic University Chittagong. During my time there, I actively participated in programming contests and hackathons. I also collaborated on various team projects and gained valuable experience in team leadership. Throughout my studies, I developed several web applications, which allowed me to gather practical, hands-on experience in web development.",description_ja:"私はチッタゴンの国際イスラーム大学でコンピュータサイエンスおよび工学の4年間の学士号を取得しました。大学生活の中で、プログラミングコンテストやハッカソンに積極的に参加しました。また、チームでのプロジェクトにも取り組み、チームリーダーとしての経験も積みました。多くのウェブアプリケーションを開発し、ウェブ開発における実践的な経験を積むことができました。"},{id:2,degree:"Higher Secondary Certificate (HSC)",institute:"Notre Dame College, Dhaka",start_time:null,end_time:"2015",description_en:"I completed my Higher Secondary Certificate in Science from Notre Dame College, the top-ranked college in Bangladesh. During my time there, I experienced significant academic growth and had the opportunity to build connections with many talented individuals from across the country. These connections have since expanded globally, with many now leading industries around the world. Additionally, I actively participated in various co-curricular activities, including photography, sports, Olympiads, and more.",description_ja:"私はバングラデシュで最も評価の高い大学であるノートルダム・カレッジで理科の高等学校卒業証書を取得しました。そこでの学びを通じて、私は大きな学問的成長を遂げ、全国各地から集まった才能ある多くの人々と交流を深めました。これらのつながりは現在、世界中に広がり、多くがさまざまな業界でリーダーとして活躍しています。また、写真、スポーツ、オリンピアードなど、さまざまな課外活動にも積極的に参加しました。"},{id:3,degree:"Secondary School Certificate (SSC)",institute:"St. Placid's High School, Chittagong",start_time:null,end_time:"2013",description_en:"I obtained my Secondary School Certificate in Science from St. Placid's High School, a renowned institution in Chittagong. In addition to my academic achievements, I actively participated in various sports competitions, including soccer, volleyball, table tennis, and basketball. I was also involved in several co-curricular activities, such as Scouts, the Red Cross, Science Olympiads, and many others.",description_ja:"私はチッタゴンの名門校であるセント・プラシッド高校で、理科の中等学校卒業証書を取得しました。学業の成果に加えて、サッカー、バレーボール、卓球、バスケットボールなど、さまざまなスポーツ競技に積極的に参加しました。また、スカウト活動や赤十字など、数多くの課外活動にも参加しました。"}],ge=[{id:1,title:"Complete Vue Developer Bootcamp",institute_name:"ZTM Academy (Udemy)",url:"https://www.udemy.com/certificate/UC-fb340153-d620-4bff-9f15-516e15b98583/",start_time:"Mar 2023",end_time:"Jul 2023",description_en:"This certification course from Udemy helped me to learn the basics of VueJs 3, a progressive javascript framework.",description_ja:"Udemyのこの認定コースは、プログレッシブJavaScriptフレームワークであるVueJs 3の基礎を学ぶのに役立ちました。"},{id:2,title:"BJET Advanced Course",institute_name:"University of Miyazaki, Japan",url:"https://www.jica.go.jp/bangladesh/bangland/b-jet.html",start_time:"Oct 2022",end_time:"Dec 2022",description_en:"The BJET Advanced Course, conducted by the University of Miyazaki, is a continuation of the fully funded BJET Basic Course held in Japan. This program provides participants with hands-on experience through internships at Japanese companies, while simultaneously offering in-depth training in the Japanese language and work culture at University of Miyazaki.",description_ja:"宮崎大学が提供するBJETアドバンスコースは、日本で実施される全額支援のBJETベーシックコースを基礎として構成されています。このプログラムでは、日本企業でのインターンシップを通じて実践的な経験を積むと同時に、宮崎大学で日本語と日本のビジネス文化に関する包括的なトレーニングを受けることができます。"},{id:3,title:"BJET Basic Course",institute_name:"BJET Center (Online Class)",url:"https://www.jica.go.jp/bangladesh/bangland/b-jet.html",start_time:"Apr 2022",end_time:"Sept 2022",description_en:"BJET (Bangladesh-Japan ICT Engineers’ Training Program) is a skills development initiative designed to prepare Bangladeshi ICT professionals for careers in Japan’s tech industry. The program offers training in Japanese language, business culture, and IT skills.",description_ja:"BJET（バングラデシュ・日本ICTエンジニア研修プログラム）は、バングラデシュのICT専門家が日本のテクノロジー業界で活躍できるよう育成することを目的としたスキル開発プログラムです。このプログラムでは、日本語、ビジネス文化、ITスキルの研修を提供しています。"},{id:4,title:"Java From Basic to Professional",institute_name:"PONDIT",url:"https://pondit.com/",start_time:"May 2020",end_time:"Dec 2020",description_en:"Pondit is a Bangladesh-based online training platform dedicated to equipping learners with in-demand ICT and professional skills. Various courses are led by experienced mentors from leading software companies in Bangladesh, ensuring practical, industry-relevant training. Beyond courses, Pondit offers internships, industrial attachments, and workshops, fostering career readiness and bridging the gap between education and employment.",description_ja:"Ponditは、バングラデシュを拠点とするオンライントレーニングプラットフォームで、学習者に需要の高いICTスキルと専門スキルを身につけさせることに特化しています。バングラデシュの大手ソフトウェア企業出身の経験豊富なメンターが指導する様々なコースを通じて、実践的で業界に即したトレーニングを提供しています。コース以外にも、Ponditはインターンシップ、実務研修、ワークショップなどを提供し、キャリア準備を促進し、教育と就職のギャップを埋める支援を行っています。"},{id:5,title:"Ultimate Java Development & Certification Course",institute_name:"EDUONIX ",url:"https://www.eduonix.com/certificate/1d146674ae",start_time:"May 2020",end_time:"Jul 2020",description_en:"Eduonix Learning Solutions is an e-learning platform, offering a wide range of online courses in technology, design, business, and personal development.",description_ja:"Eduonix Learning Solutions は、テクノロジー、デザイン、ビジネス、自己啓発の幅広いオンライン コースを提供する e ラーニング プラットフォームです。"}],fe=[{id:1,title:"Banglalink Code for a cause 2.0 Hackathon",location:"Banglalink Headquarter, Dhaka, Bangladesh",url:"https://www.linkedin.com/posts/ishmam-abir_sdgabrhackathon-codeabrforabraabrcauseabr2-activity-6642770546260054016-zpB3/",achieve_time:"January 2020",description_en:"It was a national-level tech hackathon competition among students from across the country, and I secured fourth place.",description_ja:"これは全国の学生を対象とした技術系ハッカソンコンテストで、私は第4位を獲得しました。"},{id:2,title:"IIUC Tech fest 2020",location:"International Islamic University, Chittagong,, Bangladesh",url:"https://www.linkedin.com/posts/ishmam-abir_techfest-contest-activity-6632335551154479104-ML17/",achieve_time:"March 2020",description_en:"At the IIUC Tech Fest 2020, I achieved notable success by securing the championship in the App Development Contest and earning the runner-up position in the Idea Generation Competition. These accomplishments reflect my strong technical skills and creative problem-solving abilities.",description_ja:"IIUCテックフェスト2020では、アプリ開発コンテストで優勝し、アイデア創出コンペティションで準優勝を獲得するという顕著な成果を収めました。これらの実績は、私の高度な技術力と創造的な問題解決能力を示しています。"}],be=[{title:"GitHub",icon:"github",url:"https://github.com/IshmamAbir"},{title:"Mail",icon:"mail",url:"mailto:ishmam.cse@gmail.com"},{title:"LinkedIn",icon:"linkedin",url:"https://www.linkedin.com/in/ishmam-abir/",primaryContact:!0},{title:"Youtube",icon:"youtube",url:"https://www.youtube.com/@ishmam_abir"},{title:"Dev.to",icon:"pocket",url:"https://dev.to/ishmam_abir"},{title:"Instagram",icon:"instagram",url:"https://www.instagram.com/ishmam.abir"}],R={first_name_en:"Ishmam",middle_name_en:"Abir",last_name_en:"Chowdhury",first_name_ja:"イシュマム",middle_name_ja:"アビル",last_name_ja:"チョウドリ",designation_en:"Software Development Engineer",email:"ishmam.cse@gmail.com",designation_ja:"ソフトウェア開発エンジニア",background_image:"files/bg-cover.jpg",center_image:"files/ishmam.jpeg",sidebar_image:"files/ishmam_sidebar.jpg",bottom_image:"files/contact/bottom_image.jpg",cv:"files/cv/ishmam_cv.pdf",banner_designation:{en:["Software Engineer","Web Developer","Open Source Contributor","Photographer ","Videographer"],ja:["ソフトウェアエンジニア","ウェブ開発者","オープンソース貢献者","写真家","ビデオグラファー"]},banner_introduction_en:"Backend-focused Software Engineer with 5 years of experience specializing in Golang, Clean Architecture, and legacy system modernization. Currently driving Digital Transformation (DX) in Japan's manufacturing sector by unifying complex legacy architectures into scalable, high-performance Go ecosystems. Proven track record of accelerating development workflows through agentic AI, improving productivity by automating repetitive tasks by ~30%, and optimizing systems for enterprise users.",banner_introduction_ja:`ソフトウェア開発エンジニアとして約5年の経験を持ち、特にGolangを用いたクリーンアーキテクチャやレガシーシステムのモダナイゼーションに強みを持っています。現職の株式会社興電舎では、日本の製造業におけるDX（デジタルトランスフォーメーション）を推進するWebアプリケーションの、要件定義から運用保守までの一貫したフルサイクル開発を担当しております。複雑なレガシーシステムをスケーラブルなGolang基盤へと刷新し、エンタープライズユーザー向けにシステムの最適化を行いました。
        エージェントAIを導入して定型コーディング業務の~30%を自動化するなど、最新技術を用いたDX推進とチームの生産性向上に貢献してきました。さらに、プライベートと業務の両方において生成AIや自律型エージェントワークフローを積極的に活用し、自身の開発タスクにおいても~25%の生産性向上を実現するなど、継続的な自己研鑽と業務効率化に努めています。
        これまでの経験で培った技術力と問題解決能力を活かし、貴社の事業発展に貢献できると確信しております。`},ye=[{id:6,name:"Go Service Level Transaction",url:"https://github.com/IshmamAbir/Go-Service_Level_Transaction",img_url:"files/projects/github+golang.png",project_type:"OPEN_SOURCE",my_role_en:"",my_role_ja:"",description_en:"This project presents a comprehensive approach to managing transactions in the business logic layer of a Go application, ensuring data consistency and integrity during complex operations involving multiple database tables.",description_ja:"このプロジェクトでは、Go アプリケーションのビジネス ロジック層でトランザクションを管理し、複数のデータベース テーブルが関係する複雑な操作中にデータの一貫性と整合性を確保するための包括的なアプローチを紹介します。",technology_used:["Golang","Postgres","Gorm","Gorilla/Mux"]},{id:5,name:"Clean Architecture Go",url:"https://github.com/IshmamAbir/Clean-Architecture-Go-Postgres",img_url:"files/projects/github+golang.png",project_type:"OPEN_SOURCE",my_role_en:"",my_role_ja:"",description_en:"This project showcases a backend architecture built with Golang without relying on any external frameworks. It implements Clean Architecture principles to ensure maintainability and scalability. Key features include API routing, API documentation powered by go-swagger, ORM integration with Gorm, and PostgreSQL for data storage. This setup can serve as an ideal template for backend development in Golang, providing a robust, framework-free solution for scalable web applications.",description_ja:"このプロジェクトは、外部フレームワークを使用せずに構築されたGolangのバックエンドアーキテクチャを示しています。クリーンアーキテクチャの原則を適用し、メンテナンス性とスケーラビリティを確保しています。主な特徴として、APIルーティング、go-swaggerによるAPIドキュメンテーション、Gormを用いたORM統合、およびPostgreSQLによるデータストレージを実装しています。このセットアップは、Golangを使用したバックエンド開発に最適なテンプレートとなり、スケーラブルなウェブアプリケーションの構築に貢献します。",technology_used:["Golang","Postgres","Go-Swagger","Gorm","Gorilla/Mux","Docker","Vue.js","Vuetify"]},{id:8,name:"gRPC Banking System",url:"https://github.com/IshmamAbir/go-advance",img_url:"files/projects/github+golang.png",project_type:"OPEN_SOURCE",my_role_en:"",my_role_ja:"",description_en:"Engineered a banking system backend using gRPC and Protocol Buffers for type-safe API contracts, utilizing sqlc for high-performance DB operations. Integrated gRPC-Gateway for simultaneous RESTful API support and implemented robust PASETO token-based authentication. Designed an asynchronous task processing pipeline using Redis and Asynq for background jobs, ensuring graceful shutdown via errgroup.",description_ja:"GolangとgRPCを使用して構築された銀行システムのバックエンド。Protocol BuffersでAPI定義を行い、DB操作には高性能なsqlcを採用。gRPC-Gatewayを統合してRESTful APIにも同時対応し、PASETOによる堅牢なトークン認証を実装。RedisとAsynqを用いた非同期タスク処理（バックグラウンドワーカー）を構築し、errgroupを利用したグレースフルシャットダウンを実現。",technology_used:["Golang","gRPC","Protocol Buffers","PostgreSQL","Redis","Asynq","sqlc","Docker"]},{id:4,name:"Matrix Platform Limited",url:"https://matrixapparels.com/",img_url:"files/projects/matrix_apparels.png",project_type:"freelance_work",my_role_en:"Planning, Requirement Analysis, Designing, Frontend Design, Deployment, Maintenance.",my_role_ja:"計画、要件分析、設計、フロントエンドデザイン、展開、保守。",description_en:"Matrix Apparels Limited is an export-oriented knit & woven garments factory located in Dhaka. Their portfolio website was constructed using the design they provided. I am responsible for the entire project, from start to deployment.",description_ja:"Matrix Apparels Limitedはダッカに位置する輸出志向のニットおよび織物衣料品工場です。彼らのポートフォリオウェブサイトは、提供されたデザインを使用して構築されました。私はこのプロジェクトの開始から展開まで、すべての責任を負っています。",technology_used:["HTML","CSS","JavaScript","Bootstrap","Web Hosting","Github Pages"]},{id:3,name:"Décor Supplier UK",url:"https://decorsupplier.co.uk/",img_url:"files/projects/decor_supplier.jpeg",project_type:"freelance_work",my_role_en:"Planning, Meeting with the client, Requirement Analysis, Designing, Frontend Design & Modification.",my_role_ja:"計画、クライアントとのミーティング、要件分析、設計、フロントエンドデザインおよび修正。",description_en:"Décor Supplier UK is an online e-commerce store in the United Kingdom that sells home decorator items. It was created with DotNet, Angular, and Firebase.  My responsibility was to create the user interface and build the frontend according to the client's requirements.",description_ja:"Décor Supplier UKは、イギリスに拠点を置くオンラインのホームデコレーターアイテムを販売するeコマースストアです。このサイトはDotNet、Angular、Firebaseを使用して作成されました。私の責任は、クライアントの要件に従ってユーザーインターフェースを作成し、フロントエンドを構築することでした。",technology_used:["Angular","Firebase","DotNet","Firebase","Bootstrap"]},{id:7,name:"Weather Web App",url:"https://weather-webapp-kodensya.netlify.app/#/",img_url:"files/projects/weather-webapp.jpeg",project_type:"personal",my_role_en:"Requirement Analysis, Template Designing, Frontend Development,API Integration, Testing, Deployment.",my_role_ja:"要件分析、テンプレートデザイン、フロントエンド開発、API統合、テスト、展開。",description_en:"This project was the Technical Test for Kodensya.During the interview process, I was asked to build a weather web app using VueJs 3, OpenWeather API to get weather data and show it on the UI. I was responsible for the entire project, from start to deployment.",description_ja:"このプロジェクトは、Kodensyaの技術テストでした。面接の過程で、VueJs 3を使って天気のウェブアプリを作成し、OpenWeather APIを使って天気データを取得し、UIに表示するように指示されました。私はプロジェクトの開始から展開まで、全ての工程を担当しました。",technology_used:["VueJs 3","OpenWeather API","Netlify","Bootstrap"]},{id:2,name:"Spring Security Authentication App",url:"https://github.com/IshmamAbir/Authentication-App-Spring-Security",img_url:null,project_type:"personal",my_role_en:"Planning, Requirement Analysis, Designing, Backend Development, Frontend Designing, Testing",my_role_ja:"計画、要件分析、設計、バックエンド開発、フロントエンドデザイン、テスト",description_en:"This is the implementation of role-based authentication and authorization (RBAC) project built with Spring security.  Users can view and modify their personal information by registering and logging in.  The administrator can access all user data by logging in.  I perform the entire implementation by myself.  This project implements CRUD functionality, relational mapping, and spring security authentication.",description_ja:"これは、Spring Securityを使用して構築されたロールベースの認証と認可（RBAC）プロジェクトの実装です。ユーザーは登録してログインすることで、個人情報の表示と変更ができます。管理者はログインすることで、すべてのユーザーデータにアクセスできます。このプロジェクトの実装はすべて自分で行いました。このプロジェクトはCRUD機能、リレーショナルマッピング、Spring Security認証を実装しています。",technology_used:["Java"," Spring Boot","Spring Security","Thymeleaf","MySQL Database","HTML","CSS","Bootstrap"]},{id:1,name:"COVID-19 Tracker",url:"https://covid19-tracker-31b45.web.app",img_url:"files/projects/covid_tracker.png",project_type:"personal",my_role_en:"Planning, Requirement Analysis, Designing, Frontend Design, Deployment, Maintenance.",my_role_ja:"計画、要件分析、設計、フロントエンドデザイン、展開、保守",description_en:"A basic single page application (SPA) that allows users to pick any country and see the country's overall covid report.",description_ja:"",technology_used:["Angular 9","Firebase","HTML","CSS","Bootstrap","Web API"]}],ve=[{id:1,position:"Software Development Engineer",company_name:"Kodensya Co. Ltd (株式会社興電舎)",company_website:"https://kodensya.co.jp/",start_time:"Jan 2023",end_time:null,company_location_en:"Nobeoka, Miyazaki, Japan",company_location_ja:"宮崎県宮崎市",short_description_en:"I am currently working as a Software Development Engineer at Kodensya Co Ltd (株式会社興電舎). My main responsibilities include: Designing, coding, testing, and debugging company's core web applications. See details page for the complete technical details.",short_description_ja:"株式会社興電舎でソフトウェア開発エンジニアとして働いています。主な業務は、会社のコアとなるWebアプリケーションの設計、コーディング、テスト、デバッグです。技術的な詳細については、詳細ページをご覧ください。",description_en:`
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
            `,description_ja:`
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
            `,img_url:""},{id:2,position:"Associate Software Engineer-L2",company_name:"Brain Station 23 PLC",company_website:"https://brainstation-23.com/",start_time:"Jan 2022",end_time:"Aug 2022",company_location_en:"Dhaka, Bangladesh",company_location_ja:"ダッカ、 バングラデシュ",short_description_en:"I got promoted to the Level 2 Associate Software Engineer at Brain Station 23. See details page for the complete technical details.",short_description_ja:"私は Brain Station 23 でレベル 2 アソシエイト ソフトウェア エンジニアに昇進しました。完全な技術的詳細については、詳細ページをご覧ください。",description_en:`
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
            `,description_ja:`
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
            `,img_url:"files/company/Brain-Station-23.jpg"},{id:3,position:"Associate Software Engineer-L1",company_name:"Brain Station 23 PLC",company_website:"https://brainstation-23.com/",start_time:"Sept 2021",end_time:"Dec 2021",company_location_en:"Dhaka, Bangladesh",company_location_ja:"ダッカ、 バングラデシュ",short_description_en:"I began my professional career as a full-time Associate Software Engineer at Brain Station 23 in 2021. It was a hybrid workplace, where I worked both remotely and onsite. Please refer to the details page for complete technical information.",short_description_ja:"私は2021年にBrain Station 23でフルタイムのアソシエイトソフトウェアエンジニアとしてキャリアをスタートしました。そこはハイブリッドな職場で、リモートワークとオフサイトワークの両方を行いました。完全な技術的詳細については、詳細ページをご覧ください。",description_en:`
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
            `,description_ja:`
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
            `,img_url:"files/company/Brain-Station-23.jpg"},{id:4,position:"Freelance Web Developer (Contract based)",company_name:"BroTech IT Ltd.",company_website:"https://www.linkedin.com/company/brotech-it/",start_time:"Apr 2020",end_time:"Jan 2021",company_location_en:"Chittagong, Bangladesh",company_location_ja:"チッタゴン、 バングラデシュ",short_description_en:"My responsibility was to build a website for a client using HTML, CSS, Bootstrap and JavaScript. I also worked on the backend using Node.js. Please refer to the details page for complete technical information.",short_description_ja:"私の責任は、HTML、CSS、Bootstrap、JavaScriptを使用してクライアントのウェブサイトを構築することでした。また、Node.jsを使用してバックエンドの開発にも取り組みました。完全な技術的詳細については、詳細ページをご覧ください。",description_en:`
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
            `,description_ja:`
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
            `,img_url:""}],we={continuing:"Continuing",open_fullscreen:"Open Fullscreen",close_fullscreen:"Close Fullscreen",close:"Close",cv_show:"Show CV",print:"Print"},je={language:"Language",home:"Home",education:"Education",contact:"Contacts",experience:"Experience",projects:"Projects",skill:"Skills & Achievements",find_me_in:"Find Me In",blog:"Articles",mobile_top_text:"You are free to know about me. Check everything that you need to know and also feel free to ask questions ! Adios!"},ke={education_header:"Educational Qualification"},$e={skill_header:"Skills",technical_skills:"Technical Skills",achievements:"Achievements",certifications:"Certifications"},Ae={experience_header:"Work Experience"},Ie={contact_header:"Contact With Me",email:"E-mail",subject:"Subject",your_message:"Your Message",send_message:"Send Message",phone_number:"Phone Number",your_name:"Your Name",find_me_in:"Find Me In"},Se={project_header:"My Projects",project_url:"Project Url"},Pe={open_source:"Open Source Project",professional:"Professional Project",personal:"Personal Project",academic:"Academic Project",freelance_work:"Freelance Work"},Te={blog_header:"Blog Articles",min_read:"min read"},De={i_am:"I am a"},Ce={common:we,header:je,education:ke,skill:$e,experience:Ae,contact:Ie,project:Se,project_type:Pe,blog:Te,slider:De},Me={continuing:"継続中",open_fullscreen:"全画面表示",close_fullscreen:"全画面非表示",close:"閉じる",cv_show:"履歴書を表示",print:"印刷する"},xe={language:"言語",home:"ホーム",education:"学歴",contact:"お問い合わせ",experience:"実務経験",projects:"プロジェクト",skill:"スキル & 実績",find_me_in:"検索先",blog:"記事",mobile_top_text:"プロフィールをご覧いただき、誠にありがとうございます。これまでの実績や経歴をまとめております。ご不明な点やご相談がございましたら、お気軽にお問い合わせください。"},Le={education_header:"学歴"},Be={skill_header:"スキル",technical_skills:"技術スキル",achievements:"実績",certifications:"認証"},Ve={experience_header:"実務経験"},Ee={contact_header:"お問い合わせ",email:"メール",subject:"件名",your_message:"メッセージ",send_message:"メッセージを送信",phone_number:"電話番号",your_name:"お名前",find_me_in:"検索先"},Ge={project_header:"プロジェクト一覧",project_url:"プロジェクト Url"},Je={open_source:"オープンソース",professional:"プロフェッショナル",personal:"個人",academic:"学術",freelance_work:"フリーランス"},Re={blog_header:"ブログ記事一覧",min_read:"分で読む"},Ue={i_am:"私は"},Fe={common:Me,header:xe,education:Le,skill:Be,experience:Ve,contact:Ee,project:Ge,project_type:Je,blog:Re,slider:Ue},M=te({locale:navigator.languages[0].split("-")[0]==="ja"?"ja":"en",fallbackLocale:"ja",messages:{en:Ce,ja:Fe}});class x{getLocalizedProperty(i){const n=this[i];return n&&typeof n=="object"?n[M.global.locale]||n.en:n}}class T extends x{constructor(i){super(i),this.startTime=i.start_time,this.endTime=i.end_time||i.achieve_time}get dateRange(){return this.startTime&&this.endTime?`${this.startTime} - ${this.endTime}`:this.startTime&&!this.endTime?`${this.startTime} - ${M.global.t("common.continuing")}`:this.endTime||"N/A"}}class Ne extends T{constructor(i){super(i),this.id=i.id,this.title=i.title,this.location=i.location,this.url=i.url,this.achieveTime=i.achieve_time,this.description={en:i.description_en,ja:i.description_ja}}}class ze extends T{constructor(i){super(i),this.id=i.id,this.title=i.title,this.instituteName=i.institute_name,this.url=i.url,this.startTime=i.start_time,this.endTime=i.end_time,this.description={en:i.description_en,ja:i.description_ja}}}class We extends T{constructor(i){super(i),this.id=i.id,this.degree=i.degree,this.institute=i.institute,this.location=i.location,this.startTime=i.start_time,this.endTime=i.end_time,this.description={en:i.description_en,ja:i.description_ja}}}class U extends T{constructor(i){super(i),this.id=i.id,this.position=i.position,this.companyName=i.company_name,this.companyWebsite=i.company_website,this.imageUrl=i.img_url||"",this.startTime=i.start_time,this.endTime=i.end_time,this.shortDescription={en:i.short_description_en,ja:i.short_description_ja},this.description={en:i.description_en,ja:i.description_ja},this.companyLocation={en:i.company_location_en,ja:i.company_location_ja}}}class F extends x{constructor(i){super(i),this.id=i.id,this.name=i.name,this.url=i.url,this.imgUrl=i.img_url,this.projectType=i.project_type,this.technologyUsed=i.technology_used,this.myRole={en:i.my_role_en,ja:i.my_role_ja},this.description={en:i.description_en,ja:i.description_ja}}}class Oe extends x{constructor(i){super(i),this.id=i.id,this.email=i.email,this.backgroundImage=i.background_image,this.centerImage=i.center_image,this.sidebarImage=i.sidebar_image,this.bottomImage=i.bottom_image,this.cv=i.cv,this.fullName={en:(i.first_name_en+(i.middle_name_en?" "+i.middle_name_en+" ":" ")+i.last_name_en).toUpperCase(),ja:i.last_name_ja+"　"+i.first_name_ja+(i.middle_name_ja?"　"+i.middle_name_ja:"")},this.designation={en:i.designation_en,ja:i.designation_ja},this.bannerIntroduction={en:i.banner_introduction_en,ja:i.banner_introduction_ja}}}const v={async getBlogArticles(t){const i=new URLSearchParams({username:t,order:"created_at desc"}),n=await fetch(`https://dev.to/api/articles?${i}`);if(!n.ok)throw new Error(`Failed to fetch articles (${n.status})`);return n.json()},async getUserInfo(){return new Oe(R)},async getSocialMediaItems(){return be},async getTechnicalSkills(){return ue},async getCertifications(){return ge.map(t=>new ze(t))},async getAchievements(){return fe.map(t=>new Ne(t))},async getEducationList(){return _e.map(t=>new We(t))},async getJobExperiences(){return ve.map(t=>new U(t))},async getProjects(){return ye.map(t=>new F(t))}},I=q("user",{state:()=>({user:null}),actions:{async fetchUserInfo(){if(!this.user)try{const t=await v.getUserInfo();this.user=t}catch(t){console.error("Failed to fetch user:",t)}}}}),b=(t,i)=>{const n=t.__vccOpts||t;for(const[m,a]of i)n[m]=a;return n},He={name:"AppFooter",data(){return{primaryContactUrl:null}},computed:{...S(I,["user"])},async created(){let i=(await v.getSocialMediaItems()).find(n=>n.primaryContact);this.primaryContactUrl=i.url}},Ye={class:"rn-footer-area rn-section-gap section-separator page-wrapper-two"},qe={class:"container"},Qe={class:"row"},Ze={class:"col-lg-12"},Ke={class:"footer-area text-center"},Xe={key:0,class:"description mt--30 text-center"},et=["href"];function tt(t,i,n,m,a,c){return r(),l("div",Ye,[e("div",qe,[e("div",Qe,[e("div",Ze,[e("div",Ke,[t.user?(r(),l("p",Xe,[h(" © "+o(new Date().getFullYear())+". All rights reserved by ",1),t.user.getLocalizedProperty("fullName")?(r(),l("a",{key:0,target:"_blank",href:a.primaryContactUrl},o(t.user.getLocalizedProperty("fullName"))+". ",9,et)):_("",!0)])):_("",!0)])])])])])}const it=b(He,[["render",tt]]),st="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEYAAABGCAYAAABxLuKEAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3ZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo3NzlkN2ViMy04ZjZkLTFlNDEtODIxMC1mMDU4N2U2OWE0ZjYiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6OEM4MkE3M0RFQzJFMTFFQjk0NjFCNEU2OTA1OTQ5NjciIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6OEM4MkE3M0NFQzJFMTFFQjk0NjFCNEU2OTA1OTQ5NjciIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MGRiMTRiNTUtZWZmZi0zMDQzLTkzM2QtZmIxMDA2YTM5NGFiIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjc3OWQ3ZWIzLThmNmQtMWU0MS04MjEwLWYwNTg3ZTY5YTRmNiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PhA9gjEAAAegSURBVHja7JxrbFNlGMffc2m7S8tubHQbg23CBCGQkIEE8QsfNNHEaJAAEhNjNMQ4SPjgFy4aLvpFgomQ+EFj1KiIYjQkfjAkfhENAiFKQGRcVjbmbtCtWzfW9vQcn2d737Onh461Xbu1PT7Jk/WctjvP/9fnvZ7zvtLeg0fYDJqLu5O7A1wBl7mj6dyj4BHwMPcQ97Tawb274p5XMwwCRbvBi7grCXxHQFI5RGoIa4R7kB9nxDIFphi8hP+V0gzaw70KfBg8wP9mLRiJB1zOi8kD9sjC6vrSEvcqh6rWq4rcIMtyvSSxUiZJxdI4RGagSMMYNgw2oOu6T4vqbRFN8w0Eghdv3u7yWa7n5o5FzQ8+NP4vsgdMEf8FHwCydPGCleUl7s2qqjwhSZI3AbrFY6AkViXLShN8jxW4HMxTXMjmV8/t0bToGX8geOLq9fa/yNfwul7+o/TyojarYPD7lTxTTPNWlpXX13lfcTnVzQCjNG0pKUnzHA5147y5pRurKkoGQmHthK+j+7Puvn4/ATSfZ04fuDYbYNz8VxKtCauuKq9oWODd5XSomzLdvCFwyKTtSxbVbW9cWH2yrb37SFev/x5/28Prtx4OKWmTU6xLsNjU0O+vXbXkzabG2p9mAorV4Jov4rUhhhaLtmoeq5RpMApP1VJSoTY8+fjyLwtczp3wK5axWTK8NsSwA2NZVF/TSN4q5TErmQKDxa4OvFCcaF7RtKWupvKUIsurWZYYxgKV9CmMjZwu5LGr6QYjoJitzrrmx/a7iwv2T9Y0z7I5MDaI8YCl5UoYjpxE8XGIE+tXL/sQyvUWluUGMW7GWCmwRIvVVGCw0qqlWbF+zbKPoG/xNMsRw1gxZkvm1E5VIU8FBvsoBSRTjqqKsoHlmGHMGDs5VcC1pQTGTVsfKK/vAv2nWI4axo4aLK2VO1kwKu+8ma0P9hVYjhtqaF7ZtJV20vcd+kBNBkyleA/7KVDD72F5Yu6igt2oieiflyiYYjr2qfFWHMjSJjnlxAFNh6heyBp3ImAqSTe/BTpMa1ieGWhqXrtq6Vvk1FyA81AwHpEdOEJ2OR0vszw1l8uxDTWSJtzzMDDig6xxgbclnVMG2WbQiSkEjTuodpo1sqVuGZtjrSib43E6HVtZnhtqRK0iiTiDB8DMES8WN9S+luKURM4lDmh9PR4Dmfw1a2aXU32B2cRA6/O0NYfiJFMwHjF2WLqobjlOIdoFDGpFzWRs6KFgzLJVXup5idnMLJqLKZgiMqbYYDcwFs1F2DrJvDYeA9TUWLt4NqcnZ7E4lYH2JlLfumQ6rTDHXbSS2dRA+wo6LSHTcZDDoT5qVzCgvYl2cWLAKIq8wK5gQPtCKxhzPkKW5Gq7grFoVxGMMlEJsQq7ggHt5TED8JiuvyQVMvuSKaIJFANGIh0923GJ1S7L7H+LX+ew8efdxszIwJNJuWIW7XoMGGYY922bIoYxYgUTnXiP3bMvF+Ynh1EEYz51pBt6l13BWLRrCCZsYorq7XYFA9pvk8NwDJhIRLtmVzCgvdUKZlQcDQZHLtkVjEX7KIIJiZap9VZnq2EY/fareI1+1C6qG2QiOnhmU6Vp0V/sBsaieQTXFwgwZufGPzD0td3AWDQPMzJOMh81v3qj4zKkVo+NilEPap7oAI8/F0yXwgTFh0Nh7Qe7gAGtP5LDIBQjnbHYu42D4sX1ts5PWJoWK2R7woDWj+MxkC1la2yh1L3+waFwOHI836mgRtQqkofWtdZpB3O8cKu9+yiUv0Aej6bvo0aqna52s4IZEj1hXNERCke+yNu6JRT5iqxaCTPLYox4E1V94sXZi/8ci+r6+bwbF+n6hbMXr75PTt21ro2MB2aY0uvp6z+Yb2BAE32UfhigBK2fmWxqs48ME66N3A+9ly9QUAtqIt2UuH22ycDgHE2vODj357XPwxHtZM63QqABtZBTvZAtWjJgRJtutkq/X/h7D4wpTufweOg0aiCnArTfkgwYxrPGnJY4c/5KixbNvUEmxoyx02kFWiJSAYO9305GJrPOnLvyBtD/OYcy5WeMmZYorsmYDpix1g38DhvfTkBkzk4orydyoE75FmMlpyJcy5Qr/BO94YYVVAfNHCivbweHR99h01jCm8lEwdggxn2WTOlINN5k7kQKOOa9pwuXWr+503X3OewwZVPnDWPC2Cx1SkcyP2Kyt2hFsRoQJ274/r356x+Xt42Gwji2GpjFeZUAxHAMY8GYyFsDHEpSG2Skcu/a4DV6FyN3MXH40NrW+SyU6+9nGkoErgnXfgZioINCncfYm8oUynRW6g/xYmVuYdDV478LvttbWXa4vs77qsupbsrUegTMzlBY+87X0f0pGQyaE04cyKxsYSDqnS7eUUJATjEyBz8MLw/zTS+2qqqybroPVgOMXmh+f/MHgsctm17QCraPpeHhhHTtBoKBjLA426RwAWMiyDYpDaoi1/NtUsoAGD6ujw8taSB+xEDQBhvWdf22FtV9EU1ri7NNihVIP/+BsmqbFFH3DHKPu7EOF+ZL4/VyYmMdawahp7IV01StYk5vxUSFBMhgdLLNuxSeWQab2LxLZzOweddk9p8AAwBVqtNS/rSJwQAAAABJRU5ErkJggg==";const ot={name:"AppHeader",data(){return{isMobileMenuOpen:!1,menuItems:[{id:"home",label:"home",icon:"home"},{id:"educations",label:"education",icon:"book-open"},{id:"experience",label:"experience",icon:"briefcase"},{id:"skills",label:"skill",icon:"award"},{id:"project",label:"projects",icon:"code"},{id:"blog",label:"blog",icon:"edit"},{id:"contacts",label:"contact",icon:"message-circle"}],socialList:[]}},computed:{...S(I,["user"])},watch:{isMobileMenuOpen(t){t?document.documentElement.style.overflow="hidden":document.documentElement.style.overflow=""}},async created(){try{const t=await v.getSocialMediaItems();t&&(this.socialList=t)}catch(t){console.error("Failed to fetch social media items:",t)}}},N=t=>(D("data-v-396b7a88"),t=t(),C(),t),at={key:0,class:"d-none d-lg-block header-style-2"},nt={class:"rn-header-area d-flex align-items-start flex-column left-header-style"},rt={class:"logo-area"},lt={href:"#home"},ct=["src"],dt={style:{all:"unset",display:"flex","justify-content":"space-between","align-items":"center",width:"100%",margin:"19px 0","font-size":"16px","font-family":"var(--font-primary)",color:"var(--color-primary)",cursor:"default"}},pt={id:"sideNavs",class:"mainmenu-nav navbar-example2"},ht={class:"primary-menu nav nav-pills",style:{padding:"0 0 0 0"}},mt=["href"],ut=["data-feather"],_t={class:"footer"},gt={class:"social-share-style-1"},ft={class:"title"},bt={class:"social-share d-flex liststyle"},yt=["href"],vt=["data-feather"],wt={class:"header-style-2 d-block d-lg-none"},jt={class:"row align-items-center"},kt=N(()=>e("div",{class:"col-6"},null,-1)),$t={class:"col-6"},At={class:"header-right text-right"},It={class:"hamberger-menu"},St={class:"inner"},Pt={class:"menu-top"},Tt={class:"menu-header"},Dt={class:"logo",href:"#home"},Ct={key:0,src:st,alt:"personal-logo"},Mt={class:"close-button"},xt=N(()=>e("i",{"data-feather":"x"},null,-1)),Lt=[xt],Bt={class:"discription"},Vt={class:"nav-link smoth-animation-two active d-flex justify-content-between align-items-center"},Et={class:"content"},Gt={class:"primary-menu nav nav-pills"},Jt=["href"],Rt={class:"social-share-style-1 mt--40"},Ut={class:"title"},Ft=K('<ul class="social-share d-flex liststyle" data-v-396b7a88><li class="facebook" data-v-396b7a88><a href="#" data-v-396b7a88><i class="feather-facebook" data-v-396b7a88></i></a></li><li class="instagram" data-v-396b7a88><a href="#" data-v-396b7a88><i class="feather-instagram" data-v-396b7a88></i></a></li><li class="linkedin" data-v-396b7a88><a href="#" data-v-396b7a88><i class="feather-linkedin" data-v-396b7a88></i></a></li></ul>',1);function Nt(t,i,n,m,a,c){return r(),l(f,null,[t.user?(r(),l("div",at,[e("header",nt,[e("div",rt,[e("a",lt,[t.user.sidebarImage?(r(),l("img",{key:0,src:t.user.sidebarImage,alt:"personal-logo"},null,8,ct)):_("",!0)])]),e("div",dt,[e("span",{style:{display:"flex","align-items":"center"},class:j(t.$i18n.locale==="en"?"text-danger":"color-blue")},[d($,{class:"pr-2"},{default:u(()=>[h("mdi-translate")]),_:1}),h(" "+o(t.$i18n.locale==="en"?"English":"日本語"),1)],2),d(J),d(B,{class:"language-switch flex-grow-0",density:"compact","hide-details":"",inset:"",color:"#ff014f",label:t.$i18n.locale==="en"?"EN":"JA","aria-label":t.$t("header.language"),"false-value":"ja","true-value":"en",modelValue:t.$i18n.locale,"onUpdate:modelValue":i[0]||(i[0]=s=>t.$i18n.locale=s)},null,8,["label","aria-label","modelValue"])]),e("nav",pt,[d(V,{color:"red"}),e("ul",ht,[(r(!0),l(f,null,y(a.menuItems,(s,p)=>(r(),l("li",{key:s.id,class:"nav-item"},[e("a",{class:j(["nav-link smoth-animation-two",{active:p===0}]),href:"#"+s.id},[e("i",{"data-feather":s.icon},null,8,ut),h(" "+o(t.$t("header."+s.label)),1)],10,mt)]))),128))])]),e("div",_t,[e("div",gt,[e("span",ft,o(t.$t("header.find_me_in")),1),e("ul",bt,[(r(!0),l(f,null,y(a.socialList,s=>(r(),l("li",{key:s,class:j(s.title)},[e("a",{href:s.url,target:"_blank"},[e("i",{"data-feather":s.icon},null,8,vt)],8,yt)],2))),128))])])])])])):_("",!0),e("div",wt,[e("div",jt,[kt,e("div",$t,[e("div",At,[e("div",It,[e("i",{id:"menuBtn",class:"feather-menu humberger-menu",onClick:i[1]||(i[1]=s=>a.isMobileMenuOpen=!0)})])])])])]),e("div",{class:j(["popup-mobile-menu",{"menu-open":a.isMobileMenuOpen}]),onClick:i[5]||(i[5]=A(s=>a.isMobileMenuOpen=!1,["self"]))},[e("div",St,[e("div",Pt,[e("div",Tt,[e("a",Dt,[t.user&&t.user.sidebarImage!==null&&t.user.sidebarImage?(r(),l("img",Ct)):_("",!0)]),e("div",Mt,[e("button",{class:"close-menu-activation close",onClick:i[2]||(i[2]=s=>a.isMobileMenuOpen=!1)},Lt)])]),e("p",Bt,o(t.$t("header.mobile_top_text")),1)]),e("i",Vt,[e("span",{class:j(t.$i18n.locale==="en"?"text-danger":"color-blue")},[d($,{class:"pr-2"},{default:u(()=>[h("mdi-translate")]),_:1}),h(" "+o(t.$i18n.locale==="en"?"English":"日本語"),1)],2),d(B,{class:"language-switch flex-grow-0",density:"compact","hide-details":"",inset:"",color:"#ff014f",label:t.$i18n.locale==="en"?"EN":"JA","aria-label":t.$t("header.language"),"false-value":"ja","true-value":"en",modelValue:t.$i18n.locale,"onUpdate:modelValue":i[3]||(i[3]=s=>t.$i18n.locale=s)},null,8,["label","aria-label","modelValue"])]),d(V),e("div",Et,[e("ul",Gt,[(r(!0),l(f,null,y(a.menuItems,(s,p)=>(r(),l("li",{key:s.id,class:"nav-item"},[e("a",{class:j(["nav-link smoth-animation-two",{active:p===0}]),onClick:i[4]||(i[4]=w=>a.isMobileMenuOpen=!1),href:"#"+s.id},o(t.$t("header."+s.label)),11,Jt)]))),128))]),e("div",Rt,[e("span",Ut,o(t.$t("header.find_me_in")),1),Ft])])])],2)],64)}const zt=b(ot,[["render",Nt],["__scopeId","data-v-396b7a88"]]),Wt={name:"App",components:{AppHeader:zt,AppFooter:it},methods:{...Q(I,["fetchUserInfo"])},created(){this.fetchUserInfo()}};function Ot(t,i,n,m,a,c){const s=g("app-header"),p=g("router-view"),w=g("app-footer");return r(),k(se,null,{default:u(()=>[d(ie,null,{default:u(()=>[d(s),d(p),d(w)]),_:1})]),_:1})}const Ht=b(Wt,[["render",Ot]]),Yt=oe(),qt={name:"PdfReader",components:{VuePdfApp:me},props:{pdfPath:{required:!1,type:String},icon:{type:String,required:!1,default:"mdi-file-document"},title:{type:String,required:!1},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],data(){return{mobileView:!1,tooltipOpenDelay:300,width:"1150px",fullscreen:!1,config:{secondaryToolbar:{secondaryOpenFile:!1,secondaryPrint:!1,secondaryDownload:!1,secondaryViewBookmark:!1,scrollVertical:!1,scrollHorizontal:!1,scrollWrapped:!1,spreadNone:!1,spreadOdd:!1,spreadEven:!1},toolbar:{toolbarViewerRight:{openFile:!1,print:!1,download:!1,viewBookmark:!1}}}}},computed:{showPdf:{get(){return this.modelValue},set(t){this.$emit("update:modelValue",t)}}},mounted(){this.mobileView=/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)}},Qt={class:"pl-3 base-title-length text-danger"},Zt={style:{"margin-left":"auto"}};function Kt(t,i,n,m,a,c){const s=g("vue-pdf-app");return r(),k(ae,{scrollable:"","max-width":a.fullscreen?null:a.width,modelValue:c.showPdf,"onUpdate:modelValue":i[2]||(i[2]=p=>c.showPdf=p),fullscreen:a.fullscreen,eager:"",transition:"dialog-top-transition",height:a.fullscreen?null:t.height},{default:u(()=>[c.showPdf?(r(),k(ne,{key:0,class:"floating-textbox",style:{"border-radius":"8px"}},{default:u(()=>[d(re,{class:"base-title-panel d-flex",ref:"cardTitle"},{default:u(()=>[d($,{class:"text-danger"},{default:u(()=>[h(o(n.icon),1)]),_:1}),e("div",Qt,o(n.title),1),e("span",Zt,[a.mobileView?_("",!0):(r(),k(E,{key:0,class:"mr-2",onClick:i[0]||(i[0]=A(p=>a.fullscreen=!a.fullscreen,["prevent"])),size:"x-small",icon:""},{default:u(()=>[e("span",null,[d($,{size:"x-large",color:"#093d86"},{default:u(()=>[h(o(a.fullscreen?"mdi-fullscreen-exit":"mdi-fullscreen"),1)]),_:1}),d(G,{"open-delay":a.tooltipOpenDelay,activator:"parent",location:"bottom"},{default:u(()=>[h(o(t.$t(a.fullscreen?"common.close_fullscreen":"common.open_fullscreen")),1)]),_:1},8,["open-delay"])])]),_:1})),d(E,{onClick:i[1]||(i[1]=A(p=>c.showPdf=!1,["prevent"])),size:"x-small",icon:""},{default:u(()=>[d($,{size:"x-large",color:"red"},{default:u(()=>[h("mdi-close")]),_:1}),d(G,{"open-delay":a.tooltipOpenDelay,activator:"parent",location:"bottom"},{default:u(()=>[h(o(t.$t("common.close")),1)]),_:1},8,["open-delay"])]),_:1})])]),_:1},512),d(le,{class:"pt-5"},{default:u(()=>[d(s,{id:"pdfPrintId",ref:"pdfElement",style:P(a.fullscreen?"height: 90dvh":a.mobileView?"height: 88dvh":"height: 75dvh"),"page-scale":"page-fit",pdf:n.pdfPath,"page-number":1,config:a.config},null,8,["style","pdf","config"])]),_:1})]),_:1})):_("",!0)]),_:1},8,["max-width","modelValue","fullscreen","height"])}const Xt=b(qt,[["render",Kt]]),ei={name:"AppSlider",components:{Typed:he,PdfViewer:Xt},data(){return{showPdf:!1}},computed:{...S(I,["user"]),typingText(){return{strings:R.banner_designation[this.$i18n.locale],loop:!0,typeSpeed:35,smartBackspace:!0,shuffle:!0,showCursor:!1,backSpeed:45,autoInsertCss:!0}}}},ti=e("div",{id:"particles-js"},null,-1),ii={class:"container"},si={class:"row"},oi={class:"col-lg-12"},ai={class:"banner-inner"},ni={class:"thumbnail gradient-border gradient-animation"},ri=["src"],li={class:"text-light"},ci={class:"cd-headline clip is-full-width"},di={class:"text-light"},pi=e("div",{class:"typing text-danger"},null,-1),hi={class:"col-lg-10 offset-lg-1 mt--60"},mi={class:"has-drop-cap",style:{"text-align":"justify"}},ui={class:"button-area"};function _i(t,i,n,m,a,c){const s=g("Typed"),p=g("PdfViewer");return t.user?(r(),l("section",{key:0,id:"home",class:"slider-style-5 rn-section-gap pb--110 align-items-center with-particles bg_image",style:P("background-image: url("+t.user.backgroundImage+")"),"data-black-overlay":"7"},[ti,e("div",ii,[e("div",si,[e("div",oi,[e("div",ai,[e("div",ni,[e("img",{id:"border",class:"gradient-border",src:t.user.centerImage,alt:""},null,8,ri)]),e("h1",li,o(t.user.getLocalizedProperty("fullName")),1),e("span",ci,[e("span",di,o(t.$t("slider.i_am"))+"  ",1),e("span",null,[(r(),k(s,{options:c.typingText,key:t.$i18n.locale},{default:u(()=>[pi]),_:1},8,["options"]))])]),e("div",hi,[e("p",mi,o(t.user.getLocalizedProperty("bannerIntroduction")),1)]),e("div",ui,[e("a",{class:"rn-btn cv-download",onClick:i[0]||(i[0]=w=>a.showPdf=!0)},[e("span",null,o(t.$t("common.cv_show")),1)])])])])])]),d(p,{modelValue:a.showPdf,"onUpdate:modelValue":i[1]||(i[1]=w=>a.showPdf=w),"pdf-path":t.user.cv,title:"CV"},null,8,["modelValue","pdf-path"])],4)):_("",!0)}const gi=b(ei,[["render",_i]]),fi={name:"AppContact",data(){return{githubUrl:null,linkedinUrl:null,contactDetails:{linkedinUrl:"https://www.linkedin.com/in/ishmam-abir/",githubUrl:"https://github.com/IshmamAbir",contactText_en:"Feel free to connect with me via email or through my social media channels to learn more about me.",contactText_ja:"メールや各種ソーシャルメディアを通じて、お気軽にご連絡ください。私について詳しく知っていただけます。"}}},computed:{...S(I,["user"])},async created(){const t=await v.getSocialMediaItems();this.githubUrl=t.find(i=>i.title.toLowerCase()==="github").url,this.linkedinUrl=t.find(i=>i.title.toLowerCase()==="linkedin").url}},bi={class:"rn-contact-area rn-section-gap section-separator",id:"contacts"},yi={class:"container"},vi={class:"row"},wi={class:"col-lg-12"},ji={class:"section-title text-center"},ki=e("span",{class:"subtitle"},"Contact",-1),$i={class:"title"},Ai={class:"row mt--50 mt_md--40 mt_sm--40 mt-contact-sm"},Ii={class:"col-lg-5"},Si={class:"contact-about-area"},Pi={class:"thumbnail"},Ti=["src"],Di={class:"title-area"},Ci={key:0,class:"title"},Mi={class:"description"},xi={class:"mail"},Li=["href"],Bi={class:"social-area"},Vi={class:"name"},Ei={class:"social-icone"},Gi=["href"],Ji=e("i",{"data-feather":"mail"},null,-1),Ri=[Ji],Ui=["href"],Fi=e("i",{"data-feather":"linkedin"},null,-1),Ni=[Fi],zi=["href"],Wi=e("i",{"data-feather":"github"},null,-1),Oi=[Wi],Hi={"data-aos-delay":"600",class:"col-lg-7 contact-input"},Yi={class:"contact-form-wrapper"},qi={class:"introduce"},Qi={class:"rnt-contact-form rwt-dynamic-form row",id:"contact-form",method:"POST",action:"mail.php"},Zi={class:"col-lg-6"},Ki={class:"form-group"},Xi={for:"contact-name"},es=e("input",{class:"form-control form-control-lg",name:"contact-name",id:"contact-name",type:"text"},null,-1),ts={class:"col-lg-6"},is={class:"form-group"},ss={for:"contact-phone"},os=e("input",{class:"form-control",name:"contact-phone",id:"contact-phone",type:"text"},null,-1),as={class:"col-lg-12"},ns={class:"form-group"},rs={for:"contact-email"},ls=e("input",{class:"form-control form-control-sm",id:"contact-email",name:"contact-email",type:"email"},null,-1),cs={class:"col-lg-12"},ds={class:"form-group"},ps={for:"subject"},hs=e("input",{class:"form-control form-control-sm",id:"subject",name:"subject",type:"text"},null,-1),ms={class:"col-lg-12"},us={class:"form-group"},_s={for:"contact-message"},gs=e("textarea",{name:"contact-message",id:"contact-message",cols:"30",rows:"10"},null,-1),fs={class:"col-lg-12"},bs={name:"submit",type:"submit",id:"submit",class:"rn-btn"},ys=e("i",{"data-feather":"arrow-right"},null,-1);function vs(t,i,n,m,a,c){return r(),l("div",bi,[e("div",yi,[e("div",vi,[e("div",wi,[e("div",ji,[ki,e("h2",$i,o(t.$t("contact.contact_header")),1)])])]),e("div",Ai,[e("div",Ii,[e("div",Si,[e("div",Pi,[e("img",{src:t.user.bottomImage,alt:"contact-img"},null,8,Ti)]),e("div",Di,[t.user.getLocalizedProperty("fullName")?(r(),l("h4",Ci,o(t.user.getLocalizedProperty("fullName")),1)):_("",!0),e("span",null,o(t.user.getLocalizedProperty("designation")),1)]),e("div",Mi,[e("p",null,o(a.contactDetails[`contactText_${t.$i18n.locale}`]),1),e("span",xi,[h(o(t.$t("contact.email"))+": ",1),e("a",{href:"mailto:"+t.user.email},o(t.user.email),9,Li)])]),e("div",Bi,[e("div",Vi,o(t.$t("contact.find_me_in")),1),e("div",Ei,[e("a",{href:"mailto:"+t.user.email},Ri,8,Gi),e("a",{href:a.linkedinUrl,target:"_blank"},Ni,8,Ui),e("a",{href:a.githubUrl,target:"_blank"},Oi,8,zi)])])])]),e("div",Hi,[e("div",Yi,[e("div",qi,[e("form",Qi,[e("div",Zi,[e("div",Ki,[e("label",Xi,o(t.$t("contact.your_name")),1),es])]),e("div",ts,[e("div",is,[e("label",ss,o(t.$t("contact.phone_number")),1),os])]),e("div",as,[e("div",ns,[e("label",rs,o(t.$t("contact.email")),1),ls])]),e("div",cs,[e("div",ds,[e("label",ps,o(t.$t("contact.subject")),1),hs])]),e("div",ms,[e("div",us,[e("label",_s,o(t.$t("contact.your_message")),1),gs])]),e("div",fs,[e("button",bs,[e("span",null,o(t.$t("contact.send_message").toUpperCase()),1),ys])])])])])])])])])}const ws=b(fi,[["render",vs]]),js={name:"AppEducationArea",data(){return{timeline:[]}},async created(){const t=await v.getEducationList();this.timeline=t}},ks={class:"rn-resume-area rn-section-gap section-separator",id:"educations"},$s={class:"container"},As={class:"row"},Is={class:"col-lg-12"},Ss={class:"section-title text-center","data-aos":"fade-up","data-aos-duration":"500","data-aos-delay":"100","data-aos-once":"true"},Ps={class:"title"},Ts={class:"row row--45"},Ds={class:"personal-experience-inner mt--40"},Cs={class:"col-lg-12"},Ms={class:"col-lg-9 col-md-12 col-12"},xs={class:"content"},Ls={class:"experience-list"},Bs={class:"inner"},Vs={class:"heading"},Es={class:"title"},Gs={class:"date-of-time"},Js={class:"description justify-text"};function Rs(t,i,n,m,a,c){return r(),l("div",ks,[e("div",$s,[e("div",As,[e("div",Is,[e("div",Ss,[e("h2",Ps,o(t.$t("education.education_header")),1)])])]),e("div",Ts,[e("div",Ds,[e("div",Cs,[e("div",Ms,[e("div",xs,[e("div",Ls,[(r(!0),l(f,null,y(a.timeline,s=>(r(),l("div",{class:"resume-single-list",key:s.id},[e("div",Bs,[e("div",Vs,[e("div",Es,[e("h4",null,o(s.degree),1),e("span",null,o(s.institute),1)]),e("div",Gs,[e("span",null,o(s.dateRange),1)])]),e("p",Js,o(s.getLocalizedProperty("description")),1)])]))),128))])])])])])])])])}const Us=b(js,[["render",Rs]]),Fs={name:"AppSkills",data(){return{certificationList:[],skillList:[],achievementList:[]}},async created(){const t=await v.getTechnicalSkills();this.skillList=t;const i=await v.getCertifications();this.certificationList=i;const n=await v.getAchievements();this.achievementList=n}},Ns={class:"rn-resume-area rn-section-gap section-separator",id:"skills"},zs={class:"container"},Ws={class:"row"},Os={class:"col-lg-12"},Hs={class:"section-title text-center"},Ys={class:"title"},qs={class:"row mt--45"},Qs={class:"col-lg-12"},Zs={class:"rn-nav-list nav nav-tabs",id:"myTabs",role:"tablist"},Ks={class:"nav-item"},Xs={class:"nav-link active",id:"professional-tab","data-toggle":"tab",href:"#professional",role:"tab","aria-controls":"professional","aria-selected":"true"},eo={class:"nav-item"},to={class:"nav-link",id:"certification-tab","data-toggle":"tab",href:"#certification",role:"tab","aria-controls":"certification","aria-selected":"false"},io={class:"nav-item"},so={class:"nav-link",id:"achievement-tab","data-toggle":"tab",href:"#achievement",role:"tab","aria-controls":"achievement","aria-selected":"false"},oo={class:"rn-nav-content tab-content",id:"myTabContents"},ao={class:"tab-pane show active fade single-tab-area",id:"professional",role:"tabpanel","aria-labelledby":"professional-tab"},no={class:"personal-experience-inner mt--40"},ro={class:"progress-wrapper"},lo={class:"content"},co={class:"progress-charts"},po={class:"heading heading-h6"},ho={class:"progress"},mo={class:"percent-label"},uo={class:"tab-pane fade",id:"certification",role:"tabpanel","aria-labelledby":"certification-tab"},_o={class:"personal-experience-inner mt--40"},go={class:"row"},fo={class:"col-lg-10 col-md-12 col-12 mt_md--60 mt_sm--60"},bo={class:"content"},yo={class:"experience-list"},vo={class:"inner"},wo={class:"heading"},jo={class:"title"},ko=["href"],$o=e("i",{class:"feather-arrow-up-right"},null,-1),Ao={class:"date-of-time"},Io={class:"description"},So={class:"tab-pane fade",id:"achievement",role:"tabpanel","aria-labelledby":"achievement-tab"},Po={class:"personal-experience-inner mt--40"},To={class:"row"},Do={class:"content"},Co={class:"experience-list"},Mo={"data-aos":"fade-up","data-aos-duration":"500","data-aos-delay":"300","data-aos-once":"true",class:"resume-single-list"},xo={class:"inner"},Lo={class:"heading"},Bo={class:"title"},Vo=["href"],Eo={class:"date-of-time"},Go={key:0,class:"description"};function Jo(t,i,n,m,a,c){return r(),l("div",Ns,[e("div",zs,[e("div",Ws,[e("div",Os,[e("div",Hs,[e("h2",Ys,o(t.$t("skill.skill_header")),1)])])]),e("div",qs,[e("div",Qs,[e("ul",Zs,[e("li",Ks,[e("a",Xs,o(t.$t("skill.technical_skills")),1)]),e("li",eo,[e("a",to,o(t.$t("skill.certifications")),1)]),e("li",io,[e("a",so,o(t.$t("skill.achievements")),1)])]),e("div",oo,[e("div",ao,[e("div",no,[(r(!0),l(f,null,y(a.skillList,(s,p)=>(r(),l("div",{class:"row row--40",key:s},[e("div",{class:j(["col-lg-6 col-md-6 col-12",{"offset-lg-6 offset-md-6 mt_sm--60":p%2!==0}])},[e("div",ro,[e("div",lo,[e("div",co,[e("h6",po,o(s.name),1),e("div",ho,[e("div",{class:"progress-bar wow fadeInLeft","data-wow-duration":"0.5s","data-wow-delay":".3s",role:"progressbar",style:P("width: "+s.percentage+"%"),"aria-valuenow":"85","aria-valuemin":"0","aria-valuemax":"100"},[e("span",mo,o(s.percentage)+"% ",1)],4)])])])])],2)]))),128))])]),e("div",uo,[e("div",_o,[e("div",go,[e("div",fo,[e("div",bo,[e("div",yo,[(r(!0),l(f,null,y(a.certificationList,s=>(r(),l("div",{class:"resume-single-list",key:s.id},[e("div",vo,[e("div",wo,[e("div",jo,[e("h4",null,o(s.title),1),e("a",{href:s.url,target:"_blank"},[e("span",null,[h(o(s.instituteName)+" ",1),$o])],8,ko)]),e("div",Ao,[e("span",null,o(s.dateRange),1)])]),e("p",Io,o(s.getLocalizedProperty("description")),1)])]))),128))])])])])])]),e("div",So,[e("div",Po,[e("div",To,[(r(!0),l(f,null,y(a.achievementList,s=>(r(),l("div",{class:"col-lg-6 col-md-12 col-12",key:s.id},[e("div",Do,[e("div",Co,[e("div",Mo,[e("div",xo,[e("div",Lo,[e("div",Bo,[e("a",{href:s.url,target:"_blank"},[e("h4",null,o(s.title),1)],8,Vo),e("span",null,o(s.location),1)]),e("div",Eo,[e("span",null,o(s.dateRange),1)])]),s.getLocalizedProperty("description")?(r(),l("p",Go,o(s.getLocalizedProperty("description")),1)):_("",!0)])])])])]))),128))])])])])])])])])}const Ro=b(Fs,[["render",Jo]]),Uo={name:"JobDescriptionPopup",mounted(){feather.replace()},props:{companyData:{type:U,required:!0}}},Fo={class:"modal fade",id:"job-details-modal",tabindex:"-1",role:"dialog","aria-hidden":"true"},No={class:"modal-dialog modal-dialog-centered modal-news",role:"document"},zo={key:0,class:"modal-content"},Wo=e("div",{class:"modal-header"},[e("button",{type:"button",class:"close","data-dismiss":"modal","aria-label":"Close"},[e("span",{"aria-hidden":"true"},[e("span",{class:"icon","data-feather":"x"},"X")])])],-1),Oo={class:"modal-body"},Ho=["src"],Yo={class:"news-details"},qo={class:"date"},Qo={key:0,class:"date"},Zo=e("i",{class:"feather feather-map-pin"},null,-1),Ko={class:"title"},Xo=["href"],ea=["innerHTML"];function ta(t,i,n,m,a,c){return r(),l("div",Fo,[e("div",No,[n.companyData?(r(),l("div",zo,[Wo,e("div",Oo,[n.companyData.imageUrl!==null&&n.companyData.imageUrl!==""?(r(),l("img",{key:0,alt:"news modal",class:"img-fluid modal-feat-img",src:n.companyData.imageUrl},null,8,Ho)):_("",!0),e("div",Yo,[e("span",qo,o(n.companyData.dateRange),1),n.companyData.getLocalizedProperty("companyLocation")?(r(),l("span",Qo,[Zo,h(" "+o(n.companyData.getLocalizedProperty("companyLocation")),1)])):_("",!0),e("h2",Ko,[h(o(n.companyData.position)+" - ",1),e("a",{href:n.companyData.companyWebsite,target:"_blank"},o(n.companyData.companyName),9,Xo)]),e("div",{innerHTML:n.companyData.getLocalizedProperty("description")},null,8,ea)])])])):_("",!0)])])}const ia=b(Uo,[["render",ta]]);const sa={name:"AppJobExperience",components:{JobDescriptionPopup:ia},data(){return{companyData:null,timeline:[]}},async created(){const t=await v.getJobExperiences();this.timeline=t}},oa=t=>(D("data-v-c3ecfbb6"),t=t(),C(),t),aa={class:"rn-resume-area rn-section-gap section-separator",id:"experience"},na={class:"container"},ra={class:"row"},la={class:"col-lg-12"},ca={class:"section-title text-center","data-aos":"fade-up","data-aos-duration":"500","data-aos-delay":"100","data-aos-once":"true"},da={class:"title"},pa={class:"row row--45"},ha={class:"personal-experience-inner mt--40"},ma={class:"col-lg-12"},ua={class:"col-lg-9 col-md-12 col-12"},_a={class:"content"},ga={class:"experience-list"},fa=["onClick"],ba={class:"heading"},ya={class:"title"},va={class:"date-of-time"},wa={class:"description justify-text"},ja=oa(()=>e("div",{class:"pt-5 d-flex justify-end"},[e("i",{class:"pr-2 text-decoration-underline"}," See Details "),e("i",{class:"feather-arrow-up-right"})],-1));function ka(t,i,n,m,a,c){const s=g("JobDescriptionPopup");return r(),l(f,null,[e("div",aa,[e("div",na,[e("div",ra,[e("div",la,[e("div",ca,[e("h2",da,o(t.$t("experience.experience_header")),1)])])]),e("div",pa,[e("div",ha,[e("div",ma,[e("div",ua,[e("div",_a,[e("div",ga,[(r(!0),l(f,null,y(a.timeline,p=>(r(),l("div",{class:"resume-single-list",key:p.id},[e("div",{class:"inner change-cursor","data-toggle":"modal","data-target":"#job-details-modal",onClick:A(w=>a.companyData=p,["prevent"])},[e("div",ba,[e("div",ya,[e("h4",null,o(p.position),1),e("span",null,o(p.companyName),1)]),e("div",va,[e("span",null,o(p.dateRange),1)])]),e("p",wa,o(p.getLocalizedProperty("shortDescription")),1),d(J),ja],8,fa)]))),128))])])])])])])])]),d(s,{"company-data":a.companyData},null,8,["company-data"])],64)}const $a=b(sa,[["render",ka],["__scopeId","data-v-c3ecfbb6"]]);const Aa={name:"ProjectPopup",props:{projectData:{type:F,required:!0}}},L=t=>(D("data-v-cd49d12e"),t=t(),C(),t),Ia={class:"modal fade",id:"project-details-modal",tabindex:"-1",role:"dialog","aria-hidden":"true"},Sa={class:"modal-dialog modal-dialog-centered",role:"document"},Pa={key:0,class:"modal-content"},Ta=L(()=>e("div",{class:"modal-header"},[e("button",{type:"button",class:"close","data-dismiss":"modal","aria-label":"Close"},[e("span",{"aria-hidden":"true"},"X")])],-1)),Da={class:"modal-body"},Ca={class:"row align-items-center"},Ma={class:"col-lg-6"},xa={class:"portfolio-popup-thumbnail"},La={class:"image"},Ba=["src"],Va={class:"col-lg-6"},Ea={class:"text-content"},Ga=["href"],Ja=["innerHTML"],Ra={key:0},Ua=["innerHTML"],Fa=L(()=>e("h6",null,"Technologies Used",-1)),Na={class:"mb--30"},za=["href"],Wa=L(()=>e("i",{class:"feather-external-link"},null,-1));function Oa(t,i,n,m,a,c){return r(),l("div",Ia,[e("div",Sa,[n.projectData?(r(),l("div",Pa,[Ta,e("div",Da,[e("div",Ca,[e("div",Ma,[e("div",xa,[e("div",La,[e("img",{class:"w-100",src:n.projectData.imgUrl&&n.projectData.imgUrl!==""?n.projectData.imgUrl:"files/projects/github-logo.png",alt:"slide"},null,8,Ba)])])]),e("div",Va,[e("div",Ea,[(r(!0),l(f,null,y(n.projectData.technologyUsed,s=>(r(),k(ce,{variant:"outlined",color:"#ff014f",size:"small",elevation:"2",class:"mr-2 mb-4",key:s},{default:u(()=>[h(o(s),1)]),_:2},1024))),128)),e("h3",null,[e("a",{href:n.projectData.url,target:"_blank"},o(n.projectData.name),9,Ga)]),e("p",{class:"mb--30",innerHTML:n.projectData.getLocalizedProperty("description")},null,8,Ja),n.projectData.getLocalizedProperty("myRole")&&n.projectData.getLocalizedProperty("myRole")!==""?(r(),l("h6",Ra,"My Role & Responsibilities")):_("",!0),n.projectData.getLocalizedProperty("myRole")&&n.projectData.getLocalizedProperty("myRole")!==""?(r(),l("p",{key:1,class:"mb--30",innerHTML:n.projectData.getLocalizedProperty("myRole")},null,8,Ua)):_("",!0),Fa,e("p",Na,[e("ul",null,[(r(!0),l(f,null,y(n.projectData.technologyUsed,s=>(r(),l("li",{key:s},o(s),1))),128))])]),e("p",null,[h(o(t.$t("project.project_url"))+": ",1),e("a",{href:n.projectData.url,target:"_blank"},[h(" Here "),Wa],8,za)])])])])])])):_("",!0)])])}const Ha=b(Aa,[["render",Oa],["__scopeId","data-v-cd49d12e"]]),Ya={name:"AppProjects",components:{ProjectPopup:Ha},data(){return{projectData:null,projectList:[]}},methods:{getProjectType(t){return t?this.$t(`project_type.${t.toLowerCase()}`)||t:""}},async created(){const t=await v.getProjects();this.projectList=t}},qa={class:"rn-portfolio-area rn-section-gap section-separator",id:"project"},Qa={class:"container"},Za={class:"row"},Ka={class:"col-lg-12"},Xa={"data-aos":"fade-up","data-aos-duration":"500","data-aos-delay":"100","data-aos-once":"true",class:"section-title text-center"},en={class:"title"},tn={class:"row row--25 mt--10 mt_md--10 mt_sm--10"},sn=["onClick"],on={class:"inner"},an={class:"thumbnail",style:{height:"250px",display:"flex","align-items":"center","justify-content":"center",overflow:"hidden"}},nn={href:"javascript:void(0)"},rn=["src"],ln={class:"content"},cn={class:"category-info"},dn=e("div",{class:"category-list"},[e("a",{href:"javascript:void(0)"})],-1),pn={class:"category-list"},hn={style:{"text-transform":"capitalize"},href:"javascript:void(0)"},mn=e("i",{class:"feather-tag"},null,-1),un={class:"title"},_n={href:"javascript:void(0)"},gn=e("i",{class:"feather-arrow-up-right"},null,-1);function fn(t,i,n,m,a,c){const s=g("project-popup");return r(),l(f,null,[e("div",qa,[e("div",Qa,[e("div",Za,[e("div",Ka,[e("div",Xa,[e("h2",en,o(t.$t("project.project_header")),1)])])]),e("div",tn,[(r(!0),l(f,null,y(a.projectList,p=>(r(),l("div",{"data-aos":"fade-up","data-aos-delay":"100","data-aos-once":"true",class:"col-lg-6 col-xl-4 col-md-6 col-12 mt--50 mt_md--30 mt_sm--30",key:p.id},[e("div",{class:"rn-portfolio","data-toggle":"modal","data-target":"#project-details-modal",onClick:A(w=>a.projectData=p,["prevent"])},[e("div",on,[e("div",an,[e("a",nn,[e("img",{src:p.imgUrl&&p.imgUrl!==""?p.imgUrl:"files/projects/github-logo.png",alt:"Project Images",style:{"max-height":"100%",width:"auto"}},null,8,rn)])]),e("div",ln,[e("div",cn,[dn,e("div",pn,[e("span",null,[e("a",hn,[mn,h(" "+o(c.getProjectType(p.projectType)),1)])])])]),e("h4",un,[e("a",_n,[h(o(p.name)+" ",1),gn])])])])],8,sn)]))),128))])])]),d(s,{projectData:a.projectData},null,8,["projectData"])],64)}const bn=b(Ya,[["render",fn]]),yn={name:"AppBlog",data:()=>({devToUsername:"ishmam_abir",blogList:[]}),async created(){try{this.blogList=await v.getBlogArticles(this.devToUsername)}catch(t){console.error("Failed to fetch articles:",t)}}},vn={class:"rn-portfolio-area rn-section-gap section-separator",id:"blog"},wn={class:"container"},jn={class:"row"},kn={class:"col-lg-12"},$n={"data-aos":"fade-up","data-aos-duration":"500","data-aos-delay":"100","data-aos-once":"true",class:"section-title text-center"},An={class:"title"},In={class:"row row--25 mt--10 mt_md--10 mt_sm--10"},Sn={class:"rn-portfolio"},Pn={class:"inner"},Tn={class:"thumbnail",style:{height:"250px",display:"flex","align-items":"center","justify-content":"center",overflow:"hidden"}},Dn=["href"],Cn=["src"],Mn={class:"content"},xn={class:"category-info"},Ln={class:"category-list"},Bn={href:"javascript:void(0)"},Vn={class:"category-list"},En={style:{"text-transform":"capitalize"},href:"javascript:void(0)"},Gn=e("i",{class:"feather-heart"},null,-1),Jn={class:"title"},Rn=["href"],Un=e("i",{class:"feather-arrow-up-right"},null,-1);function Fn(t,i,n,m,a,c){return r(),l("div",vn,[e("div",wn,[e("div",jn,[e("div",kn,[e("div",$n,[e("h2",An,o(t.$t("blog.blog_header")),1)])])]),e("div",In,[(r(!0),l(f,null,y(t.blogList,s=>(r(),l("div",{"data-aos":"fade-up","data-aos-delay":"100","data-aos-once":"true",class:"col-lg-6 col-xl-4 col-md-6 col-12 mt--50 mt_md--30 mt_sm--30",key:s.id},[e("div",Sn,[e("div",Pn,[e("div",Tn,[e("a",{href:s.url,target:"_blank"},[e("img",{src:s.cover_image&&s.cover_image!==""?s.cover_image:"files/projects/github-logo.png",alt:"Article Cover Images",style:{"max-height":"100%",width:"auto"}},null,8,Cn)],8,Dn)]),e("div",Mn,[e("div",xn,[e("div",Ln,[e("a",Bn,o(s.reading_time_minutes)+" "+o(t.$t("blog.min_read")),1)]),e("div",Vn,[e("span",null,[e("a",En,[Gn,h(" "+o(s.positive_reactions_count),1)])])])]),e("h4",Jn,[e("a",{href:s.url,target:"_blank"},[h(o(s.title)+" ",1),Un],8,Rn)])])])])]))),128))])])])}const Nn=b(yn,[["render",Fn]]),zn=X({name:"HomeView",components:{AppSlider:gi,AppContact:ws,AppEducation:Us,AppSkillsCertificationAchievements:Ro,AppJobExperience:$a,AppProjects:bn,AppBlog:Nn},data(){return{visibility:"hidden"}},mounted(){this.initParticleJS()},methods:{gotoTop(){this.$vuetify.goTo(0,{duration:300,offset:0,easing:"easeInOutCubic"}),window.setTimeout(()=>{this.visibility="hidden"},300)},initParticleJS(){particlesJS("particles-js",{particles:{number:{value:50},color:{value:["#ff014f"]},opacity:{value:.8,random:!0},size:{value:4,random:!0},line_linked:{enable:!1},move:{speed:6}},interactivity:{events:{onhover:{enable:!0,mode:"repulse"}}},retina_detect:!0})}}}),Wn={class:"page-wrapper-two"},On={class:"backto-top"},Hn=e("i",{"data-feather":"arrow-up"},null,-1),Yn=[Hn];function qn(t,i,n,m,a,c){const s=g("app-slider"),p=g("app-education"),w=g("app-job-experience"),z=g("app-skills-certification-achievements"),W=g("app-projects"),O=g("app-blog"),H=g("app-contact");return r(),l("main",Wn,[d(s),d(p),d(w),d(z),d(W),d(O),d(H),e("div",On,[e("div",{onClick:i[0]||(i[0]=(...Y)=>t.gotoTop&&t.gotoTop(...Y)),style:P({color:"white",visibility:t.visibility})},Yn,4)])])}const Qn=b(zn,[["render",qn]]),Zn=de({history:pe("/Portfolio/"),routes:[{path:"/",name:"home",component:Qn}]});ee(Ht).use(Zn).use(Yt).use(M).use(Z()).mount("#app");
