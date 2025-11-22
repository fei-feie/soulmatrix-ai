
import { Language } from './types';

export const TRANSLATIONS = {
  en: {
    title: "Discover Your Soul Architecture",
    subtitle: "Fusion analysis of Astrology, Psychology, and Tarot.",
    input: {
      name: "Name / Alias",
      birthDate: "Birth Date",
      birthTime: "Birth Time (Opt)",
      gender: "Gender",
      mbti: "MBTI (Optional)",
      question: "Burning Question (Tarot focus)",
      btn: "Begin Analysis",
      placeholderName: "Enter your name",
      placeholderQuestion: "e.g. What is my career path in 2025?"
    },
    tarot: {
      title: "Consult the Arcana",
      subtitle: "Select 3 cards that call to you intuitively.",
      reveal: "Reveal Destiny",
      waiting: "Choose more cards..."
    },
    loading: {
      main: "Synthesizing Dimensions...",
      steps: ["Mapping Star Charts...", "Calculating Personality Vectors...", "Reading Arcana..."]
    },
    dashboard: {
      archetype: "Soul Archetype Unlocked",
      vector: "12-Dimensional Soul Vector",
      shadow: "Shadow Side",
      gift: "Natural Gift",
      challenge: "Core Challenge",
      theme: "2025 Theme",
      promptTitle: "AI Portrait Generator Prompt",
      copy: "Copy Prompt",
      copied: "Copied!",
      reset: "Analyze Another Soul",
      advice: "Strategic Advice",
      score: "Flow Score",
      reports: {
        love: "Love & Relations",
        career: "Career & Wealth",
        social: "Social Dynamics",
        health: "Vitality & Energy",
        tarot: "Tarot Guidance"
      }
    },
    dimensions: {
      Extraversion: "Extraversion",
      Neuroticism: "Sensitivity",
      Conscientiousness: "Discipline",
      Openness: "Imagination",
      Agreeableness: "Harmony",
      Drive: "Ambition",
      Risk: "Risk Taking",
      SocialBond: "Connection",
      IntuitionLogic: "Intuition",
      StabilityVariance: "Fluidity",
      FundamentalDrive: "Hunger",
      TarotEnergy: "Cosmic Energy"
    },
    error: {
      title: "Analysis Error",
      tryAgain: "Try Again"
    }
  },
  zh: {
    title: "多维灵魂架构解析",
    subtitle: "融合占星、MBTI、九型与塔罗的深度分析",
    input: {
      name: "姓名 / 称呼",
      birthDate: "出生日期",
      birthTime: "出生时间 (选填)",
      gender: "性别",
      mbti: "MBTI (选填)",
      question: "心中疑惑 (塔罗指引)",
      btn: "开启灵魂解析",
      placeholderName: "请输入你的名字",
      placeholderQuestion: "例如：2025年我的事业运势如何？"
    },
    tarot: {
      title: "叩问阿卡纳",
      subtitle: "请凭直觉选出 3 张牌",
      reveal: "揭示命运",
      waiting: "请再选择..."
    },
    loading: {
      main: "正在进行多维合成...",
      steps: ["绘制星盘与五行...", "计算人格向量...", "解读塔罗能量..."]
    },
    dashboard: {
      archetype: "灵魂原型已解锁",
      vector: "12维人格向量",
      shadow: "阴影面",
      gift: "天赋礼物",
      challenge: "核心课题",
      theme: "2025 年度主题",
      promptTitle: "AI 肖像生成提示词",
      copy: "复制提示词",
      copied: "已复制！",
      reset: "分析另一个灵魂",
      advice: "行动建议",
      score: "能量指数",
      reports: {
        love: "情感关系",
        career: "事业财富",
        social: "社交风格",
        health: "能量状态",
        tarot: "塔罗指引"
      }
    },
    dimensions: {
      Extraversion: "外向度",
      Neuroticism: "敏感度",
      Conscientiousness: "自律度",
      Openness: "开放度",
      Agreeableness: "亲和度",
      Drive: "行动力",
      Risk: "冒险值",
      SocialBond: "社交值",
      IntuitionLogic: "直觉力",
      StabilityVariance: "变化值",
      FundamentalDrive: "原动力",
      TarotEnergy: "能量级"
    },
    error: {
      title: "分析出错",
      tryAgain: "重试"
    }
  }
};
