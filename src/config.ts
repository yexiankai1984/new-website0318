// =============================================================================
// 6+1管理者赋能项目知识库 配置文件
// =============================================================================
// 所有网站内容均在此配置 - 极简高级风格
// =============================================================================

// -----------------------------------------------------------------------------
// 网站基础配置
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "6+1管理者赋能项目知识库",
  description: "以德鲁克思想赋能管理者，系统化的管理培训课程，助力每一位管理者从优秀走向卓有成效",
  language: "zh-CN",
  keywords: "德鲁克,管理者赋能,管理培训,目标管理,团队建设,战略规划",
  ogImage: "/images/hero-banner.jpg",
  canonical: "",
};

// -----------------------------------------------------------------------------
// 导航配置
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "6+1管理者赋能",
  brandSubname: "",
  tagline: "德鲁克思想",
  navLinks: [
    { name: "首页", href: "#hero", icon: "Home" },
    { name: "德鲁克是谁", href: "#drucker", icon: "User" },
    { 
      name: "核心知识点工具", 
      href: "#courses", 
      icon: "BookOpen",
      dropdown: [
        { name: "立体化：角色定位与目标管理", href: "#course-1" },
        { name: "核动力：有效激励与授权", href: "#course-2" },
        { name: "全方位：教练与管理沟通", href: "#course-3" },
        { name: "终结者：问题分析与解决", href: "#course-4" },
        { name: "聚人心：人才培养与团队建设", href: "#course-5" },
        { name: "致方向：战略规划与经营计划", href: "#course-6" },
      ]
    },
    { 
      name: "共读经典", 
      href: "#reading", 
      icon: "Users",
      dropdown: [
        { name: "《卓有成效的管理者》", href: "#reading" },
      ]
    },
    { name: "主讲老师介绍", href: "#instructor", icon: "Award" },
    { name: "交付案例", href: "#testimonials", icon: "Star" },
    { name: "评价与留言", href: "#guestbook", icon: "Mail" },
  ],
  ctaButtonText: "开始学习",
};

// -----------------------------------------------------------------------------
// 预加载配置
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "6+1管理者赋能",
  brandSubname: "德鲁克思想",
  yearText: "Est. 2024",
};

// -----------------------------------------------------------------------------
// Hero 区域配置
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  subtitle: string;
  subtitle2: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "现代管理学之父",
  mainTitle: "6+1管理者赋能项目知识库",
  subtitle: "以德鲁克思想赋能管理者",
  subtitle2: "系统化的管理培训课程，助力每一位管理者从优秀走向卓有成效",
  ctaButtonText: "探索课程",
  ctaTarget: "#courses",
  stats: [
    { value: 6, suffix: "门", label: "核心课程" },
    { value: 50, suffix: "+", label: "落地工具" },
    { value: 10000, suffix: "+", label: "学员收益" },
    { value: 80, suffix: "%", label: "复购率" },
    { value: 99, suffix: "%", label: "学员满意度" },
  ],
  decorativeText: "",
  backgroundImage: "/images/hero-banner.jpg",
};

// -----------------------------------------------------------------------------
// 德鲁克介绍配置
// -----------------------------------------------------------------------------
export interface DruckerTimeline {
  year: string;
  event: string;
}

export interface DruckerBook {
  title: string;
  year: string;
  description: string;
}

export interface DruckerCoreIdea {
  title: string;
  description: string;
}

export interface DruckerIntroConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  quote: {
    text: string;
    attribution: string;
  };
  timeline: DruckerTimeline[];
  coreIdeas: DruckerCoreIdea[];
  books: DruckerBook[];
  image: string;
}

