import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/*
  КАК СДЕЛАНА 3D-МОДЕЛЬ НОУТБУКА

  Готового файла модели (.glb, .obj) здесь нет: ноутбук собран кодом из простых
  фигур three.js, как из конструктора.

  1. Корпус и крышка. Это «плиты» со скруглёнными углами и скошенными краями.
     Контур рисуем через THREE.Shape, потом «выдавливаем» его в толщину
     (ExtrudeGeometry), см. makeSlab().
  2. Клавиатура и экран. Это не отдельные детали, а картинки. Мы рисуем их на
     обычном <canvas> (клавиши, надписи, мини-версия сайта) и натягиваем на
     плоскости как текстуры (CanvasTexture). Так на экране можно писать любой текст.
  3. Мелкие детали. Шарнир — цилиндр, порты — тонкие тёмные коробки, веб-камера —
     два маленьких круга, блик на стекле — полупрозрачная текстура с градиентом.
  4. Сборка. Крышка лежит в отдельной группе, которая повёрнута на шарнире назад
     на 0.28 радиана (около 16 градусов). Весь ноутбук — одна группа, её вращает useFrame.
  5. Свет. Мягкий «небесный» свет, основной свет и тёплый контровой свет сзади.
  6. Тень. Круглая плоскость под ноутбуком с радиальным градиентом.

  Размеры в условных единицах: ширина 3, глубина 2.05, толщина корпуса 0.07.
  Ось x — вправо, y — вверх, z — к зрителю.
*/

const CHASSIS = '#C9CBCF' // цвет корпуса: серебристый алюминий
const WIDTH = 3
const DEPTH = 2.05

// Порты на боковых гранях: x — левая или правая грань, z — место вдоль грани
const PORTS = [
  { id: 'left-1', x: -1.49, z: 0.15, w: 0.13, h: 0.03 },
  { id: 'left-2', x: -1.49, z: 0.4, w: 0.13, h: 0.03 },
  { id: 'left-3', x: -1.49, z: 0.72, w: 0.2, h: 0.05 },
  { id: 'right-1', x: 1.49, z: 0.2, w: 0.18, h: 0.05 },
  { id: 'right-2', x: 1.49, z: 0.55, w: 0.18, h: 0.05 },
  { id: 'right-3', x: 1.49, z: 0.9, w: 0.07, h: 0.05 },
]

// Ряды клавиш: widths — ширина клавиши в «единицах», labels — надписи на клавишах
const ones = (n) => Array(n).fill(1)
const KEY_ROWS = [
  {
    y: 50, h: 56, font: 18, widths: ones(14),
    labels: ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', ''],
  },
  {
    y: 120, h: 82, font: 28, widths: [...ones(12), 2],
    labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '←'],
  },
  {
    y: 212, h: 82, font: 28, widths: [1.5, ...ones(11), 1.5],
    labels: ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', '\\'],
  },
  {
    y: 304, h: 82, font: 28, widths: [1.75, ...ones(10), 2.25],
    labels: ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', 'enter'],
  },
  {
    y: 396, h: 82, font: 28, widths: [2.25, ...ones(9), 2.75],
    labels: ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', 'shift'],
  },
  {
    y: 488, h: 82, font: 28, widths: [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1],
    labels: ['fn', 'ctrl', 'alt', '', 'alt', 'ctrl', '‹', '›'],
  },
]
const KEY_PITCH = 92 // шаг клавиш в пикселях картинки
const KEY_GAP = 10 // промежуток между клавишами

// ---------- рисование картинок на canvas ----------

// Тёмный или светлый оттенок цвета: k < 1 — темнее
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * k)
  const g = Math.round(((n >> 8) & 255) * k)
  const b = Math.round((n & 255) * k)
  return `rgb(${r}, ${g}, ${b})`
}

