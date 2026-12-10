export type SkillCategoryId =
  | 'frontend-ui'
  | 'visual-media'
  | 'diagram-explainer'
  | 'testing-dev'
  | 'chinese-writing'
  | 'personal-tools';

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  badgeVariant: 'primary' | 'info' | 'success' | 'warning' | 'secondary' | 'soft';
}

export interface SkillItem {
  id: string;
  name: string;
  folder: string;
  category: SkillCategoryId;
  subGroup: string;
  summary: string;
  description: string;
  tags: string[];
  triggerExample: string;
  note?: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend-ui',
    label: '前端 UI 与动效',
    shortLabel: '前端 UI',
    description: '界面设计、审美规范、老项目改版、特定风格体系与微交互动效',
    badgeVariant: 'primary',
  },
  {
    id: 'visual-media',
    label: '视觉出图与媒体',
    shortLabel: '视觉出图',
    description: '网页/移动端设计稿出图、图转代码、品牌 VI、海报与艺术短片',
    badgeVariant: 'info',
  },
  {
    id: 'diagram-explainer',
    label: '架构图与科普',
    shortLabel: '架构科普',
    description: '交互式 SVG 架构图、时序图、数据流与工程原理教学网站',
    badgeVariant: 'success',
  },
  {
    id: 'testing-dev',
    label: '测试与开发辅助',
    shortLabel: '测试开发',
    description: '测试用例生成、项目排障、浏览器自动化与完整代码输出控制',
    badgeVariant: 'warning',
  },
  {
    id: 'chinese-writing',
    label: '中文写作与润色',
    shortLabel: '中文写作',
    description: '中文去 AI 味润色、克制准确的技术文档与界面文案规范',
    badgeVariant: 'secondary',
  },
  {
    id: 'personal-tools',
    label: '个人实用工具',
    shortLabel: '实用工具',
    description: 'OSS 归档巡检、小学数学题生成与本地实时天气查询',
    badgeVariant: 'soft',
  },
];

