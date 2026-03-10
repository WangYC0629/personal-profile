export type TimelineCategory = 'education' | 'award'

export interface TimelineItem {
  id: string
  category: TimelineCategory
  period: string
  organization: string
  title: string
  description: string
}

export interface ProjectLink {
  label: string
  url: string
  type: 'github' | 'demo' | 'paper' | 'other'
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  thumbnailAlt: string
  techStack: string[]
  highlight: string
  architectureNote: string
  links: ProjectLink[]
}

export interface Skill {
  name: string
  level?: 'core' | 'plus'
}

export interface SkillCategory {
  id: string
  label: string
  skills: Skill[]
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: 'github' | 'linkedin' | 'mail' | 'blog'
}

export interface ProfileData {
  name: string
  initials: string
  tagline: string
  location: string
  role: string
  bio: string
  resumeUrl: string
  timeline: TimelineItem[]
  projects: Project[]
  skillCategories: SkillCategory[]
  interestsSummary: string
  interests: string[]
  socialLinks: SocialLink[]
}

export const profile: ProfileData = {
  name: '你的名字',
  initials: 'YN',
  role: '数据与系统开发方向 · 学生 / 工程师',
  location: '城市 · 国家/地区',
  tagline: '专注数据驱动与系统化思维的技术实践者',
  bio: '这里是一段简短的自我介绍，可以概括你的研究/兴趣方向，例如：数据挖掘、推荐系统、分布式系统设计等。',
  resumeUrl: '/resume.pdf',
  timeline: [
    {
      id: 'edu-1',
      category: 'education',
      period: '2022 - 至今',
      organization: '某某大学 · 计算机学院',
      title: '本科 / 硕士 · 计算机科学与技术',
      description: '主修数据结构、算法设计、数据库系统、机器学习等课程，GPA 与排名可以写在这里。',
    },
    {
      id: 'award-1',
      category: 'award',
      period: '2024',
      organization: '全国性学科竞赛',
      title: '一等奖 / 金奖',
      description: '简要说明获奖作品或课题，例如面向真实业务场景的数据分析与系统实现。',
    },
  ],
  projects: [
    {
      id: 'proj-analytics',
      title: '多源数据分析与可视化平台',
      subtitle: '面向教学与科研的数据分析工作台',
      thumbnailAlt: '数据分析平台界面示意图',
      techStack: ['Vue 3', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL'],
      highlight:
        '负责前端整体架构与后端数据接口设计，实现了多维度筛选、交互式图表以及数据导出能力。',
      architectureNote:
        '整体采用前后端分离架构：前端负责可视化与交互，后端通过 REST API 提供统一数据访问层，使用任务队列异步处理大规模计算任务。',
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/yourname/analytics-platform',
          type: 'github',
        },
      ],
    },
  ],
  skillCategories: [
    {
      id: 'languages',
      label: '编程语言',
      skills: [
        { name: 'Python', level: 'core' },
        { name: 'TypeScript', level: 'core' },
        { name: 'C++', level: 'plus' },
      ],
    },
    {
      id: 'domains',
      label: '专业方向',
      skills: [
        { name: '数据挖掘', level: 'core' },
        { name: '机器学习与建模', level: 'core' },
        { name: '后端系统设计', level: 'core' },
        { name: '数据可视化', level: 'plus' },
      ],
    },
    {
      id: 'tools',
      label: '框架与工具',
      skills: [
        { name: 'Vue 3 / Vite', level: 'core' },
        { name: 'Tailwind CSS', level: 'core' },
        { name: 'PyTorch / scikit-learn', level: 'plus' },
        { name: 'Git & GitHub', level: 'plus' },
      ],
    },
  ],
  interestsSummary:
    '除了专业方向之外，也在持续探索可视化叙事、技术写作与开源协作，希望用清晰的表达把复杂问题讲清楚。',
  interests: ['技术写作', '开源项目协作', '信息可视化', '跑步与健身', '阅读与笔记'],
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/yourname',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yourname',
      icon: 'linkedin',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:you@example.com',
      icon: 'mail',
    },
    {
      id: 'blog',
      label: '个人博客',
      url: 'https://yourblog.example.com',
      icon: 'blog',
    },
  ],
}