// Прямоугольник со скруглёнными углами (в canvas есть только arcTo)
function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// Верхняя поверхность корпуса: клавиши, кнопка питания, тачпад (картинка 1450x975)
function drawKeyboard(ctx) {
  const keyColor = shade(CHASSIS, 0.68)
  const keyEdge = shade(CHASSIS, 0.46)
  const padColor = shade(CHASSIS, 0.94)
  const padLine = shade(CHASSIS, 0.8)

  ctx.fillStyle = CHASSIS
  ctx.fillRect(0, 0, 1450, 975)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const left = (1450 - 14 * KEY_PITCH + KEY_GAP) / 2
  KEY_ROWS.forEach((row) => {
    let x = left
    row.widths.forEach((units, i) => {
      const w = units * KEY_PITCH - KEY_GAP
      ctx.fillStyle = keyEdge // тёмная «нижняя кромка» даёт объём
      roundedRect(ctx, x, row.y + 5, w, row.h, 12)
      ctx.fill()
      ctx.fillStyle = keyColor // верхняя грань клавиши
      roundedRect(ctx, x, row.y, w, row.h, 12)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.14)' // тонкий светлый контур
      ctx.lineWidth = 2
      roundedRect(ctx, x + 1, row.y + 1, w - 2, row.h - 2, 11)
      ctx.stroke()

      const label = row.labels[i]
      if (label) {
        const size = row.font < 20 ? row.font : label.length > 1 ? 22 : row.font
        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.font = `500 ${size}px Arial, sans-serif`
        ctx.fillText(label, x + w / 2, row.y + row.h / 2 + 1)
      }
      x += units * KEY_PITCH
    })
  })

  // Кнопка питания: кольцо с разрывом сверху и чёрточка
  const px = left + 13 * KEY_PITCH + (KEY_PITCH - KEY_GAP) / 2
  const py = 50 + 28
  ctx.strokeStyle = 'rgba(255,255,255,0.92)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(px, py + 1, 9, -Math.PI / 2 + 0.65, -Math.PI / 2 - 0.65 + 2 * Math.PI)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(px, py - 12)
  ctx.lineTo(px, py - 2)
  ctx.stroke()

  // Большой тачпад под клавиатурой
  roundedRect(ctx, 425, 625, 600, 300, 26)
  ctx.fillStyle = padColor
  ctx.fill()
  ctx.lineWidth = 4
  ctx.strokeStyle = padLine
  ctx.stroke()

  // Выемка у переднего края, чтобы поддеть крышку пальцем
  ctx.fillStyle = padLine
  ctx.beginPath()
  ctx.ellipse(725, 975, 80, 16, 0, Math.PI, 2 * Math.PI)
  ctx.fill()
}

