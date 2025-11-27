import { useState } from 'react'    
import './Contador.css'
function contador() {
    const [numero, actualizarNumero] = useState(10);
    useState(0);
    const incrementar = () => {
        actualizarNumero(numero + 1);
    }
    const decrementar = () => {
        actualizarNumero(numero - 1);
    }

  return (
     <>  
        <div className='contador'>
            <button onClick={decrementar}>-</button>
            <p>{numero}</p>
            <button onClick={incrementar}>+</button>
        </div>
     </>
  )
}

export default contador
