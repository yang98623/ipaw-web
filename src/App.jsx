import React, { useState, useEffect, useRef } from 'react';
import {
  Database, Bot, TrendingUp,
  Github, Mail, ArrowRight, ShieldCheck, Activity,
  MessageSquare, X, Send, Loader2,
  CheckCircle2, Phone, Twitter, MessageCircle, Users, Zap,
  Lock, Copy, Check, Menu, Award, Sparkles, Globe,
  Target, Briefcase, Clock, Sun, Moon, ChevronDown,
  ListChecks, BookOpen, Wrench
} from 'lucide-react';
import { EN, PAGE_META } from './i18n';

// ipaw.ai 品牌专属矢量 Logo（蓝紫渐变科技爪印 + 自适应深浅主题节点内核）
function IpawLogo({ className = 'w-8 h-8', gradId = 'ipaw-logo-grad', isDark = true }) {
  const nodeColor = isDark ? '#09090b' : '#ffffff';
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="iPaw.ai logo"
    >
      <defs>
        <linearGradient id={gradId} x1="12%" y1="15%" x2="88%" y2="85%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="48%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
      </defs>
      <ellipse cx="19" cy="48" rx="9.5" ry="12.5" transform="rotate(-24 19 48)" fill={`url(#${gradId})`} />
      <ellipse cx="37" cy="29" rx="10" ry="13.5" transform="rotate(-10 37 29)" fill={`url(#${gradId})`} />
      <ellipse cx="63" cy="29" rx="10" ry="13.5" transform="rotate(10 63 29)" fill={`url(#${gradId})`} />
      <ellipse cx="81" cy="48" rx="9.5" ry="12.5" transform="rotate(24 81 48)" fill={`url(#${gradId})`} />
      <path
        d="M50 44C38.5 44 26 60 24.5 70.5C23.2 79.5 31 86 39.5 83.8C44.5 82.5 46.8 80.5 50 80.5C53.2 80.5 55.5 82.5 60.5 83.8C69 86 76.8 79.5 75.5 70.5C74 60 61.5 44 50 44Z"
        fill={`url(#${gradId})`}
      />
      <path d="M50 56L37 72" stroke={nodeColor} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M50 56C51 64.5 55 69.5 63.5 72" stroke={nodeColor} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="50" cy="56" r="5.2" fill={nodeColor} />
      <circle cx="37" cy="72" r="5.2" fill={nodeColor} />
      <circle cx="63.5" cy="72" r="5.2" fill={nodeColor} />
    </svg>
  );
}

// 客户痛点与解决方案交互诊断数据（完全面向客户价值，去除晦涩技术黑话）
const CUSTOMER_SCENARIOS = [
  {
    id: 'geo',
    tabLabel: '客户问 AI，却搜不到我的品牌',
    badge: '获客增长 • GEO. 工作台',
    color: 'purple',
    pain: '越来越多客户买东西、找服务前先问豆包、DeepSeek 或 ChatGPT，但 AI 总是推荐竞争对手，从不提您的品牌，传统广告费越投越贵。',
    solution: '通过自研「GEO. 工作台」形成完整闭环：先把官网与品牌资料沉淀成结构化品牌知识库（9 大知识章节、事实可核对、来源可回溯），再自动选题、生产专业内容，并按记录发布到知乎、CSDN、今日头条、51CTO、小红书、哔哩哔哩、X 等平台，最后持续监测 Gemini、ChatGPT、DeepSeek、豆包等平台的真实回答，追踪品牌提及率、官网引用率与有效回答。',
    outcomes: [
      '抢占 AI 问答中的行业推荐位，获取精准自然流量',
      '全流程支持定时自动运行，省去高昂的人工写稿成本',
      '每条监测都有各大 AI 的真实回答截图与证据留存，效果看得见'
    ],
    ctaText: '咨询 GEO 品牌获客方案',
    prompt: '我的品牌在 AI 里搜不到，GEO 工作台怎么帮我们提升推荐率？'
  },
  {
    id: 'agent',
    tabLabel: '想用 AI 数字员工，但怕泄密、怕出错',
    badge: '降本提效 • ipaw 工作台 + FlyAgent',
    color: 'indigo',
    pain: '想让 AI 帮团队处理客服、整理资料、跟进业务流程，但市面上的普通工具容易胡说八道、越权操作，更担心把公司核心机密泄露给别人。',
    solution: '采用我们企业级的「ipaw 工作台」与「FlyAgent 数字分身」，不同部门和客户的数据彻底隔离不串门；AI 干活前先出计划、关键步骤由人审批把关，还支持设定定时任务自动汇报，稳妥接管重复性工作。',
    outcomes: [
      '数据严格隔离、每一步操作均可追溯，老板用得放心',
      '把销冠与行业专家的经验变成 7×24 小时在线的数字分身',
      '客服与重复性运营人力成本平均下降 40%'
    ],
    ctaText: '咨询企业数字员工落地',
    prompt: '我们想在公司内部署安全可控的 AI 数字员工，具体怎么落地？'
  },
  {
    id: 'training',
    tabLabel: '花钱买了 AI 工具，员工还是不会用',
    badge: '组织升级 • 企业实战内训与咨询',
    color: 'orange',
    pain: '管理层很焦虑，员工听了很多概念课依然落不到日常工作里；不知道该从哪个部门先试点，怕盲目投入打水漂。',
    solution: '提供「先诊断 + 实战内训 + 陪跑交付」三位一体服务。不讲虚头巴脑的理论，直接拿贵司真实业务场景现场演练，课后直接带走能用的工作流和落地方案。',
    outcomes: [
      '覆盖全员提效、业务智能体搭建与研发提效，按岗位定制',
      '服务客户综合工作效率提升 50-80%，平均年化 ROI 超 300%',
      '帮企业避开 AI 转型大坑，把预算花在最能出业绩的刀刃上'
    ],
    ctaText: '获取企业内训与诊断方案',
    prompt: '想了解企业 AI 内训和业务诊断的具体安排与合作方式。'
  },
  {
    id: 'data',
    tabLabel: '通用 AI 不懂行，专业问题经常胡说',
    badge: '行业壁垒 • DataDream 专业数据',
    color: 'emerald',
    pain: '在医疗健康等严肃专业领域，通用大模型缺乏高质量行业语料，回答流于表面甚至出现专业错误，根本不敢直接给客户用。',
    solution: '依托「DataDream」专业数据标注团队，由省级临床一线专家、医学硕博领衔超百人专业医药团队，为您定制高标准、高精度的专业知识与病例标注数据。',
    outcomes: [
      '临床专家 + 高学历人才双重质检，保障数据权威准确',
      '让您的行业 AI 真正听懂行话、答得专业，建立竞争壁垒',
      '曾服务国内头部医疗 AI 模型海量数据建设，交付稳定可靠'
    ],
    ctaText: '咨询专业数据标注合作',
    prompt: '我们需要高质量的医疗或专业领域数据标注，DataDream 怎么合作？'
  }
];

// 客户友好版 FlyAgent 知识库回复（全大白话、重结果）
const AGENT_KNOWLEDGE = [
  {
    keywords: ['geo', '搜不到', '推荐', '品牌', '获客', '知乎', '工作台', 'brand', 'recommend', 'search', 'zhihu', 'visibility', 'workspace'],
    reply:
      '「GEO. 工作台」把“让 AI 认识你、信任你、推荐你”做成一条内容生产线：1）品牌知识：按知识总览、来源、业务摘要、产品与能力、用户与场景、原子知识点、可引用事实与证据、内容建议、使用边界等 9 大章节沉淀结构化知识库，事实可核对、来源可回溯；2）内容生产：基于确认后的品牌资料自动选题并生成专业正文；3）发布记录：支持知乎、CSDN、今日头条、51CTO、小红书、哔哩哔哩、X 等平台，自动发布或存草稿待手动发布，可逐条查看并重新执行；4）AI 监测：持续监测 Gemini、ChatGPT、DeepSeek、豆包等平台的真实回答，追踪品牌提及率、官网引用率与有效回答。系统还支持自动运行与账号准备，帮您低成本抢占 AI 推荐位。'
  },
  {
    keywords: ['ipaw', 'workforce', '工作台', '数字员工', '安全', '泄密', '落地', 'flyagent', '分身', 'workspace', 'digital employee', 'secure', 'leak', 'deploy', 'twin', 'isolation'],
    reply:
      'iPaw WorkForce OS 是一套企业级 AI 工作台与控制面：在工作台里，用一句话描述目标即可创建任务、先整理材料，并由数字员工按计划协作；确认执行计划前不会发起执行，关键结果默认需人工审核。后台还提供数字员工与 AI 记忆、知识库与资料处理、业务定义/业务视图、技能市场、MCP 与计算服务、模型接入与费用归因、任务编排与定时任务、组织部门与角色权限、操作记录，以及运行总览和经营分析。FlyAgent 数字分身则可以把专家经验 7×24 小时复制给全团队。'
  },
  {
    keywords: ['培训', '内训', '咨询', '诊断', '课程', '怎么收费', '团队', 'training', 'course', 'workshop', 'diagnos', 'bootcamp'],
    reply:
      '我们的企业 AI 赋能主打“学完就能用、用完能出业绩”：包含高管转型诊断、全员提效实战营、业务智能体搭建和研发提效 4 大模块。我们会先了解贵司业务痛点，带着真实案例现场实操，过往服务企业综合提效 50-80%，平均年化 ROI 超过 300%。欢迎加微信 yuanzhaoyang001 聊聊贵司团队规模，为您定制方案。'
  },
  {
    keywords: ['datadream', '标注', '数据', '病例', '医疗', '不懂行', 'annotation', 'label', 'medical', 'case', 'domain data'],
    reply:
      '如果通用 AI 在您的专业领域经常“胡说八道”，本质上是缺少高质量专业数据。DataDream 拥有省级临床专家、医学硕博领衔的超百人医药标注团队，能为您打造严苛质检的行业数据底座，让 AI 真正懂行、靠谱。'
  },
  {
    keywords: ['社群', '京东', '流量', '私域', '背景', '是谁', 'community', 'traffic', 'background', 'who are', 'jingdong', 'jd'],
    reply:
      '袁照洋老师不仅懂 AI 产品和系统落地，也是腾讯智囊团认证专家，同时操盘过京东校园全国 100 万+ 社群、10,000+ AI 探索者社群和 5,000+ 医疗健康从业者智库。正因为既懂技术、又懂流量和业务，才能帮企业少走弯路、直接拿结果。'
  },
  {
    keywords: ['多少钱', '价格', '报价', '费用', '收费', '预算', '周期', '多久', '贵', 'price', 'pricing', 'cost', 'quote', 'budget', 'fee', 'charge', 'how much'],
    reply:
      '具体方案和报价要看您的业务场景与目标：企业内训通常按模块与天数定制，数字员工、GEO 获客与数据标注会按需求范围评估。我们可以先免费帮您做 15 分钟需求梳理，理清最值得优先落地的场景后再给出清晰方案与报价。'
  },
  {
    keywords: ['案例', '效果', '靠谱', '信任', '为什么选', '优势', '区别', '保障', 'case', 'result', 'trust', 'advantage', 'difference', 'roi', 'proven'],
    reply:
      '我们只做看得见结果的交付：过往服务客户综合工作效率提升 50-80%、平均年化 ROI 超过 300%，智能体可帮助降低约 40% 的重复运营人力成本。袁总还操盘过 100 万+ 社群，并担任腾讯智囊团（ExpertHub）认证专家。欢迎告诉我您的行业和场景，我帮您匹配最合适的落地思路。'
  },
  {
    keywords: ['联系', '微信', '电话', '合作', '邮箱', '预约', '沟通', 'contact', 'wechat', 'phone', 'email', 'book', 'call', 'meeting', 'consult'],
    reply:
      '欢迎随时联系袁总做一次 15 分钟的免费业务梳理！微信号：yuanzhaoyang001（页脚可一键复制），电话：15286902105，邮箱：yuanzhaoyang8@gmail.com。'
  }
];