// Экран: мини-версия сайта (картинка 1024x640, пропорции 16:10 как у настоящего экрана)
function drawScreen(ctx) {
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#16140D'
  ctx.fillRect(0, 0, 1024, 640)

  // шапка: логотип-кружок и три пункта меню
  ctx.fillStyle = '#FFD400'
  ctx.beginPath()
  ctx.arc(76, 44, 16, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255,253,243,0.55)'
  roundedRect(ctx, 640, 37, 70, 14, 7)
  ctx.fill()
  roundedRect(ctx, 730, 37, 90, 14, 7)
  ctx.fill()
  roundedRect(ctx, 840, 37, 60, 14, 7)
  ctx.fill()
  ctx.fillStyle = 'rgba(255,253,243,0.12)'
  ctx.fillRect(60, 80, 904, 2)

  // заголовок: если не влезает по ширине, уменьшаем шрифт
  const title = 'Light academy'
  const face = '"Unbounded", "Arial Black", Arial, sans-serif'
  let size = 92
  ctx.font = `700 ${size}px ${face}`
  const width = ctx.measureText(title).width
  if (width > 640) {
    size = Math.floor((size * 640) / width)
    ctx.font = `700 ${size}px ${face}`
  }
  ctx.fillStyle = '#FFD400'
  ctx.fillText(title, 60, 190)

  ctx.fillStyle = '#FFFDF3'
  ctx.font = '600 40px "Golos Text", Arial, sans-serif'
  ctx.fillText('Приёмная комиссия', 60, 254)

  // пять кружков — цвета пяти направлений
  const colors = ['#2F6BFF', '#10B981', '#FF7A1A', '#EC4899', '#7C4DFF']
  colors.forEach((color, i) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(82 + i * 60, 340, 22, 0, Math.PI * 2)
    ctx.fill()
  })

  // кнопка
  roundedRect(ctx, 60, 430, 380, 96, 48)
  ctx.fillStyle = '#FFD400'
  ctx.fill()
  ctx.fillStyle = '#16140D'
  ctx.font = '700 36px "Golos Text", Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('Подать заявку', 250, 492)
  ctx.textAlign = 'left'

  // две карточки справа
  roundedRect(ctx, 730, 110, 230, 200, 28)
  ctx.fillStyle = '#E3ECFF'
  ctx.fill()
  ctx.fillStyle = '#2F6BFF'
  ctx.beginPath()
  ctx.arc(780, 158, 24, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#14306E'
  roundedRect(ctx, 758, 210, 150, 18, 9)
  ctx.fill()
  roundedRect(ctx, 758, 246, 100, 14, 7)
  ctx.fill()

  roundedRect(ctx, 730, 340, 230, 200, 28)
  ctx.fillStyle = '#D8F5E9'
  ctx.fill()
  ctx.fillStyle = '#10B981'
  ctx.beginPath()
  ctx.arc(780, 388, 24, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#0B4A34'
  roundedRect(ctx, 758, 440, 150, 18, 9)
  ctx.fill()
  roundedRect(ctx, 758, 476, 100, 14, 7)
  ctx.fill()
}

// Блик на стекле: диагональный градиент от белого к прозрачному
function drawGlare(ctx) {
  const g = ctx.createLinearGradient(0, 0, 256, 160)
  g.addColorStop(0, 'rgba(255,255,255,0.16)')
  g.addColorStop(0.42, 'rgba(255,255,255,0.04)')
  g.addColorStop(0.5, 'rgba(255,255,255,0)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 160)
}

// Тень под ноутбуком: тёмный круг, который к краям становится прозрачным
function drawShadow(ctx) {
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128)
  g.addColorStop(0, 'rgba(22,20,13,0.45)')
  g.addColorStop(1, 'rgba(22,20,13,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
}

// Создаёт canvas нужного размера, рисует на нём и превращает в текстуру three.js
function makeCanvasTexture(width, height, draw, anisotropy) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'))
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace // цвета на картинке заданы в sRGB
  texture.anisotropy = anisotropy // чёткость под острым углом
  return texture
}

// «Плита» со скруглёнными углами: w — ширина (x), d — глубина (z), h — толщина (y)
function makeSlab(w, d, h, radius) {
  const bevel = 0.02 // скос краёв
  const sw = w - 2 * bevel
  const sd = d - 2 * bevel
  const q = Math.max(radius - bevel, 0.01)
  const x = -sw / 2
  const y = -sd / 2

  const shape = new THREE.Shape() // контур: прямоугольник с дугами в углах
  shape.moveTo(x + q, y)
  shape.lineTo(x + sw - q, y)
  shape.quadraticCurveTo(x + sw, y, x + sw, y + q)
  shape.lineTo(x + sw, y + sd - q)
  shape.quadraticCurveTo(x + sw, y + sd, x + sw - q, y + sd)
  shape.lineTo(x + q, y + sd)
  shape.quadraticCurveTo(x, y + sd, x, y + sd - q)
  shape.lineTo(x, y + q)
  shape.quadraticCurveTo(x, y, x + q, y)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: h - 2 * bevel,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 10,
  })
  geometry.translate(0, 0, bevel) // толщина от 0 до h
  geometry.rotateX(-Math.PI / 2) // кладём плиту «на стол»: толщина идёт вверх по y
  return geometry
}

// ---------- сцена ----------

function Shadow() {
  const texture = useMemo(() => makeCanvasTexture(256, 256, drawShadow, 1), [])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.91, 0]}>
      <circleGeometry args={[2.3, 48]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  )
}

