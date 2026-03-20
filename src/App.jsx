import { useState } from 'react'
import './App.css'
import Boton from './components/Boton'
import InputText from './components/Input'

function App() {
  const [numer1, setNumero1] = useState(0)
  const [numer2, setNumero2] = useState(0)
  const [resultado, setResultado] = useState(0)

  const sumar = () => {
    console.log(numer1)
    let suma = parseFloat(numer1) + parseFloat(numer2)
    setResultado(suma)
  }

  return (
    <>
      <h1>Calculadora</h1>
      <InputText
        label="Ingrese numero 1"
        value={numer1}
        onChange={(event) => setNumero1(event.target.value)}
        type="number"
      />
      <InputText
        label="Ingrese numero 2"
        value={numer2}
        onChange={(event) => setNumero2(event.target.value)}
        type="number"
      />
      <Boton
        label="Sumar"
        onClick={sumar}
      />
      <h2>Resultado: {resultado}</h2>

    </>
  )
}

export default App