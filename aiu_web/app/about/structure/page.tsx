'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function StructurePage() {
  const [selectedDept, setSelectedDept] = useState(departments[0]);

  return (
    <div className="min-h-screen">
      {/* 页头 */}
      <section className="relative overflow-hidden ink-wash-bg py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="seal mb-6">组织架构</div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-black mb-6">
              协会组织架构
            </h1>
            <p className="text-xl text-gray-600">
              了解我们的部门设置与职能划分
            </p>
          </div>
        </div>
      </section>

      {/* 架构图 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center">组织架构图</h2>

            {/* 树状结构图 */}
            <div className="flex flex-col items-center space-y-8">
              {/* 会长层 */}
              <div className="card p-6 bg-gradient-to-br from-primary-red to-primary-red/80 text-white text-center min-w-[200px]">
                <div className="w-16 h-16 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">会长</h3>
                <p className="text-sm opacity-90">统筹协会事务</p>
              </div>

              {/* 连接线 */}
              <div className="w-0.5 h-12 bg-primary-red"></div>

              {/* 副会长层 */}
              <div className="flex flex-wrap justify-center gap-6">
                <div className="card p-4 bg-primary-black text-white text-center min-w-[160px]">
                  <h4 className="font-bold mb-1">副会长</h4>
                  <p className="text-xs text-gray-300">协助管理</p>
                </div>
                <div className="card p-4 bg-primary-black text-white text-center min-w-[160px]">
                  <h4 className="font-bold mb-1">副会长</h4>
                  <p className="text-xs text-gray-300">协助管理</p>
                </div>
              </div>

              {/* 连接线 */}
              <div className="flex items-center gap-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-0.5 h-8 bg-primary-green"></div>
                  </div>
                ))}
              </div>

              {/* 部门层 */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {departments.map((dept) => (
                  <button
                    key={dept.id}
                    onClick={() => setSelectedDept(dept)}
                    className={`card p-4 text-center transition-all duration-300 ${
                      selectedDept.id === dept.id
                        ? 'border-2 border-primary-red shadow-xl scale-105'
                        : 'hover:border-primary-green'
                    }`}
                  >
                    <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center bg-primary-green/10 rounded-full">
                      <dept.icon className="w-6 h-6 text-primary-green" />
                    </div>
                    <h4 className="font-bold text-primary-black text-sm">
                      {dept.name}
                    </h4>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 部门详情 */}
      <section className="py-20 ink-wash-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title inline-block">部门职能</h2>
              <p className="text-lg text-gray-600 mt-4">
                点击上方部门卡片查看详细职能
              </p>
            </div>

            {/* 部门详情卡片 */}
            <div className="card p-8 md:p-12">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 mr-4 flex items-center justify-center bg-primary-green/10 rounded-full">
                  <selectedDept.icon className="w-8 h-8 text-primary-green" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-black mb-2">
                    {selectedDept.name}
                  </h3>
                  <p className="text-gray-600">{selectedDept.summary}</p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xl font-bold text-primary-black mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-primary-red" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                  </svg>
                  核心职责
                </h4>
                <ul className="space-y-3">
                  {selectedDept.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-2 h-2 mt-2 mr-3 rounded-full bg-primary-red flex-shrink-0"></span>
                      <span className="text-gray-700">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedDept.skills && (
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-primary-black mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-2 text-primary-red" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                    </svg>
                    能力要求
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDept.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-primary-green/10 text-primary-green rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-border-color">
                <Link
                  href={`/departments/${selectedDept.slug}`}
                  className="btn-primary inline-block"
                >
                  查看部门详情
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 加入我们 CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary-black mb-6">
              选择你的部门
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              在申请表中填写你感兴趣的部门，开始你的协会之旅
            </p>
            <Link href="/join/apply" className="btn-primary text-lg px-10 py-4">
              立即申请
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// 部门数据
const departments = [
  {
    id: '1',
    name: '技术研发部',
    slug: 'tech',
    summary: '负责AI技术研发与项目实施，是协会的技术核心',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    responsibilities: [
      '负责协会AI项目的研发与实施',
      '研究和探索前沿AI技术',
      '维护协会技术平台和工具',
      '为其他部门提供技术支持',
      '组织内部技术培训和分享',
    ],
    skills: ['Python', '机器学习', '深度学习', 'PyTorch/TensorFlow', '算法设计'],
  },
  {
    id: '2',
    name: '产品运营部',
    slug: 'product',
    summary: '负责活动策划与品牌推广，提升协会影响力',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    responsibilities: [
      '策划和组织各类活动（沙龙、讲座、比赛）',
      '管理协会新媒体平台',
      '提升协会品牌影响力',
      '与外部组织建立合作关系',
      '收集反馈并优化活动质量',
    ],
    skills: ['活动策划', '新媒体运营', '文案写作', '数据分析', '沟通协调'],
  },
  {
    id: '3',
    name: '设计创意部',
    slug: 'design',
    summary: '负责视觉设计与内容创作，塑造协会形象',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.077-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    responsibilities: [
      '设计协会宣传物料（海报、视频等）',
      '维护协会视觉识别系统',
      '制作活动多媒体内容',
      '设计协会周边产品',
      '优化网站和应用的视觉体验',
    ],
    skills: ['平面设计', 'UI/UX设计', '视频剪辑', '摄影', '品牌设计'],
  },
  {
    id: '4',
    name: '外联部',
    slug: 'external',
    summary: '负责对外交流与资源拓展，构建合作网络',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    responsibilities: [
      '与企业、实验室等建立联系',
      '为协会争取赞助和资源',
      '组织对外交流活动',
      '维护校友网络',
      '拓展协会合作渠道',
    ],
    skills: ['商务谈判', '资源拓展', '公共关系', '市场分析', '项目管理'],
  },
  {
    id: '5',
    name: '综合管理部',
    slug: 'admin',
    summary: '负责日常运营与财务管理，保障协会运转',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    ),
    responsibilities: [
      '管理协会日常运营事务',
      '负责招新与成员管理',
      '管理协会财务和物资',
      '组织内部会议和活动',
      '维护成员档案和考勤',
    ],
    skills: ['财务管理', '团队管理', '活动组织', '文档管理', '协调能力'],
  },
];