export const druckerIntroConfig: DruckerIntroConfig = {
  scriptText: "管理大师",
  subtitle: "彼得·德鲁克",
  mainTitle: "德鲁克是谁",
  introText: "彼得·德鲁克（Peter F. Drucker，1909-2005）是20世纪最具影响力的管理思想家，被誉为「现代管理学之父」。他的管理思想深刻影响了全球无数企业和管理者，至今仍是指引管理实践的重要灯塔。",
  quote: {
    text: "管理的本质不在于'知'而在于'行'；其验证不在于逻辑，而在于成果；其唯一权威就是成就。",
    attribution: "彼得·德鲁克"
  },
  timeline: [
    { year: "1909", event: "出生于奥地利维也纳" },
    { year: "1937", event: "移居美国，开始管理咨询生涯" },
    { year: "1943", event: "担任通用汽车公司顾问" },
    { year: "1954", event: "出版《管理的实践》，奠定现代管理学基础" },
    { year: "1966", event: "出版《卓有成效的管理者》" },
    { year: "2002", event: "获颁美国总统自由勋章" },
    { year: "2005", event: "逝世，享年95岁" },
  ],
  coreIdeas: [
    {
      title: "目标管理",
      description: "MBO（Management by Objectives）强调通过设定明确目标来提升组织效能"
    },
    {
      title: "知识工作者",
      description: "首次提出知识工作者概念，强调知识经济时代的人力资本价值"
    },
    {
      title: "创新与企业家精神",
      description: "创新是组织持续发展的动力，企业家精神是每个组织都应培养的能力"
    },
    {
      title: "顾客导向",
      description: "企业的唯一目的是创造顾客，营销和创新是实现这一目的的手段"
    },
    {
      title: "分权与授权",
      description: "有效的管理需要适当的分权，让每个人都能发挥所长"
    },
    {
      title: "社会责任",
      description: "企业不仅是经济组织，更应当承担社会责任，成为良好的社会公民"
    }
  ],
  books: [
    {
      title: "《管理的实践》",
      year: "1954",
      description: "奠定现代管理学基础的里程碑之作"
    },
    {
      title: "《卓有成效的管理者》",
      year: "1966",
      description: "管理者必读的效率提升指南"
    },
    {
      title: "《创新与企业家精神》",
      year: "1985",
      description: "系统阐述创新理论与企业家精神"
    },
    {
      title: "《21世纪的管理挑战》",
      year: "1999",
      description: "面向未来的管理思考与洞见"
    }
  ],
  image: "/images/drucker.jpg",
};

// -----------------------------------------------------------------------------
// 课程展示配置
// -----------------------------------------------------------------------------
export interface Course {
  id: string;
  name: string;
  subtitle: string;
  module: string;
  image: string;
  description: string;
  knowledgePoints: string[];
  tools: string[];
  assignments: string[];
  testQuestions: {
    choice: string[];
    fillBlank: string[];
  };
}

export interface CourseFeature {
  icon: string;
  title: string;
  description: string;
}

export interface CourseQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface CourseShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  courses: Course[];
  features: CourseFeature[];
  quote: CourseQuote;
}

