import React from 'react'
import Titulo from './components/Titulo.jsx'
import Contador from './components/contador.jsx'
function App() {
  return (
    <div>
      <Titulo texto="Meu Contador" cor="rojo"/>
      <Contador />
    </div>
  )
}

export default App
