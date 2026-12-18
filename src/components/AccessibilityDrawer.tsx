import React, { useEffect } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import {
  ContrastPreset,
  FontOptionId,
  FontSizePreset,
  Language,
  LineSpacingPreset,
  ReadingPreferences,
  UrduFontOptionId
} from '../types/letter';

interface AccessibilityDrawerProps {
  open: boolean;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  preferences: ReadingPreferences;
  onChange: (next: ReadingPreferences) => void;
  onReset: () => void;
  onClose: () => void;
}

const FONT_OPTIONS: {
  id: FontOptionId;
  label: string;
  description: string;
  sampleStyle: string;
}[] = [
  {
    id: 'source-serif',
    label: 'Source Serif 4',
    description: 'Warm editorial book serif for calm long-form study',
    sampleStyle: '"Source Serif 4", Georgia, serif'
  },
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    description: 'Crisp contemporary sans-serif with clean open counters',
    sampleStyle: '"Plus Jakarta Sans", system-ui, sans-serif'
  },
  {
    id: 'atkinson',
    label: 'Atkinson Hyperlegible',
    description: 'Designed by Braille Institute for maximum character distinction',
    sampleStyle: '"Atkinson Hyperlegible", system-ui, sans-serif'
  },
  {
    id: 'lora',
    label: 'Lora Classic',
    description: 'Balanced literary serif with clear, rhythmic proportions',
    sampleStyle: '"Lora", Georgia, serif'
  }
];

const URDU_FONT_OPTIONS: {
  id: UrduFontOptionId;
  labelEn: string;
  labelUr: string;
  descriptionEn: string;
  descriptionUr: string;
  sampleStyle: string;
}[] = [
  {
    id: 'jameel-noori',
    labelEn: 'Jameel Noori Nastaleeq (Default)',
    labelUr: 'جمیل نوری نستعلیق (بنیادی فونٹ)',
    descriptionEn: 'Classic Lahori Nastaleeq calligraphy with natural ligature flow',
    descriptionUr: 'کلاسیکی لاہوری نستعلیق رسم الخط، خوبصورت ربط و کشش کے ساتھ',
    sampleStyle: '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif'
  },
  {
    id: 'mehr-nastaliq',
    labelEn: 'Mehr Nastaliq Web',
    labelUr: 'مہر نستعلیق ویب',
    descriptionEn: 'Fast-loading compact Lahori Nastaleeq crafted for crisp web legibility',
    descriptionUr: 'تیز رفتار اور واضح ویب نستعلیق، اسکرین پر نہایت صاف مطالعے کے لیے',
    sampleStyle: '"Mehr Nastaliq", "Noto Nastaliq Urdu", serif'
  },
  {
    id: 'noto-nastaliq',
    labelEn: 'Noto Nastaliq Urdu',
    labelUr: 'نوٹو نستعلیق اردو',
    descriptionEn: 'Google open-source Nastaleeq with wide diacritic separation',
    descriptionUr: 'گوگل کا معیاری نستعلیق فونٹ، اعراب اور حروف کے کھلے فاصلے کے ساتھ',
    sampleStyle: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", serif'
  }
];

const SIZE_OPTIONS: { id: FontSizePreset; labelEn: string; labelUr: string; px: string }[] = [
  { id: 'standard', labelEn: 'Standard', labelUr: 'معیاری', px: '16px' },
  { id: 'large', labelEn: 'Large', labelUr: 'بڑا', px: '18px' },
  { id: 'xlarge', labelEn: 'Extra Large', labelUr: 'بہت بڑا', px: '21px' },
  { id: 'jumbo', labelEn: 'Maximum', labelUr: 'زیادہ سے زیادہ', px: '24px' }
];

const SPACING_OPTIONS: { id: LineSpacingPreset; labelEn: string; labelUr: string; ratio: string }[] = [
  { id: 'comfortable', labelEn: 'Comfortable', labelUr: 'مناسب', ratio: '1.6×' },
  { id: 'relaxed', labelEn: 'Relaxed', labelUr: 'کشادہ', ratio: '1.8×' },
  { id: 'wide', labelEn: 'Wide Open', labelUr: 'وسیع', ratio: '2.05×' }
];

const CONTRAST_OPTIONS: { id: ContrastPreset; labelEn: string; labelUr: string; noteEn: string; noteUr: string }[] = [
  { id: 'alabaster', labelEn: 'Warm Alabaster', labelUr: 'نرم عاجی کاغذ', noteEn: 'Soft glare-free paper', noteUr: 'آنکھوں کے لیے آرام دہ' },
  { id: 'pure', labelEn: 'Pure Gallery White', labelUr: 'خالص سفید', noteEn: 'Bright crisp daylight', noteUr: 'روشن اور شفاف پس منظر' },
  { id: 'high', labelEn: 'High Contrast Ink', labelUr: 'تیز کنٹراسٹ سیاہی', noteEn: 'Maximum edge clarity', noteUr: 'زیادہ سے زیادہ واضح تحریر' }
];

