import React, { useState, useEffect } from 'react';

// 预设的假简历数据
const MOCK_RESUMES = {
  zhangwei: {
    name: "张伟",
    photo: "👨‍💼",
    title: "高级前端工程师",
    experience: "8年",
    education: "浙江大学 计算机科学与技术 硕士",
    // 新增：综合总结
    overallSummary: {
      verdict: "强烈推荐",
      score: 85,
      summary: "张伟是一位资深前端技术专家，拥有8年大厂工作经验和扎实的技术功底。在阿里巴巴任职5年期间主导了多个千万级日活项目，展现出优秀的技术能力和团队管理经验。职业稳定性良好，学习能力突出，技术栈持续更新。建议重点考察其团队管理经验和对新技术的实际落地能力。",
      strengths: [
        "大厂背景深厚，阿里5年经验",
        "技术能力全面，前沿技术栈熟练",
        "有团队管理经验，带过10人团队",
        "学习能力强，保持技术输出习惯"
      ],
      concerns: [
        "早期跳槽较频繁，需了解原因",
        "薪资预期可能较高"
      ]
    },
    summary: {
      highlight: "资深前端技术专家，具备丰富的大厂经验和团队管理能力",
      skills: ["React", "Vue", "TypeScript", "Node.js", "微前端", "性能优化"],
      companies: ["阿里巴巴 (2019-2024)", "字节跳动 (2017-2019)", "美团 (2016-2017)"],
      achievements: ["主导开发日活千万级应用", "获得公司技术创新奖", "带领10人前端团队"]
    },
    stability: {
      score: 78,
      level: "良好",
      avgTenure: "2.7年",
      analysis: "近5年工作稳定性显著提升，在阿里任职5年说明能够深耕长期项目。早期跳槽较频繁可能与职业探索期有关。",
      trend: "positive",
      details: [
        { company: "阿里巴巴", years: 5, status: "稳定" },
        { company: "字节跳动", years: 2, status: "正常" },
        { company: "美团", years: 1, status: "偏短" }
      ]
    },
    learning: {
      score: 92,
      level: "优秀",
      evidence: [
        "持续关注前沿技术，简历中提及微前端、Serverless等新技术栈",
        "技术栈从jQuery时代演进到现代框架，适应能力强",
        "有技术博客和开源贡献，保持技术输出习惯"
      ],
      certifications: ["AWS Solutions Architect", "Google Cloud Professional"]
    },
    awards: [
      {
        name: "ACM-ICPC 亚洲区域赛银牌",
        explanation: "ACM国际大学生程序设计竞赛是全球最权威的编程竞赛之一，亚洲区域赛银牌代表在算法和编程能力上处于顶尖水平，通常意味着候选人具备优秀的逻辑思维和问题解决能力。",
        importance: "高"
      },
      {
        name: "阿里巴巴 P8 技术专家",
        explanation: "P8是阿里技术序列的高级专家级别，通常需要8-12年经验，代表在某技术领域有深厚积累，具备独立负责复杂技术方向的能力。",
        importance: "高"
      }
    ],
    glossary: [
      {
        term: "微前端",
        definition: "一种将前端应用分解为独立可部署的小型应用的架构模式，类似于后端的微服务架构，便于大型团队协作开发。"
      },
      {
        term: "Serverless",
        definition: "无服务器架构，开发者无需管理服务器，按实际使用量付费。AWS Lambda是典型代表。"
      },
      {
        term: "CI/CD",
        definition: "持续集成/持续部署，自动化的代码构建、测试和发布流程，提升开发效率和代码质量。"
      }
    ],
    // 优化：增加提问目的
    suggestedQuestions: [
      {
        question: "能否详细介绍一下在阿里主导的千万级日活项目的技术架构？",
        purpose: "验证技术深度",
        followUp: "可追问性能优化和容灾处理细节"
      },
      {
        question: "您是如何带领10人前端团队的？有什么团队管理经验可以分享？",
        purpose: "考察管理能力",
        followUp: "可追问如何处理团队冲突和绩效管理"
      },
      {
        question: "从字节跳动到阿里的转变中，您观察到两家公司在技术文化上有什么不同？",
        purpose: "了解价值观匹配",
        followUp: "可追问更喜欢哪种工作方式"
      },
      {
        question: "关于微前端的落地经验，遇到过哪些挑战？是如何解决的？",
        purpose: "验证实战能力",
        followUp: "可追问技术选型的决策过程"
      },
      {
        question: "未来3-5年的职业规划是什么？",
        purpose: "评估稳定性意愿",
        followUp: "可追问对管理岗和技术岗的倾向"
      }
    ]
  },
  lina: {
    name: "李娜",
    photo: "👩‍💻",
    title: "产品经理",
    experience: "5年",
    education: "北京大学 信息管理与信息系统 本科",
    overallSummary: {
      verdict: "推荐",
      score: 76,
      summary: "李娜是一位有创业精神的B端产品专家，拥有北大学历和大厂经验。创业经历展现了她的魄力和全局视野，在腾讯期间实现200%用户增长说明产品能力扎实。需要注意创业项目结束的原因，以及评估她对稳定工作环境的适应性。",
      strengths: [
        "B端产品经验丰富，有从0到1经验",
        "创业经历展现魄力和全局视野",
        "数据驱动，具备SQL等技术能力",
        "腾讯期间业绩突出"
      ],
      concerns: [
        "创业项目结束原因需深入了解",
        "工作稳定性一般，需评估长期意愿",
        "从创业回归职场的心态调整"
      ]
    },
    summary: {
      highlight: "B端产品专家，擅长SaaS产品从0到1搭建，有成功创业经历",
      skills: ["产品规划", "用户研究", "数据分析", "Axure", "SQL", "敏捷开发"],
      companies: ["自主创业 (2022-2024)", "腾讯云 (2020-2022)", "京东 (2019-2020)"],
      achievements: ["创业项目获得天使轮融资", "腾讯云产品线用户增长200%", "负责京东企业采购平台改版"]
    },
    stability: {
      score: 65,
      level: "中等",
      avgTenure: "1.7年",
      analysis: "有创业经历导致近两年显示为较短任期，但这恰恰说明候选人有魄力和执行力。在腾讯2年表现说明在大厂环境下也能稳定产出。建议面试时深入了解创业项目结束原因。",
      trend: "neutral",
      details: [
        { company: "自主创业", years: 2, status: "创业" },
        { company: "腾讯云", years: 2, status: "正常" },
        { company: "京东", years: 1, status: "偏短" }
      ]
    },
    learning: {
      score: 88,
      level: "优秀",
      evidence: [
        "创业经历说明有极强的自驱力和全局视野",
        "从C端转型B端产品，展现跨领域学习能力",
        "掌握SQL等技术技能，能与开发团队深度协作"
      ],
      certifications: ["PMP项目管理专业人士认证", "产品经理国际认证NPDP"]
    },
    awards: [
      {
        name: "腾讯年度优秀产品经理",
        explanation: "腾讯内部年度评选，通常每个事业群仅有2-3人获得，代表在产品规划、执行和成果上表现突出。",
        importance: "高"
      }
    ],
    glossary: [
      {
        term: "SaaS",
        definition: "Software as a Service，软件即服务，用户通过互联网使用软件，无需本地安装，按订阅付费。如钉钉、飞书等。"
      },
      {
        term: "B端产品",
        definition: "面向企业用户的产品，与C端（消费者端）产品相对。注重效率提升和业务流程优化。"
      },
      {
        term: "PMF",
        definition: "Product Market Fit，产品市场匹配，指产品满足市场需求的程度，是创业成功的关键指标。"
      }
    ],
    suggestedQuestions: [
      {
        question: "创业项目最终没有继续的主要原因是什么？学到了什么？",
        purpose: "了解失败原因和反思能力",
        followUp: "可追问如果重来会有什么不同"
      },
      {
        question: "在腾讯云期间，200%用户增长是如何实现的？",
        purpose: "验证产品能力",
        followUp: "可追问具体的策略和数据"
      },
      {
        question: "您是如何从C端产品思维转变到B端的？",
        purpose: "考察学习适应能力",
        followUp: "可追问两者核心差异的理解"
      },
      {
        question: "对我们公司的产品有什么初步的看法或建议？",
        purpose: "评估产品敏锐度",
        followUp: "可追问优先级排序的思路"
      },
      {
        question: "如何看待产品经理和开发团队的协作关系？",
        purpose: "了解协作风格",
        followUp: "可追问处理需求分歧的方式"
      }
    ]
  },
  wangfang: {
    name: "王芳",
    photo: "👩‍🔬",
    title: "AI算法工程师",
    experience: "3年",
    education: "清华大学 人工智能 博士",
    overallSummary: {
      verdict: "强烈推荐",
      score: 92,
      summary: "王芳是清华AI博士，专注NLP和大模型领域，学术背景顶尖。在百度参与文心一言研发，有顶会论文发表，理论与实践能力兼备。职业稳定性极佳，学习能力卓越。是AI领域难得的优秀人才，建议重点关注薪资预期和职业发展诉求。",
      strengths: [
        "清华AI博士，学术背景顶尖",
        "ACL顶会论文发表，研究能力强",
        "参与文心一言核心研发",
        "职业稳定性极佳，3年仅一份工作"
      ],
      concerns: [
        "薪资预期可能较高",
        "需确认对工业界vs学术界的长期选择",
        "工作年限较短，管理经验有限"
      ]
    },
    summary: {
      highlight: "清华AI博士，专注NLP和大模型，有顶会论文发表经验",
      skills: ["PyTorch", "Transformer", "LLM微调", "NLP", "Python", "分布式训练"],
      companies: ["百度智能云 (2022-至今)"],
      achievements: ["一作发表ACL论文2篇", "主导大模型落地项目", "参与文心一言早期研发"]
    },
    stability: {
      score: 95,
      level: "优秀",
      avgTenure: "3年",
      analysis: "博士毕业后仅一份工作经历，在百度深耕3年，稳定性极佳。当前正处于职业上升期，跳槽可能因寻求更大的技术挑战或更好的待遇。",
      trend: "positive",
      details: [
        { company: "百度智能云", years: 3, status: "稳定" }
      ]
    },
    learning: {
      score: 96,
      level: "卓越",
      evidence: [
        "清华大学AI博士学位，学术背景扎实",
        "持续发表顶级学术论文，保持前沿研究",
        "从学术到工业界成功转型，理论与实践结合"
      ],
      certifications: []
    },
    awards: [
      {
        name: "ACL 2023 论文发表",
        explanation: "ACL（计算语言学协会年会）是自然语言处理领域的顶级学术会议，论文接收率通常低于25%。在此发表论文代表在NLP领域有原创性研究贡献。",
        importance: "极高"
      },
      {
        name: "清华大学优秀博士毕业生",
        explanation: "清华大学每年博士毕业生约3000人，优秀毕业生比例约5%，代表在学术研究和综合素质上的突出表现。",
        importance: "高"
      },
      {
        name: "国家奖学金",
        explanation: "研究生国家奖学金是最高级别的政府奖学金，博士生每年仅有约1万名获得者，奖金3万元，是学术能力的权威认可。",
        importance: "高"
      }
    ],
    glossary: [
      {
        term: "LLM",
        definition: "Large Language Model，大语言模型，如GPT-4、Claude、文心一言等，能够理解和生成人类语言的AI系统。"
      },
      {
        term: "Transformer",
        definition: "2017年Google提出的深度学习架构，是当前几乎所有大模型的基础架构，核心是自注意力机制。"
      },
      {
        term: "Fine-tuning",
        definition: "微调，在预训练模型基础上用特定数据进行二次训练，使模型适应特定任务，成本远低于从头训练。"
      },
      {
        term: "NLP",
        definition: "Natural Language Processing，自然语言处理，使计算机理解和生成人类语言的技术领域。"
      }
    ],
    suggestedQuestions: [
      {
        question: "在百度参与文心一言项目中，您具体负责哪个模块？",
        purpose: "验证项目参与度",
        followUp: "可追问技术难点和解决方案"
      },
      {
        question: "您发表的ACL论文主要解决什么问题？有什么实际应用价值？",
        purpose: "考察学术能力和落地思维",
        followUp: "可追问后续研究方向"
      },
      {
        question: "如何看待当前大模型技术的发展趋势？",
        purpose: "评估行业洞察力",
        followUp: "可追问对AGI的看法"
      },
      {
        question: "从学术界转到工业界，最大的挑战是什么？",
        purpose: "了解适应能力",
        followUp: "可追问更偏好哪种环境"
      },
      {
        question: "对于我们公司的AI业务，您认为有哪些可以改进的方向？",
        purpose: "评估对公司的了解和产品思维",
        followUp: "可追问具体的技术实现路径"
      }
    ]
  }
};

