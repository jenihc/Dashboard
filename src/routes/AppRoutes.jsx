import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Comodos from '../pages/Comodos'
import Sala_de_Estar from '../pages/Sala_de_Estar'
import Cozinha from '../pages/Cozinha'
import Quarto_de_casal from '../pages/Quarto_de_casal'
import Banheiro_da_Suite from '../pages/Banheiro_da_Suite'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/comodos" element={<Comodos />} />
      <Route path="/sala_de_estar" element={<Sala_de_Estar />} />
      <Route path="/cozinha" element={<Cozinha />} />
      <Route path="/quarto_de_casal" element={<Quarto_de_casal />} />
      <Route path="/banheiro_da_suite" element={<Banheiro_da_Suite />} />
    </Routes>
  )
}
