import React from 'react'

const SegundoComponente = () => {

    const saludo = "Hola mundo, ";

    function mostrarSaludo() {
        return('Saludando desde funcion')
    }

  return (
    <div>Segundo
        {saludo}
        {mostrarSaludo()}
    </div>
  )
}

export default SegundoComponente;