// 分析加载步骤
const ANALYSIS_STEPS = [
  { icon: "📄", text: "解析简历内容...", duration: 800 },
  { icon: "🔍", text: "提取关键信息...", duration: 600 },
  { icon: "📊", text: "分析职业轨迹...", duration: 700 },
  { icon: "🧠", text: "评估学习能力...", duration: 500 },
  { icon: "🏆", text: "解读奖项资质...", duration: 600 },
  { icon: "💡", text: "生成面试建议...", duration: 500 }
];

export default function ResumeAnalyzer() {
  const [stage, setStage] = useState('upload'); // upload, analyzing, result
  const [selectedResume, setSelectedResume] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedGlossary, setExpandedGlossary] = useState(null);

  // 分析动画
  useEffect(() => {
    if (stage === 'analyzing' && currentStep < ANALYSIS_STEPS.length) {
      const timer = setTimeout(() => {
        if (currentStep === ANALYSIS_STEPS.length - 1) {
          setTimeout(() => setStage('result'), 400);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      }, ANALYSIS_STEPS[currentStep].duration);
      return () => clearTimeout(timer);
    }
  }, [stage, currentStep]);

  const handleSelectResume = (key) => {
    setSelectedResume(MOCK_RESUMES[key]);
    setStage('analyzing');
    setCurrentStep(0);
  };

  const handleReset = () => {
    setStage('upload');
    setSelectedResume(null);
    setCurrentStep(0);
    setActiveTab('overview');
  };

  const resumeData = selectedResume;

  // 获取稳定性颜色
  const getStabilityColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getLearningColor = (score) => {
    if (score >= 90) return '#8b5cf6';
    if (score >= 75) return '#3b82f6';
    return '#6b7280';
  };

  const getVerdictColor = (verdict) => {
    if (verdict === '强烈推荐') return '#10b981';
    if (verdict === '推荐') return '#3b82f6';
    return '#f59e0b';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
      color: '#e2e8f0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* 背景装饰 */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-30%',
        left: '-15%',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      {/* 顶部导航 */}
      <nav style={{
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)'
          }}>
            🧬
          </div>
          <span style={{
            fontSize: '22px',
            fontWeight: '600',
            background: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            ResumeAI Pro
          </span>
        </div>
        <div style={{
          padding: '8px 16px',
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          borderRadius: '20px',
          fontSize: '13px',
          color: '#a5b4fc'
        }}>
          ✨ Demo 演示模式
        </div>
      </nav>

      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px',
        position: 'relative',
        zIndex: 5
      }}>
        {/* 上传阶段 */}
        {stage === 'upload' && (
          <div style={{
            animation: 'fadeIn 0.6s ease-out'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h1 style={{
                fontSize: '48px',
                fontWeight: '700',
                marginBottom: '16px',
                background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                AI 智能简历分析
              </h1>
              <p style={{
                fontSize: '18px',
                color: '#94a3b8',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: '1.6'
              }}>
                上传简历，AI 在 10 秒内完成深度分析<br />
                为您节省 80% 的简历筛选时间
              </p>
            </div>

            {/* 上传区域 */}
            <div style={{
              background: 'rgba(30, 41, 59, 0.5)',
              border: '2px dashed rgba(99, 102, 241, 0.3)',
              borderRadius: '24px',
              padding: '60px',
              textAlign: 'center',
              marginBottom: '40px',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.6)';
              e.currentTarget.style.background = 'rgba(30, 41, 59, 0.7)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
              e.currentTarget.style.background = 'rgba(30, 41, 59, 0.5)';
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                margin: '0 auto 24px'
              }}>
                📤
              </div>
              <p style={{ fontSize: '18px', color: '#e2e8f0', marginBottom: '8px' }}>
                拖拽简历文件到此处，或点击上传
              </p>
              <p style={{ fontSize: '14px', color: '#64748b' }}>
                支持 PDF、Word、图片格式
              </p>
            </div>

            {/* 示例简历选择 */}
            <div>
              <p style={{
                textAlign: 'center',
                color: '#64748b',
                marginBottom: '24px',
                fontSize: '14px'
              }}>
                或选择示例简历体验
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '20px'
              }}>
                {Object.entries(MOCK_RESUMES).map(([key, resume]) => (
                  <div
                    key={key}
                    onClick={() => handleSelectResume(key)}
                    style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      borderRadius: '16px',
                      padding: '24px',
                      cursor: 'pointer',
                      border: '1px solid rgba(255,255,255,0.05)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      fontSize: '40px',
                      marginBottom: '16px'
                    }}>
                      {resume.photo}
                    </div>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      marginBottom: '4px',
                      color: '#e2e8f0'
                    }}>
                      {resume.name}
                    </h3>
                    <p style={{
                      fontSize: '14px',
                      color: '#94a3b8',
                      marginBottom: '8px'
                    }}>
                      {resume.title}
                    </p>
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      flexWrap: 'wrap'
                    }}>
                      <span style={{
                        fontSize: '12px',
                        padding: '4px 8px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        borderRadius: '6px',
                        color: '#a5b4fc'
                      }}>
                        {resume.experience}经验
                      </span>
                      <span style={{
                        fontSize: '12px',
                        padding: '4px 8px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '6px',
                        color: '#6ee7b7'
                      }}>
                        {resume.education.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 功能展示 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              marginTop: '60px'
            }}>
              {[
                { icon: '⚡', title: '10秒极速分析', desc: '比人工筛选快40倍' },
                { icon: '🎯', title: '精准提取信息', desc: '自动识别关键数据' },
                { icon: '💡', title: '智能面试建议', desc: '生成针对性问题' }
              ].map((feature, i) => (
                <div key={i} style={{
                  textAlign: 'center',
                  padding: '24px'
                }}>
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>{feature.icon}</div>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#e2e8f0' }}>
                    {feature.title}
                  </h4>
                  <p style={{ fontSize: '14px', color: '#64748b' }}>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 分析中 */}
        {stage === 'analyzing' && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            animation: 'fadeIn 0.4s ease-out'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
              borderRadius: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '40px',
              animation: 'pulse 2s infinite',
              boxShadow: '0 0 60px rgba(99, 102, 241, 0.3)'
            }}>
              <span style={{ fontSize: '48px' }}>🧠</span>
            </div>
            
            <h2 style={{
              fontSize: '28px',
              fontWeight: '600',
              marginBottom: '40px',
              color: '#e2e8f0'
            }}>
              AI 正在分析简历
            </h2>

            <div style={{
              width: '400px',
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid rgba(255,255,255,0.05)'
            }}>
              {ANALYSIS_STEPS.map((step, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '12px 0',
                    opacity: index <= currentStep ? 1 : 0.3,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: index < currentStep 
                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                      : index === currentStep 
                        ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                        : 'rgba(71, 85, 105, 0.3)',
                    fontSize: index < currentStep ? '16px' : '18px',
                    transition: 'all 0.3s ease'
                  }}>
                    {index < currentStep ? '✓' : step.icon}
                  </div>
                  <span style={{
                    fontSize: '15px',
                    color: index <= currentStep ? '#e2e8f0' : '#64748b'
                  }}>
                    {step.text}
                  </span>
                  {index === currentStep && (
                    <div style={{
                      marginLeft: 'auto',
                      width: '20px',
                      height: '20px',
                      border: '2px solid #6366f1',
                      borderTopColor: 'transparent',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 结果展示 */}
        {stage === 'result' && resumeData && (
          <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            {/* 顶部信息卡片 */}
            <div style={{
              display: 'flex',
              gap: '24px',
              marginBottom: '32px'
            }}>
              {/* 候选人信息 */}
              <div style={{
                flex: '1',
                background: 'rgba(30, 41, 59, 0.6)',
                borderRadius: '20px',
                padding: '28px',
                border: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                gap: '24px',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '36px'
                }}>
                  {resumeData.photo}
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    marginBottom: '4px',
                    color: '#f1f5f9'
                  }}>
                    {resumeData.name}
                  </h2>
                  <p style={{
                    fontSize: '16px',
                    color: '#94a3b8',
                    marginBottom: '12px'
                  }}>
                    {resumeData.title} · {resumeData.experience}经验
                  </p>
                  <p style={{
                    fontSize: '14px',
                    color: '#64748b'
                  }}>
                    🎓 {resumeData.education}
                  </p>
                </div>
              </div>

              {/* 快速评分 */}
              <div style={{
                display: 'flex',
                gap: '16px'
              }}>
                <div style={{
                  width: '140px',
                  background: 'rgba(30, 41, 59, 0.6)',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: getStabilityColor(resumeData.stability.score),
                    marginBottom: '4px'
                  }}>
                    {resumeData.stability.score}
                  </div>
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>稳定性评分</div>
                </div>
                <div style={{
                  width: '140px',
                  background: 'rgba(30, 41, 59, 0.6)',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: getLearningColor(resumeData.learning.score),
                    marginBottom: '4px'
                  }}>
                    {resumeData.learning.score}
                  </div>
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>学习能力</div>
                </div>
              </div>

              {/* 返回按钮 */}
              <button
                onClick={handleReset}
                style={{
                  padding: '12px 24px',
                  background: 'rgba(71, 85, 105, 0.3)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  alignSelf: 'flex-start'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(71, 85, 105, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(71, 85, 105, 0.3)';
                }}
              >
                ← 分析新简历
              </button>
            </div>

            {/* Tab 导航 */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '24px',
              background: 'rgba(30, 41, 59, 0.4)',
              padding: '6px',
              borderRadius: '14px',
              width: 'fit-content'
            }}>
              {[
                { key: 'overview', label: '📊 综合总结' },
                { key: 'summary', label: '📋 信息总结' },
                { key: 'stability', label: '📈 职业稳定性' },
                { key: 'learning', label: '🧠 学习能力' },
                { key: 'awards', label: '🏆 奖项解读' },
                { key: 'glossary', label: '📖 术语解释' },
                { key: 'questions', label: '💬 面试问题' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    background: activeTab === tab.key 
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'transparent',
                    color: activeTab === tab.key ? '#fff' : '#94a3b8'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 内容 */}
            <div style={{
              background: 'rgba(30, 41, 59, 0.6)',
              borderRadius: '20px',
              padding: '32px',
              border: '1px solid rgba(255,255,255,0.05)',
              minHeight: '400px'
            }}>
              {/* 综合总结 - 新增 */}
              {activeTab === 'overview' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  {/* 综合评价头部 */}
                  <div style={{
                    display: 'flex',
                    gap: '24px',
                    marginBottom: '32px'
                  }}>
                    <div style={{
                      flex: 1,
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                      borderRadius: '16px',
                      padding: '28px',
                      borderLeft: `4px solid ${getVerdictColor(resumeData.overallSummary.verdict)}`
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                        <span style={{
                          padding: '8px 16px',
                          background: `${getVerdictColor(resumeData.overallSummary.verdict)}20`,
                          borderRadius: '8px',
                          fontSize: '18px',
                          fontWeight: '700',
                          color: getVerdictColor(resumeData.overallSummary.verdict)
                        }}>
                          {resumeData.overallSummary.verdict}
                        </span>
                        <span style={{
                          fontSize: '14px',
                          color: '#94a3b8'
                        }}>
                          综合评分：{resumeData.overallSummary.score}/100
                        </span>
                      </div>
                      <p style={{
                        fontSize: '16px',
                        color: '#e2e8f0',
                        lineHeight: '1.8'
                      }}>
                        {resumeData.overallSummary.summary}
                      </p>
                    </div>
                  </div>

                  {/* 优势与关注点 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div>
                      <h4 style={{ 
                        fontSize: '15px', 
                        color: '#10b981', 
                        marginBottom: '16px', 
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        ✅ 核心优势
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {resumeData.overallSummary.strengths.map((item, i) => (
                          <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 18px',
                            background: 'rgba(16, 185, 129, 0.08)',
                            borderRadius: '10px',
                            fontSize: '14px',
                            color: '#a7f3d0'
                          }}>
                            <span style={{ color: '#10b981' }}>●</span>
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 style={{ 
                        fontSize: '15px', 
                        color: '#f59e0b', 
                        marginBottom: '16px', 
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        ⚠️ 需关注点
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {resumeData.overallSummary.concerns.map((item, i) => (
                          <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 18px',
                            background: 'rgba(245, 158, 11, 0.08)',
                            borderRadius: '10px',
                            fontSize: '14px',
                            color: '#fcd34d'
                          }}>
                            <span style={{ color: '#f59e0b' }}>●</span>
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 快速数据 */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '16px',
                    marginTop: '32px',
                    padding: '24px',
                    background: 'rgba(71, 85, 105, 0.1)',
                    borderRadius: '14px'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '28px', fontWeight: '700', color: '#e2e8f0' }}>
                        {resumeData.experience}
                      </div>
                      <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>工作经验</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '28px', fontWeight: '700', color: '#e2e8f0' }}>
                        {resumeData.stability.details.length}家
                      </div>
                      <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>公司经历</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '28px', fontWeight: '700', color: '#e2e8f0' }}>
                        {resumeData.awards.length}项
                      </div>
                      <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>奖项荣誉</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '28px', fontWeight: '700', color: '#e2e8f0' }}>
                        {resumeData.summary.skills.length}项
                      </div>
                      <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>核心技能</div>
                    </div>
                  </div>
                </div>
              )}

              {/* 信息总结 */}
              {activeTab === 'summary' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                    borderRadius: '16px',
                    padding: '24px',
                    marginBottom: '28px',
                    borderLeft: '4px solid #6366f1'
                  }}>
                    <h3 style={{ fontSize: '14px', color: '#a5b4fc', marginBottom: '8px', fontWeight: '600' }}>
                      💡 核心亮点
                    </h3>
                    <p style={{ fontSize: '17px', color: '#e2e8f0', lineHeight: '1.6' }}>
                      {resumeData.summary.highlight}
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div>
                      <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                        🛠 技能标签
                      </h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {resumeData.summary.skills.map((skill, i) => (
                          <span key={i} style={{
                            padding: '8px 14px',
                            background: 'rgba(99, 102, 241, 0.15)',
                            borderRadius: '8px',
                            fontSize: '14px',
                            color: '#c7d2fe'
                          }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                        🏢 工作经历
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {resumeData.summary.companies.map((company, i) => (
                          <div key={i} style={{
                            padding: '10px 14px',
                            background: 'rgba(71, 85, 105, 0.2)',
                            borderRadius: '8px',
                            fontSize: '14px',
                            color: '#cbd5e1'
                          }}>
                            {company}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '28px' }}>
                    <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                      🎯 主要成就
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {resumeData.summary.achievements.map((achievement, i) => (
                        <div key={i} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 16px',
                          background: 'rgba(16, 185, 129, 0.08)',
                          borderRadius: '10px',
                          fontSize: '15px',
                          color: '#a7f3d0'
                        }}>
                          <span style={{ color: '#10b981' }}>✓</span>
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 职业稳定性 */}
              {activeTab === 'stability' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{
                    display: 'flex',
                    gap: '32px',
                    marginBottom: '32px'
                  }}>
                    <div style={{
                      width: '160px',
                      height: '160px',
                      borderRadius: '50%',
                      background: `conic-gradient(${getStabilityColor(resumeData.stability.score)} ${resumeData.stability.score * 3.6}deg, rgba(71, 85, 105, 0.2) 0deg)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: '130px',
                        height: '130px',
                        borderRadius: '50%',
                        background: '#1e293b',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{
                          fontSize: '40px',
                          fontWeight: '700',
                          color: getStabilityColor(resumeData.stability.score)
                        }}>
                          {resumeData.stability.score}
                        </span>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>
                          {resumeData.stability.level}
                        </span>
                      </div>
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        gap: '24px',
                        marginBottom: '20px'
                      }}>
                        <div style={{
                          padding: '16px 24px',
                          background: 'rgba(71, 85, 105, 0.2)',
                          borderRadius: '12px'
                        }}>
                          <div style={{ fontSize: '24px', fontWeight: '600', color: '#e2e8f0' }}>
                            {resumeData.stability.avgTenure}
                          </div>
                          <div style={{ fontSize: '13px', color: '#64748b' }}>平均在职时长</div>
                        </div>
                        <div style={{
                          padding: '16px 24px',
                          background: 'rgba(71, 85, 105, 0.2)',
                          borderRadius: '12px'
                        }}>
                          <div style={{
                            fontSize: '24px',
                            fontWeight: '600',
                            color: resumeData.stability.trend === 'positive' ? '#10b981' : resumeData.stability.trend === 'negative' ? '#ef4444' : '#f59e0b'
                          }}>
                            {resumeData.stability.trend === 'positive' ? '↑ 上升' : resumeData.stability.trend === 'negative' ? '↓ 下降' : '→ 平稳'}
                          </div>
                          <div style={{ fontSize: '13px', color: '#64748b' }}>稳定性趋势</div>
                        </div>
                      </div>

                      <div style={{
                        padding: '20px',
                        background: 'rgba(99, 102, 241, 0.08)',
                        borderRadius: '12px',
                        borderLeft: '3px solid #6366f1'
                      }}>
                        <h4 style={{ fontSize: '14px', color: '#a5b4fc', marginBottom: '8px' }}>AI 分析</h4>
                        <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: '1.6' }}>
                          {resumeData.stability.analysis}
                        </p>
                      </div>
                    </div>
                  </div>

                  <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                    📈 任职时间线
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {resumeData.stability.details.map((item, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '16px 20px',
                        background: 'rgba(71, 85, 105, 0.15)',
                        borderRadius: '12px'
                      }}>
                        <div style={{ flex: 1, fontSize: '15px', color: '#e2e8f0' }}>
                          {item.company}
                        </div>
                        <div style={{
                          width: '200px',
                          height: '8px',
                          background: 'rgba(71, 85, 105, 0.3)',
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            height: '100%',
                            width: `${Math.min(item.years * 20, 100)}%`,
                            background: item.status === '稳定' ? '#10b981' : item.status === '正常' || item.status === '创业' ? '#f59e0b' : '#ef4444',
                            borderRadius: '4px'
                          }} />
                        </div>
                        <div style={{ width: '60px', fontSize: '14px', color: '#94a3b8', textAlign: 'right' }}>
                          {item.years}年
                        </div>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          background: item.status === '稳定' ? 'rgba(16, 185, 129, 0.15)' : item.status === '正常' || item.status === '创业' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                          color: item.status === '稳定' ? '#6ee7b7' : item.status === '正常' || item.status === '创业' ? '#fcd34d' : '#fca5a5'
                        }}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 学习能力 */}
              {activeTab === 'learning' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{
                    display: 'flex',
                    gap: '32px',
                    marginBottom: '32px'
                  }}>
                    <div style={{
                      width: '160px',
                      height: '160px',
                      borderRadius: '50%',
                      background: `conic-gradient(${getLearningColor(resumeData.learning.score)} ${resumeData.learning.score * 3.6}deg, rgba(71, 85, 105, 0.2) 0deg)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '130px',
                        height: '130px',
                        borderRadius: '50%',
                        background: '#1e293b',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{
                          fontSize: '40px',
                          fontWeight: '700',
                          color: getLearningColor(resumeData.learning.score)
                        }}>
                          {resumeData.learning.score}
                        </span>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>
                          {resumeData.learning.level}
                        </span>
                      </div>
                    </div>

                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                        📚 能力证据
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {resumeData.learning.evidence.map((item, i) => (
                          <div key={i} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '12px',
                            padding: '14px 18px',
                            background: 'rgba(139, 92, 246, 0.08)',
                            borderRadius: '10px'
                          }}>
                            <span style={{ color: '#a78bfa', fontSize: '16px' }}>✦</span>
                            <span style={{ fontSize: '15px', color: '#e2e8f0', lineHeight: '1.5' }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {resumeData.learning.certifications.length > 0 && (
                    <div>
                      <h4 style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px', fontWeight: '600' }}>
                        🎖 专业认证
                      </h4>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {resumeData.learning.certifications.map((cert, i) => (
                          <div key={i} style={{
                            padding: '12px 20px',
                            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(99, 102, 241, 0.15) 100%)',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.2)',
                            fontSize: '14px',
                            color: '#c4b5fd'
                          }}>
                            🏅 {cert}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 奖项解读 - 默认展开显示 */}
              {activeTab === 'awards' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  {resumeData.awards.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '60px',
                      color: '#64748b'
                    }}>
                      <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>🏆</span>
                      简历中未发现需要解读的奖项
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {resumeData.awards.map((award, i) => (
                        <div
                          key={i}
                          style={{
                            background: 'rgba(71, 85, 105, 0.15)',
                            borderRadius: '14px',
                            overflow: 'hidden',
                            border: '1px solid rgba(251, 191, 36, 0.2)'
                          }}
                        >
                          {/* 奖项标题 */}
                          <div style={{
                            padding: '20px 24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                            borderBottom: '1px solid rgba(251, 191, 36, 0.1)'
                          }}>
                            <span style={{ fontSize: '32px' }}>🏆</span>
                            <div style={{ flex: 1 }}>
                              <h4 style={{ fontSize: '17px', fontWeight: '600', color: '#e2e8f0', marginBottom: '6px' }}>
                                {award.name}
                              </h4>
                              <span style={{
                                padding: '4px 12px',
                                background: award.importance === '极高' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(251, 191, 36, 0.15)',
                                borderRadius: '6px',
                                fontSize: '12px',
                                color: award.importance === '极高' ? '#fca5a5' : '#fcd34d'
                              }}>
                                含金量：{award.importance}
                              </span>
                            </div>
                          </div>
                          
                          {/* 奖项解释 - 默认展开 */}
                          <div style={{
                            padding: '20px 24px',
                            background: 'rgba(251, 191, 36, 0.03)'
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '12px'
                            }}>
                              <span style={{ color: '#fbbf24', fontSize: '16px', marginTop: '2px' }}>💡</span>
                              <div>
                                <div style={{ fontSize: '13px', color: '#fbbf24', marginBottom: '8px', fontWeight: '600' }}>
                                  AI 解读
                                </div>
                                <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: '1.7', margin: 0 }}>
                                  {award.explanation}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 术语解释 */}
              {activeTab === 'glossary' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <p style={{
                    fontSize: '14px',
                    color: '#64748b',
                    marginBottom: '24px'
                  }}>
                    以下是简历中出现的专业术语，点击查看详细解释 👇
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {resumeData.glossary.map((item, i) => (
                      <div
                        key={i}
                        onClick={() => setExpandedGlossary(expandedGlossary === i ? null : i)}
                        style={{
                          background: 'rgba(71, 85, 105, 0.15)',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          border: expandedGlossary === i ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <div style={{
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{
                              padding: '6px 12px',
                              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                              borderRadius: '8px',
                              fontSize: '14px',
                              fontWeight: '600',
                              color: '#fff'
                            }}>
                              {item.term}
                            </span>
                          </div>
                          <span style={{
                            fontSize: '16px',
                            color: '#64748b',
                            transform: expandedGlossary === i ? 'rotate(180deg)' : 'rotate(0)',
                            transition: 'transform 0.3s ease'
                          }}>
                            ▼
                          </span>
                        </div>
                        {expandedGlossary === i && (
                          <div style={{
                            padding: '0 20px 20px',
                            animation: 'fadeIn 0.3s ease-out'
                          }}>
                            <p style={{
                              fontSize: '15px',
                              color: '#cbd5e1',
                              lineHeight: '1.6',
                              padding: '16px',
                              background: 'rgba(99, 102, 241, 0.05)',
                              borderRadius: '8px'
                            }}>
                              {item.definition}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 面试问题 - 增加提问目的 */}
              {activeTab === 'questions' && (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%)',
                    borderRadius: '14px',
                    padding: '20px 24px',
                    marginBottom: '28px',
                    borderLeft: '4px solid #10b981'
                  }}>
                    <p style={{ fontSize: '15px', color: '#a7f3d0', lineHeight: '1.6' }}>
                      💡 以下问题基于简历内容智能生成，包含提问目的和追问建议，帮助您深入了解候选人
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {resumeData.suggestedQuestions.map((item, i) => (
                      <div
                        key={i}
                        style={{
                          background: 'rgba(71, 85, 105, 0.15)',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {/* 问题主体 */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '16px',
                          padding: '20px 24px'
                        }}>
                          <span style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#fff',
                            flexShrink: 0
                          }}>
                            {i + 1}
                          </span>
                          <div style={{ flex: 1 }}>
                            <p style={{
                              fontSize: '16px',
                              color: '#e2e8f0',
                              lineHeight: '1.6',
                              margin: 0,
                              marginBottom: '12px'
                            }}>
                              {item.question}
                            </p>
                            
                            {/* 提问目的和追问建议 */}
                            <div style={{
                              display: 'flex',
                              gap: '16px',
                              flexWrap: 'wrap'
                            }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                background: 'rgba(99, 102, 241, 0.1)',
                                borderRadius: '6px'
                              }}>
                                <span style={{ fontSize: '12px', color: '#a5b4fc' }}>🎯</span>
                                <span style={{ fontSize: '13px', color: '#a5b4fc' }}>
                                  目的：{item.purpose}
                                </span>
                              </div>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                background: 'rgba(245, 158, 11, 0.1)',
                                borderRadius: '6px'
                              }}>
                                <span style={{ fontSize: '12px', color: '#fcd34d' }}>💬</span>
                                <span style={{ fontSize: '13px', color: '#fcd34d' }}>
                                  {item.followUp}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 底部时间节省提示 */}
            <div style={{
              marginTop: '32px',
              padding: '24px 32px',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid rgba(99, 102, 241, 0.2)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '32px' }}>⏱️</span>
                <div>
                  <p style={{ fontSize: '16px', color: '#e2e8f0', fontWeight: '600', marginBottom: '4px' }}>
                    本次分析为您节省约 8 分钟
                  </p>
                  <p style={{ fontSize: '14px', color: '#94a3b8' }}>
                    传统人工分析需要 10-15 分钟，AI 仅需 10 秒
                  </p>
                </div>
              </div>
              <div style={{
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '10px',
                fontSize: '18px',
                fontWeight: '700',
                color: '#fff'
              }}>
                效率提升 80%
              </div>
            </div>
          </div>
        )}
      </main>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
