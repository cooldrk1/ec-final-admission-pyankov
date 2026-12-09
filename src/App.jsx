import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import ProgramDetail from './pages/ProgramDetail.jsx'
import HowToApply from './pages/HowToApply.jsx'
import Tuition from './pages/Tuition.jsx'
import Calendar from './pages/Calendar.jsx'
import Apply from './pages/Apply.jsx'
import Faq from './pages/Faq.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/:id" element={<ProgramDetail />} />
        <Route path="/how-to-apply" element={<HowToApply />} />
        <Route path="/tuition" element={<Tuition />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
