import { languages } from '../i18n/ui.js'
import { useLang } from '../i18n/LanguageContext.jsx'

// Переключатель языка: три кнопки RU, KY, EN
export default function LangSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div className="lang" role="group" aria-label={t('header.language')}>
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          className={lang === l.code ? 'lang__btn lang__btn--on' : 'lang__btn'}
          aria-pressed={lang === l.code}
          lang={l.code}
          title={l.name}
          onClick={() => setLang(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}
