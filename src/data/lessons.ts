import { Lesson, Track, TrackId } from "@/types/learning";

export const CHANNEL_CONFIG = {
  name: "SAMET",
  handle: "@Samet99448",
  channelId: "UC0TpdcOEwW3c4ODza2WTuRw",
  url: "https://www.youtube.com/@Samet99448/videos",
  avatar:
    "https://yt3.googleusercontent.com/g3YPobtEI4VtOnCSDRW4dCsTuP9d-4ohKsobLe63RJGyhuyX7bAPPtgvnCZBTpEQvmxxVDPG=s900-c-k-c0x00ffffff-no-rj",
  playlistIds: {
    python: "PLSiRUrEkSCU8",
    lessons: "PLYZAyo8MxAPaEpC9Ohm8WWgKEZLz7HtaK",
  },
};

export const TRACKS: Track[] = [
  {
    id: "backend",
    titleKm: "ប្រព័ន្ធ Backend & Architecture",
    titleEn: "Backend & Architecture",
    descriptionKm:
      "ស្វែងយល់ពី Microservices, Web Security & Auth, Java Spring Boot និងការប្រៀបធៀបជាមួយ ASP.NET។",
    descriptionEn:
      "Master Microservices, Web Authentication Security, Java Spring Boot structure, and framework comparisons.",
    accent: "from-indigo-500 to-violet-600",
    badgeText: "Backend",
  },
  {
    id: "devops-code",
    titleKm: "Programming, Git & DevOps",
    titleEn: "Programming, Git & DevOps",
    descriptionKm:
      "ចាប់ផ្តើមសរសេរកូដ Python, Vue.js, ការគ្រប់គ្រងកូដជាមួយ GitHub Workflow និង Docker Compose។",
    descriptionEn:
      "Learn Python fundamentals, Vue.js, GitHub collaborative workflows, and container orchestration with Docker Compose.",
    accent: "from-emerald-500 to-teal-600",
    badgeText: "Code & DevOps",
  },
  {
    id: "cloud-tools",
    titleKm: "Google APIs & Cloud Automation",
    titleEn: "Cloud, APIs & Automation",
    descriptionKm:
      "ភ្ជាប់គម្រោងជាមួយ Google Account API Key, ប្រើ Google Sheets ជំនួស Database និង ImgDB Storage។",
    descriptionEn:
      "Connect projects with Google Account keys, build email bots with Google Sheets as a lightweight DB, and store images.",
    accent: "from-amber-500 to-orange-600",
    badgeText: "Cloud & APIs",
  },
  {
    id: "office-basics",
    titleKm: "Office & កុំព្យូទ័រមូលដ្ឋាន",
    titleEn: "Office & Computer Basics",
    descriptionKm:
      "រូបមន្ត Microsoft Excel, Microsoft Word 2019 (Tab, SmartArt, Centimeters) និងគន្លឹះប្រើប្រាស់កុំព្យូទ័រ។",
    descriptionEn:
      "Microsoft Excel formulas, Word 2019 formatting tips, and everyday computer & digital productivity skills.",
    accent: "from-sky-500 to-blue-600",
    badgeText: "មេរៀន Office",
  },
];

