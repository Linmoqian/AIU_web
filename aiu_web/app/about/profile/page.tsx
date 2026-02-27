export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      {/* 页头 */}
      <section className="relative overflow-hidden ink-wash-bg py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="seal mb-6">组织概况</div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-black mb-6">
              关于人工智能协会
            </h1>
            <p className="text-xl text-gray-600">
              了解我们的使命、历程与理念
            </p>
          </div>
        </div>
      </section>

      {/* 协会宗旨 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">协会宗旨</h2>
            <div className="card p-8 md:p-12 bg-gradient-to-br from-primary-red/5 to-primary-green/5">
              <p className="text-xl md:text-2xl text-primary-black leading-relaxed text-center font-medium">
                致力于推动人工智能技术在校园内的普及与发展，培养具有创新精神和实践能力的AI人才，打造开放、包容、协作的技术社区，以武会友，共同成长。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="py-20 ink-wash-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center">发展历程</h2>
            <div className="relative">
              {/* 时间轴线 */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-red via-primary-green to-secondary-cyan"></div>

              {/* 时间轴项目 */}
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={item.year}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* 时间点 */}
                    <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary-red border-4 border-white shadow-lg"></div>

                    {/* 内容卡片 */}
                    <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="card p-6 hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center mb-4">
                          <span className="text-3xl font-bold text-primary-red">{item.year}</span>
                          {item.badge && (
                            <span className="ml-3 px-3 py-1 bg-primary-green/10 text-primary-green text-sm font-medium rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-primary-black mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心理念 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="section-title inline-block">核心理念</h2>
              <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                我们的价值观指引着协会的发展方向
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="card p-8 text-center group hover:border-primary-red transition-all duration-300"
                >
                  <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-primary-red/10 rounded-full group-hover:bg-primary-red transition-colors duration-300">
                    <value.icon className="w-10 h-10 text-primary-red group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary-black mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 ink-wash-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary-black mb-6">
              与我们共同成长
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              加入人工智能协会，开启你的AI之旅
            </p>
            <a href="/join/apply" className="btn-primary text-lg px-10 py-4">
              立即加入
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// 发展历程数据
const timeline = [
  {
    year: '2020',
    title: '协会成立',
    description: '人工智能协会正式成立，汇聚了一批对AI技术充满热情的创始成员。',
    badge: '创立',
  },
  {
    year: '2021',
    title: '首届招新',
    description: '成功举办第一次招新活动，吸纳了50余名新成员，组建了核心技术团队。',
  },
  {
    year: '2022',
    title: '技术突破',
    description: '协会成员在多个AI竞赛中斩获佳绩，技术沙龙活动常态化开展。',
  },
  {
    year: '2023',
    title: '规模扩张',
    description: '协会成员突破100人，设立了五大职能部门，组织架构日趋完善。',
  },
  {
    year: '2024',
    title: '生态建设',
    description: '构建完整的人才培养体系，与多个企业建立合作关系，影响力持续扩大。',
    badge: '现在',
  },
];

// 核心理念数据
const values = [
  {
    title: '开放共享',
    description: '坚持开源精神，分享技术成果，让知识在交流中流动，让智慧在碰撞中升华。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776" />
      </svg>
    ),
  },
  {
    title: '创新实践',
    description: '鼓励技术创新，倡导动手实践，在做中学，在学中做，让创意落地生根。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    title: '协作共赢',
    description: '倡导团队协作，互帮互助，在合作中共同进步，实现个人与集体的双赢。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: '追求卓越',
    description: '永不满足于现状，持续学习新技术，追求更高的技术境界和更好的解决方案。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: '以武会友',
    description: '以技术为媒介，结交志同道合的朋友，共同探讨、共同进步，享受学习的乐趣。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
  },
  {
    title: '社会责任',
    description: '关注AI伦理与社会影响，用技术服务社会，推动人工智能的良性发展。',
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];