function Laptop({ spin }) {
  const group = useRef()
  const anisotropy = useThree((state) => state.gl.capabilities.getMaxAnisotropy())
  const invalidate = useThree((state) => state.invalidate)

  const baseGeometry = useMemo(() => makeSlab(WIDTH, DEPTH, 0.07, 0.12), [])
  const lidGeometry = useMemo(() => makeSlab(WIDTH, DEPTH, 0.045, 0.12), [])
  const keyboardTexture = useMemo(() => makeCanvasTexture(1450, 975, drawKeyboard, anisotropy), [anisotropy])
  const screenTexture = useMemo(() => makeCanvasTexture(1024, 640, drawScreen, anisotropy), [anisotropy])
  const glareTexture = useMemo(() => makeCanvasTexture(256, 160, drawGlare, 1), [])

  // Шрифты сайта могут загрузиться позже первой отрисовки: перерисовываем экран
  useEffect(() => {
    if (!document.fonts) return undefined
    let alive = true
    document.fonts.ready.then(() => {
      if (!alive) return
      drawScreen(screenTexture.image.getContext('2d'))
      screenTexture.needsUpdate = true
      invalidate()
    })
    return () => {
      alive = false
    }
  }, [screenTexture, invalidate])

  // Освобождаем память видеокарты, когда ноутбук убирают со страницы
  useEffect(
    () => () => {
      keyboardTexture.dispose()
      screenTexture.dispose()
      glareTexture.dispose()
    },
    [keyboardTexture, screenTexture, glareTexture],
  )

  // Каждый кадр: медленно поворачиваем ноутбук и слегка «покачиваем» вверх-вниз
  useFrame((state) => {
    if (!spin || !group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = 0.55 + t * 0.55
    group.current.position.y = -0.9 + Math.sin(t * 1.3) * 0.035
  })

  return (
    <group ref={group} position={[0, -0.9, 0]} rotation={[0, 0.55, 0]}>
      {/* нижняя часть корпуса */}
      <mesh geometry={baseGeometry}>
        <meshStandardMaterial color={CHASSIS} roughness={0.4} metalness={0.25} />
      </mesh>

      {/* клавиатура и тачпад: плоскость с картинкой, лежит на корпусе */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0715, 0]}>
        <planeGeometry args={[2.92, 1.97]} />
        <meshStandardMaterial map={keyboardTexture} roughness={0.5} metalness={0.1} />
      </mesh>

      {/* шарнир: цилиндр вдоль оси x */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.075, -1.02]}>
        <cylinderGeometry args={[0.05, 0.05, 2.3, 24]} />
        <meshStandardMaterial color="#2b2a24" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* порты на боковых гранях */}
      {PORTS.map((p) => (
        <mesh key={p.id} position={[p.x, 0.035, p.z]}>
          <boxGeometry args={[0.04, p.h, p.w]} />
          <meshStandardMaterial color="#0f0e0b" roughness={0.8} />
        </mesh>
      ))}

      {/* крышка: группа с центром вращения на шарнире, наклонена назад */}
      <group position={[0, 0.07, -1.005]} rotation={[-0.28, 0, 0]}>
        <mesh geometry={lidGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.025, 0]}>
          <meshStandardMaterial color={CHASSIS} roughness={0.4} metalness={0.25} />
        </mesh>
        {/* чёрное стекло: рамка вокруг экрана */}
        <mesh position={[0, 1.025, 0.047]}>
          <planeGeometry args={[2.94, 1.99]} />
          <meshBasicMaterial color="#0b0a07" />
        </mesh>
        {/* экран с картинкой */}
        <mesh position={[0, 1.07, 0.049]}>
          <planeGeometry args={[2.88, 1.8]} />
          <meshBasicMaterial map={screenTexture} />
        </mesh>
        {/* блик поверх экрана */}
        <mesh position={[0, 1.07, 0.0505]}>
          <planeGeometry args={[2.88, 1.8]} />
          <meshBasicMaterial map={glareTexture} transparent depthWrite={false} />
        </mesh>
        {/* веб-камера: тёмное кольцо и линза */}
        <mesh position={[0, 1.995, 0.0485]}>
          <circleGeometry args={[0.022, 20]} />
          <meshBasicMaterial color="#24232b" />
        </mesh>
        <mesh position={[0, 1.995, 0.0495]}>
          <circleGeometry args={[0.009, 20]} />
          <meshBasicMaterial color="#16253d" />
        </mesh>
      </group>
    </group>
  )
}

// props: spin — вращать ли ноутбук. Если false, рисуем один кадр и останавливаемся.
export default function Laptop3D({ spin = true }) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ position: [0, 1.8, 6.3], fov: 38 }}
      frameloop={spin ? 'always' : 'demand'}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
    >
      {/* В современном three.js свет «слабее», чем в старом, поэтому значения больше единицы */}
      <hemisphereLight args={['#ffffff', '#b0a890', 2.5]} />
      <directionalLight position={[3, 5, 4]} intensity={2.7} />
      <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#fff3b0" />
      <Shadow />
      <Laptop spin={spin} />
    </Canvas>
  )
}
