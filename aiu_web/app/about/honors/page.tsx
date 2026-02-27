'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function HonorsPage() {
  const [activeTab, setActiveTab] = useState<'awards' | 'research'>('awards');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = ['all', '2024', '2023', '2022', '2021', '2020'];

  const tabs = [
    { id: 'awards' as const, name: '获奖记录', icon: '🏆', count: awards.length },
    { id: 'research' as const, name: '科研成果', icon: '📄', count: researchPapers.length },
  ];

  const getFilteredData = () => {
    const data = activeTab === 'awards' ? awards : researchPapers;
    if (selectedYear === 'all') return data;
    return data.filter(item => item.year === selectedYear);
  };

  const filteredData = getFilteredData();

  return (
    <div className="min-h-screen">
      {/* 页头 */}
      <section className="relative overflow-hidden ink-wash-bg py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="seal mb-6">荣誉体系</div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-black mb-6">
              我们的成就
            </h1>
            <p className="text-xl text-gray-600">
              见证协会成员的成长与收获，记录每一份荣誉与突破
            </p>
          </div>
        </div>
      </section>

      {/* 统计概览 */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-red mb-2">
                {awards.length}+
              </div>
              <div className="text-gray-600">获奖项目</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-green mb-2">
                {researchPapers.length}+
              </div>
              <div className="text-gray-600">科研论文</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-secondary-cyan mb-2">
                {awards.filter(a => a.level === '国家级').length}
              </div>
              <div className="text-gray-600">国家级奖项</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-warning mb-2">
                {researchPapers.filter(r => r.type === '期刊').length}
              </div>
              <div className="text-gray-600">期刊论文</div>
            </div>
          </div>
        </div>
      </section>

      {/* 筛选器 */}
      <section className="py-6 bg-gray-50 border-b border-border-color">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* 标签页 */}
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-primary-red text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-border-color'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span>{tab.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-white/20' : 'bg-gray-200'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* 年份筛选 */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">年份:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2 border border-border-color rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent bg-white"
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

      {/* 内容列表 */}
      <section className="py-16 bg-gray-50 min-h-[600px]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredData.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600">暂无相关记录</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredData.map((item, index) => (
                <div
                  key={item.id}
                  className="card p-6 md:p-8 hover:shadow-xl transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      {/* 标签和年份 */}
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          activeTab === 'awards'
                            ? (item as Award).level === '国家级'
                              ? 'bg-red-100 text-red-700'
                              : (item as Award).level === '省级'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-yellow-100 text-yellow-700'
                            : (item as ResearchPaper).type === '期刊'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {activeTab === 'awards' ? (item as Award).level : (item as ResearchPaper).type}
                        </span>
                        <span className="text-sm text-gray-500">{item.year}</span>
                        <span className="text-sm text-gray-400">·</span>
                        <span className="text-sm text-gray-500">{item.date}</span>
                      </div>

                      {/* 标题 */}
                      <h3 className="text-xl md:text-2xl font-bold text-primary-black mb-3">
                        {item.title}
                      </h3>

                      {/* 描述 */}
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* 参与者 */}
                      {item.participants && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                          </svg>
                          <span>{item.participants}</span>
                        </div>
                      )}
                    </div>

                    {/* 奖项/成果标识 */}
                    {activeTab === 'awards' && (item as Award).prize && (
                      <div className="flex-shrink-0 text-center">
                        <div className="text-4xl mb-2">🏆</div>
                        <div className="text-lg font-bold text-primary-red">
                          {(item as Award).prize}
                        </div>
                      </div>
                    )}

                    {activeTab === 'research' && (item as ResearchPaper).publication && (
                      <div className="flex-shrink-0 md:text-right">
                        <div className="text-sm text-gray-500 mb-1">发表在</div>
                        <div className="font-bold text-primary-green">
                          {(item as ResearchPaper).publication}
                        </div>
                        {(item as ResearchPaper).impactFactor && (
                          <div className="text-sm text-gray-500 mt-1">
                            IF: {(item as ResearchPaper).impactFactor}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 标签 */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border-color">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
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
              创造属于你的荣誉
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              加入人工智能协会，与优秀的伙伴一起成长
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

// 获奖记录数据
const awards: Award[] = [
  {
    id: '1',
    title: '全国大学生人工智能创新大赛',
    description: '凭借创新的算法设计和优秀的项目展示，从全国500多支队伍中脱颖而出',
    year: '2024',
    date: '2024年8月',
    level: '国家级',
    prize: '一等奖',
    participants: '张三、李四、王五等5人',
    tags: ['AI竞赛', '算法设计', '团队协作'],
  },
  {
    id: '2',
    title: '中国大学生计算机设计大赛',
    description: '开发的智能垃圾分类系统获得了评委的高度认可',
    year: '2024',
    date: '2024年7月',
    level: '国家级',
    prize: '二等奖',
    participants: '技术部全体成员',
    tags: ['计算机视觉', '环保', '社会价值'],
  },
  {
    id: '3',
    title: 'Kaggle图像分类挑战赛',
    description: '在Kaggle国际数据竞赛中取得优异成绩',
    year: '2024',
    date: '2024年6月',
    level: '国际级',
    prize: 'Top 5%',
    participants: '算法研究小组',
    tags: ['深度学习', 'Kaggle', '计算机视觉'],
  },
  {
    id: '4',
    title: '省级大学生程序设计竞赛',
    description: '在ACM-ICPC省级赛中获得银奖',
    year: '2023',
    date: '2023年11月',
    level: '省级',
    prize: '银奖',
    participants: '竞赛训练队',
    tags: ['算法', '编程', 'ACM'],
  },
  {
    id: '5',
    title: '全国大学生数学建模竞赛',
    description: '运用数学建模和机器学习方法解决实际问题',
    year: '2023',
    date: '2023年9月',
    level: '国家级',
    prize: '一等奖',
    participants: '建模团队',
    tags: ['数学建模', '机器学习', '数据分析'],
  },
  {
    id: '6',
    title: '大学生创新创业训练计划',
    description: '校园智能问答助手项目获国家级立项',
    year: '2024',
    date: '2024年5月',
    level: '国家级',
    prize: '国家级立项',
    participants: '产品运营部、技术研发部',
    tags: ['创新', '大语言模型', 'RAG'],
  },
  {
    id: '7',
    title: '校级AI创意大赛',
    description: 'AI音乐创作平台获得最佳创意奖',
    year: '2023',
    date: '2023年12月',
    level: '校级',
    prize: '最佳创意奖',
    participants: '设计创意部',
    tags: ['生成式AI', '音乐', '创意'],
  },
  {
    id: '8',
    title: '挑战杯课外学术科技作品竞赛',
    description: '智能推荐算法研究项目获省级三等奖',
    year: '2023',
    date: '2023年5月',
    level: '省级',
    prize: '三等奖',
    participants: '算法研究小组',
    tags: ['推荐系统', '算法', '研究'],
  },
];

// 科研论文数据
const researchPapers: ResearchPaper[] = [
  {
    id: '1',
    title: 'A Deep Learning Approach for Image Classification in Complex Scenes',
    description: '提出了一种改进的深度卷积神经网络架构，在复杂场景下的图像分类任务中取得了优异的性能提升。该研究在多个公开数据集上进行了验证，具有良好的泛化能力。',
    year: '2024',
    date: '2024年6月',
    type: '期刊',
    publication: 'Neural Computing and Applications',
    impactFactor: '5.1',
    participants: '张三、李四',
    tags: ['深度学习', '计算机视觉', '图像分类'],
  },
  {
    id: '2',
    title: '基于Transformer的时间序列预测方法研究',
    description: '研究了基于Transformer架构的时间序列预测方法，提出了多头注意力机制的改进方案，在多个时间序列数据集上取得了state-of-the-art的效果。',
    year: '2024',
    date: '2024年4月',
    type: '会议',
    publication: 'AAAI 2024',
    participants: '王五、赵六',
    tags: ['Transformer', '时间序列', '预测'],
  },
  {
    id: '3',
    title: '大规模预训练语言模型在中文情感分析中的应用',
    description: '探索了大规模预训练语言模型在中文情感分析任务中的应用，提出了一种基于prompt-tuning的微调方法，显著提升了模型性能。',
    year: '2023',
    date: '2023年11月',
    type: '期刊',
    publication: '中文信息学报',
    impactFactor: '3.2',
    participants: '李四、周七',
    tags: ['NLP', '情感分析', '预训练模型'],
  },
  {
    id: '4',
    title: '联邦学习在医疗数据隐私保护中的应用研究',
    description: '研究了联邦学习技术在医疗数据分析中的应用，设计了一种隐私保护机制，在保证数据安全的同时实现了良好的模型性能。',
    year: '2023',
    date: '2023年9月',
    type: '会议',
    publication: 'BIBM 2023',
    participants: '技术部研究组',
    tags: ['联邦学习', '隐私保护', '医疗AI'],
  },
  {
    id: '5',
    title: '基于强化学习的自动驾驶路径规划算法',
    description: '提出了一种基于深度强化学习的自动驾驶路径规划算法，在多种仿真场景中验证了算法的有效性和鲁棒性。',
    year: '2023',
    date: '2023年7月',
    type: '期刊',
    publication: 'IEEE Transactions on Intelligent Vehicles',
    impactFactor: '4.2',
    participants: '算法小组',
    tags: ['强化学习', '自动驾驶', '路径规划'],
  },
  {
    id: '6',
    title: '多模态数据融合在推荐系统中的研究',
    description: '研究了如何融合文本、图像、用户行为等多模态数据进行推荐，提出了一种基于注意力机制的融合方法。',
    year: '2023',
    date: '2023年5月',
    type: '会议',
    publication: 'RecSys 2023',
    participants: '推荐系统研究组',
    tags: ['推荐系统', '多模态', '注意力机制'],
  },
  {
    id: '7',
    title: '图神经网络在社交网络分析中的应用',
    description: '利用图神经网络技术进行社交网络中的社区发现和影响力预测，取得了优异的效果。',
    year: '2022',
    date: '2022年12月',
    type: '期刊',
    publication: 'Physica A: Statistical Mechanics and its Applications',
    impactFactor: '2.9',
    participants: '图算法研究组',
    tags: ['图神经网络', '社交网络', '数据挖掘'],
  },
];

type Award = {
  id: string;
  title: string;
  description: string;
  year: string;
  date: string;
  level: '国家级' | '省级' | '校级' | '国际级';
  prize: string;
  participants: string;
  tags: string[];
};

type ResearchPaper = {
  id: string;
  title: string;
  description: string;
  year: string;
  date: string;
  type: '期刊' | '会议';
  publication: string;
  impactFactor?: string;
  participants: string;
  tags: string[];
};
