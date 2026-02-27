'use client';

import { useState } from 'react';

export default function ApplyPage() {
  const [formData, setFormData] = useState({
    // 基本信息
    name: '',
    studentId: '',
    major: '',
    grade: '',
    phone: '',
    email: '',
    wechat: '',
    // 志愿
    firstChoice: '',
    secondChoice: '',
    // 其他
    introduction: '',
    skills: '',
    reason: '',
    expectation: '',
    // 同意条款
    agreeTerms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const departments = [
    { id: 'tech', name: '技术研发部' },
    { id: 'product', name: '产品运营部' },
    { id: 'design', name: '设计创意部' },
    { id: 'external', name: '外联部' },
    { id: 'admin', name: '综合管理部' },
  ];

  const grades = ['大一', '大二', '大三', '大四', '研一', '研二', '研三', '其他'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    // 清除该字段的错误
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // 基本信息
    if (!formData.name.trim()) newErrors.name = '请输入姓名';
    if (!formData.studentId.trim()) newErrors.studentId = '请输入学号';
    if (!formData.major.trim()) newErrors.major = '请输入专业';
    if (!formData.grade) newErrors.grade = '请选择年级';
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入手机号';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入正确的手机号';
    }
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入正确的邮箱地址';
    }

    // 志愿
    if (!formData.firstChoice) newErrors.firstChoice = '请选择第一志愿';

    // 其他
    if (!formData.introduction.trim()) newErrors.introduction = '请输入个人简介';
    if (!formData.skills.trim()) newErrors.skills = '请输入技能特长';
    if (!formData.reason.trim()) newErrors.reason = '请说明为什么加入';
    if (!formData.expectation.trim()) newErrors.expectation = '请说明期望收获';

    // 条款
    if (!formData.agreeTerms) newErrors.agreeTerms = '请同意条款';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // 模拟提交
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitSuccess(true);

    // 3秒后重置
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormData({
        name: '',
        studentId: '',
        major: '',
        grade: '',
        phone: '',
        email: '',
        wechat: '',
        firstChoice: '',
        secondChoice: '',
        introduction: '',
        skills: '',
        reason: '',
        expectation: '',
        agreeTerms: false,
      });
    }, 3000);
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="card p-12">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-primary-green/10 rounded-full">
                <svg className="w-10 h-10 text-primary-green" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-primary-black mb-4">
                提交成功！
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                感谢您的申请，我们将尽快审核并联系您
              </p>
              <a href="/" className="btn-primary">
                返回首页
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* 页头 */}
      <section className="relative overflow-hidden ink-wash-bg py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="seal mb-6">加入我们</div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-black mb-6">
              入会申请
            </h1>
            <p className="text-xl text-gray-600">
              填写申请表单，开启你的AI之旅
            </p>
          </div>
        </div>
      </section>

      {/* 申请表单 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* 基本信息 */}
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-primary-black mb-6 flex items-center">
                  <span className="w-8 h-8 mr-3 flex items-center justify-center bg-primary-red text-white rounded-full text-sm font-bold">1</span>
                  基本信息
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      姓名 <span className="text-primary-red">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.name ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请输入姓名"
                    />
                    {errors.name && <p className="mt-1 text-sm text-primary-red">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      学号 <span className="text-primary-red">*</span>
                    </label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.studentId ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请输入学号"
                    />
                    {errors.studentId && <p className="mt-1 text-sm text-primary-red">{errors.studentId}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      专业 <span className="text-primary-red">*</span>
                    </label>
                    <input
                      type="text"
                      name="major"
                      value={formData.major}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.major ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请输入专业"
                    />
                    {errors.major && <p className="mt-1 text-sm text-primary-red">{errors.major}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      年级 <span className="text-primary-red">*</span>
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.grade ? 'border-primary-red' : 'border-border-color'
                      }`}
                    >
                      <option value="">请选择年级</option>
                      {grades.map(grade => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                    {errors.grade && <p className="mt-1 text-sm text-primary-red">{errors.grade}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      手机号 <span className="text-primary-red">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.phone ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请输入手机号"
                    />
                    {errors.phone && <p className="mt-1 text-sm text-primary-red">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      邮箱 <span className="text-primary-red">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.email ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请输入邮箱"
                    />
                    {errors.email && <p className="mt-1 text-sm text-primary-red">{errors.email}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      微信号（选填）
                    </label>
                    <input
                      type="text"
                      name="wechat"
                      value={formData.wechat}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border-color rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors"
                      placeholder="请输入微信号"
                    />
                  </div>
                </div>
              </div>

              {/* 志愿选择 */}
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-primary-black mb-6 flex items-center">
                  <span className="w-8 h-8 mr-3 flex items-center justify-center bg-primary-red text-white rounded-full text-sm font-bold">2</span>
                  志愿选择
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      第一志愿 <span className="text-primary-red">*</span>
                    </label>
                    <select
                      name="firstChoice"
                      value={formData.firstChoice}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors ${
                        errors.firstChoice ? 'border-primary-red' : 'border-border-color'
                      }`}
                    >
                      <option value="">请选择部门</option>
                      {departments.map(dept => (
                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                      ))}
                    </select>
                    {errors.firstChoice && <p className="mt-1 text-sm text-primary-red">{errors.firstChoice}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      第二志愿（选填）
                    </label>
                    <select
                      name="secondChoice"
                      value={formData.secondChoice}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border-color rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors"
                    >
                      <option value="">请选择部门</option>
                      {departments.filter(d => d.id !== formData.firstChoice).map(dept => (
                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 个人信息 */}
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-primary-black mb-6 flex items-center">
                  <span className="w-8 h-8 mr-3 flex items-center justify-center bg-primary-red text-white rounded-full text-sm font-bold">3</span>
                  个人信息
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      个人简介 <span className="text-primary-red">*</span>
                    </label>
                    <textarea
                      name="introduction"
                      value={formData.introduction}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors resize-none ${
                        errors.introduction ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请简要介绍你自己（100-200字）"
                    />
                    {errors.introduction && <p className="mt-1 text-sm text-primary-red">{errors.introduction}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      技能特长 <span className="text-primary-red">*</span>
                    </label>
                    <textarea
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors resize-none ${
                        errors.skills ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请列出你的技能和特长，如编程语言、软件工具、特殊经历等"
                    />
                    {errors.skills && <p className="mt-1 text-sm text-primary-red">{errors.skills}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      为什么想加入协会 <span className="text-primary-red">*</span>
                    </label>
                    <textarea
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors resize-none ${
                        errors.reason ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请分享你加入协会的原因和动机"
                    />
                    {errors.reason && <p className="mt-1 text-sm text-primary-red">{errors.reason}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary-black mb-2">
                      期望收获 <span className="text-primary-red">*</span>
                    </label>
                    <textarea
                      name="expectation"
                      value={formData.expectation}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-colors resize-none ${
                        errors.expectation ? 'border-primary-red' : 'border-border-color'
                      }`}
                      placeholder="请说明你希望从协会获得什么"
                    />
                    {errors.expectation && <p className="mt-1 text-sm text-primary-red">{errors.expectation}</p>}
                  </div>
                </div>
              </div>

              {/* 条款同意 */}
              <div className="card p-6">
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-1 w-5 h-5 text-primary-red border-border-color rounded focus:ring-primary-red"
                  />
                  <span className="ml-3 text-sm text-gray-700">
                    我已阅读并同意协会的条款和条件，承诺所填信息真实有效
                    {errors.agreeTerms && <span className="block mt-1 text-primary-red">{errors.agreeTerms}</span>}
                  </span>
                </label>
              </div>

              {/* 提交按钮 */}
              <div className="flex items-center justify-between">
                <a href="/about/profile" className="text-gray-600 hover:text-primary-red transition-colors">
                  了解更多关于协会
                </a>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-primary text-lg px-12 py-4 ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? '提交中...' : '提交申请'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
