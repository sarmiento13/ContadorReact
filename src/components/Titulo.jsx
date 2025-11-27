import React from 'react'
import './Titulo.css'
function Titulo({texto, cor}) {
  return (
    <p className={`titulo-principal ${cor}`}>
      {texto}
    </p>
  )
}

export default Titulo
