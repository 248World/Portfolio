import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './en'
import fr from './fr'

// To add a language: create <code>.js next to en.js, import it here and add one line to LANGS.
export const LANGS = [
  { code: 'en', label: 'EN', name: 'English', dict: en },
  { code: 'fr', label: 'FR', name: 'Français', dict: fr },
]
const dicts = Object.fromEntries(LANGS.map((l) => [l.code, l.dict]))
const KEY = 'lang'

const read = () => {
  try { const v = localStorage.getItem(KEY); return dicts[v] ? v : 'en' } catch { return 'en' }
}
// Path may be 'a.b.c' or an array ['a','b','c'] (use the array form when a key contains dots or spaces).
const dig = (obj, path) => (Array.isArray(path) ? path : path.split('.')).reduce((o, k) => (o == null ? undefined : o[k]), obj)

const Ctx = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(read)

  const setLang = useCallback((code) => {
    if (!dicts[code]) return
    setLangState(code)
    try { localStorage.setItem(KEY, code) } catch { /* storage unavailable */ }
  }, [])

  // t(path, vars?, fallback?): current language, then English, then the fallback.
  const t = useCallback((path, vars, fallback) => {
    let v = dig(dicts[lang], path)
    if (v === undefined) v = dig(dicts.en, path)
    if (v === undefined) return fallback !== undefined ? fallback : (Array.isArray(path) ? path.join('.') : path)
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`))
    return v
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('meta.title')
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t, langs: LANGS }), [lang, setLang, t])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useI18n = () => useContext(Ctx)
