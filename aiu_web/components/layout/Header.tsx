'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: '首页', href: '/' },
    { name: '关于协会', href: '/about/profile' },
    { name: '组织架构', href: '/about/structure' },
    { name: '活动矩阵', href: '/about/activities' },
    { name: '荣誉体系', href: '/about/honors' },
    { name: '加入我们', href: '/join/apply' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-card-bg/80 border-b border-border-color">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-primary-red/10 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform"></div>
                <span className="relative text-2xl font-bold text-primary-red">AI</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-primary-black">
                  人工智能协会
                </h1>
                <p className="text-xs text-gray-500">Artificial Intelligence Association</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-primary-black hover:text-primary-red transition-colors relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-red group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex lg:items-center">
            <Link
              href="/join/apply"
              className="btn-primary"
            >
              立即加入
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-primary-black hover:text-primary-red hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-red"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">打开菜单</span>
              {mobileMenuOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-border-color">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-4 py-2 text-base font-medium text-primary-black hover:text-primary-red hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="px-4 pt-4">
              <Link
                href="/join/apply"
                className="block w-full btn-primary text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                立即加入
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