export const CURATED_LESSONS: Lesson[] = [
  {
    id: "L117H_9iOJo",
    title: "python lesson01 intro print khmer",
    trackId: "devops-code",
    level: "Beginner",
    duration: "5:29",
    publishedAt: "2026-12-13T08:04:58+00:00",
    thumbnail: "https://i.ytimg.com/vi/L117H_9iOJo/hqdefault.jpg",
    summaryKm:
      "មេរៀនដំបូងសម្រាប់អ្នកចាប់ផ្តើមរៀនភាសា Python៖ ការណែនាំមូលដ្ឋាន និងការប្រើប្រាស់អនុគមន៍ print() ដើម្បីបង្ហាញទិន្នន័យលើអេក្រង់។",
    summaryEn:
      "Lesson 01 for Python beginners in Khmer: introduction to Python syntax and outputting text using the print() function.",
    keyTopics: ["Python Basics", "print() Function", "Strings", "Syntax"],
    isFromPlaylist: "python",
    quiz: [
      {
        question: "តើអនុគមន៍ណាត្រូវបានប្រើសម្រាប់បង្ហាញអក្សរលើអេក្រង់ក្នុង Python?",
        options: ["console.log()", "print()", "System.out.println()", "echo()"],
        correctIndex: 1,
        explanation: "ក្នុង Python យើងប្រើ print() ដើម្បីបង្ហាញទិន្នន័យទៅកាន់ Console។",
      },
      {
        question: "តើការសរសេរអក្សរ (String) ក្នុង print() ត្រូវដាក់ក្នុងសញ្ញាអ្វី?",
        options: ["< >", "[ ]", "\" \" ឬ ' '", "{ }"],
        correctIndex: 2,
        explanation: "String ក្នុង Python ត្រូវដាក់នៅក្នុងសញ្ញា single quotes '...' ឬ double quotes \"...\"។",
      },
    ],
  },
  {
    id: "Zf07MqTb6EI",
    title: "ស្វែងយល់ពី auth web security",
    trackId: "backend",
    level: "Intermediate",
    duration: "10:31",
    publishedAt: "2026-12-13T07:06:42+00:00",
    thumbnail: "https://i.ytimg.com/vi/Zf07MqTb6EI/hqdefault.jpg",
    summaryKm:
      "ស្វែងយល់ពីគោលការណ៍ Authentication និង Authorization ដើម្បីការពារសុវត្ថិភាពគេហទំព័រ Session, JWT និងការគ្រប់គ្រងសិទ្ធិអ្នកប្រើប្រាស់។",
    summaryEn:
      "Understand web authentication and security concepts including identity verification, tokens, sessions, and protecting routes.",
    keyTopics: ["Authentication", "Authorization", "JWT / Session", "Web Security"],
    quiz: [
      {
        question: "តើ Authentication និង Authorization ខុសគ្នាដូចម្តេច?",
        options: [
          "Authentication បញ្ជាក់អត្តសញ្ញាណ រីឯ Authorization កំណត់សិទ្ធិចូលប្រើ",
          "ដូចគ្នាទាំងស្រុង",
          "Authorization ប្រើសម្រាប់ Login តែប៉ុណ្ណោះ",
          "Authentication ប្រើសម្រាប់ Database",
        ],
        correctIndex: 0,
        explanation: "Authentication (Who are you?) ផ្ទៀងផ្ទាត់អត្តសញ្ញាណ ចំណែក Authorization (What can you do?) ត្រួតពិនិត្យសិទ្ធិ។",
      },
    ],
  },
  {
    id: "30vwwZad_50",
    title: "ស្វែងយលពី microservices architecture khmer full",
    trackId: "backend",
    level: "Intermediate",
    duration: "8:46",
    publishedAt: "2026-12-12T12:40:29+00:00",
    thumbnail: "https://i.ytimg.com/vi/30vwwZad_50/hqdefault.jpg",
    summaryKm:
      "ការពន្យល់ពេញលេញអំពី Microservices Architecture ប្រៀបធៀបជាមួយ Monolithic របៀបបំបែក Service និងការទំនាក់ទំនងរវាង Service។",
    summaryEn:
      "Full Khmer overview of Microservices Architecture, comparing monolith vs microservices, service boundaries, and scaling.",
    keyTopics: ["Microservices", "Monolith vs Microservices", "API Gateway", "Scalability"],
    quiz: [
      {
        question: "តើអត្ថប្រយោជន៍ចម្បងនៃ Microservices Architecture គឺជាអ្វី?",
        options: [
          "កូដទាំងអស់ដាក់ក្នុង File តែមួយ",
          "អាចបំបែក Deploy និង Scale តាម Service នីមួយៗដោយឯករាជ្យ",
          "មិនចាំបាច់មាន Network ទេ",
          "ប្រើ Database តែមួយតារាង",
        ],
        correctIndex: 1,
        explanation: "Microservices អនុញ្ញាតឱ្យ Service នីមួយៗអាចអភិវឌ្ឍ Deploy និង Scale ដោយឯករាជ្យពីគ្នា។",
      },
    ],
  },
  {
    id: "Z6sEE_GZnO8",
    title: "ស្វែងយលពី docker compose",
    trackId: "devops-code",
    level: "Intermediate",
    duration: "11:01",
    publishedAt: "2026-12-12T11:54:27+00:00",
    thumbnail: "https://i.ytimg.com/vi/Z6sEE_GZnO8/hqdefault.jpg",
    summaryKm:
      "រៀនប្រើប្រាស់ Docker Compose ដើម្បីកំណត់រចនាសម្ព័ន្ធ និងដំណើរការ Multi-container applications តាមរយៈឯកសារ compose.yaml។",
    summaryEn:
      "Learn how Docker Compose orchestrates multi-container services, networks, and volumes using a declarative YAML file.",
    keyTopics: ["Docker Compose", "Containers", "YAML", "Networks & Volumes"],
    quiz: [
      {
        question: "តើ Command ណាប្រើដើម្បីដំណើរការ Services ទាំងអស់ក្នុង Docker Compose?",
        options: ["docker compose up", "docker build start", "docker run all", "docker init"],
        correctIndex: 0,
        explanation: "`docker compose up` (ឬ `docker compose up -d`) បង្កើត និងដំណើរការ containers ទាំងអស់ដែលបានកំណត់ក្នុង YAML។",
      },
    ],
  },
  {
    id: "vWrdkDdyZ14",
    title: "ស្វែងរកយល់ពី GitHub work flow",
    trackId: "devops-code",
    level: "Beginner",
    duration: "9:56",
    publishedAt: "2026-12-12T11:06:39+00:00",
    thumbnail: "https://i.ytimg.com/vi/vWrdkDdyZ14/hqdefault.jpg",
    summaryKm:
      "ស្វែងយល់ពីលំហូរការងារជាក្រុមលើ GitHub៖ Branching, Commit, Pull Request, Code Review និងការ Merge កូដចូល Main branch។",
    summaryEn:
      "Master the GitHub Workflow for team collaboration: branches, commits, pull requests, code reviews, and merging.",
    keyTopics: ["Git", "GitHub Flow", "Branch & PR", "Team Collaboration"],
    quiz: [
      {
        question: "មុនពេល Merge កូដថ្មីចូល main branch ក្នុង GitHub Workflow តើយើងគួរធ្វើអ្វី?",
        options: [
          "លុប Repository ចោល",
          "បង្កើត Pull Request (PR) និង Review កូដ",
          "Force push ដោយផ្ទាល់",
          "ប្តូរឈ្មោះ Folder",
        ],
        correctIndex: 1,
        explanation: "Pull Request អនុញ្ញាតឱ្យសមាជិកក្រុមពិនិត្យកូដ (Code Review) មុនពេល Merge ចូល main។",
      },
    ],
  },
  {
    id: "dhs7zI69-bg",
    title: "ស្វែងរកយកពី Folder structure Java spring boot",
    trackId: "backend",
    level: "Beginner",
    duration: "7:47",
    publishedAt: "2026-12-12T10:34:48+00:00",
    thumbnail: "https://i.ytimg.com/vi/dhs7zI69-bg/hqdefault.jpg",
    summaryKm:
      "ការរៀបចំរចនាសម្ព័ន្ធ Folder និង Package ក្នុងគម្រោង Java Spring Boot ឱ្យមានរបៀបរៀបរយ៖ Controller, Service, Repository និង Model/Entity។",
    summaryEn:
      "Understand standard Java Spring Boot project folder and package structure: controllers, services, repositories, and entities.",
    keyTopics: ["Java Spring Boot", "Layered Architecture", "Controller / Service / Repository", "Maven / Gradle"],
  },
  {
    id: "NqSodkK6aLw",
    title: "Java spring boot VS ASP.NET",
    trackId: "backend",
    level: "Beginner",
    duration: "4:52",
    publishedAt: "2026-12-12T10:33:56+00:00",
    thumbnail: "https://i.ytimg.com/vi/NqSodkK6aLw/hqdefault.jpg",
    summaryKm:
      "ការប្រៀបធៀបរវាង Java Spring Boot និង ASP.NET Core លើភាសា ប្រសិទ្ធភាព ប្រព័ន្ធ Ecosystem និងឱកាសការងារដើម្បីជ្រើសរើសតាមគម្រោង។",
    summaryEn:
      "Side-by-side comparison of Java Spring Boot and ASP.NET Core across ecosystem, performance, and developer experience.",
    keyTopics: ["Spring Boot", "ASP.NET Core", "Backend Comparison", "Enterprise"],
  },
  {
    id: "Kw39kwIfeJ0",
    title: "imgdb សម្រាប់ store រូបភាព",
    trackId: "cloud-tools",
    level: "Beginner",
    duration: "0:59",
    publishedAt: "2026-12-11T09:26:42+00:00",
    thumbnail: "https://i.ytimg.com/vi/Kw39kwIfeJ0/hqdefault.jpg",
    summaryKm:
      "ណែនាំរហ័សអំពីការប្រើប្រាស់ ImgDB សម្រាប់ផ្ទុក និងទាញយក URL រូបភាពសម្រាប់ប្រើក្នុងគម្រោង Web និង Mobile។",
    summaryEn:
      "Quick guide to hosting and retrieving image URLs via ImgDB for web and mobile applications.",
    keyTopics: ["Image Hosting", "ImgDB", "Media Storage", "API"],
  },
  {
    id: "8XI8QXAtyoY",
    title: "របៀបបង្កើត key សម្រាប់ connection project យើងជាមួយ google account",
    trackId: "cloud-tools",
    level: "Intermediate",
    duration: "2:31",
    publishedAt: "2026-12-11T09:25:31+00:00",
    thumbnail: "https://i.ytimg.com/vi/8XI8QXAtyoY/hqdefault.jpg",
    summaryKm:
      "ជំហានបង្កើត API Key / Credentials និង App Password ដើម្បីភ្ជាប់គម្រោង Software របស់យើងជាមួយគណនី Google។",
    summaryEn:
      "Step-by-step instructions to generate credentials and connection keys for integrating your app with a Google Account.",
    keyTopics: ["Google Account", "API Key", "Credentials", "Integration"],
  },
  {
    id: "WUWbvhgeOdM",
    title: "របៀបបង្កើត email bot សម្រាប់ភ្ជាប់ទៅកាន់google sheet ដែលជុំនួស ការdb",
    trackId: "cloud-tools",
    level: "Intermediate",
    duration: "3:24",
    publishedAt: "2026-12-08T18:06:17+00:00",
    thumbnail: "https://i.ytimg.com/vi/WUWbvhgeOdM/hqdefault.jpg",
    summaryKm:
      "បង្កើត Email Bot ស្វ័យប្រវត្តិដែលភ្ជាប់ទៅកាន់ Google Sheets ដើម្បីរក្សាទុកទិន្នន័យជំនួស Database សម្រាប់គម្រោងខ្នាតតូច។",
    summaryEn:
      "Build an automated email bot connected to Google Sheets to store records without provisioning a traditional database.",
    keyTopics: ["Email Bot", "Google Sheets", "Automation", "No-DB Storage"],
  },
  {
    id: "LDuMJ8IoO2I",
    title: "31-VueJs for beginner",
    trackId: "devops-code",
    level: "Beginner",
    publishedAt: "2025-02-09T03:00:42+00:00",
    thumbnail: "https://i.ytimg.com/vi/LDuMJ8IoO2I/hqdefault.jpg",
    summaryKm:
      "មេរៀន Vue.js សម្រាប់អ្នកចាប់ផ្តើមដំបូង ក្នុងកម្រង Playlist មេរៀន ដើម្បីបង្កើត Frontend Web App។",
    summaryEn:
      "Vue.js beginner tutorial from the Lessons playlist for building reactive frontend interfaces.",
    keyTopics: ["Vue.js", "Frontend", "Components"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "2FjV1Iu1s2g",
    title: "រៀនរូបមន្តMicrosoft Excel 2021",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-05-19T15:39:09+00:00",
    thumbnail: "https://i.ytimg.com/vi/2FjV1Iu1s2g/hqdefault.jpg",
    summaryKm:
      "សិក្សារូបមន្តសំខាន់ៗក្នុង Microsoft Excel 2021 សម្រាប់ការគណនា និងគ្រប់គ្រងទិន្នន័យការិយាល័យ។",
    summaryEn: "Essential Microsoft Excel 2021 formulas for calculations and office spreadsheets.",
    keyTopics: ["Microsoft Excel", "Formulas", "Spreadsheets"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "HsvVMZRoHVI",
    title: "របៀបកំណត់Tab និងដោះTabនៅក្នុងMicrosoft Word 2019",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-05-04T09:03:42+00:00",
    thumbnail: "https://i.ytimg.com/vi/HsvVMZRoHVI/hqdefault.jpg",
    summaryKm:
      "របៀបកំណត់ Tab Stops និងដោះ Tab ក្នុង Microsoft Word 2019 ដើម្បីតម្រឹមអត្ថបទឱ្យស្អាតត្រឹមត្រូវ។",
    summaryEn: "How to set and clear Tab stops in Microsoft Word 2019 for clean document alignment.",
    keyTopics: ["Microsoft Word", "Tab Stops", "Formatting"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "AUKY73Scmvs",
    title:
      "របៀបដាក់show tex boundaries​ ដាក់បន្ទាត់ជាCentimetersនិងដាក់បន្ទាត់ Microsoft word 2019",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-09T00:39:15+00:00",
    thumbnail: "https://i.ytimg.com/vi/AUKY73Scmvs/hqdefault.jpg",
    summaryKm:
      "ការបង្ហាញ Text Boundaries, កំណត់ខ្នាតបន្ទាត់ជា Centimeters និងបើក Ruler ក្នុង Microsoft Word 2019។",
    summaryEn: "Enable Text Boundaries, switch ruler units to Centimeters, and show rulers in Word 2019.",
    keyTopics: ["Microsoft Word", "Ruler & Units", "Page Setup"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "hSIw8Qms_Ag",
    title: "របៀបប្ដូរពណ៌នៅក្នុង Microsoft Word 2019",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-03T03:58:08+00:00",
    thumbnail: "https://i.ytimg.com/vi/hSIw8Qms_Ag/hqdefault.jpg",
    summaryKm:
      "របៀបប្តូរ Theme Color និងពណ៌ផ្ទៃខាងក្រោយនៃកម្មវិធី Microsoft Word 2019 (Dark / White / Colorful)។",
    summaryEn: "How to customize the interface theme and color in Microsoft Word 2019.",
    keyTopics: ["Microsoft Word", "Theme", "UI Settings"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "UR9RQZXANEI",
    title: "របៀបបង្កើតsmartart Microsoft Word 2019",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-03-31T14:21:59+00:00",
    thumbnail: "https://i.ytimg.com/vi/UR9RQZXANEI/hqdefault.jpg",
    summaryKm:
      "របៀបបញ្ចូល និងកែសម្រួលដ្យាក្រាម SmartArt ក្នុង Microsoft Word 2019 សម្រាប់បង្ហាញរចនាសម្ព័ន្ធ និងដំណើរការ។",
    summaryEn: "Create and customize SmartArt diagrams in Microsoft Word 2019.",
    keyTopics: ["Microsoft Word", "SmartArt", "Diagrams"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "XnWivWG827M",
    title: "របៀបបង្កើតកម្មវិធីshut down នៅលើកុំព្យូទ័រ",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-12T12:40:00+00:00",
    thumbnail: "https://i.ytimg.com/vi/XnWivWG827M/hqdefault.jpg",
    summaryKm:
      "គន្លឹះបង្កើត Shortcut បិទម៉ាស៊ីនកុំព្យូទ័ររហ័សនៅលើ Windows Desktop។",
    summaryEn: "Create a quick one-click Shutdown shortcut on your Windows desktop.",
    keyTopics: ["Windows Tips", "Shortcuts", "Computer Basics"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "IlpS_SVvYdo",
    title: "របៀបប្ដូរពណ៌នៅលើអេក្រងComputerងាយៗ",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-02T13:55:03+00:00",
    thumbnail: "https://i.ytimg.com/vi/IlpS_SVvYdo/hqdefault.jpg",
    summaryKm:
      "របៀបផ្លាស់ប្តូរ Accent Color និង Personalization លើអេក្រង់កុំព្យូទ័រ Windows។",
    summaryEn: "Easily change screen accent colors and personalization settings on Windows.",
    keyTopics: ["Windows", "Display", "Personalization"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "Uw3poRhTc_c",
    title: "របៀបបង្កើតgmailក្នងទូរស័ព្ទ",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-10T13:36:08+00:00",
    thumbnail: "https://i.ytimg.com/vi/Uw3poRhTc_c/hqdefault.jpg",
    summaryKm:
      "ការណែនាំជាជំហានៗក្នុងការបង្កើតគណនី Gmail ថ្មីនៅលើទូរស័ព្ទដៃ។",
    summaryEn: "Step-by-step guide to creating a new Gmail account on a smartphone.",
    keyTopics: ["Gmail", "Mobile", "Digital Literacy"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "EPY5u7gNnyY",
    title: "របៀបបង្កើតfacebook",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-13T13:45:48+00:00",
    thumbnail: "https://i.ytimg.com/vi/EPY5u7gNnyY/hqdefault.jpg",
    summaryKm:
      "របៀបចុះឈ្មោះបង្កើតគណនី Facebook សម្រាប់អ្នកចាប់ផ្តើមប្រើប្រាស់ដំបូង។",
    summaryEn: "Beginner tutorial on creating a Facebook account safely.",
    keyTopics: ["Social Media", "Account Setup"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "JalrkIwcdX8",
    title: "របៀបលុបtelegram2023",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-26T02:36:03+00:00",
    thumbnail: "https://i.ytimg.com/vi/JalrkIwcdX8/hqdefault.jpg",
    summaryKm:
      "របៀបលុបគណនី Telegram ឱ្យបានត្រឹមត្រូវ និងសុវត្ថិភាព។",
    summaryEn: "How to properly delete a Telegram account.",
    keyTopics: ["Telegram", "Account Privacy"],
    isFromPlaylist: "មេរៀន",
  },
  {
    id: "QPM5asQe6ng",
    title:
      "ពន្យល់ពាក្យ គន្លឹះរឿងអក្សរសិល្ប៍នៅ មេរៀនគ្រប់កម្រិតថ្នាក់នៅក្នុងtelegram",
    trackId: "office-basics",
    level: "Beginner",
    publishedAt: "2023-04-24T14:56:17+00:00",
    thumbnail: "https://i.ytimg.com/vi/QPM5asQe6ng/hqdefault.jpg",
    summaryKm:
      "ណែនាំប្រភពពន្យល់ពាក្យ និងគន្លឹះរឿងអក្សរសិល្ប៍ខ្មែរសម្រាប់សិស្សានុសិស្សគ្រប់កម្រិតថ្នាក់តាម Telegram។",
    summaryEn: "Using Telegram study resources for Khmer literature vocabulary and lesson summaries.",
    keyTopics: ["Khmer Literature", "Study Resources", "Telegram"],
    isFromPlaylist: "មេរៀន",
  },
];

// Older music/non-lesson video IDs on the channel so auto-sync keeps the learning portal focused
export const NON_LESSON_VIDEO_IDS = new Set([
  "CSkH9F4lyj8",
  "BBm22OHVJUA",
  "2oNc4Fa2-f4",
  "oMlRb0jc2aw",
  "kVjkyYQH9R0",
  "BTJbnKYRi3M",
]);

export function inferTrackFromTitle(title: string): TrackId {
  const t = title.toLowerCase();
  if (
    t.includes("spring") ||
    t.includes("asp.net") ||
    t.includes("microservice") ||
    t.includes("auth") ||
    t.includes("security") ||
    t.includes("backend") ||
    t.includes("java") ||
    t.includes("api")
  ) {
    return "backend";
  }
  if (
    t.includes("python") ||
    t.includes("docker") ||
    t.includes("github") ||
    t.includes("git") ||
    t.includes("vue") ||
    t.includes("react") ||
    t.includes("next") ||
    t.includes("code") ||
    t.includes("lesson")
  ) {
    return "devops-code";
  }
  if (
    t.includes("google") ||
    t.includes("sheet") ||
    t.includes("imgdb") ||
    t.includes("bot") ||
    t.includes("key") ||
    t.includes("cloud") ||
    t.includes("db")
  ) {
    return "cloud-tools";
  }
  return "office-basics";
}