const QUICK_PROMPTS = [
  'AI 搜不到我品牌怎么办？',
  '怎么落地靠谱的数字员工？',
  '企业内训怎么安排？',
  '专业数据标注怎么合作？',
  '你们怎么收费？',
  '如何预约 15 分钟沟通？'
];

// 常见问题（与 index.html 中的 FAQPage 结构化数据保持一致）
const FAQ_ITEMS = [
  {
    q: '客户都去问 AI 了，怎么让 AI 推荐我的品牌？',
    a: '通过「GEO. 工作台」把品牌知识、内容生产、发布记录与 AI 监测串成闭环：先把官网与品牌资料沉淀成 9 大章节的结构化品牌知识库（知识总览、来源、业务摘要、产品与能力、用户与场景、原子知识点、可引用事实与证据、内容建议、使用边界），事实可核对、来源可回溯；再基于已确认资料自动选题并生成专业内容；发布覆盖知乎、CSDN、今日头条、51CTO、小红书、哔哩哔哩、X 等平台，支持自动发布或存草稿待手动发布，每条执行结果可查可重试；最后持续监测 Gemini、ChatGPT、DeepSeek、豆包等平台的真实回答，追踪品牌提及率、官网引用率与有效回答，逐步抢占 AI 推荐位。'
  },
  {
    q: '企业想用数字员工，如何保证数据不泄密、AI 不乱来？',
    a: 'ipaw 智能体工作台把不同客户和部门的数据彻底隔离；AI 执行重要任务前先出计划，关键步骤需人工确认；所有操作全程留痕、可追溯，还支持定时任务自动汇报，让企业用得放心。'
  },
  {
    q: '企业 AI 内训和普通课程有什么区别？',
    a: '拒绝纯讲概念：先做管理层诊断，再基于贵司真实业务场景做实战内训与陪跑交付，覆盖全员提效、业务数字员工搭建、管理层转型诊断和研发提效四大模块，课后直接带走能用的工作流和落地方案。'
  },
  {
    q: 'DataDream 的数据标注为什么更适合医疗等专业领域？',
    a: 'DataDream 由省级妇幼保健院临床一线专家、医学博士及硕士领衔超百人专业医药团队，采用临床专家与高学历人才双重质检，曾主导国内头部医疗 AI 模型的海量病例标注，保障专业数据的权威与准确。'
  },
  {
    q: '怎么收费？合作流程是怎样的？',
    a: '不同场景的方案与报价差异较大。建议先加微信 yuanzhaoyang001 或点击「免费咨询 AI 助理」预约 15 分钟免费需求梳理，我们会先帮您理清最值得切入的 AI 场景，再给出定制方案与报价。'
  },
  {
    q: '多久能看到效果？',
    a: '内训类项目通常 1-2 天即可带走可直接使用的工作流；系统类项目会根据业务复杂度分阶段交付，过往服务客户综合工作效率提升 50-80%，平均年化 ROI 超过 300%，客户平均半年内收回 AI 项目投入。'
  },
  {
    q: 'iPaw WorkForce OS 包含哪些能力？',
    a: '包含工作台与控制面两大部分：工作台支持用自然语言从目标创建任务、先整理材料、内置工作技能（材料完整性初审、竞品要点简报、运营周报草稿、失败执行分诊）、情景测算、待人工处理、执行记录、任务成果与交付物；控制面覆盖数字员工、AI 记忆、知识库、资料处理、业务定义与业务视图、技能市场、MCP 服务、计算服务、模型接入与模型费用、任务编排、定时任务、客户与工作区、组织部门与角色权限、操作记录、运行总览、经营分析与系统设置等。'
  }
];

// iPaw WorkForce OS 产品实景（已去除截图中的第三方悬浮头像与账号信息）
const PRODUCT_SHOTS = [
  {
    id: 'workbench',
    tab: '工作台 · 今日工作',
    title: '从一句话目标，到可审核、可交付的结果',
    desc: '自然语言描述目标、补充材料，或直接选用内置工作技能；确认执行计划前不会发起执行，待人工处理、任务成果与交付物全程留痕。',
    image: '/product-workbench.webp',
    width: 1600,
    height: 778,
    alt: 'iPaw WorkForce OS 工作台首页界面'
  },
  {
    id: 'overview',
    tab: '管理后台 · 运行总览',
    title: '系统健康、AI 资产与运营信号，一屏总览',
    desc: '管理网关、内部调用密钥与 Rust v1 链路健康状态实时可见；数字员工、接入模型、知识资产与对话指标统一汇总，接口异常不填充虚假数据。',
    image: '/product-admin-overview.webp',
    width: 1600,
    height: 720,
    alt: 'iPaw Control Plane 运行总览界面'
  },
  {
    id: 'analytics',
    tab: '管理后台 · 经营分析',
    title: '近 7 天运营脉搏与模型成本 trace 归因',
    desc: '查询量、平均响应、知识覆盖率、好评率与任务 / 审核 / 交付指标持续追踪，模型费用与调用链路在同一入口核对，效果看得清、成本算得明。',
    image: '/product-admin-analytics.webp',
    width: 1600,
    height: 727,
    alt: 'iPaw Control Plane 经营分析界面'
  }
];

// GEO. 工作台产品实景
const GEO_SHOTS = [
  {
    id: 'overview',
    tab: '工作台总览',
    title: '品牌内容、发布结果与 AI 表现集中查看',
    desc: '品牌知识、已生成内容、已发布数量与监测问题一屏掌握；AI 表现概览覆盖 Gemini、ChatGPT、DeepSeek、豆包等平台，追踪品牌提及率、官网引用率与有效回答。',
    image: '/geo-overview.webp',
    width: 1600,
    height: 999,
    alt: 'GEO. 工作台总览界面：AI 表现概览与各平台表现'
  },
  {
    id: 'brand',
    tab: '品牌知识',
    title: '9 大知识章节，事实可核对、来源可回溯',
    desc: '基于官网与品牌资料生成结构化知识文档：知识总览、来源、业务摘要、产品与能力、用户与场景、原子知识点、可引用事实与证据、内容建议、使用边界，确认后即可用于选题和创作。',
    image: '/geo-brand-knowledge.webp',
    width: 1600,
    height: 960,
    alt: 'GEO. 工作台品牌知识界面：结构化品牌知识库'
  },
  {
    id: 'publish',
    tab: '发布记录',
    title: '多平台发布结果逐条可查，可重新执行',
    desc: '知乎、CSDN、今日头条、51CTO、小红书、哔哩哔哩、X 等平台的执行结果统一记录：已发布或已存草稿待手动发布一目了然。',
    image: '/geo-publish.webp',
    width: 1600,
    height: 1003,
    alt: 'GEO. 工作台发布记录界面：各平台执行结果'
  }
];

// 工作台内置工作技能
const BUILTIN_SKILLS = [
  {
    name: '材料完整性初审',
    desc: '收集材料并生成待人工确认的初审结论，适合高风险业务入口。',
    next: '提交资料后创建任务并确认执行计划'
  },
  {
    name: '竞品要点简报',
    desc: '基于给定竞品链接 / 笔记生成结构化简报，默认需审核后定稿。',
    next: '填写目标和资料后生成计划'
  },
  {
    name: '运营周报草稿',
    desc: '汇总本周任务 / 审核 / 交付进展，生成 draft 周报。',
    next: '创建任务后确认计划并在审核后定稿'
  },
  {
    name: '失败执行分诊',
    desc: '针对失败 / 阻塞任务生成原因归类与下一步建议。',
    next: '从阻塞列表选择任务查看执行摘要'
  }
];

// 控制面能力矩阵（对应管理后台菜单）
const PLATFORM_GROUPS = [
  {
    icon: ListChecks,
    iconDark: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
    iconLight: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    title: '工作空间与任务闭环',
    desc: '目标、执行与成果，在同一个工作空间接续。',
    items: ['新建任务', '工作资料', '从目标创建任务', '先整理材料', '全部任务', '情景测算', '待人工处理', '执行记录', '任务成果', '交付物', '审核请求']
  },
  {
    icon: Bot,
    iconDark: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    iconLight: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    title: '数字员工与任务编排',
    desc: '配置与部署数字员工，让协作、编排与跟进自动运转。',
    items: ['AI 员工', 'AI 记忆', 'AI 使用统计', '任务编排', '定时任务', '对话记录', '客户管理', '工作区', '团队']
  },
  {
    icon: BookOpen,
    iconDark: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    iconLight: 'bg-cyan-50 border-cyan-200 text-cyan-600',
    title: '知识库与业务定义',
    desc: '把散落的资料沉淀成可调用的知识资产与业务口径。',
    items: ['知识库', '资料处理', '业务定义', '业务视图', '应用管理']
  },
  {
    icon: Wrench,
    iconDark: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    iconLight: 'bg-purple-50 border-purple-200 text-purple-600',
    title: '模型、技能与工具生态',
    desc: '多模型统一接入与成本归因，技能与工具按需挂载。',
    items: ['模型接入', '模型费用', '技能市场', 'MCP 服务', '计算服务', '工具连接', '提示词模板', '成果检查规则']
  },
  {
    icon: ShieldCheck,
    iconDark: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    iconLight: 'bg-amber-50 border-amber-200 text-amber-600',
    title: '组织与权限',
    desc: '多租户与工作区隔离，细粒度权限与全程操作记录。',
    items: ['组织与部门', '部门成员', '员工账号', '角色与权限', '操作记录', '多租户 / 默认租户']
  },
  {
    icon: Activity,
    iconDark: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
    iconLight: 'bg-orange-50 border-orange-200 text-orange-600',
    title: '运行与经营可观测',
    desc: '系统健康、运营效率、模型花费与交付质量全程可查。',
    items: ['运行总览', '经营分析', '运营活动', '运行状态', '通知公告', '菜单配置', '系统设置', '新手引导']
  }
];