export const courseShowcaseConfig: CourseShowcaseConfig = {
  scriptText: "系统课程体系",
  subtitle: "六门核心课程",
  mainTitle: "核心知识点工具",
  courses: [
    {
      id: "course-1",
      name: "立体化",
      subtitle: "角色定位与目标管理",
      module: "模块一",
      image: "/images/course-1.jpg",
      description: "帮助管理者清晰认知自身角色，建立立体化的目标管理体系，实现从执行者到管理者的转变。",
      knowledgePoints: [
        "管理者的三重角色：执行者、协调者、领导者",
        "目标管理的SMART原则",
        "OKR与KPI的融合应用",
        "目标分解与责任落实",
        "德鲁克的目标管理思想精髓"
      ],
      tools: [
        "角色定位矩阵",
        "目标分解树",
        "OKR制定模板",
        "绩效对话指南",
        "目标追踪仪表盘"
      ],
      assignments: [
        "完成个人角色定位分析",
        "制定季度OKR目标",
        "与下属进行目标对齐对话",
        "建立团队目标追踪机制"
      ],
      testQuestions: {
        choice: [
          "管理者的三重角色不包括以下哪项？A.执行者 B.监督者 C.协调者 D.领导者",
          "SMART原则中'A'代表什么？A.可实现的 B.可衡量的 C.相关的 D.有时限的",
          "OKR与KPI的主要区别在于？A.目标设定方式 B.考核周期 C.应用场景 D.以上都是"
        ],
        fillBlank: [
          "德鲁克提出的目标管理核心思想是：_____",
          "目标分解应遵循的原则是：自上而下分解，_____"
        ]
      }
    },
    {
      id: "course-2",
      name: "核动力",
      subtitle: "有效激励与授权",
      module: "模块二",
      image: "/images/course-2.jpg",
      description: "掌握激励理论与授权技巧，激发团队内在动力，打造高绩效团队的核心引擎。",
      knowledgePoints: [
        "激励理论：马斯洛需求层次与赫茨伯格双因素",
        "内在激励与外在激励的平衡",
        "授权的艺术：何时授权、授权给谁、如何授权",
        "授权后的跟进与反馈机制",
        "德鲁克的激励观：让每个人发挥所长"
      ],
      tools: [
        "激励类型诊断表",
        "授权决策矩阵",
        "任务授权清单",
        "激励效果评估表",
        "员工能力发展计划"
      ],
      assignments: [
        "识别团队成员的激励偏好",
        "设计一项授权计划",
        "实施一次有效授权",
        "记录授权后的反馈与调整"
      ],
      testQuestions: {
        choice: [
          "赫茨伯格双因素理论中的保健因素不包括？A.薪酬 B.成就感 C.工作条件 D.人际关系",
          "授权的第一步是？A.选择合适的人 B.明确任务目标 C.评估风险 D.建立反馈机制",
          "德鲁克认为最有效的激励是？A.金钱激励 B.内在激励 C.晋升激励 D.荣誉激励"
        ],
        fillBlank: [
          "授权的核心是：_____",
          "激励的本质是：满足人的_____"
        ]
      }
    },
    {
      id: "course-3",
      name: "全方位",
      subtitle: "教练与管理沟通",
      module: "模块三",
      image: "/images/course-3.jpg",
      description: "掌握教练式沟通技巧，建立高效的上下级沟通机制，提升团队执行力与凝聚力。",
      knowledgePoints: [
        "教练式领导的核心能力与心态",
        "深度倾听与有力提问技巧",
        "GROW教练模型的应用",
        "绩效反馈与辅导对话",
        "跨部门沟通与冲突管理"
      ],
      tools: [
        "教练对话GROW模型",
        "倾听能力自评表",
        "提问技巧清单",
        "绩效反馈模板",
        "沟通风格测评"
      ],
      assignments: [
        "进行一次完整的GROW教练对话",
        "记录并分析自己的倾听习惯",
        "设计一套团队沟通机制",
        "处理一次团队冲突事件"
      ],
      testQuestions: {
        choice: [
          "GROW模型中G代表？A.目标 B.现实 C.选择 D.意愿",
          "教练式领导的核心是？A.指导 B.提问 C.命令 D.监督",
          "深度倾听的三个层次不包括？A.内容倾听 B.情感倾听 C.批判倾听 D.意图倾听"
        ],
        fillBlank: [
          "教练式对话的关键是：_____",
          "有效反馈应遵循的原则是：_____"
        ]
      }
    },
    {
      id: "course-4",
      name: "终结者",
      subtitle: "问题分析与解决",
      module: "模块四",
      image: "/images/course-4.jpg",
      description: "系统掌握问题分析与解决的方法论，成为团队中的问题解决专家。",
      knowledgePoints: [
        "问题定义：症状与根本原因的区别",
        "5Why分析法与鱼骨图",
        "问题分类：紧急重要矩阵",
        "决策制定：SWOT分析与决策树",
        "德鲁克的问题观：做正确的事与正确地做事"
      ],
      tools: [
        "问题定义模板",
        "5Why分析表",
        "鱼骨图绘制指南",
        "决策矩阵",
        "行动计划模板"
      ],
      assignments: [
        "选择一个实际问题进行5Why分析",
        "绘制团队问题的鱼骨图",
        "运用决策矩阵做出一项重要决策",
        "制定问题预防机制"
      ],
      testQuestions: {
        choice: [
          "5Why分析法的核心是？A.问5个问题 B.找到根本原因 C.收集数据 D.制定方案",
          "鱼骨图主要用于？A.问题分类 B.原因分析 C.方案评估 D.效果追踪",
          "德鲁克强调管理者应关注？A.正确地做事 B.做正确的事 C.提高效率 D.降低成本"
        ],
        fillBlank: [
          "问题分析的第一步是：_____",
          "有效决策的关键是：_____"
        ]
      }
    },
    {
      id: "course-5",
      name: "聚人心",
      subtitle: "人才培养与团队建设",
      module: "模块五",
      image: "/images/course-5.jpg",
      description: "学习人才培养的系统方法，建设高凝聚力团队，打造组织的核心竞争力。",
      knowledgePoints: [
        "人才盘点与能力评估",
        "70-20-10学习法则",
        "导师制与教练技术",
        "团队发展的五个阶段",
        "德鲁克的人才观：用人所长，容人所短"
      ],
      tools: [
        "人才盘点九宫格",
        "能力发展计划模板",
        "教练对话GROW模型",
        "团队健康度评估表",
        "继任者计划模板"
      ],
      assignments: [
        "完成团队人才盘点",
        "为一位下属制定发展计划",
        "进行一次教练式对话",
        "组织一次团队建设活动"
      ],
      testQuestions: {
        choice: [
          "70-20-10法则中70%指？A.正式培训 B.工作经验 C.导师指导 D.自我学习",
          "团队发展的第一阶段是？A.规范期 B.形成期 C.震荡期 D.执行期",
          "GROW模型中R代表？A.目标 B.现实 C.选择 D.意愿"
        ],
        fillBlank: [
          "人才培养的核心是：_____",
          "团队建设的关键是：建立_____"
        ]
      }
    },
    {
      id: "course-6",
      name: "致方向",
      subtitle: "战略规划与经营计划",
      module: "模块六",
      image: "/images/course-6.jpg",
      description: "掌握战略规划的系统方法，制定可执行的经营计划，引领组织持续成长。",
      knowledgePoints: [
        "战略分析：PEST与五力模型",
        "战略制定：蓝海战略与差异化",
        "战略解码：平衡计分卡",
        "经营计划制定与执行",
        "德鲁克的战略观：创造顾客价值"
      ],
      tools: [
        "PEST分析模板",
        "五力分析模型",
        "战略地图",
        "平衡计分卡",
        "经营计划模板"
      ],
      assignments: [
        "完成所在部门的PEST分析",
        "制定部门年度经营计划",
        "设计战略执行跟踪机制",
        "进行战略复盘与调整"
      ],
      testQuestions: {
        choice: [
          "五力模型不包括？A.供应商议价能力 B.客户议价能力 C.政府监管 D.替代品威胁",
          "平衡计分卡包含几个维度？A.3个 B.4个 C.5个 D.6个",
          "德鲁克认为企业的目的是？A.创造利润 B.创造顾客 C.创造价值 D.创造就业"
        ],
        fillBlank: [
          "战略的核心是：_____",
          "经营计划的关键是：_____"
        ]
      }
    }
  ],
  features: [
    {
      icon: "BookOpen",
      title: "系统知识体系",
      description: "以德鲁克思想为底层逻辑，构建完整的管理知识框架"
    },
    {
      icon: "Target",
      title: "实用管理工具",
      description: "50+经过验证的管理工具，即学即用"
    },
    {
      icon: "Users",
      title: "实战案例教学",
      description: "真实企业案例，贴近管理实践"
    },
    {
      icon: "Award",
      title: "课后实践作业",
      description: "每门课程配套实践作业，巩固学习成果"
    }
  ],
  quote: {
    text: "管理是一种实践，其本质不在于'知'而在于'行'；其验证不在于逻辑，而在于成果；其唯一权威就是成就。",
    attribution: "彼得·德鲁克",
    prefix: "",
  },
};

