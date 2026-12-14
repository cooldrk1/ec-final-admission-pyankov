import { interests, common, programs } from '../data/programs.js'
import { tasks } from '../data/tasks.js'
import { events } from '../data/deadlines.js'
import { documents, steps } from '../data/documents.js'
import { faq, contacts } from '../data/faq.js'
import { discounts } from '../data/tuition.js'
import { laptopPerk } from '../data/perks.js'
import en from './content.en.js'
import ky from './content.ky.js'
import { useLang } from './LanguageContext.jsx'

/*
  Данные сайта (направления, FAQ, даты...) хранятся по-русски в src/data.
  Переводы лежат отдельно: content.en.js и content.ky.js. В них только тексты,
  привязанные к id из исходных данных. Здесь мы накладываем перевод на оригинал:
  цвета, id, номера и всё остальное остаётся как было.
*/
const overlays = { en, ky }
const base = { interests, common, programs, tasks, events, steps, documents, discounts, faq, contacts, laptopPerk }
const cache = { ru: base }

function translateTask(task, o) {
  if (!o) return task
  const options = task.options.map((opt) => ({ ...opt, text: o.options?.[opt.id] ?? opt.text }))
  return { ...task, title: o.title, question: o.question, explain: o.explain, options }
}

function build(o) {
  return {
    interests: interests.map((i) => ({ ...i, label: o.interests[i.id] ?? i.label })),
    common: { ...common, ...o.common },
    programs: programs.map((p) => ({ ...p, ...o.programs[p.id] })),
    tasks: Object.fromEntries(Object.entries(tasks).map(([id, task]) => [id, translateTask(task, o.tasks?.[id])])),
    events: events.map((e) => ({ ...e, ...o.events[e.id] })),
    steps: steps.map((s, i) => ({ ...s, ...o.steps[i] })),
    documents: documents.map((d) => ({ ...d, title: o.documents[d.id] ?? d.title })),
    discounts: discounts.map((d) => ({ ...d, title: o.discounts[d.id] ?? d.title })),
    faq: faq.map((q) => ({ ...q, ...o.faq[q.id] })),
    contacts: { ...contacts, ...o.contacts },
    laptopPerk: { ...laptopPerk, ...o.laptopPerk },
  }
}

// Данные для языка; один раз собранный результат запоминаем
export function getContent(lang) {
  if (!cache[lang]) cache[lang] = overlays[lang] ? build(overlays[lang]) : base
  return cache[lang]
}

// Хук для компонентов: данные на текущем языке
export function useContent() {
  return getContent(useLang().lang)
}
