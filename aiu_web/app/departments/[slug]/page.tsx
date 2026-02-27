import Link from 'next/link';
import { notFound } from 'next/navigation';

// 获取所有部门 slug
export async function generateStaticParams() {
  return departments.map((dept) => ({
    slug: dept.slug,
  }));
}

export default function DepartmentPage({ params }: { params: { slug: string } }) {
  const department = departments.find((d) => d.slug === params.slug);

  if (!department) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* 页头 - 部门横幅 */}
      <section className={`relative overflow-hidden py-20 ${department.color}`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-white/90 rounded-2xl shadow-lg">
              <department.icon className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {department.name}
            </h1>
            <p className="text-xl text-white/90">
              {department.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* 快速信息 */}
      <section className="py-12 bg-white border-b border-border-color">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-red mb-2">
                  {department.members}
                </div>
                <div className="text-gray-600">成员数量</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-green mb-2">
                  {department.projects}
                </div>
                <div className="text-gray-600">项目数量</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary-cyan mb-2">
                  {department.activities}
                </div>
                <div className="text-gray-600">活动次数</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-warning mb-2">
                  {department.achievements}
                </div>
                <div className="text-gray-600">获奖成果</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 部门简介 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">部门简介</h2>
            <div className="card p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {department.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-primary-black mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary-red" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                    </svg>
                    核心职责
                  </h3>
                  <ul className="space-y-2">
                    {department.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <span className="inline-block w-1.5 h-1.5 mt-2 mr-3 rounded-full bg-primary-red flex-shrink-0"></span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-primary-black mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary-green" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                    </svg>
                    工作氛围
                  </h3>
                  <p className="text-gray-700">
                    {department.culture}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 技能要求 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">能力要求</h2>
            <div className="card p-8">
              <p className="text-gray-600 mb-6">我们希望你具备以下能力：</p>
              <div className="flex flex-wrap gap-3">
                {department.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary-green/10 text-primary-green rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 代表项目 */}
      {department.highlightedProjects && department.highlightedProjects.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="section-title">代表项目</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {department.highlightedProjects.map((project, index) => (
                  <div key={index} className="card p-6 hover:shadow-xl transition-all">
                    <div className="text-4xl mb-4">{project.icon}</div>
                    <h3 className="text-xl font-bold text-primary-black mb-2">
                      {project.name}
                    </h3>
                    <p className="text-gray-600">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 招新信息 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">加入我们</h2>
            <div className="card p-8 bg-gradient-to-br from-primary-red/5 to-primary-green/5">
              <h3 className="text-2xl font-bold text-primary-black mb-4">
                招新要求
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {department.recruitmentRequirements}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/join/apply" className="btn-primary text-center">
                  立即申请
                </Link>
                <Link href="/about/structure" className="btn-secondary text-center">
                  查看其他部门
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 成员展示（可选） */}
      {department.leadership && department.leadership.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="section-title">核心成员</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {department.leadership.map((member, index) => (
                  <div key={index} className="card p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-red to-primary-green rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-primary-black">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// 部门数据
const departments = [
  {
    id: 'tech',
    slug: 'tech',
    name: '技术研发部',
    tagline: '技术核心，创新驱动',
    description: '技术研发部是协会的技术中坚力量，负责所有AI项目的研发与实施。我们研究和探索前沿AI技术，包括深度学习、计算机视觉、自然语言处理等领域。部门成员热衷于技术挑战，致力于将最新的AI技术应用到实际项目中，为协会提供坚实的技术支撑。',
    responsibilities: [
      '负责协会AI项目的研发与实施',
      '研究和探索前沿AI技术',
      '维护协会技术平台和工具',
      '为其他部门提供技术支持',
      '组织内部技术培训和分享',
      '参与各类技术竞赛',
    ],
    culture: '技术至上，追求卓越，鼓励创新，容错试错。我们相信技术的力量，享受解决难题的成就感。',
    skills: ['Python', '机器学习', '深度学习', 'PyTorch/TensorFlow', '算法设计', '数据结构与算法'],
    recruitmentRequirements: '对AI技术有浓厚兴趣，具备扎实的编程基础，愿意投入时间学习和研究新技术。有项目经验者优先，但不限专业，只要你热爱技术，我们都欢迎。',
    color: 'bg-gradient-to-r from-red-600 to-orange-600',
    members: '20+',
    projects: '15+',
    activities: '30+',
    achievements: '10+',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    highlightedProjects: [
      {
        name: '校园智能问答助手',
        description: '基于大语言模型的智能问答系统',
        icon: '🤖',
      },
      {
        name: '智能垃圾分类系统',
        description: '计算机视觉垃圾分类识别',
        icon: '♻️',
      },
      {
        name: '自动驾驶仿真训练',
        description: '强化学习自动驾驶训练平台',
        icon: '🚗',
      },
    ],
    leadership: [
      { name: '张三', role: '部长' },
      { name: '李四', role: '副部长' },
    ],
  },
  {
    id: 'product',
    slug: 'product',
    name: '产品运营部',
    tagline: '策划精彩，传递价值',
    description: '产品运营部负责协会的品牌建设、活动策划和运营推广。我们致力于打造有影响力的协会品牌，策划高质量的线上线下活动，提升协会在校内外的知名度和影响力。如果你喜欢策划、善于沟通、热衷于打造爆款活动，这里是你施展才华的舞台。',
    responsibilities: [
      '策划和组织各类活动（沙龙、讲座、比赛）',
      '管理协会新媒体平台',
      '提升协会品牌影响力',
      '与外部组织建立合作关系',
      '收集反馈并优化活动质量',
      '设计用户增长策略',
    ],
    culture: '创意无限，注重细节，数据驱动，用户第一。我们相信好的活动能够改变认知，创造价值。',
    skills: ['活动策划', '新媒体运营', '文案写作', '数据分析', '沟通协调', '项目管理'],
    recruitmentRequirements: '对活动策划和运营有热情，具备良好的沟通能力和创意思维。有社团活动组织经验或新媒体运营经验者优先。欢迎各类创意达人加入。',
    color: 'bg-gradient-to-r from-blue-600 to-cyan-600',
    members: '15+',
    projects: '20+',
    activities: '40+',
    achievements: '8+',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    highlightedProjects: [
      {
        name: 'AI技术分享会',
        description: '月度技术沙龙系列',
        icon: '💡',
      },
      {
        name: '协会招新活动',
        description: '秋季招新全案策划',
        icon: '🎯',
      },
      {
        name: '品牌建设计划',
        description: '协会VI系统建设',
        icon: '🎨',
      },
    ],
    leadership: [
      { name: '王五', role: '部长' },
      { name: '赵六', role: '副部长' },
    ],
  },
  {
    id: 'design',
    slug: 'design',
    name: '设计创意部',
    tagline: '美学创造，视觉呈现',
    description: '设计创意部是协会的视觉创意中心，负责所有视觉设计工作。从海报、PPT到视频、周边产品，我们用设计传递协会的价值和理念。如果你热爱设计，对美学有独特的见解，喜欢用视觉语言表达创意，这里是你施展才华的天地。',
    responsibilities: [
      '设计协会宣传物料（海报、视频等）',
      '维护协会视觉识别系统',
      '制作活动多媒体内容',
      '设计协会周边产品',
      '优化网站和应用的视觉体验',
      '摄影与后期处理',
    ],
    culture: '追求美感，注重细节，勇于创新，包容多样。我们相信好的设计能够传递情感，创造价值。',
    skills: ['平面设计', 'UI/UX设计', '视频剪辑', '摄影', '品牌设计', '创意思维'],
    recruitmentRequirements: '对设计有热情，具备基本的设计能力。会使用PS、AI、Figma等设计工具者优先。不限专业，只要你对美学有追求，我们都欢迎。',
    color: 'bg-gradient-to-r from-purple-600 to-pink-600',
    members: '12+',
    projects: '25+',
    activities: '20+',
    achievements: '5+',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.077-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    highlightedProjects: [
      {
        name: '协会VI设计',
        description: '完整视觉识别系统',
        icon: '🎨',
      },
      {
        name: '活动海报设计',
        description: '系列海报作品',
        icon: '🖼️',
      },
      {
        name: '协会周边产品',
        description: '创意周边设计',
        icon: '🎁',
      },
    ],
    leadership: [
      { name: '周七', role: '部长' },
    ],
  },
  {
    id: 'external',
    slug: 'external',
    name: '外联部',
    tagline: '连接内外，拓展资源',
    description: '外联部是协会对外交流的窗口，负责与企业、实验室、其他社团建立联系，为协会争取资源和支持。如果你擅长沟通，喜欢拓展人脉，热衷于建立合作关系，这里是你锻炼能力、施展才华的平台。',
    responsibilities: [
      '与企业、实验室等建立联系',
      '为协会争取赞助和资源',
      '组织对外交流活动',
      '维护校友网络',
      '拓展协会合作渠道',
      '协调外部合作项目',
    ],
    culture: '开放包容，主动出击，合作共赢，诚信为本。我们相信每一个合作都可能带来新的机会。',
    skills: ['商务谈判', '资源拓展', '公共关系', '市场分析', '项目管理', '沟通能力'],
    recruitmentRequirements: '性格开朗，善于沟通，具备良好的表达能力和人际交往能力。有外联经验或学生会工作经验者优先。',
    color: 'bg-gradient-to-r from-green-600 to-teal-600',
    members: '10+',
    projects: '10+',
    activities: '15+',
    achievements: '6+',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    highlightedProjects: [
      {
        name: '企业合作项目',
        description: '多家企业技术合作',
        icon: '🤝',
      },
      {
        name: '赞助计划',
        description: '协会赞助体系',
        icon: '💼',
      },
      {
        name: '校友网络建设',
        description: '校友交流平台',
        icon: '👥',
      },
    ],
    leadership: [
      { name: '吴八', role: '部长' },
    ],
  },
  {
    id: 'admin',
    slug: 'admin',
    name: '综合管理部',
    tagline: '统筹全局，高效运转',
    description: '综合管理部是协会的大管家，负责日常运营、财务管理、成员管理等重要工作。我们确保协会高效运转，为各部门提供坚实支持。如果你细心负责，善于组织管理，这里是你锻炼综合能力的绝佳平台。',
    responsibilities: [
      '管理协会日常运营事务',
      '负责招新与成员管理',
      '管理协会财务和物资',
      '组织内部会议和活动',
      '维护成员档案和考勤',
      '制定协会规章制度',
    ],
    culture: '严谨细致，服务至上，公平公正，精益求精。我们相信细节决定成败，管理创造价值。',
    skills: ['财务管理', '团队管理', '活动组织', '文档管理', '协调能力', '责任心'],
    recruitmentRequirements: '细心负责，具备良好的组织协调能力和执行力。有学生工作经验者优先。',
    color: 'bg-gradient-to-r from-gray-600 to-gray-800',
    members: '8+',
    projects: '15+',
    activities: '25+',
    achievements: '4+',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    ),
    highlightedProjects: [
      {
        name: '招新管理系统',
        description: '成员信息管理平台',
        icon: '📊',
      },
      {
        name: '财务管理系统',
        description: '协会财务管理系统',
        icon: '💰',
      },
      {
        name: '协会规章制度',
        description: '完善的管理制度',
        icon: '📋',
      },
    ],
    leadership: [
      { name: '郑九', role: '部长' },
    ],
  },
];
