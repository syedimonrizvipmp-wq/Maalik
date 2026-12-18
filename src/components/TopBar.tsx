import React, { useState } from 'react';
import { Languages, Menu, Type, X } from 'lucide-react';
import { AppView, Language } from '../types/letter';
import { getUiText } from '../data/uiStrings';

interface TopBarProps {
  activeView: AppView;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (view: AppView) => void;
  onOpenAccessibility: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  language,
  onChangeLanguage,
  onNavigate,
  onOpenAccessibility
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getUiText(language);
  const isUrdu = language === 'ur';

  const navItems: { id: AppView; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'network', label: t.nav.network },
    { id: 'models', label: t.nav.models },
    { id: 'reader', label: t.nav.reader },
    { id: 'practice', label: t.nav.practice }
  ];

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 94%, transparent)',
        borderColor: 'var(--border-hairline)'
      }}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:gap-6 sm:px-6 sm:py-3 lg:px-8 2xl:px-10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className={`font-display min-w-0 max-w-[52vw] truncate text-start text-lg font-semibold tracking-tight shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800 sm:max-w-none sm:text-xl ${
            isUrdu ? 'py-1' : ''
          }`}
          style={{ color: 'var(--text-primary)' }}
        >
          {t.brand}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center ${isUrdu ? 'gap-6' : 'gap-7'}`}
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800 ${
                  isUrdu ? 'py-2 leading-loose' : 'py-1'
                } ${
                  isActive
                    ? 'text-blue-900 font-semibold'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-blue-900"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label={t.fontsAndLanguage}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors duration-150 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 sm:px-3.5 sm:text-sm"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)'
            }}
          >
            <Type className="h-4 w-4 text-blue-900 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.fontsAndLanguage}</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors hover:bg-zinc-50 lg:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)'
            }}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sub-header Language Switch Bar (clean 1-line utility strip) */}
      <div
        className="border-t"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-end gap-4 px-4 py-2 sm:justify-between sm:px-6 sm:py-1.5 lg:px-8 2xl:px-10">
          <span className="hidden items-center gap-1.5 text-xs sm:flex" style={{ color: 'var(--text-muted)' }}>
            <Languages className="h-3.5 w-3.5 text-blue-900 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? 'زبان منتخب کریں (نستعلیق اردو / انگریزی)' : 'Edition Language (English / اردو نستعلیق)'}</span>
          </span>
          <div className="inline-flex rounded-lg border p-0.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-label="English"
              className={`min-h-10 rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                language === 'en' ? 'bg-blue-900 text-white' : 'text-zinc-600 hover:text-zinc-900'
              }`}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('ur')}
              aria-label="Urdu"
              className={`min-h-10 rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                language === 'ur' ? 'bg-blue-900 text-white' : 'text-zinc-600 hover:text-zinc-900'
              }`}
              style={{ fontFamily: 'var(--font-urdu)', lineHeight: 1.9 }}
            >
              اردو (نستعلیق)
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-3 sm:px-5 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[48px] items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-900 font-semibold'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-blue-800">
                      {isUrdu ? 'فعال' : 'Active'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