export const AccessibilityDrawer: React.FC<AccessibilityDrawerProps> = ({
  open,
  language,
  onChangeLanguage,
  preferences,
  onChange,
  onReset,
  onClose
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isUrdu = language === 'ur';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/25 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessibility-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col overflow-y-auto border-s p-6 shadow-xl sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-primary)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 id="accessibility-drawer-title" className="font-display text-xl font-semibold">
              {isUrdu ? 'زبان، فونٹ اور مطالعے کی سہولت' : 'Language, Reading & Accessibility'}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'اردو نستعلیق یا انگریزی منتخب کریں اور خط کا حجم، سطروں کا فاصلہ اور رنگت اپنی سہولت کے مطابق سیٹ کریں۔'
                : 'Switch between English and Urdu Nastaleeq, and adjust font family, text size, spacing, and contrast.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close typography settings"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors hover:bg-zinc-100"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          {/* Language Selector */}
          <div>
            <h3 className="text-sm font-semibold">
              {isUrdu ? 'زبان کا انتخاب' : 'Edition Language'}
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-3 py-2.5 transition-colors ${
                  language === 'en' ? 'border-blue-800 bg-blue-900 text-white' : 'hover:bg-zinc-50'
                }`}
                style={{ borderColor: language === 'en' ? undefined : 'var(--border-hairline)', fontFamily: 'var(--font-ui)' }}
              >
                <span className="text-sm font-semibold">English</span>
                <span className={`text-[11px] ${language === 'en' ? 'text-blue-100' : 'text-zinc-500'}`}>
                  LTR · Rasheed Turabi
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeLanguage('ur')}
                className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-3 py-2.5 transition-colors ${
                  language === 'ur' ? 'border-blue-800 bg-blue-900 text-white' : 'hover:bg-zinc-50'
                }`}
                style={{ borderColor: language === 'ur' ? undefined : 'var(--border-hairline)', fontFamily: 'var(--font-urdu)', lineHeight: 1.9 }}
              >
                <span className="text-sm font-semibold">اردو (نستعلیق)</span>
                <span className={`text-[11px] ${language === 'ur' ? 'text-blue-100' : 'text-zinc-500'}`}>
                  نستعلیق رسم الخط
                </span>
              </button>
            </div>
          </div>

          {/* Urdu Nastaleeq Font Family (Always configurable, prioritized when in Urdu) */}
          {isUrdu && (
            <div>
              <h3 className="text-sm font-semibold">اردو نستعلیق فونٹ کا انتخاب</h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5">
                {URDU_FONT_OPTIONS.map((uFont) => {
                  const selected = preferences.urduFontId === uFont.id;
                  return (
                    <button
                      key={uFont.id}
                      type="button"
                      onClick={() => onChange({ ...preferences, urduFontId: uFont.id })}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-start transition-colors ${
                        selected
                          ? 'border-blue-800 bg-blue-50/70'
                          : 'hover:bg-zinc-50'
                      }`}
                      style={{
                        borderColor: selected ? undefined : 'var(--border-hairline)'
                      }}
                    >
                      <div className="min-w-0 flex-1">
                        <div
                          className="text-base font-semibold"
                          dir="rtl"
                          lang="ur"
                          style={{ fontFamily: uFont.sampleStyle, lineHeight: 2.15 }}
                        >
                          {uFont.labelUr}
                        </div>
                        <p
                          className="mt-0.5 text-xs"
                          dir="rtl"
                          lang="ur"
                          style={{ color: 'var(--text-secondary)', fontFamily: uFont.sampleStyle, lineHeight: 2.05 }}
                        >
                          {uFont.descriptionUr}
                        </p>
                      </div>
                      {selected && (
                        <Check className="mt-1 h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                عربی متن کے لیے کلاسیکی قرآنی طرز کا <span dir="ltr" className="font-semibold">Scheherazade New</span> فونٹ فعال ہے۔
              </p>
            </div>
          )}

          {!isUrdu && (
            <>
              <div>
                <h3 className="text-sm font-semibold">English Reading Font Family</h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5">
                  {FONT_OPTIONS.map((font) => {
                    const selected = preferences.fontId === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => onChange({ ...preferences, fontId: font.id })}
                        className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-blue-800 bg-blue-50/70'
                            : 'hover:bg-zinc-50'
                        }`}
                        style={{
                          borderColor: selected ? undefined : 'var(--border-hairline)'
                        }}
                      >
                        <div>
                          <div
                            className="text-base font-semibold"
                            style={{ fontFamily: font.sampleStyle }}
                          >
                            {font.label}
                          </div>
                          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                            {font.description}
                          </p>
                        </div>
                        {selected && (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">Urdu Nastaleeq Font (Trilingual & Meanings)</h3>
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {URDU_FONT_OPTIONS.map((uFont) => {
                    const selected = preferences.urduFontId === uFont.id;
                    return (
                      <button
                        key={uFont.id}
                        type="button"
                        onClick={() => onChange({ ...preferences, urduFontId: uFont.id })}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          selected
                            ? 'border-blue-800 bg-blue-50/70'
                            : 'hover:bg-zinc-50'
                        }`}
                        style={{
                          borderColor: selected ? undefined : 'var(--border-hairline)'
                        }}
                      >
                        <div>
                          <div className="text-sm font-semibold">{uFont.labelEn}</div>
                          <div
                            dir="rtl"
                            lang="ur"
                            className="text-sm text-zinc-700"
                            style={{ fontFamily: uFont.sampleStyle, lineHeight: 2.05 }}
                          >
                            اے مالک! دل کو رحمت سے لبریز رکھو
                          </div>
                        </div>
                        {selected && (
                          <Check className="h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Classical Arabic text renders in <strong>Scheherazade New</strong> across all reading views.
                </p>
              </div>
            </>
          )}

          {/* Font Size */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">
                {isUrdu ? 'حروف کا حجم (بڑا یا چھوٹا فونٹ)' : 'Text Size'}
              </h3>
              <span className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                {SIZE_OPTIONS.find((s) => s.id === preferences.fontSize)?.px}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SIZE_OPTIONS.map((size) => {
                const selected = preferences.fontSize === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => onChange({ ...preferences, fontSize: size.id })}
                    className={`flex min-h-[50px] flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors ${
                      selected
                        ? 'border-blue-800 bg-blue-900 text-white'
                        : 'hover:bg-zinc-50'
                    }`}
                    style={{
                      borderColor: selected ? undefined : 'var(--border-hairline)'
                    }}
                  >
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {isUrdu ? size.labelUr : size.labelEn}
                    </span>
                    <span className={`font-mono-tabular text-[11px] ${selected ? 'text-blue-100' : 'text-zinc-500'}`}>
                      {size.px}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Line Spacing */}
          <div>
            <h3 className="text-sm font-semibold">
              {isUrdu ? 'سطروں کا درمیانی فاصلہ' : 'Line Spacing'}
            </h3>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {SPACING_OPTIONS.map((spacing) => {
                const selected = preferences.lineSpacing === spacing.id;
                return (
                  <button
                    key={spacing.id}
                    type="button"
                    onClick={() => onChange({ ...preferences, lineSpacing: spacing.id })}
                    className={`flex min-h-[50px] flex-col items-center justify-center rounded-lg border px-3 py-2 text-center transition-colors ${
                      selected
                        ? 'border-blue-800 bg-blue-900 text-white'
                        : 'hover:bg-zinc-50'
                    }`}
                    style={{
                      borderColor: selected ? undefined : 'var(--border-hairline)'
                    }}
                  >
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {isUrdu ? spacing.labelUr : spacing.labelEn}
                    </span>
                    <span className={`font-mono-tabular text-[11px] ${selected ? 'text-blue-100' : 'text-zinc-500'}`}>
                      {spacing.ratio}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contrast */}
          <div>
            <h3 className="text-sm font-semibold">
              {isUrdu ? 'صفحے کی چمک اور کنٹراسٹ' : 'Surface Brightness & Contrast'}
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2">
              {CONTRAST_OPTIONS.map((option) => {
                const selected = preferences.contrast === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChange({ ...preferences, contrast: option.id })}
                    className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2.5 text-start transition-colors ${
                      selected ? 'border-blue-800 bg-blue-50/70' : 'hover:bg-zinc-50'
                    }`}
                    style={{
                      borderColor: selected ? undefined : 'var(--border-hairline)'
                    }}
                  >
                    <div>
                      <span className="text-sm font-medium">
                        {isUrdu ? option.labelUr : option.labelEn}
                      </span>
                      <span className="ms-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                        {isUrdu ? option.noteUr : option.noteEn}
                      </span>
                    </div>
                    {selected && <Check className="h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Preview */}
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isUrdu ? 'تحریر کا براہِ راست نمونہ' : 'Live Passage Preview'}
            </p>
            <p className="font-reading mt-2">
              {isUrdu
                ? 'پس سب سے قیمتی خزانہ جس کی تم آرزو کرو وہ اعمالِ صالحہ کا خزانہ ہونا چاہیے۔'
                : 'Hence the richest treasure that you may covet would be the treasure of good deeds.'}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-50"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{isUrdu ? 'فونٹ کی ابتدائی ترتیبات بحال کریں' : 'Reset to Default Typography'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