export const INSTALLED_SKILLS: SkillItem[] = [
  // 1. 前端 UI 设计、改版与动效（14）
  {
    id: 'frontend-design',
    name: 'frontend-design',
    folder: 'frontend',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: '构建有设计感、生产级的前端界面、组件与落地页，规避千篇一律的 AI 审美。',
    description:
      'Create distinctive, production-grade frontend interfaces with high design quality for web components, pages, artifacts, posters, or applications.',
    tags: ['React', 'HTML/CSS', '落地页', '通用主力'],
    triggerExample: '帮我用 frontend-design 设计一个现代感强的产品首页',
  },
  {
    id: 'impeccable',
    name: 'impeccable',
    folder: 'impeccable',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: '全流程前端 UI/UX 设计、审校、打磨、无障碍检查与 DESIGN.md 设计系统沉淀。',
    description:
      'Design, redesign, shape, critique, audit, polish, simplify, harden, animate, or improve frontend interfaces and capture design systems (DESIGN.md, tokens).',
    tags: ['UI 评审', 'UX 审计', 'DESIGN.md', '无障碍'],
    triggerExample: '用 impeccable 审计当前页面的视觉层级、排版和无障碍细节',
  },
  {
    id: 'oil-ui',
    name: 'oil-ui',
    folder: 'oil-ui',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: '支持探索视觉方向、生成 3 风格同屏 HTML 对比页、排查规范冲突并基于截图打磨。',
    description:
      'UI/UX design skill with visual direction exploration, 3-direction side-by-side HTML comparison, DESIGN.md conflict checks, and real-browser screenshot review.',
    tags: ['多风格对比', '截图打磨', '方向探索', '中文友好'],
    triggerExample: '用 oil-ui 帮我生成 3 个不同视觉方向的同屏对比页',
  },
  {
    id: 'high-end-visual-design',
    name: 'high-end-visual-design',
    folder: 'soft-skill',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: '高端设计机构水准视觉规范，精确约束字体、间距、阴影、卡片结构与动效质感。',
    description:
      'Defines exact fonts, spacing, shadows, card structures, and animations that make a website feel like a high-end agency build while blocking generic defaults.',
    tags: ['Agency 质感', '排版间距', '高级感'],
    triggerExample: '按 high-end-visual-design 的标准重构这套卡片和排版层次',
  },
  {
    id: 'design-taste-frontend',
    name: 'design-taste-frontend',
    folder: 'taste-skill',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: 'Anti-slop 前端设计技能（v2 默认版），根据需求推导合适的设计方向并严格自检。',
    description:
      'Anti-slop frontend skill (v2) for landing pages, portfolios, and redesigns. Infers design direction, applies real design systems, and enforces pre-flight checks.',
    tags: ['Anti-slop', 'v2 默认', '作品集', '改版'],
    triggerExample: '使用 design-taste-frontend 为个人作品集定制非模板化的页面',
  },
  {
    id: 'design-taste-frontend-v1',
    name: 'design-taste-frontend-v1',
    folder: 'taste-skill-v1',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: 'design-taste-frontend 的初代兼容版本，仅用于依赖 v1 精确行为的历史项目。',
    description:
      'Original v1 taste-skill preserved for projects depending on its exact behavior. Prefer design-taste-frontend (v2) for new work.',
    tags: ['v1 兼容', '可精简'],
    triggerExample: '按 design-taste-frontend-v1 维持旧项目的视觉实现规范',
    note: '与 design-taste-frontend (v2) 功能重叠，若无旧项目依赖可考虑移除。',
  },
  {
    id: 'stitch-design-taste',
    name: 'stitch-design-taste',
    folder: 'stitch-skill',
    category: 'frontend-ui',
    subGroup: '综合设计与评审',
    summary: '面向 Google Stitch 的语义化设计系统技能，输出 Agent 友好的高水准 DESIGN.md。',
    description:
      'Semantic Design System Skill for Google Stitch. Generates agent-friendly DESIGN.md files enforcing strict typography, calibrated color, and micro-motion.',
    tags: ['Google Stitch', 'DESIGN.md', '设计系统'],
    triggerExample: '用 stitch-design-taste 为这个产品生成一份语义化 DESIGN.md',
  },
  {
    id: 'kill-ai-slop',
    name: 'kill-ai-slop',
    folder: 'kill-ai-slop',
    category: 'frontend-ui',
    subGroup: '去 AI 味与老项目升级',
    summary: '识别并清除网页中的 AI 模板味视觉（紫蓝渐变、徽章滥用、发光圆点等）与套话文案。',
    description:
      'Find and remove AI slop — generic visual and copy tics like indigo-violet gradients, badge spam, glassmorphism overuse, and AI copywriting voice.',
    tags: ['去 AI 味', '视觉清理', '文案去模板'],
    triggerExample: '用 kill-ai-slop 全面扫描并清理当前落地页的 AI 模板味',
  },
  {
    id: 'redesign-existing-projects',
    name: 'redesign-existing-projects',
    folder: 'redesign-skill',
    category: 'frontend-ui',
    subGroup: '去 AI 味与老项目升级',
    summary: '先审计现有网站/App 的视觉短板，在不破坏原有业务逻辑的前提下完成质感升级。',
    description:
      'Upgrades existing websites and apps to premium quality by auditing current design, removing generic patterns, and upgrading UI without breaking functionality.',
    tags: ['老项目翻新', '无损升级', '全框架通用'],
    triggerExample: '用 redesign-existing-projects 在保留功能的前提下翻新这个后台界面',
  },
  {
    id: 'apple-liquid-glass',
    name: 'apple-liquid-glass',
    folder: 'apple-design-skill',
    category: 'frontend-ui',
    subGroup: '特定视觉风格',
    summary: 'Apple / macOS Liquid Glass 液态玻璃风 UI，包含浅灰白基底、细分隔线与弹簧动效。',
    description:
      'Build Apple-grade web UI with the macOS Liquid Glass aesthetic: light grey-white ground, hairline dividers, restrained negative-tracking type, and fluid springs.',
    tags: ['苹果风', '液态玻璃', 'Tokens', '自检清单'],
    triggerExample: '用 apple-liquid-glass 风格做一个 macOS 质感的设置面板',
  },
  {
    id: 'minimalist-ui',
    name: 'minimalist-ui',
    folder: 'minimalist-skill',
    category: 'frontend-ui',
    subGroup: '特定视觉风格',
    summary: '极简编辑风 UI：暖单色系、强排版对比、扁平 Bento 网格与柔和马卡龙色，无重阴影。',
    description:
      'Clean editorial-style interfaces with warm monochrome palette, typographic contrast, flat bento grids, and muted pastels — no gradients or heavy shadows.',
    tags: ['极简编辑风', '暖单色', 'Bento 网格'],
    triggerExample: '用 minimalist-ui 风格做一个干净的阅读与笔记展示页',
  },
  {
    id: 'industrial-brutalist-ui',
    name: 'industrial-brutalist-ui',
    folder: 'brutalist-skill',
    category: 'frontend-ui',
    subGroup: '特定视觉风格',
    summary: '工业粗野主义 UI：融合瑞士平面网格与军工终端美学，呈现解密蓝图般的数据界面。',
    description:
      'Raw mechanical interfaces fusing Swiss typographic print with military terminal aesthetics: rigid grids, extreme type scale contrast, and utilitarian color.',
    tags: ['粗野主义', '瑞士网格', '工程蓝图'],
    triggerExample: '用 industrial-brutalist-ui 设计一个硬核数据监控仪表盘',
  },
  {
    id: 'oil-motion-effect',
    name: 'oil-motion-effect',
    folder: 'oil-motion-effect',
    category: 'frontend-ui',
    subGroup: '动效工程',
    summary: '界面微交互、弹层转场、一镜到底与列表动效调优，支持脚本体检与逐帧截图看手感。',
    description:
      'Design, implement, and refine web/app UI motion: press feedback, state transitions, modals, shared-element choreography, script audit, and frame-by-frame review.',
    tags: ['微交互', '转场手感', '逐帧验收'],
    triggerExample: '用 oil-motion-effect 优化抽屉弹出与卡片切换的物理手感',
  },
  {
    id: 'gpt-taste',
    name: 'gpt-taste',
    folder: 'gpt-tasteskill',
    category: 'frontend-ui',
    subGroup: '动效工程',
    summary: '高级 UX/UI 与 GSAP 动效工程：支持 Python 随机布局变化、AIDA 结构与 ScrollTrigger。',
    description:
      'UX/UI & Advanced GSAP Motion Engineer enforcing Python-driven layout variance, strict AIDA page structure, gapless bento grids, and GSAP ScrollTriggers.',
    tags: ['GSAP', 'ScrollTrigger', 'AIDA 结构'],
    triggerExample: '用 gpt-taste 打造带 GSAP 滚动钉住与叠层动画的品牌官网',
  },

  // 2. 视觉出图、图转代码与创意媒体（6）
  {
    id: 'imagegen-frontend-web',
    name: 'imagegen-frontend-web',
    folder: 'imagegen-frontend-web',
    category: 'visual-media',
    subGroup: '界面概念出图',
    summary: '网页设计参考图生成规范：严格要求每个 section 单独生成一张高可读横版图。',
    description:
      'Generates premium website design references with one separate horizontal image per section, varied compositions, and a single consistent palette.',
    tags: ['Web 设计稿', '分块出图', '视觉参考'],
    triggerExample: '用 imagegen-frontend-web 为 6 个区块的 SaaS 官网分别生成参考图',
  },
  {
    id: 'imagegen-frontend-mobile',
    name: 'imagegen-frontend-mobile',
    folder: 'imagegen-frontend-mobile',
    category: 'visual-media',
    subGroup: '界面概念出图',
    summary: '移动端 iOS/Android App 高保真界面概念图生成，默认带质感手机样机（仅出图）。',
    description:
      'Mobile app image-generation skill for app-native iOS/Android screen concepts inside subtle phone mockups with clean hierarchy and multi-screen consistency.',
    tags: ['移动端 UI', '手机样机', '纯出图'],
    triggerExample: '用 imagegen-frontend-mobile 输出一组习惯追踪 App 的 3 屏概念图',
  },
  {
    id: 'image-to-code',
    name: 'image-to-code',
    folder: 'image-to-code-skill',
    category: 'visual-media',
    subGroup: '图转代码',
    summary: '先按区块生成清晰的大尺寸设计图，深度解析视觉细节后再 1:1 编码还原成网页。',
    description:
      'Generates large, section-specific design images first, deeply analyzes them, and implements the website to match them closely without nested-card clutter.',
    tags: ['先图后码', '高保真还原', '多区块'],
    triggerExample: '用 image-to-code 先生成首屏和特性区视觉图，再还原成前端代码',
  },
  {
    id: 'brandkit',
    name: 'brandkit',
    folder: 'brandkit',
    category: 'visual-media',
    subGroup: '品牌与创意视觉',
    summary: '高端品牌视觉规范与 Logo/VI 识别系统出图，适配极简、暗黑科技、文化与奢品方向。',
    description:
      'Brand-kit image generation for brand-guidelines boards, logo systems, identity decks, and visual-world presentations with refined grids and mockups.',
    tags: ['Logo 概念', 'VI 规范板', '品牌样机'],
    triggerExample: '用 brandkit 为我的独立开发者工具生成一套暗黑科技风 VI 展示板',
  },
  {
    id: 'heytea-doodle-poster',
    name: 'heytea-doodle-poster',
    folder: 'heytea-style',
    category: 'visual-media',
    subGroup: '品牌与创意视觉',
    summary: '将生活实物照片转化为喜茶风简笔画涂鸦海报，提供儿童歪扭手写字与无字小人双模板。',
    description:
      'Turn an uploaded life photo into HEYTEA-inspired object-and-doodle poster concepts with rough childlike marker lettering or primitive black-line micro-worker scenes.',
    tags: ['喜茶风', '简笔画海报', '实物涂鸦'],
    triggerExample: '把这张咖啡照片用 heytea-doodle-poster 做成白底小人涂鸦海报',
  },
  {
    id: 'circular-world-film',
    name: 'circular-world-film',
    folder: 'circular-world-film',
    category: 'visual-media',
    subGroup: '影像短片',
    summary: '制作 20.08 秒复古颗粒感圆形地平线艺术短片，支持静图慢推与图生视频两条渲染路线。',
    description:
      'Create a tactile, grainy circular-horizon art film with a locked 20.08s edit, progressive vintage type, matching loop scene, and frame-accurate renderer.',
    tags: ['20.08s 短片', '复古颗粒', '视频渲染'],
    triggerExample: '用 circular-world-film 策划并渲染一支京都四季主题的圆形地平线短片',
  },

  // 3. 架构可视化与交互式科普（2）
  {
    id: 'archify',
    name: 'archify',
    folder: 'archify',
    category: 'diagram-explainer',
    subGroup: '系统架构图',
    summary: '生成可探索的独立 HTML/SVG 架构图、时序图、数据流与状态机，支持亮暗主题与多格式导出。',
    description:
      'Create polished, validated architecture, workflow, sequence, data-flow, and state diagrams as standalone HTML with inline SVG, themes, trace motion, and exports.',
    tags: ['SVG 架构图', 'Mermaid 美化', 'PNG/WebM 导出'],
    triggerExample: '用 archify 把这段微服务调用链路画成可交互的暗黑/亮色架构图',
  },
  {
    id: 'interactive-explainer-site',
    name: 'interactive-explainer-site',
    folder: 'interactive-explainer-site',
    category: 'diagram-explainer',
    subGroup: '工程原理科普',
    summary: '构建 Ohmwork / Gearwork 风格的交互式原理教学与工程科普网站，含 100% 响应式 SVG 实验室。',
    description:
      'Build first-principles educational & engineering explainer websites with reactive inline SVG animations, playable 16:9 lessons, interactive labs, and calculators.',
    tags: ['互动科普', 'SVG 实验室', '第一性原理'],
    triggerExample: '用 interactive-explainer-site 做一个可动手调节参数的齿轮传动原理网站',
  },

  // 4. 测试、排查与开发辅助（5）
  {
    id: 'testcase-generator',
    name: 'testcase-generator',
    folder: 'testcase-generator',
    category: 'testing-dev',
    subGroup: '质量测试',
    summary: '基于 PRD/需求文档生成覆盖正向、逆向、异常与并发场景的测试用例，输出 Markdown 与 Excel 导出脚本。',
    description:
      'Generate comprehensive test cases covering positive, negative, exception, and concurrency scenarios from PRD docs with Markdown checklist and .xlsx export script.',
    tags: ['PRD 拆解', '测试用例', 'Excel 导出'],
    triggerExample: '根据这份支付退款 PRD，用 testcase-generator 生成完整测试用例和导出脚本',
  },
  {
    id: 'html-testcase-generator',
    name: 'html-testcase-generator',
    folder: 'html-testcase-generator',
    category: 'testing-dev',
    subGroup: '质量测试',
    summary: '解析 HTML 原型文件的文字与图片，结合视觉对齐、边界等价类推理与 UI 一致性生成测试用例。',
    description:
      'Parse HTML files (text and images) combining visual alignment, interaction boundary/equivalence reasoning, and UI consistency verification to generate test cases.',
    tags: ['HTML 解析', '视觉对齐', '边界值测试'],
    triggerExample: '解析这个原型 .html 文件，用 html-testcase-generator 补全页面交互用例',
  },
  {
    id: 'agiletc-troubleshooting',
    name: 'agiletc-troubleshooting',
    folder: 'agiletc-troubleshooting',
    category: 'testing-dev',
    subGroup: '专项排障',
    summary: '针对 AgileTC (CaseFlow) 项目的常见 Bug 类型诊断、调试定位指南与排查清单。',
    description:
      'Diagnostic reference, debugging workflow, and troubleshooting checklist for common legacy and newly introduced bugs in the AgileTC (CaseFlow) project.',
    tags: ['AgileTC', 'CaseFlow', 'Bug 诊断'],
    triggerExample: '参考 agiletc-troubleshooting 排查 CaseFlow 节点状态不同步的问题',
  },
  {
    id: 'ego-browser',
    name: 'ego-browser',
    folder: 'ego-browser',
    category: 'testing-dev',
    subGroup: '浏览器自动化',
    summary: '通过 ego-browser (ego-lite) 复用用户登录态进行网页操作、表单填写、截图采集与 QA 验收。',
    description:
      'Chromium browser automation for opening sites, filling forms, clicking, screenshots, data extraction, QA testing, and human-agent collaboration with logged-in context.',
    tags: ['Chromium', 'QA 验收', '人机协作'],
    triggerExample: '用 ego-browser 打开测试环境并走一遍下单回归流程',
  },
  {
    id: 'full-output-enforcement',
    name: 'full-output-enforcement',
    folder: 'output-skill',
    category: 'testing-dev',
    subGroup: '代码输出规范',
    summary: '强制完整代码输出，禁用省略号和占位符截断，超长文件时按规范干净分段输出。',
    description:
      'Overrides default LLM truncation behavior, enforces complete unabridged code generation, bans placeholder patterns, and handles token-limit splits cleanly.',
    tags: ['禁止省略', '完整输出', '无占位符'],
    triggerExample: '启用 full-output-enforcement，给我输出这个模块的完整可运行代码',
  },

  // 5. 中文写作与润色（2）
  {
    id: 'humanizer-zh',
    name: 'humanizer-zh',
    folder: 'humanizer-zh',
    category: 'chinese-writing',
    subGroup: '文章润色',
    summary: '编辑润色中文文章与评论，去除空话、重复和 AI 模板腔，保留原有事实与作者口吻。',
    description:
      'Edit Chinese articles, commentary, and docs to remove filler, repetition, and templated phrasing for more natural prose while preserving facts and author voice.',
    tags: ['去 AI 腔', '中文润色', '保留原声'],
    triggerExample: '用 humanizer-zh 帮我把这篇公众号草稿改得更自然、不那么像 AI 写的',
  },
  {
    id: 'tech-doc-style-chinese',
    name: 'tech-doc-style-chinese',
    folder: 'tech-doc-style-chinese',
    category: 'chinese-writing',
    subGroup: '技术文档',
    summary: '克制、准确、可扫读的中文技术文档、API 状态文案、操作手册与运维排障文档规范。',
    description:
      'Restrained, accurate, scannable Chinese technical writing style for docs, product/UI copy, API references, runbooks, and troubleshooting guides.',
    tags: ['技术文档', 'API 文案', '术语排版'],
    triggerExample: '按 tech-doc-style-chinese 规范校对这份接口文档和错误提示文案',
  },

  // 6. 个人工具与专项实用（3）
  {
    id: 'wechat-article-oss-check',
    name: 'wechat-article-oss-check',
    folder: 'wechat-article-oss-check',
    category: 'personal-tools',
    subGroup: '数据巡检',
    summary: '检查阿里云 OSS 上微信公众号文章归档数据的同步状态、文件统计明细并生成下载链接。',
    description:
      'Check Aliyun OSS sync status, file statistics, detailed listings, and download links for archived WeChat Official Account articles.',
    tags: ['阿里云 OSS', '公众号归档', '同步巡检'],
    triggerExample: '帮我查一下最近这个公众号的文章有没有同步到阿里云 OSS',
  },
  {
    id: 'math-generator',
    name: 'math-generator',
    folder: 'math-generator',
    category: 'personal-tools',
    subGroup: '学习资料',
    summary: '生成符合人教版小学 1–6 年级上下册教材的计算练习题（默认 80 道），导出可打印 .docx。',
    description:
      'Generate People’s Education Press (人教版) elementary school grades 1–6 arithmetic practice sheets (80 problems by default) formatted as printable .docx files.',
    tags: ['人教版数学', '口算题', 'Docx 打印'],
    triggerExample: '帮我生成一份人教版三年级上册的 80 道口算练习 Word 文档',
  },
  {
    id: 'local-weather',
    name: 'local-weather',
    folder: 'local-weather',
    category: 'personal-tools',
    subGroup: '生活信息',
    summary: '获取本地或指定城市的实时天气预报、气温变化与风力情况。',
    description:
      'Retrieve real-time weather forecast, temperature, and wind conditions for a specified city or the user’s current location.',
    tags: ['实时天气', '温湿度', '风力预报'],
    triggerExample: '查一下今天上海的实时天气和风力情况',
  },
];