// -----------------------------------------------------------------------------
// 读书会轮播配置
// -----------------------------------------------------------------------------
export interface ReadingSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface ReadingCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: ReadingSlide[];
}

export const readingCarouselConfig: ReadingCarouselConfig = {
  scriptText: "经典阅读",
  subtitle: "德鲁克读书会",
  mainTitle: "共读经典",
  locationTag: "《卓有成效的管理者》",
  slides: [
    {
      image: "/images/reading-club.jpg",
      title: "阅读进度",
      subtitle: "系统阅读计划",
      area: "8",
      unit: "周阅读计划",
      description: "每周聚焦一个主题，深入理解德鲁克的管理思想。从时间管理到决策制定，从发挥长处到有效决策，循序渐进地掌握卓有成效的管理之道。"
    },
    {
      image: "/images/reading-club.jpg",
      title: "读书笔记",
      subtitle: "精华内容提炼",
      area: "50",
      unit: "篇精华笔记",
      description: "汇集学员的阅读心得与思考，分享管理实践的感悟。每一篇笔记都是与德鲁克对话的记录，每一次分享都是思想的碰撞与升华。"
    }
  ],
};

// -----------------------------------------------------------------------------
// 讲师介绍配置
// -----------------------------------------------------------------------------
export interface InstructorAchievement {
  value: string;
  label: string;
}

export interface InstructorCourse {
  title: string;
  description: string;
}

export interface InstructorIntroConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  name: string;
  title: string;
  bio: string[];
  achievements: InstructorAchievement[];
  courses: InstructorCourse[];
  philosophy: {
    text: string;
    attribution: string;
  };
  image: string;
}

