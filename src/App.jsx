import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'
import Analize from './pages/Analize'
import BalanceP from './pages/Balancep'
import InsertPersonas from './pages/InsertPersons'
import Personas from './pages/personas'


function App() {
  const [count, setCount] = useState(0)
  const plata = 8000000

  return (
    <>
      <Routes >
        <Route path='/' element={<Home balance={plata} />} />

        <Route path='/analize' element={<Analize />} />
        <Route path='/BalanceP' element={<BalanceP balance={plata} />} />
        <Route path='/InsertPersons' element={<InsertPersonas />} />
        <Route path='/Personas' element={<Personas />} />
      </Routes>

    </>
  )
}

export default App
