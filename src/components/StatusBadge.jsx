import { useLang } from '../i18n/LanguageContext.jsx'

// props: isOpen (boolean)
export default function StatusBadge({ isOpen }) {
  const { t } = useLang()
  return (
    <span className={isOpen ? 'status status--open' : 'status status--closed'}>
      <span className="status__dot" aria-hidden="true" />
      {isOpen ? t('status.open') : t('status.closed')}
    </span>
  )
}