export const instructorIntroConfig: InstructorIntroConfig = {
  scriptText: "课程讲师",
  subtitle: "资深管理培训师",
  mainTitle: "主讲老师介绍",
  name: "讲师姓名",
  title: "德鲁克管理思想认证讲师 | 企业高管教练",
  bio: [
    "拥有15年以上企业管理与培训经验，专注于德鲁克管理思想的研究与实践。曾服务于多家世界500强企业，担任高管教练与组织发展顾问。",
    "深耕管理培训领域，累计培训学员超过10000人，帮助数百位管理者实现从优秀到卓越的蜕变。善于将德鲁克的管理理论与企业实际相结合，提供切实可行的解决方案。"
  ],
  achievements: [
    { value: "15+", label: "年管理经验" },
    { value: "10000+", label: "培训学员" },
    { value: "500+", label: "企业客户" },
    { value: "98%", label: "学员满意度" }
  ],
  courses: [
    {
      title: "角色定位与目标管理",
      description: "帮助管理者清晰认知角色，建立目标管理体系"
    },
    {
      title: "有效激励与授权",
      description: "掌握激励理论，激发团队内在动力"
    },
    {
      title: "教练与管理沟通",
      description: "掌握教练式沟通，提升团队执行力"
    },
    {
      title: "问题分析与解决",
      description: "系统掌握问题解决方法论"
    },
    {
      title: "人才培养与团队建设",
      description: "学习人才培养方法，建设高凝聚力团队"
    },
    {
      title: "战略规划与经营计划",
      description: "掌握战略规划方法，制定可执行计划"
    }
  ],
  philosophy: {
    text: "好的管理培训不是灌输知识，而是启发思考、引导实践，帮助管理者在行动中成长。",
    attribution: "培训理念"
  },
  image: "/images/instructor.jpg",
};

// -----------------------------------------------------------------------------
// 交付案例配置（原学员评价）
// -----------------------------------------------------------------------------
export interface TestimonialArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface TestimonialQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface TestimonialTimelineItem {
  value: string;
  label: string;
}

export interface TestimonialsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: TestimonialArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: TestimonialTimelineItem[];
  storyQuote: TestimonialQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const testimonialsConfig: TestimonialsConfig = {
  scriptText: "成功案例",
  subtitle: "真实交付成果",
  mainTitle: "交付案例",
  viewAllText: "查看更多",
  readMoreText: "阅读详情",
  articles: [
    {
      id: 1,
      image: "/images/course-1.jpg",
      title: "某互联网公司中层管理者培养项目",
      excerpt: "通过系统培训，帮助50位中层管理者完成从执行者到管理者的角色转变，团队绩效提升30%...",
      date: "2024-03-15",
      category: "角色定位"
    },
    {
      id: 2,
      image: "/images/course-2.jpg",
      title: "某制造企业高管领导力提升项目",
      excerpt: "针对高管团队的激励与授权培训，有效提升了团队凝聚力和执行力，员工满意度提升25%...",
      date: "2024-03-10",
      category: "激励授权"
    },
    {
      id: 3,
      image: "/images/course-4.jpg",
      title: "某金融企业问题解决能力训练营",
      excerpt: "通过5Why分析法和鱼骨图等工具的系统训练，团队问题解决效率提升40%...",
      date: "2024-03-05",
      category: "问题解决"
    },
    {
      id: 4,
      image: "/images/course-5.jpg",
      title: "某科技公司团队建设咨询项目",
      excerpt: "运用《聚人心》课程学到的方法，成功培养核心骨干，团队战斗力明显提升...",
      date: "2024-02-28",
      category: "团队建设"
    }
  ],
  testimonialsScriptText: "客户评价",
  testimonialsSubtitle: "真实反馈",
  testimonialsMainTitle: "他们的学习收获",
  testimonials: [
    {
      name: "张经理",
      role: "互联网公司部门经理",
      text: "这套课程让我对管理有了全新的认识，德鲁克的思想深入浅出，工具方法非常实用。",
      rating: 5
    },
    {
      name: "李总监",
      role: "制造企业运营总监",
      text: "学习后我的团队管理能力有了质的飞跃，特别是目标管理和激励授权方面收获很大。",
      rating: 5
    },
    {
      name: "王主管",
      role: "金融公司团队主管",
      text: "课程内容丰富，实践性强，课后作业帮助我将所学知识快速应用到工作中。",
      rating: 5
    }
  ],
  storyScriptText: "项目成果",
  storySubtitle: "培训成效",
  storyTitle: "从优秀到卓越的管理之路",
  storyParagraphs: [
    "《6+1管理者赋能》培训项目源于对德鲁克管理思想的深入研究和实践总结。我们相信，每一位管理者都有成为卓越领导者的潜力。",
    "通过系统化的课程设计和实战化的学习方式，帮助管理者建立完整的管理知识体系，掌握实用的管理工具，在实践中不断成长和进步。"
  ],
  storyTimeline: [
    { value: "6", label: "核心课程" },
    { value: "50+", label: "管理工具" },
    { value: "100%", label: "实践作业" },
    { value: "98%", label: "学员满意度" }
  ],
  storyQuote: {
    prefix: "培训理念",
    text: "管理的本质是让知识产生生产力，让每一个人都能发挥自己的长处。",
    attribution: "课程设计团队"
  },
  storyImage: "/images/testimonials-bg.jpg",
  storyImageCaption: "学员学习场景",
};

