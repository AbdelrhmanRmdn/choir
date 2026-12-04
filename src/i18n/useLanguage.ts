import { useState, useEffect, useCallback, useMemo } from 'react';
import { ar, en } from './ar-en';
import type { Dict } from './dictionaries';
export type { Dict };
export type Lang = 'ar' | 'en';

const STORAGE_KEY = 'choir-lang';

export function useLanguage() {
  const [lang, setLang] = useState<Lang>('ar');
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') setLang(saved);
  }, []);
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);
  const t = useMemo<Dict>(() => (lang === 'ar' ? ar : en), [lang]);
  const toggle = useCallback(() => setLang(l => (l === 'ar' ? 'en' : 'ar')), []);
  return useMemo(() => ({ lang, t, toggle, isRtl: lang === 'ar' }), [lang, t, toggle]);
}
