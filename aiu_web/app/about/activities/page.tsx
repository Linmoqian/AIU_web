'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'contest' | 'salon' | 'project'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = ['all', '2024', '2023', '2022', '2021'];

  const tabs = [
    { id: 'all' as const, name: '全部活动', icon: '📚' },
    { id: 'contest' as const, name: '赛事活动', icon: '🏆' },
    { id: 'salon' as const, name: '技术沙龙', icon: '💡' },
    { id: 'project' as const, name: '实战项目', icon: '🚀' },
  ];

  const filteredActivities = activities.filter(activity => {
    const matchTab = activeTab === 'all' || activity.type === activeTab;
    const matchYear = selectedYear === 'all' || activity.year === selectedYear;
    return matchTab && matchYear;
  });

  return (
    <div className="min-h-screen">
      {/* 页头 */}
      <section className="relative overflow-hidden ink-wash-bg py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="seal mb-6">活动矩阵</div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-black mb-6">
              精彩活动回顾
            </h1>
            <p className="text-xl text-gray-600">
              赛事竞技、技术沙龙、实战项目，记录我们的成长历程
            </p>
          </div>
        </div>
      </section>

      {/* 筛选器 */}
      <section className="py-8 bg-white border-b border-border-color sticky top-16 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* 标签页 */}
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-primary-red text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>

            {/* 年份筛选 */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">年份:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2 border border-border-color rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent"
              >
                {years.map(year => (
                  <option key={year} value={year}>
                    {year === 'all' ? '全部年份' : year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 活动列表 */}
      <section className="py-16 bg-gray-50 min-h-[600px]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600">暂无相关活动</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="card overflow-hidden group hover:shadow-xl transition-all duration-300"
                >
                  {/* 活动图片 */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-red/20 to-primary-green/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                      {activity.icon}
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        activity.type === 'contest'
                          ? 'bg-yellow-100 text-yellow-800'
                          : activity.type === 'salon'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {activity.type === 'contest' ? '赛事' : activity.type === 'salon' ? '沙龙' : '项目'}
                      </span>
                    </div>
                  </div>

                  {/* 活动内容 */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm0 3h.007v.008H3.75V9.75zm0 3h.007v.008H3.75V12.75zm0 3h.007v.008H3.75V15.75z" />
                      </svg>
                      <span>{activity.date}</span>
                      <span>·</span>
                      <span>{activity.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-primary-black mb-3 group-hover:text-primary-red transition-colors">
                      {activity.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {activity.description}
                    </p>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {activity.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* 成果（如果有） */}
                    {activity.achievement && (
                      <div className="p-3 bg-primary-green/10 rounded-lg mb-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-primary-green">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                          </svg>
                          {activity.achievement}
                        </div>
                      </div>
                    )}

                    {/* 了解更多按钮 */}
                    {activity.details && (
                      <button className="w-full py-2 text-center text-sm font-medium text-primary-red border border-primary-red rounded-lg hover:bg-primary-red hover:text-white transition-colors">
                        了解详情
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary-black mb-6">
              参与我们的活动
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              加入协会，解锁更多精彩活动
            </p>
            <Link href="/join/apply" className="btn-primary text-lg px-10 py-4">
              立即加入
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// 活动数据
const activities: Activity[] = [
  // 赛事活动
  {
    id: '1',
    type: 'contest',
    title: '全国大学生人工智能创新大赛',
    description: '协会成员组队参加全国AI创新大赛，凭借创新的算法设计和优秀的项目展示，从全国500多支队伍中脱颖而出。',
    date: '2024年8月',
    year: '2024',
    icon: '🏆',
    tags: ['AI竞赛', '团队合作', '算法设计'],
    achievement: '全国一等奖',
    details: true,
  },
  {
    id: '2',
    type: 'contest',
    title: 'Kaggle数据科学竞赛',
    description: '协会组织成员参加Kaggle平台的图像分类挑战赛，通过深度学习模型优化，取得了优异成绩。',
    date: '2024年6月',
    year: '2024',
    icon: '🥇',
    tags: ['深度学习', '计算机视觉', 'Kaggle'],
    achievement: 'Top 5%',
    details: true,
  },
  {
    id: '3',
    type: 'contest',
    title: 'ACM程序设计竞赛',
    description: '协会成员参加校内ACM程序设计竞赛，锻炼算法能力和团队协作精神。',
    date: '2023年11月',
    year: '2023',
    icon: '💻',
    tags: ['算法', '编程', '竞赛'],
    achievement: '银奖',
    details: true,
  },

  // 技术沙龙
  {
    id: '4',
    type: 'salon',
    title: '大语言模型技术分享会',
    description: '邀请业内专家分享大语言模型的最新进展，包括GPT、LLaMA等模型的原理与应用实践。',
    date: '2024年9月',
    year: '2024',
    icon: '🤖',
    tags: ['LLM', '深度学习', '技术分享'],
    details: true,
  },
  {
    id: '5',
    type: 'salon',
    title: 'AI绘画工具实践工作坊',
    description: '组织会员学习Stable Diffusion、Midjourney等AI绘画工具的使用，探索AI与艺术的结合。',
    date: '2024年7月',
    year: '2024',
    icon: '🎨',
    tags: ['AI绘画', '创意', '实践'],
    details: true,
  },
  {
    id: '6',
    type: 'salon',
    title: '机器学习入门系列讲座',
    description: '面向新会员的机器学习入门系列讲座，涵盖基础概念、常用算法和实战项目。',
    date: '2024年4月',
    year: '2024',
    icon: '📚',
    tags: ['机器学习', '入门', '系列讲座'],
    details: true,
  },
  {
    id: '7',
    type: 'salon',
    title: '计算机视觉前沿技术研讨',
    description: '探讨计算机视觉领域的最新研究，包括目标检测、图像分割、视频分析等方向。',
    date: '2023年10月',
    year: '2023',
    icon: '👁️',
    tags: ['计算机视觉', '前沿技术', '研讨'],
    details: true,
  },

  // 实战项目
  {
    id: '8',
    type: 'project',
    title: '校园智能问答助手',
    description: '开发基于大语言模型的校园智能问答助手，帮助新生快速了解校园信息，提供学习生活建议。',
    date: '2024年5月',
    year: '2024',
    icon: '🤖',
    tags: ['LLM', 'RAG', '实际应用'],
    achievement: '已在校园内试运行',
    details: true,
  },
  {
    id: '9',
    type: 'project',
    title: '智能垃圾分类系统',
    description: '基于计算机视觉的智能垃圾分类系统，通过拍照识别垃圾类型，给出分类建议。',
    date: '2024年3月',
    year: '2024',
    icon: '♻️',
    tags: ['计算机视觉', '环保', '社会价值'],
    achievement: '校级优秀项目',
    details: true,
  },
  {
    id: '10',
    type: 'project',
    title: 'AI音乐创作平台',
    description: '探索AI在音乐创作领域的应用，开发能够辅助音乐创作的智能工具。',
    date: '2023年12月',
    year: '2023',
    icon: '🎵',
    tags: ['生成式AI', '音乐', '创意'],
    achievement: '创新项目奖',
    details: true,
  },
  {
    id: '11',
    type: 'project',
    title: '智能推荐算法研究',
    description: '研究并实现多种推荐算法，包括协同过滤、深度学习推荐等，并应用于实际场景。',
    date: '2023年9月',
    year: '2023',
    icon: '📊',
    tags: ['推荐系统', '算法', '研究'],
    details: true,
  },
  {
    id: '12',
    type: 'project',
    title: '自动驾驶仿真训练',
    description: '搭建自动驾驶仿真训练环境，训练模型在虚拟场景中完成驾驶任务。',
    date: '2023年6月',
    year: '2023',
    icon: '🚗',
    tags: ['自动驾驶', '仿真', '强化学习'],
    details: true,
  },
];

type Activity = {
  id: string;
  type: 'contest' | 'salon' | 'project';
  title: string;
  description: string;
  date: string;
  year: string;
  icon: string;
  tags: string[];
  achievement?: string;
  details?: boolean;
};