// -----------------------------------------------------------------------------
// 留言板配置
// -----------------------------------------------------------------------------
export interface GuestbookInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface GuestbookFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface GuestbookConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: GuestbookInfoItem[];
  form: GuestbookFormFields;
  privacyNotice: string;
}

export const guestbookConfig: GuestbookConfig = {
  scriptText: "互动交流",
  subtitle: "留言反馈",
  mainTitle: "评价与留言",
  introText: "欢迎在这里留下您的学习感悟、问题建议或培训需求，与其他学员交流心得。",
  contactInfoTitle: "联系方式",
  contactInfo: [
    {
      icon: "Mail",
      label: "邮箱",
      value: "training@management.com",
      subtext: "欢迎发送邮件咨询"
    },
    {
      icon: "Phone",
      label: "电话",
      value: "400-888-8888",
      subtext: "工作日 9:00-18:00"
    },
    {
      icon: "MapPin",
      label: "地址",
      value: "北京市朝阳区",
      subtext: "欢迎预约线下交流"
    },
    {
      icon: "Clock",
      label: "服务时间",
      value: "全年无休",
      subtext: "在线课程随时学习"
    }
  ],
  form: {
    nameLabel: "您的姓名",
    namePlaceholder: "请输入您的姓名",
    emailLabel: "电子邮箱（选填）",
    emailPlaceholder: "请输入您的邮箱",
    phoneLabel: "联系电话（选填）",
    phonePlaceholder: "请输入您的电话",
    messageLabel: "留言内容",
    messagePlaceholder: "请分享您的学习心得、问题建议或培训需求...",
    submitText: "提交留言",
    submittingText: "提交中...",
    successMessage: "感谢您的留言！您的分享将帮助更多人。",
    errorMessage: "提交失败，请稍后重试。"
  },
  privacyNotice: "提交即表示您同意我们的隐私政策，您的信息将被严格保密。",
};

// -----------------------------------------------------------------------------
// 页脚配置
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "6+1管理者赋能",
  tagline: "",
  description: "以德鲁克思想为底层逻辑，为管理者提供系统化的培训课程，助力每一位管理者从优秀走向卓越。",
  socialLinks: [
    { icon: "MessageCircle", label: "微信", href: "#" },
    { icon: "Linkedin", label: "LinkedIn", href: "#" },
    { icon: "Mail", label: "邮箱", href: "mailto:training@management.com" }
  ],
  linkGroups: [
    {
      title: "核心课程",
      links: [
        { name: "角色定位与目标管理", href: "#course-1" },
        { name: "有效激励与授权", href: "#course-2" },
        { name: "教练与管理沟通", href: "#course-3" },
        { name: "问题分析与解决", href: "#course-4" },
        { name: "人才培养与团队建设", href: "#course-5" },
        { name: "战略规划与经营计划", href: "#course-6" }
      ]
    },
    {
      title: "学习资源",
      links: [
        { name: "德鲁克读书会", href: "#reading" },
        { name: "管理工具下载", href: "#" },
        { name: "学习社区", href: "#" },
        { name: "常见问题", href: "#" }
      ]
    }
  ],
  contactItems: [
    { icon: "Mail", text: "training@management.com" },
    { icon: "Phone", text: "400-888-8888" }
  ],
  newsletterLabel: "订阅学习资讯",
  newsletterPlaceholder: "输入您的邮箱",
  newsletterButtonText: "订阅",
  newsletterSuccessText: "订阅成功！",
  newsletterErrorText: "订阅失败，请重试。",
  newsletterEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  copyrightText: "© 2024 6+1管理者赋能. 保留所有权利.",
  legalLinks: ["隐私政策", "使用条款"],
  icpText: "",
  backToTopText: "回到顶部",
  ageVerificationText: "",
};

// -----------------------------------------------------------------------------
// 回到顶部配置
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "回到顶部",
};