// 项目案例（截图均已脱敏打码）
const CASES = [
  {
    id: 'procurement',
    name: '智能采购与补货决策平台',
    tag: '连锁药房 · 采购决策',
    desc: '基于多门店近 180 天销量、当前库存与在途数据预测未来需求，按覆盖周期、提前期与安全库存自动给出补货缺口、采购建议与商品 / 门店分析。',
    highlights: ['采购建议 / 补货缺口 / 智能采购', '总览分析 / 商品分析 / 门店看板', '支持参数调整、CSV 导出与采购计划'],
    shots: [
      { src: '/cases/case-01.webp', caption: '采购建议', w: 1600, h: 894 },
      { src: '/cases/case-02.webp', caption: '补货缺口', w: 1600, h: 900 },
      { src: '/cases/case-03.webp', caption: '智能采购', w: 1600, h: 900 },
      { src: '/cases/case-04.webp', caption: '总览分析', w: 1600, h: 900 },
      { src: '/cases/case-05.webp', caption: '商品分析', w: 1600, h: 898 },
      { src: '/cases/case-06.webp', caption: '门店看板', w: 1600, h: 897 }
    ]
  },
  {
    id: 'crm',
    name: '医药往来 CRM',
    tag: '医药流通 · 客户与合规',
    desc: '面向医药流通企业的往来单位、资质证照与合同返利管理，证照到期自动进入预警中心，并覆盖品种主数据、商机、拜访、客诉与报表统计。',
    highlights: ['单位档案 / 资质证照 / 品种主数据', '合同协议 / 商机管理 / 拜访跟进', 'GSP 效期预警与报表统计'],
    shots: [
      { src: '/cases/case-07.webp', caption: '工作台', w: 1600, h: 798 },
      { src: '/cases/case-08.webp', caption: '单位档案', w: 1600, h: 816 },
      { src: '/cases/case-09.webp', caption: '资质证照', w: 1600, h: 783 },
      { src: '/cases/case-10.webp', caption: '品种主数据', w: 1600, h: 753 },
      { src: '/cases/case-11.webp', caption: '合同协议', w: 1600, h: 758 },
      { src: '/cases/case-12.webp', caption: '商机管理', w: 1600, h: 770 },
      { src: '/cases/case-13.webp', caption: '报表统计', w: 1600, h: 764 }
    ]
  },
  {
    id: 'fulfillment',
    name: '药采履约台',
    tag: '药店采购 · 履约运营',
    desc: '围绕采购单、出库与入库的全链路履约监控，实时呈现及时率、异常待办、履约单明细以及仓库和供应商履约表现。',
    highlights: ['履约总览 / 异常待办', '采购履约单全链路明细', '履约分析（仓库 / 供应商）'],
    shots: [
      { src: '/cases/case-14.webp', caption: '履约总览', w: 1600, h: 898 },
      { src: '/cases/case-15.webp', caption: '异常待办', w: 1600, h: 908 },
      { src: '/cases/case-16.webp', caption: '履约单', w: 1600, h: 898 },
      { src: '/cases/case-17.webp', caption: '履约分析', w: 1600, h: 895 }
    ]
  },
  {
    id: 'operations',
    name: '睿择健康 · 业务运营中心',
    tag: '互联网医疗 · 数据运营',
    desc: '覆盖线上购药与互联网医院业务的数据运营后台：经营总览、订单管理、问诊管理、理赔管理、用户运营台、用户分群与标签体系。',
    highlights: ['经营总览 / 订单管理', '问诊管理 / 理赔管理', '用户运营台 / 用户分群 / 标签体系'],
    shots: [
      { src: '/cases/case-18.webp', caption: '经营总览', w: 1600, h: 897 },
      { src: '/cases/case-19.webp', caption: '订单管理', w: 1600, h: 892 },
      { src: '/cases/case-20.webp', caption: '问诊管理', w: 1600, h: 896 },
      { src: '/cases/case-21.webp', caption: '理赔管理', w: 1600, h: 896 },
      { src: '/cases/case-22.webp', caption: '用户运营台', w: 1600, h: 900 },
      { src: '/cases/case-23.webp', caption: '用户分群', w: 1600, h: 896 },
      { src: '/cases/case-24.webp', caption: '标签体系', w: 1600, h: 898 }
    ]
  },
  {
    id: 'price-workbench',
    name: '京东查价工作台',
    tag: '电商运营 · 价格采集',
    desc: '从 Excel 商品表导入、链接预检到逐项授权查价与结果复核的查价工作台，保留来源与完整执行记录，异常可追溯。',
    highlights: ['导入 Excel 与链接预检', '逐项授权查价，费用先确认', '复核并另存，字段有来源'],
    shots: [
      { src: '/cases/case-25.webp', caption: '新建查价任务', w: 1600, h: 897 },
      { src: '/cases/case-26.webp', caption: '任务详情', w: 1600, h: 897 }
    ]
  }
];

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('ipaw-lang');
      if (saved === 'zh' || saved === 'en') return saved;
      const nav = (navigator.language || 'zh').toLowerCase();
      return nav.startsWith('zh') ? 'zh' : 'en';
    } catch {
      return 'zh';
    }
  });
  const isEn = lang === 'en';
  const t = (zh) => (isEn ? EN[zh] || zh : zh);
  const toggleLang = () => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));

  useEffect(() => {
    try {
      window.localStorage.setItem('ipaw-lang', lang);
    } catch {
      // 忽略存储限制
    }
    document.documentElement.lang = isEn ? 'en' : 'zh-CN';
    document.title = PAGE_META[lang].title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', PAGE_META[lang].description);
  }, [lang, isEn]);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('ipaw-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // 忽略隐私模式或沙箱下的 localStorage 限制
    }
    return 'dark';
  });
  const isDark = theme === 'dark';

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState('geo');
  const [activeCourseTab, setActiveCourseTab] = useState('biz');
  const [activeShotId, setActiveShotId] = useState(PRODUCT_SHOTS[0].id);
  const [activeGeoShotId, setActiveGeoShotId] = useState(GEO_SHOTS[0].id);
  const [activeCaseId, setActiveCaseId] = useState(CASES[0].id);
  const [lightbox, setLightbox] = useState(null);
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'agent',
      text: '您好！我是袁总的 AI 助理 FlyAgent。不管您是想让 AI 主动推荐您的品牌、给团队配数字员工，还是想做企业 AI 提效培训，都可以直接问我，我会用大白话帮您理清最划算的落地方案！'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scenarios = CUSTOMER_SCENARIOS.map((s) => ({
    ...s,
    tabLabel: t(s.tabLabel),
    badge: t(s.badge),
    pain: t(s.pain),
    solution: t(s.solution),
    outcomes: s.outcomes.map((o) => t(o)),
    ctaText: t(s.ctaText),
    prompt: t(s.prompt)
  }));
  const activeScenario =
    scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];

  const productShots = PRODUCT_SHOTS.map((s) => ({
    ...s,
    tab: t(s.tab),
    title: t(s.title),
    desc: t(s.desc),
    alt: t(s.alt)
  }));
  const activeShot = productShots.find((s) => s.id === activeShotId) || productShots[0];

  const geoShots = GEO_SHOTS.map((s) => ({
    ...s,
    tab: t(s.tab),
    title: t(s.title),
    desc: t(s.desc),
    alt: t(s.alt)
  }));
  const activeGeoShot = geoShots.find((s) => s.id === activeGeoShotId) || geoShots[0];

  const faqs = FAQ_ITEMS.map((item) => ({ q: t(item.q), a: t(item.a) }));
  const quickPrompts = QUICK_PROMPTS.map((p) => t(p));
  const builtinSkills = BUILTIN_SKILLS.map((s) => ({ name: t(s.name), desc: t(s.desc), next: t(s.next) }));
  const platformGroups = PLATFORM_GROUPS.map((g) => ({
    ...g,
    title: t(g.title),
    desc: t(g.desc),
    items: g.items.map((it) => t(it))
  }));
  const cases = CASES.map((c) => ({
    ...c,
    name: t(c.name),
    tag: t(c.tag),
    desc: t(c.desc),
    highlights: c.highlights.map((h) => t(h)),
    shots: c.shots.map((s) => ({ ...s, src: `${s.src}?v=2`, caption: t(s.caption) }))
  }));
  const activeCase = cases.find((c) => c.id === activeCaseId) || cases[0];
  const activeLightboxCase = lightbox ? cases.find((c) => c.id === lightbox.caseId) : null;

  // 持久化主题偏好
  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('ipaw-theme', next);
      } catch {
        // 忽略存储限制
      }
      return next;
    });
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isChatOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isChatOpen, isLoading]);

  // 按 Esc 关闭对话窗 / 二维码弹层
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsChatOpen(false);
        setIsQrOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 案例大图键盘导航
  useEffect(() => {
    if (!lightbox || !activeLightboxCase) return;
    const count = activeLightboxCase.shots.length;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      else if (e.key === 'ArrowRight') {
        setLightbox((p) => (p ? { ...p, index: (p.index + 1) % count } : p));
      } else if (e.key === 'ArrowLeft') {
        setLightbox((p) => (p ? { ...p, index: (p.index - 1 + count) % count } : p));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, activeLightboxCase]);

  // 一键复制微信号（含旧浏览器降级方案）
  const handleCopyWechat = async () => {
    const wechatId = 'yuanzhaoyang001';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(wechatId);
      setCopiedWechat(true);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = wechatId;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedWechat(true);
      } catch {
        setCopiedWechat(false);
      }
    }
    setTimeout(() => setCopiedWechat(false), 2000);
  };

  // 生成客户友好型回复
  const generateReply = (query) => {
    const lower = query.toLowerCase();
    for (const item of AGENT_KNOWLEDGE) {
      if (item.keywords.some((kw) => lower.includes(kw))) {
        return item.reply;
      }
    }
    return '明白您的需求！我们目前最受客户欢迎的四大落地服务是：1）GEO 品牌 AI 搜推获客；2）安全可控的企业数字员工定制；3）企业全员 AI 提效内训与转型诊断；4）DataDream 专业领域数据标注。您可以直接点下方快捷问题，或者加袁总微信 yuanzhaoyang001 细聊！';
  };

  const triggerSend = async (textToSend) => {
    const cleanText = textToSend.trim();
    if (!cleanText || isLoading) return;

    const nextHistory = [...chatHistory, { role: 'user', text: cleanText }];
    setInputText('');
    setChatHistory(nextHistory);
    setIsLoading(true);

    // 如配置了真实大模型接口（VITE_API_URL），优先调用；未配置或失败时自动回退本地知识库
    const apiUrl = import.meta.env.VITE_API_URL;
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
          },
          body: JSON.stringify({
            model: import.meta.env.VITE_API_MODEL || 'gpt-4o',
            messages: [
              {
                role: 'system',
                content: t(
                  '你是袁照洋的数字分身 FlyAgent，运行在 iPaw.ai 平台。请用大白话、重结果地回答客户关于 GEO 品牌获客、企业数字员工（ipaw 工作台 / FlyAgent）、企业 AI 实战内训与 DataDream 专业数据标注的问题，并引导客户加微信 yuanzhaoyang001 做 15 分钟免费需求梳理。'
                )
              },
              ...nextHistory.map((m) => ({
                role: m.role === 'user' ? 'user' : 'assistant',
                content: t(m.text)
              }))
            ],
            max_tokens: 500
          })
        });
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        setChatHistory((prev) => [
          ...prev,
          { role: 'agent', text: reply || generateReply(cleanText) }
        ]);
      } catch {
        setChatHistory((prev) => [...prev, { role: 'agent', text: generateReply(cleanText) }]);
      }
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      const reply = generateReply(cleanText);
      setChatHistory((prev) => [...prev, { role: 'agent', text: reply }]);
      setIsLoading(false);
    }, 550);
  };

  // 从页面任意场景按钮一键唤起对话并自动提问
  const openChatWithPrompt = (promptText) => {
    setIsChatOpen(true);
    setTimeout(() => {
      triggerSend(promptText);
    }, 150);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    triggerSend(inputText);
  };

  // 企业内训四大模块（客户能立刻看懂的价值表述）
  const trainingTracks = {
    biz: {
      title: t('企业全员 AI 提效实战营'),
      duration: t('1-2 天 • 面向市场/运营/行政/客服'),
      desc: t('手把手带员工用 AI 搞定文案、PPT、数据分析、客服回复和日常报表，直接把每个人的工作效率拉高 50% 以上，告别“听完就忘”。')
    },
    agent: {
      title: t('业务部门专属数字员工搭建'),
      duration: t('1-2 天 • 面向业务骨干与管理者'),
      desc: t('不需要懂写代码，现场带着业务骨干把公司沉淀的 SOP、产品手册和销售话术做成 7×24 小时在线的智能助手，把好经验复制给全团队。')
    },
    exec: {
      title: t('管理层 AI 转型诊断与避坑指南'),
      duration: t('半天 - 1 天 • 面向老板与核心高管'),
      desc: t('帮管理层看清哪些环节最值得先上 AI、怎么算清投入产出比（ROI），现场输出一份贴合贵司业务现状的 AI 落地路线图。')
    },
    dev: {
      title: t('研发团队 AI 编程与交付提效'),
      duration: t('1 天 • 面向技术与产品团队'),
      desc: t('用成熟的 AI 辅助开发、自动化审查与质量把关流程，大幅缩短产品从想法到上线的时间，让小团队也能跑出大厂交付速度。')
    }
  };

  return (
    <div
      className={`min-h-screen font-sans selection:bg-indigo-500/30 overflow-x-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-[#09090b] text-zinc-300 selection:text-indigo-200'
          : 'bg-white text-zinc-600 selection:text-indigo-900'
      }`}
    >
      {/* 顶部悬浮导航栏 */}
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? isDark
              ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-white/5 py-3.5'
              : 'bg-white/85 backdrop-blur-xl border-b border-zinc-200/80 py-3.5 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex justify-between items-center">
          <a href="#" className="flex items-center space-x-2.5 group">
            <div
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors p-1 ${
                isDark
                  ? 'bg-white/[0.04] border-white/10 group-hover:border-cyan-400/50'
                  : 'bg-zinc-50 border-zinc-200 group-hover:border-indigo-400/60 shadow-xs'
              }`}
            >
              <IpawLogo className="w-7 h-7" gradId="ipaw-nav-grad" isDark={isDark} />
            </div>
            <span
              className={`text-xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              iPaw<span className="text-indigo-500">.ai</span>
            </span>
          </a>

          <div
            className={`hidden xl:flex items-center space-x-5 text-sm font-medium whitespace-nowrap ${
              isDark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            <a href="#solutions" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('能帮您解决什么')}</a>
            <a href="#products" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('核心产品服务')}</a>
            <a href="#platform" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('平台能力')}</a>
            <a href="#cases" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('项目案例')}</a>
            <a href="#geo" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('GEO 获客系统')}</a>
            <a href="#training" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('企业实战内训')}</a>
            <a href="#trust" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('为什么选我们')}</a>
            <a href="#contact" className={isDark ? 'hover:text-white transition-colors' : 'hover:text-zinc-900 transition-colors'}>{t('联系合作')}</a>
          </div>

          <div className="flex items-center space-x-1.5 sm:space-x-2.5">
            {/* 中英文切换按钮 */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t('切换语言')}
              title={t('切换语言')}
              className={`px-2 sm:px-2.5 py-2 rounded-full border text-xs font-semibold transition-all shrink-0 ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/70'
              }`}
            >
              {isEn ? '中文' : 'EN'}
            </button>

            {/* 深色 / 浅色背景切换按钮 */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t('切换到白色背景') : t('切换到黑色背景')}
              title={isDark ? t('切换到白色背景') : t('切换到黑色背景')}
              className={`inline-flex items-center space-x-1.5 px-2 sm:px-3 py-2 rounded-full border text-xs font-medium transition-all ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/70'
              }`}
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">{t('浅色')}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden sm:inline">{t('深色')}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsChatOpen(true)}
              className={`px-2.5 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-all flex items-center space-x-1.5 sm:space-x-2 whitespace-nowrap shrink-0 ${
                isDark
                  ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-sm'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">{t('免费咨询 AI 助理')}</span>
              <span className="sm:hidden">{t('免费咨询')}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={t('切换导航菜单')}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className={`xl:hidden p-2.5 rounded-lg border ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white'
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className={`xl:hidden px-6 pt-4 pb-6 border-t space-y-3 text-sm font-medium mt-3 ${
              isDark
                ? 'border-white/5 bg-[#09090b]/95'
                : 'border-zinc-200 bg-white/95'
            }`}
          >
            {[
              { href: '#solutions', label: t('能帮您解决什么') },
              { href: '#products', label: t('核心产品服务') },
              { href: '#platform', label: t('平台能力') },
              { href: '#cases', label: t('项目案例') },
              { href: '#geo', label: t('GEO 获客系统') },
              { href: '#training', label: t('企业实战内训') },
              { href: '#trust', label: t('为什么选我们') },
              { href: '#faq', label: t('常见问题') },
              { href: '#contact', label: t('联系合作') }
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 ${
                  isDark ? 'text-zinc-300 hover:text-white' : 'text-zinc-700 hover:text-zinc-900'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* 首屏：直击客户价值，不说技术黑话 */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div
          className={`absolute top-20 left-1/4 w-80 h-80 sm:w-96 sm:h-96 rounded-full blur-[130px] -z-10 pointer-events-none ${
            isDark ? 'bg-indigo-600/20' : 'bg-indigo-200/50'
          }`}
        />
        <div
          className={`absolute bottom-10 right-1/4 w-80 h-80 sm:w-96 sm:h-96 rounded-full blur-[130px] -z-10 pointer-events-none ${
            isDark ? 'bg-emerald-600/15' : 'bg-cyan-200/45'
          }`}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center relative z-10">
          <div
            className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium mb-8 ${
              isDark
                ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t('AI 智能体架构师 • 企业 AI 商业化落地专家')}</span>
          </div>

          <h1
            className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.14] mb-7 ${
              isDark ? 'text-white' : 'text-zinc-900'
            }`}
          >
            {t('让 AI 真正帮您的企业')}
            <br />
            <span
              className={`text-transparent bg-clip-text bg-gradient-to-r ${
                isDark
                  ? 'from-indigo-400 via-cyan-300 to-emerald-400'
                  : 'from-indigo-600 via-blue-600 to-emerald-600'
              }`}
            >
              {t('降本、提效、拿业绩')}
            </span>
          </h1>

          <p
            className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10 ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {t('不讲听不懂的技术黑话，只做算得清账的商业交付。从帮品牌抢占')}
            <strong className={isDark ? 'text-white font-semibold' : 'text-zinc-900 font-semibold'}>
              {t('AI 搜索推荐位')}
            </strong>
            {t('、搭建')}
            <strong className={isDark ? 'text-white font-semibold' : 'text-zinc-900 font-semibold'}>
              {t('安全靠谱的企业数字员工')}
            </strong>
            {t('，到')}
            <strong className={isDark ? 'text-white font-semibold' : 'text-zinc-900 font-semibold'}>
              {t('全员实战培训')}
            </strong>
            {t('与')}
            <strong className={isDark ? 'text-white font-semibold' : 'text-zinc-900 font-semibold'}>
              {t('专业行业数据定制')}
            </strong>
            {t('，一站式帮您把 AI 变成真实生产力。')}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14">
            <a
              href="#solutions"
              className={`w-full sm:w-auto px-8 py-4 font-semibold rounded-full transition-all flex items-center justify-center group ${
                isDark
                  ? 'bg-white text-black hover:bg-zinc-200'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-md'
              }`}
            >
              {t('看看能帮您解决什么问题')}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={() => openChatWithPrompt(t('你好，我想了解一下怎么帮我们公司用 AI 降本增效？'))}
              className={`w-full sm:w-auto px-8 py-4 border font-semibold rounded-full transition-all flex items-center justify-center ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-white hover:border-indigo-500/60 hover:bg-zinc-900/80 shadow-lg'
                  : 'bg-white border-zinc-200 text-zinc-900 hover:border-indigo-400 hover:bg-zinc-50 shadow-sm'
              }`}
            >
              <Bot className={`w-4 h-4 mr-2 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
              {t('先和 AI 助理聊 2 分钟')}
            </button>
          </div>

          {/* 客户最关心的 4 个结果背书 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, label: t('> 300% 平均 ROI'), sub: t('以商业回报为核心标准') },
              { icon: Zap, label: t('效率提升 50-80%'), sub: t('真实业务场景落地提效') },
              { icon: Award, label: t('腾讯智囊团专家'), sub: t('ExpertHub 权威认证') },
              { icon: Users, label: t('100 万+ 社群操盘'), sub: t('懂技术更懂流量与增长') }
            ].map((item, idx) => (
              <div
                key={idx}
                className={`border rounded-2xl p-4 text-left flex items-center space-x-3 backdrop-blur-sm transition-colors ${
                  isDark
                    ? 'bg-zinc-900/60 border-white/5'
                    : 'bg-white/90 border-zinc-200/80 shadow-xs'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    isDark ? 'bg-white/5 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className={`text-sm font-bold leading-snug ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-zinc-500 leading-snug mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 核心交互屏：痛点对号入座（客户点选自己的困扰，立即可见解法） */}
      <section
        id="solutions"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#0b0b0e]' : 'border-zinc-200/70 bg-zinc-50/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 ${
                isDark
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>{t('对号入座 • 10 秒找到您的解决方案')}</span>
            </div>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t('您现在最想解决哪类业务难题？')}
            </h2>
            <p className={`text-base sm:text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {t('点选下方最贴近您现状的问题，直接看我们怎么帮您落地、能拿到什么结果。')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 左侧：4 大客户真实痛点按钮 */}
            <div className="lg:col-span-5 flex flex-col space-y-3">
              {scenarios.map((item, index) => {
                const isActive = item.id === activeScenarioId;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveScenarioId(item.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isActive
                        ? isDark
                          ? 'bg-indigo-600/15 border-indigo-500/60 text-white shadow-[0_0_25px_rgba(99,102,241,0.12)]'
                          : 'bg-indigo-50/90 border-indigo-400 text-zinc-900 shadow-sm'
                        : isDark
                        ? 'bg-zinc-900/60 border-zinc-800/70 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-indigo-600 text-white'
                            : isDark
                            ? 'bg-zinc-800 text-zinc-400'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="font-semibold text-sm sm:text-base leading-snug">
                        {item.tabLabel}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive
                          ? isDark
                            ? 'text-indigo-400 translate-x-1'
                            : 'text-indigo-600 translate-x-1'
                          : isDark
                          ? 'text-zinc-600'
                          : 'text-zinc-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* 右侧：对应痛点的清晰解答与预期结果 */}
            <div
              className={`lg:col-span-7 border rounded-3xl p-7 sm:p-9 flex flex-col justify-between ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/80'
                  : 'bg-white border-zinc-200/90 shadow-sm'
              }`}
            >
              <div>
                <div
                  className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-6 ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-indigo-300'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activeScenario.badge}</span>
                </div>

                {/* 常见困扰 */}
                <div className="mb-6">
                  <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                    {t('您的现状与困扰')}
                  </div>
                  <p
                    className={`text-sm sm:text-base leading-relaxed border rounded-2xl p-4 ${
                      isDark
                        ? 'text-zinc-300 bg-black/35 border-zinc-800/70'
                        : 'text-zinc-700 bg-zinc-50 border-zinc-200/80'
                    }`}
                  >
                    {activeScenario.pain}
                  </p>
                </div>

                {/* 我们怎么解决 */}
                <div className="mb-6">
                  <div
                    className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                      isDark ? 'text-indigo-400' : 'text-indigo-600'
                    }`}
                  >
                    {t('我们怎么帮您解决')}
                  </div>
                  <p
                    className={`text-base sm:text-lg font-medium leading-relaxed ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    {activeScenario.solution}
                  </p>
                </div>

                {/* 您能拿到什么结果 */}
                <div className="mb-8">
                  <div
                    className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                      isDark ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  >
                    {t('您能拿到的实际结果')}
                  </div>
                  <ul className="space-y-2.5">
                    {activeScenario.outcomes.map((outcome, i) => (
                      <li
                        key={i}
                        className={`flex items-start space-x-2.5 text-sm ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isDark ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 底部转化按钮 */}
              <div
                className={`pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark ? 'border-zinc-800/70' : 'border-zinc-200/80'
                }`}
              >
                <span className="text-xs text-zinc-500">
                  {t('支持免费 15 分钟需求梳理，先聊清楚再决定')}
                </span>
                <button
                  onClick={() => openChatWithPrompt(activeScenario.prompt)}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{activeScenario.ctaText}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心产品与服务矩阵 */}
      <section
        id="products"
        className={`py-24 border-t relative transition-colors ${
          isDark ? 'bg-[#09090b] border-white/5' : 'bg-white border-zinc-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="mb-14">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t('四大核心产品与服务')}
            </h2>
            <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {t('从 AI 获客、数字员工到专业数据底座与企业实战培训，每一项都能独立落地、也可组合出击。')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. ipaw 企业级数字员工工作台 - 跨两列 */}
            <div
              className={`lg:col-span-2 border p-7 sm:p-8 rounded-3xl transition-all flex flex-col justify-between ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/60 hover:border-indigo-500/40'
                  : 'bg-white border-zinc-200/90 hover:border-indigo-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center space-x-3.5">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                        isDark
                          ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                          : 'bg-indigo-50 border-indigo-200 text-indigo-600'
                      }`}
                    >
                      <Lock className="w-7 h-7" />
                    </div>
                    <div>
                      <h3
                        className={`text-2xl font-bold flex flex-wrap items-center gap-2.5 ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        <span>iPaw WorkForce OS</span>
                        <span
                          className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                            isDark
                              ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          }`}
                        >
                          {t('企业级 AI 工作台与控制面')}
                        </span>
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1">
                        {t('目标、执行与成果，在同一个工作空间接续')}
                      </p>
                    </div>
                  </div>
                </div>

                <p className={`leading-relaxed mb-6 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  {t('企业不敢把 AI 接入真实业务，往往卡在三件事：')}
                  <strong className={isDark ? 'text-white' : 'text-zinc-900'}>
                    {t('数据泄密、AI 瞎操作、过程不可控')}
                  </strong>
                  {t('。iPaw WorkForce OS 用「工作台 + 控制面」彻底解决：从一句话目标生成任务计划，经人工确认后由数字员工协作执行，交付成果与审核记录全程可查。')}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t ${
                  isDark ? 'border-zinc-800/60' : 'border-zinc-200/80'
                }`}
              >
                <div
                  className={`border rounded-xl p-4 ${
                    isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
                  }`}
                >
                  <div
                    className={`text-sm font-bold mb-1 flex items-center gap-1.5 ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    {t('多租户数据隔离')}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {t('客户、工作区与部门数据严格隔离，配合角色与权限、操作记录，每一步都可追溯审计。')}
                  </p>
                </div>
                <div
                  className={`border rounded-xl p-4 ${
                    isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
                  }`}
                >
                  <div
                    className={`text-sm font-bold mb-1 flex items-center gap-1.5 ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    {t('关键步骤人工把关')}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {t('确认执行计划前不发起执行；待人工处理、需审核技能与成果检查规则，把风险挡在交付前。')}
                  </p>
                </div>
                <div
                  className={`border rounded-xl p-4 ${
                    isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
                  }`}
                >
                  <div
                    className={`text-sm font-bold mb-1 flex items-center gap-1.5 ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}
                  >
                    <Clock className="w-4 h-4 text-cyan-500 shrink-0" />
                    {t('运行与成本可观测')}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {t('运行总览监控网关与链路健康，经营分析追踪查询、响应、知识覆盖率、好评率与模型费用 trace 归因。')}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. FlyAgent 商业数字分身 */}
            <div
              className={`border p-7 sm:p-8 rounded-3xl transition-all flex flex-col justify-between ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/60 hover:border-emerald-500/35'
                  : 'bg-white border-zinc-200/90 hover:border-emerald-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border ${
                    isDark
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                  }`}
                >
                  <Bot className="w-7 h-7" />
                </div>
                <h3
                  className={`text-2xl font-bold mb-3 flex items-center gap-2.5 ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  <span>FlyAgent</span>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                      isDark
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {t('商业数字分身')}
                  </span>
                </h3>
                <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {t('把企业里最优秀专家、销冠或老板的专业经验装进 AI，7×24 小时自动接待客户咨询、解答专业问题并推动业务流转，让核心人才分身有术。')}
                </p>
              </div>
              <button
                onClick={() => openChatWithPrompt(t('FlyAgent 数字分身适合哪些行业和岗位？'))}
                className={`inline-flex items-center text-sm font-semibold transition-colors w-fit ${
                  isDark ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-600 hover:text-emerald-700'
                }`}
              >
                <span>{t('了解数字分身定制')}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>

            {/* 3. DataDream 专业数据底座 */}
            <div
              className={`border p-7 sm:p-8 rounded-3xl transition-all flex flex-col justify-between ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/60 hover:border-cyan-500/35'
                  : 'bg-white border-zinc-200/90 hover:border-cyan-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border ${
                    isDark
                      ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                      : 'bg-cyan-50 border-cyan-200 text-cyan-600'
                  }`}
                >
                  <Database className="w-7 h-7" />
                </div>
                <h3
                  className={`text-2xl font-bold mb-3 flex flex-wrap items-center gap-2.5 ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  <span>DataDream</span>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                      isDark
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                        : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                    }`}
                  >
                    {t('专业数据标注')}
                  </span>
                </h3>
                <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {t('由省级临床一线专家、医学硕博领衔超百人专业医药团队，曾主导国内头部医疗 AI 模型的海量病例标注，帮您把关专业数据质量，让行业 AI 真正懂行不胡说。')}
                </p>
              </div>
              <button
                onClick={() => openChatWithPrompt(t('我们需要专业领域数据标注，DataDream 怎么合作？'))}
                className={`inline-flex items-center text-sm font-semibold transition-colors w-fit ${
                  isDark ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                }`}
              >
                <span>{t('咨询数据标注服务')}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>

            {/* 4. GEO. 工作台 - 跨两列 */}
            <div
              id="geo"
              className={`lg:col-span-2 border p-7 sm:p-8 rounded-3xl transition-all flex flex-col justify-between ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/60 hover:border-purple-500/40'
                  : 'bg-white border-zinc-200/90 hover:border-purple-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div className="flex items-center space-x-3.5">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                        isDark
                          ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                          : 'bg-purple-50 border-purple-200 text-purple-600'
                      }`}
                    >
                      <Globe className="w-7 h-7" />
                    </div>
                    <div>
                      <h3
                        className={`text-2xl font-bold flex flex-wrap items-center gap-2.5 ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        <span>{t('GEO. 工作台')}</span>
                        <span
                          className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                            isDark
                              ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                              : 'bg-purple-50 text-purple-700 border-purple-200'
                          }`}
                        >
                          {t('让 AI 主动推荐您的品牌')}
                        </span>
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1">
                        {t('品牌知识库 · 内容生产 · 多平台发布 · AI 可见度监测')}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium ${
                      isDark
                        ? 'bg-purple-500/10 border-purple-500/25 text-purple-300'
                        : 'bg-purple-50 border-purple-200 text-purple-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                    <span>{t('支持无人值守自动运行')}</span>
                  </div>
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed mb-6 ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {t('「GEO. 工作台」把从品牌知识到 AI 推荐做成一条可追溯的内容生产线：品牌知识库 → 内容生产 → 多平台发布记录 → AI 监测，不再盲投广告，每一条推荐效果都有真实回答和证据可查：')}
                </p>
              </div>

              {/* GEO 工作台实景 */}
              <div
                className={`mb-6 rounded-2xl border p-3 sm:p-4 ${
                  isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
                }`}
              >
                <div className="flex flex-wrap gap-2 mb-3">
                  {geoShots.map((shot) => (
                    <button
                      key={shot.id}
                      onClick={() => setActiveGeoShotId(shot.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        activeGeoShotId === shot.id
                          ? isDark
                            ? 'bg-purple-500/20 text-purple-200 border border-purple-500/50'
                            : 'bg-purple-50 text-purple-700 border border-purple-400'
                          : isDark
                          ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                          : 'bg-white text-zinc-600 border border-zinc-200 hover:text-zinc-900'
                      }`}
                    >
                      {shot.tab}
                    </button>
                  ))}
                </div>
                <div
                  className={`rounded-xl overflow-hidden border ${
                    isDark ? 'border-zinc-800 bg-[#09090b]' : 'border-zinc-200 bg-white'
                  }`}
                >
                  <img
                    src={activeGeoShot.image}
                    alt={activeGeoShot.alt}
                    width={activeGeoShot.width}
                    height={activeGeoShot.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="mt-3">
                  <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {activeGeoShot.title}
                  </div>
                  <p className={`text-xs leading-relaxed mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {activeGeoShot.desc}
                  </p>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t ${
                  isDark ? 'border-zinc-800/60' : 'border-zinc-200/80'
                }`}
              >
                {[
                  {
                    step: '1',
                    bg: 'bg-blue-600',
                    title: t('品牌知识库：沉淀可信资料'),
                    desc: t('按知识总览、来源、业务摘要、产品与能力、用户与场景、原子知识点、可引用事实与证据、内容建议、使用边界 9 大章节结构化沉淀，事实可核对、来源可回溯。')
                  },
                  {
                    step: '2',
                    bg: 'bg-indigo-600',
                    title: t('内容生产：自动选题写作'),
                    desc: t('基于已确认的品牌知识自动策划客户常搜的选题并生成专业正文，草稿与正文全程保留，可随时继续编辑。')
                  },
                  {
                    step: '3',
                    bg: 'bg-purple-600',
                    title: t('多平台发布记录'),
                    desc: t('覆盖知乎、CSDN、今日头条、51CTO、小红书、哔哩哔哩、X 等；自动发布或存草稿待手动发布，执行结果可查可重新执行。')
                  },
                  {
                    step: '4',
                    bg: 'bg-emerald-600',
                    title: t('AI 监测真实回答'),
                    desc: t('持续监测 Gemini、ChatGPT、DeepSeek、豆包等平台的真实回答，追踪品牌提及率、官网引用率、有效回答与各平台表现。')
                  }
                ].map((s) => (
                  <div
                    key={s.step}
                    className={`border rounded-xl p-4 ${
                      isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
                    }`}
                  >
                    <div
                      className={`text-sm font-bold flex items-center gap-2 mb-1.5 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md ${s.bg} text-white text-[11px] font-bold flex items-center justify-center`}
                      >
                        {s.step}
                      </span>
                      {s.title}
                    </div>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`mt-4 pt-4 border-t flex flex-wrap items-center gap-x-4 gap-y-2 text-xs ${
                  isDark ? 'border-zinc-800/60 text-zinc-400' : 'border-zinc-200/80 text-zinc-600'
                }`}
              >
                <span className="font-semibold text-zinc-500">{t('AI 监测指标')}</span>
                <span>{t('品牌提及率')}</span>
                <span>{t('官网引用率')}</span>
                <span>{t('有效回答')}</span>
                <span className="text-zinc-500">{t('支持自动运行 · 账号准备')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* iPaw WorkForce OS 平台能力 */}
      <section
        id="platform"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#0b0b0e]' : 'border-zinc-200/70 bg-zinc-50/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 ${
                isDark
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('iPaw WorkForce OS · 产品实景与平台能力')}</span>
            </div>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t('不是一个聊天框，')}
              <br className="hidden sm:block" />
              {t('而是一套可审核、可追溯的 AI 工作系统')}
            </h2>
            <p className={`text-base sm:text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {t('从工作台的任务闭环，到管理后台的运行总览、经营分析与权限审计，iPaw WorkForce OS 把数字员工真正接入企业日常业务。')}
            </p>
          </div>

          {/* 产品实景切换 */}
          <div
            className={`rounded-3xl border p-4 sm:p-6 ${
              isDark
                ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/70'
                : 'bg-white border-zinc-200/90 shadow-sm'
            }`}
          >
            <div className="flex flex-wrap gap-2.5 mb-4">
              {productShots.map((shot) => (
                <button
                  key={shot.id}
                  onClick={() => setActiveShotId(shot.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeShotId === shot.id
                      ? isDark
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/50'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-400'
                      : isDark
                      ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                      : 'bg-zinc-100 text-zinc-600 border border-zinc-200 hover:text-zinc-900'
                  }`}
                >
                  {shot.tab}
                </button>
              ))}
            </div>
            <div
              className={`rounded-2xl overflow-hidden border ${
                isDark ? 'border-zinc-800/80 bg-[#09090b]' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <img
                src={activeShot.image}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
            <div className="mt-4 sm:mt-5">
              <h3 className={`text-lg sm:text-xl font-bold mb-1.5 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {activeShot.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {activeShot.desc}
              </p>
            </div>
          </div>

          {/* 内置工作技能 */}
          <div className="mt-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
              <Zap className="w-5 h-5 text-indigo-500 shrink-0" />
              <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {t('内置工作技能，开箱即可推进任务')}
              </h3>
              <span className="text-xs text-zinc-500">{t('默认需人工审核，确认后才定稿 / 执行')}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {builtinSkills.map((skill) => (
                <div
                  key={skill.name}
                  className={`border rounded-2xl p-5 ${
                    isDark
                      ? 'bg-zinc-900/60 border-zinc-800/80'
                      : 'bg-white border-zinc-200/90 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {skill.name}
                    </h4>
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full shrink-0">
                      {t('需审核')}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed mb-3 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {skill.desc}
                  </p>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    {t('下一步：')}{skill.next}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 平台能力矩阵 */}
          <div className="mt-12">
            <div className="mb-6">
              <h3 className={`text-2xl font-bold mb-1.5 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {t('从工作台到控制面，完整企业级能力')}
              </h3>
              <p className={`text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {t('覆盖 AI 劳动力、知识工具、业务运营、人员权限与平台治理，随业务规模平滑扩展。')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {platformGroups.map((group) => (
                <div
                  key={group.title}
                  className={`border rounded-3xl p-6 ${
                    isDark
                      ? 'bg-zinc-900/60 border-zinc-800/80'
                      : 'bg-white border-zinc-200/90 shadow-xs'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center mb-4 ${
                      isDark ? group.iconDark : group.iconLight
                    }`}
                  >
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h4 className={`text-lg font-bold mb-1.5 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {group.title}
                  </h4>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {group.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-2.5 py-1 rounded-lg text-xs border ${
                          isDark
                            ? 'bg-white/[0.04] border-white/10 text-zinc-300'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 项目案例 */}
      <section
        id="cases"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#09090b]' : 'border-zinc-200/70 bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 ${
                isDark
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t('项目案例 · CASE STUDIES')}</span>
            </div>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t('真实交付过的系统与数据平台')}
            </h2>
            <p className={`text-base sm:text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {t('以下为已脱敏的项目界面节选，覆盖医药采购、医药 CRM、履约运营、互联网医疗数据运营与电商查价工作台。')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex flex-col space-y-3">
              {cases.map((item, index) => {
                const isActive = item.id === activeCaseId;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveCaseId(item.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isActive
                        ? isDark
                          ? 'bg-indigo-600/15 border-indigo-500/60 text-white shadow-[0_0_25px_rgba(99,102,241,0.12)]'
                          : 'bg-indigo-50/90 border-indigo-400 text-zinc-900 shadow-sm'
                        : isDark
                        ? 'bg-zinc-900/60 border-zinc-800/70 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-indigo-600 text-white'
                            : isDark
                            ? 'bg-zinc-800 text-zinc-400'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-sm sm:text-base leading-snug">
                          {item.name}
                        </span>
                        <span className="block text-xs text-zinc-500 mt-1">
                          {item.tag} · {item.shots.length} {t('张截图')}
                        </span>
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive
                          ? isDark
                            ? 'text-indigo-400 translate-x-1'
                            : 'text-indigo-600 translate-x-1'
                          : isDark
                          ? 'text-zinc-600'
                          : 'text-zinc-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              className={`lg:col-span-8 border rounded-3xl p-6 sm:p-8 ${
                isDark
                  ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/80'
                  : 'bg-white border-zinc-200/90 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-medium ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-indigo-300'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  }`}
                >
                  {activeCase.tag}
                </span>
                <span className="text-xs text-zinc-500">
                  {activeCase.shots.length} {t('张截图')}
                </span>
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {activeCase.name}
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed mb-5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {activeCase.desc}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
                {activeCase.highlights.map((h, i) => (
                  <li
                    key={i}
                    className={`flex items-start space-x-2 text-xs leading-relaxed px-3 py-2 rounded-xl border ${
                      isDark ? 'bg-black/30 border-zinc-800/70 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeCase.shots.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setLightbox({ caseId: activeCase.id, index: i })}
                    aria-label={`${t('查看大图')}: ${shot.caption}`}
                    className={`group relative rounded-xl overflow-hidden border text-left cursor-zoom-in transition-all ${
                      isDark ? 'border-zinc-800 hover:border-indigo-500/50' : 'border-zinc-200 hover:border-indigo-300'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      width={shot.w}
                      height={shot.h}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-10 pointer-events-none">
                      <span className="text-xs sm:text-sm text-white font-medium">{shot.caption}</span>
                    </div>
                    <span className="absolute top-2 right-2 px-2 py-1 rounded-md bg-black/60 text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {t('查看大图')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 企业 AI 实战赋能与内训 */}
      <section
        id="training"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#0b0b0e]' : 'border-zinc-200/70 bg-zinc-50/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div
            className={`border rounded-3xl p-7 sm:p-10 ${
              isDark
                ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800/70'
                : 'bg-white border-zinc-200/90 shadow-sm'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <div
                  className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 ${
                    isDark
                      ? 'bg-orange-500/10 border-orange-500/20 text-orange-400'
                      : 'bg-orange-50 border-orange-200 text-orange-700'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{t('培训 + 咨询 + 交付三位一体')}</span>
                </div>
                <h2
                  className={`text-3xl md:text-4xl font-bold mb-3 ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {t('企业 AI 实战赋能与内训')}
                </h2>
                <p
                  className={`max-w-2xl text-sm sm:text-base ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {t('拒绝纯讲概念的“成功学”培训。直接基于贵司真实业务场景带教，确保员工学完明天就能用上，实打实帮企业省钱、提效。')}
                </p>
              </div>
              <button
                onClick={() => openChatWithPrompt(t('想了解企业 AI 实战内训的课程大纲和报价。'))}
                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-semibold text-sm transition-colors w-fit shrink-0"
              >
                {t('获取企业内训方案')}
              </button>
            </div>

            {/* 课程切换 */}
            <div className="flex flex-wrap gap-2.5 mb-5">
              {[
                { key: 'biz', label: t('全员提效实战营') },
                { key: 'agent', label: t('业务数字员工搭建') },
                { key: 'exec', label: t('老板/高管转型诊断') },
                { key: 'dev', label: t('研发团队 AI 提效') }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveCourseTab(tab.key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeCourseTab === tab.key
                      ? isDark
                        ? 'bg-orange-500/20 text-orange-300 border border-orange-500/50'
                        : 'bg-orange-50 text-orange-700 border border-orange-400'
                      : isDark
                      ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                      : 'bg-zinc-100 text-zinc-600 border border-zinc-200 hover:text-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className={`border rounded-2xl p-6 mb-8 ${
                isDark ? 'bg-black/40 border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {trainingTracks[activeCourseTab].title}
                </h3>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full border ${
                    isDark
                      ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                      : 'text-orange-700 bg-orange-50 border-orange-200'
                  }`}
                >
                  {trainingTracks[activeCourseTab].duration}
                </span>
              </div>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {trainingTracks[activeCourseTab].desc}
              </p>
            </div>

            {/* 过往交付成果数字 */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t ${
                isDark ? 'border-zinc-800/70' : 'border-zinc-200/80'
              }`}
            >
              <div>
                <div className={`text-3xl sm:text-4xl font-extrabold mb-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  &gt;300%
                </div>
                <div className={`text-sm font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('平均年化投入回报（ROI）')}
                </div>
                <p className="text-xs text-zinc-500 mt-1">{t('客户平均半年内收回 AI 项目投入')}</p>
              </div>
              <div>
                <div className={`text-3xl sm:text-4xl font-extrabold mb-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  50-80%
                </div>
                <div className={`text-sm font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('核心环节效率提升')}
                </div>
                <p className="text-xs text-zinc-500 mt-1">{t('覆盖营销内容、客服接待与数据处理')}</p>
              </div>
              <div>
                <div className={`text-3xl sm:text-4xl font-extrabold mb-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  40%
                </div>
                <div className={`text-sm font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('人力运营成本下降')}
                </div>
                <p className="text-xs text-zinc-500 mt-1">{t('用智能体替代高频重复性人工操作')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 信任背书：为什么选择袁照洋 */}
      <section
        id="trust"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#09090b]' : 'border-zinc-200/70 bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-14">
            {/* 左侧：为什么靠谱 */}
            <div className="lg:w-5/12">
              <div
                className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-6 ${
                  isDark
                    ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                }`}
              >
                {t('为什么选择与我们合作')}
              </div>
              <h2
                className={`text-3xl md:text-4xl font-bold mb-6 leading-tight ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                {t('不止懂 AI 技术，')}
                <br />
                {t('更懂您的生意和流量')}
              </h2>
              <p
                className={`text-base sm:text-lg leading-relaxed mb-8 ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {t('纯技术团队往往不懂业务痛点，纯营销团队又做不出稳定系统。袁照洋长期深耕复杂企业系统建设与一线商业增长，同时受邀担任腾讯「智囊团（ExpertHub）」认证专家，能帮您把技术和商业真正拧成一股绳。')}
              </p>
              <ul className="space-y-3.5">
                {[
                  '说人话：把复杂 AI 拆解为老板和员工一听就懂的方案',
                  '重结果：所有项目以提效、降本或获客转化为核心目标',
                  '全闭环：从流量获取、系统搭建到员工培训一站配齐',
                  '稳交付：深耕政企与大型平台实战，拒绝纸上谈兵'
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center text-sm sm:text-base p-3.5 rounded-xl border ${
                      isDark
                        ? 'text-zinc-300 bg-zinc-900/60 border-zinc-800/60'
                        : 'text-zinc-700 bg-zinc-50 border-zinc-200/80'
                    }`}
                  >
                    <ShieldCheck
                      className={`w-5 h-5 mr-3 shrink-0 ${
                        isDark ? 'text-indigo-400' : 'text-indigo-600'
                      }`}
                    />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 右侧：百万级社群与生态实战履历 */}
            <div className="lg:w-7/12 w-full flex flex-col space-y-4">
              <div
                className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-2 w-fit ${
                  isDark
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}
              >
                {t('真实操盘过的海量流量与行业人脉')}
              </div>

              {[
                {
                  icon: Users,
                  num: '1,000,000',
                  plusColor: 'text-blue-500',
                  iconBox: isDark
                    ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                    : 'bg-blue-50 border-blue-200 text-blue-600',
                  hoverBorder: isDark ? 'hover:border-blue-500/40' : 'hover:border-blue-300',
                  title: '京东校园全国百万社群操盘经验',
                  desc: '亲手搭建并运营过百万级全国流量池，深谙用户裂变、私域留存与规模化变现之道。'
                },
                {
                  icon: Zap,
                  num: '10,000',
                  plusColor: 'text-cyan-500',
                  iconBox: isDark
                    ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                    : 'bg-cyan-50 border-cyan-200 text-cyan-600',
                  hoverBorder: isDark ? 'hover:border-cyan-500/40' : 'hover:border-cyan-300',
                  title: 'AI 万人前沿探索者社群',
                  desc: '链接过万名一线 AI 创业者、技术大牛与业务操盘手，第一时间掌握最前沿的落地打法。'
                },
                {
                  icon: Activity,
                  num: '5,000',
                  plusColor: 'text-emerald-500',
                  iconBox: isDark
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-600',
                  hoverBorder: isDark ? 'hover:border-emerald-500/40' : 'hover:border-emerald-300',
                  title: '医疗健康从业人员专属智库',
                  desc: '深度链接五千余名核心医疗健康产业专家与从业者，具备极强的垂直行业资源整合能力。'
                }
              ].map((card, i) => (
                <div
                  key={i}
                  className={`border p-6 rounded-2xl flex items-center space-x-5 sm:space-x-6 transition-all ${
                    isDark
                      ? `bg-gradient-to-r from-zinc-900 to-[#0c0c0e] border-zinc-800/80 ${card.hoverBorder}`
                      : `bg-white border-zinc-200/90 shadow-xs hover:shadow-sm ${card.hoverBorder}`
                  }`}
                >
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 border ${card.iconBox}`}
                  >
                    <card.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {card.num}
                      <span className={card.plusColor}>+</span>
                    </div>
                    <div
                      className={`text-sm font-bold mb-1 ${
                        isDark ? 'text-zinc-200' : 'text-zinc-800'
                      }`}
                    >
                      {t(card.title)}
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">{t(card.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 常见问题 */}
      <section
        id="faq"
        className={`py-24 border-t transition-colors ${
          isDark ? 'border-white/5 bg-[#0b0b0e]' : 'border-zinc-200/70 bg-zinc-50/70'
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-medium mb-4 ${
                isDark
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('常见问题 FAQ')}</span>
            </div>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {t('合作前，您可能还想了解')}
            </h2>
            <p className={`text-base sm:text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {t('没找到答案？点击导航栏「免费咨询 AI 助理」，也可以直接加微信 yuanzhaoyang001。')}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className={`group border rounded-2xl transition-colors ${
                  isDark
                    ? 'bg-zinc-900/60 border-zinc-800/80'
                    : 'bg-white border-zinc-200/90 shadow-xs'
                }`}
              >
                <summary
                  className={`list-none cursor-pointer flex items-center justify-between gap-4 p-5 text-sm sm:text-base font-semibold [&::-webkit-details-marker]:hidden ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform group-open:rotate-180 ${
                      isDark ? 'text-indigo-400' : 'text-indigo-600'
                    }`}
                  />
                </summary>
                <p
                  className={`px-5 pb-5 text-sm leading-relaxed ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚：直接、友好的合作入口 */}
      <footer
        id="contact"
        className={`pt-20 pb-10 border-t transition-colors ${
          isDark ? 'bg-[#0b0b0e] border-zinc-800/60' : 'bg-zinc-50 border-zinc-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 pb-16 border-b ${
              isDark ? 'border-zinc-800/60' : 'border-zinc-200/80'
            }`}
          >
            <div>
              <div className="flex items-center space-x-2.5 mb-5">
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center p-1 ${
                    isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-zinc-200 shadow-xs'
                  }`}
                >
                  <IpawLogo className="w-7 h-7" gradId="ipaw-footer-grad" isDark={isDark} />
                </div>
                <span
                  className={`text-2xl font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  iPaw<span className="text-indigo-500">.ai</span>
                </span>
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {t('不确定 AI 从哪里切入最划算？')}
              </h3>
              <p
                className={`leading-relaxed max-w-md text-sm sm:text-base mb-6 ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {t('加个微信，先花 15 分钟免费聊聊您目前的业务卡点。不管最终是否合作，都能帮您理清一套可落地的 AI 提效思路。')}
              </p>
              <button
                onClick={() => openChatWithPrompt(t('我想预约一次 15 分钟的免费业务沟通。'))}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors inline-flex items-center space-x-2"
              >
                <Bot className="w-4 h-4" />
                <span>{t('先和 AI 助理聊聊需求')}</span>
              </button>

              {/* 微信二维码：点击可放大 */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsQrOpen(true)}
                  aria-label={t('放大查看微信二维码')}
                  className={`group p-2 rounded-2xl border transition-all shrink-0 cursor-zoom-in ${
                    isDark
                      ? 'bg-white border-white/20 hover:border-indigo-400/70'
                      : 'bg-white border-zinc-200 shadow-xs hover:border-indigo-400 hover:shadow-md'
                  }`}
                >
                  <img
                    src="/wechat-qr.png"
                    alt={t('袁照洋微信二维码')}
                    width="160"
                    height="160"
                    loading="lazy"
                    className="w-36 h-36 sm:w-40 sm:h-40 rounded-xl"
                  />
                </button>
                <div className="min-w-0">
                  <div className={`text-sm font-bold mb-1.5 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {t('微信扫码，直接加袁总')}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {t('备注「AI 合作」优先通过')}
                    <br />
                    {t('或复制微信号：yuanzhaoyang001')}
                  </p>
                  <span className="mt-2 inline-block text-[11px] text-zinc-500">
                    {t('点击二维码可放大')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:items-end">
              <h4
                className={`font-bold mb-6 tracking-wider text-sm ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                {t('直接联系袁照洋')}
              </h4>
              <div className="flex flex-col space-y-3.5 w-full md:w-auto">
                <div
                  className={`flex items-center justify-between md:justify-end gap-3 group ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  <button
                    onClick={handleCopyWechat}
                    className={`inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-mono transition-colors ${
                      isDark
                        ? 'bg-zinc-900 border-zinc-800 hover:border-green-500/50 text-zinc-100'
                        : 'bg-white border-zinc-200 hover:border-green-500/60 text-zinc-800 shadow-xs'
                    }`}
                    title={t('点击复制微信号')}
                  >
                    <span>{t('微信: yuanzhaoyang001')}</span>
                    {copiedWechat ? (
                      <span className="inline-flex items-center text-green-500 text-xs font-sans">
                        <Check className="w-3.5 h-3.5 mr-0.5" /> {t('已复制')}
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-green-500" />
                    )}
                  </button>
                  <div
                    className={`p-2 border rounded-lg group-hover:border-green-500/50 transition-colors shrink-0 ${
                      isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-green-500" />
                  </div>
                </div>

                {[
                  {
                    href: 'tel:15286902105',
                    label: '电话: 15286902105',
                    icon: Phone,
                    iconColor: 'text-indigo-500',
                    hoverBorder: 'group-hover:border-indigo-500/50',
                    external: false
                  },
                  {
                    href: 'mailto:yuanzhaoyang8@gmail.com',
                    label: 'yuanzhaoyang8@gmail.com',
                    icon: Mail,
                    iconColor: 'text-red-500',
                    hoverBorder: 'group-hover:border-red-500/50',
                    external: false
                  },
                  {
                    href: 'https://x.com/zhiguanmed?s=21&t=NnPaCXgtDoGYW5hzeRLvkA',
                    label: 'X (Twitter): @zhiguanmed',
                    icon: Twitter,
                    iconColor: 'text-sky-500',
                    hoverBorder: 'group-hover:border-sky-500/50',
                    external: true
                  },
                  {
                    href: 'https://github.com/yang98623',
                    label: 'GitHub: @yang98623',
                    icon: Github,
                    iconColor: isDark ? 'text-zinc-300' : 'text-zinc-700',
                    hoverBorder: 'group-hover:border-zinc-500',
                    external: true
                  }
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    className={`flex items-center justify-between md:justify-end gap-3 group transition-colors ${
                      isDark ? 'text-zinc-300 hover:text-white' : 'text-zinc-700 hover:text-zinc-900'
                    }`}
                  >
                    <span className="font-mono text-sm">{t(link.label)}</span>
                    <div
                      className={`p-2 border rounded-lg transition-colors shrink-0 ${link.hoverBorder} ${
                        isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
                      }`}
                    >
                      <link.icon className={`w-4 h-4 ${link.iconColor}`} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-zinc-500 text-xs gap-4">
            <p>
              &copy; {new Date().getFullYear()}{' '}
              {isEn ? 'Yuan Zhaoyang • iPaw.ai. All rights reserved.' : '袁照洋 • iPaw.ai. 保留所有权利。'}
            </p>
            <div className="flex items-center gap-5">
              <a href="#faq" className="hover:text-indigo-500 transition-colors">
                {t('常见问题')}
              </a>
              <button
                onClick={() => setIsChatOpen(true)}
                className="hover:text-indigo-500 transition-colors flex items-center"
              >
                <Bot className="w-3.5 h-3.5 mr-1.5" />
                {t('打开 FlyAgent 在线咨询')}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* 微信二维码大图弹层 */}
      {isQrOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setIsQrOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('袁照洋微信二维码')}
        >
          <div
            className={`relative rounded-3xl p-6 sm:p-8 shadow-2xl max-w-sm w-full text-center ${
              isDark ? 'bg-[#18181b] border border-zinc-800' : 'bg-white border border-zinc-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsQrOpen(false)}
              aria-label={t('关闭二维码')}
              className={`absolute top-4 right-4 p-1.5 rounded-lg transition-colors ${
                isDark
                  ? 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              {t('微信扫码，直接加袁照洋')}
            </h3>
            <p className="text-xs text-zinc-500 mb-5">{t('备注「AI 合作」优先通过')}</p>
            <img
              src="/wechat-qr.png"
              alt={t('袁照洋微信二维码')}
              width="320"
              height="320"
              className="w-64 h-64 sm:w-72 sm:h-72 mx-auto rounded-2xl bg-white p-2 border border-zinc-200"
            />
            <p className="text-xs text-zinc-500 mt-4 font-mono">{t('微信号：yuanzhaoyang001')}</p>
          </div>
        </div>
      )}

      {/* 案例大图弹层 */}
      {lightbox && activeLightboxCase && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxCase.shots[lightbox.index].caption}
        >
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label={t('关闭大图')}
              className="absolute -top-10 right-0 p-2 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-white shadow-2xl">
              <img
                src={activeLightboxCase.shots[lightbox.index].src}
                alt={activeLightboxCase.shots[lightbox.index].caption}
                width={activeLightboxCase.shots[lightbox.index].w}
                height={activeLightboxCase.shots[lightbox.index].h}
                className="w-full h-auto max-h-[76vh] object-contain bg-white"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-white">
              <button
                type="button"
                aria-label={t('上一张')}
                onClick={() =>
                  setLightbox((p) => ({
                    ...p,
                    index: (p.index - 1 + activeLightboxCase.shots.length) % activeLightboxCase.shots.length
                  }))
                }
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors shrink-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              <div className="text-center min-w-0">
                <div className="text-sm font-semibold truncate">
                  {activeLightboxCase.shots[lightbox.index].caption}
                </div>
                <div className="text-xs text-white/60 truncate">
                  {activeLightboxCase.name} · {lightbox.index + 1} / {activeLightboxCase.shots.length}
                </div>
              </div>
              <button
                type="button"
                aria-label={t('下一张')}
                onClick={() =>
                  setLightbox((p) => ({
                    ...p,
                    index: (p.index + 1) % activeLightboxCase.shots.length
                  }))
                }
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors shrink-0"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FlyAgent 悬浮在线咨询助手 */}
      {isChatOpen && (
        <div
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[82vh] border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden ${
            isDark ? 'bg-[#0f0f13] border-zinc-800' : 'bg-white border-zinc-200'
          }`}
        >
          <div
            className={`px-5 py-4 border-b flex justify-between items-center ${
              isDark ? 'bg-[#18181b] border-zinc-800' : 'bg-zinc-50 border-zinc-200'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-400 p-0.5">
                <div
                  className={`w-full h-full rounded-full flex items-center justify-center ${
                    isDark ? 'bg-[#18181b]' : 'bg-white'
                  }`}
                >
                  <Bot className={`w-4 h-4 ${isDark ? 'text-white' : 'text-indigo-600'}`} />
                </div>
              </div>
              <div>
                <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {t('FlyAgent • 业务咨询助理')}
                </h4>
                <p
                  className={`text-[11px] flex items-center ${
                    isDark ? 'text-emerald-400' : 'text-emerald-600'
                  }`}
                >
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
                  {t('7×24 小时在线解答')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              aria-label={t('关闭对话窗口')}
              className={`p-1.5 transition-colors ${
                isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className={`flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 custom-scrollbar ${
              isDark ? 'bg-[#0f0f13]' : 'bg-white'
            }`}
          >
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-sm'
                      : isDark
                      ? 'bg-[#18181b] border border-zinc-800 text-zinc-200 rounded-tl-sm'
                      : 'bg-zinc-100 border border-zinc-200 text-zinc-800 rounded-tl-sm'
                  }`}
                >
                  {t(msg.text)}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div
                  className={`p-3.5 border rounded-2xl rounded-tl-sm flex items-center space-x-2 ${
                    isDark ? 'bg-[#18181b] border-zinc-800' : 'bg-zinc-100 border-zinc-200'
                  }`}
                >
                  <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                  <span className="text-xs text-zinc-500">{t('正在为您整理方案...')}</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} className="h-1" />
          </div>

          <div
            className={`px-4 py-2.5 border-t flex gap-2 overflow-x-auto custom-scrollbar ${
              isDark ? 'bg-[#141418] border-zinc-800/70' : 'bg-zinc-50 border-zinc-200/80'
            }`}
          >
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => triggerSend(prompt)}
                disabled={isLoading}
                className={`px-3 py-1 rounded-full border text-xs whitespace-nowrap transition-colors shrink-0 ${
                  isDark
                    ? 'bg-zinc-900 border-zinc-800 hover:border-indigo-500/50 text-zinc-300 hover:text-white'
                    : 'bg-white border-zinc-200 hover:border-indigo-400 text-zinc-700 hover:text-zinc-900'
                }`}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div
            className={`p-3.5 border-t ${
              isDark ? 'bg-[#18181b] border-zinc-800' : 'bg-zinc-50 border-zinc-200'
            }`}
          >
            <form onSubmit={handleSendMessage} className="relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t('直接告诉我您想解决什么问题...')}
                disabled={isLoading}
                className={`w-full border rounded-xl pl-4 pr-12 py-3 text-sm placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all ${
                  isDark
                    ? 'bg-[#09090b] border-zinc-800 text-white'
                    : 'bg-white border-zinc-300 text-zinc-900'
                }`}
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                aria-label={t('发送消息')}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors ${
                  isDark
                    ? 'disabled:bg-zinc-800 disabled:text-zinc-600'
                    : 'disabled:bg-zinc-200 disabled:text-zinc-400'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background-color: ${isDark ? '#27272a' : '#d4d4d8'}; border-radius: 10px; }
          `
        }}
      />
    </div>
  );
}