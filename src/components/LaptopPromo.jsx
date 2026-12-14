import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import './LaptopPromo.css'

// Тяжёлая 3D-часть лежит в отдельном файле и загружается, только когда блок нужен
const Laptop3D = lazy(() => import('./Laptop3D.jsx'))

// Умеет ли браузер WebGL. Без него 3D не запустится, и мы покажем только текст
function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export default function LaptopPromo() {
  const { t } = useLang()
  const { laptopPerk } = useContent()
  const stageRef = useRef(null)
  const [canRender] = useState(hasWebGL)
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(true)

  // Когда блок ушёл за экран, останавливаем вращение: экономим батарею телефона
  useEffect(() => {
    const element = stageRef.current
    if (!element || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const spin = inView && !reduceMotion

  return (
    <section className="section laptop-promo">
      <div className="container laptop-promo__grid">
        <div className="laptop-promo__stage" ref={stageRef} role="img" aria-label={t('laptop.alt')}>
          {canRender && (
            <Suspense fallback={null}>
              <Laptop3D spin={spin} />
            </Suspense>
          )}
        </div>
        <div className="laptop-promo__text">
          <h2>{laptopPerk.title}</h2>
          <p className="laptop-promo__note">{laptopPerk.note}</p>
          <Link to="/apply" className="btn">{t('action.apply')}</Link>
        </div>
      </div>
    </section>
  )
}
