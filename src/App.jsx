import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const {register, handleSubmit} =useForm()
  const [resposta1, setResposta1 ] = useState()
  const [resposta2, setResposta2 ] = useState()

  function calculaPeso(data){
    const nome = data.nome
    const peso = Number(data.peso)

    const valor = (peso/ 1000) * 90

    setResposta1(`Estimado cliente: ${nome}  Peso ${peso}`)
    setResposta2(`Valor a pagar: ${valor.toLocaleString("pt-br", {minimumFractionDigits:2 })}`)
  }

  return (
    <>
    <div className='body'>
    <div className='header'>
    <img src="public/logoo.png" alt="" />
      <h1>Restaurante e Buffet Avenida</h1>
      <h2>Calculo de valor das refeições</h2>
      </div>
      <form onSubmit={handleSubmit(calculaPeso)}>
<p>
  <label className='nome' htmlFor="nome">Nome do cliente: </label>
  <input className='campus' type="text" {...register("nome")}/>
</p>

<p>
  <label className='nome' htmlFor="peso">Peso do prato (gr): </label>
  <input className='campus' type="number" required/>
</p>
<p>
  <input className='submit' type="submit" value="calcular"/>
  <input className='reset' type="reset" value="limpar" />
</p>
      </form>
      <h2>{resposta1}</h2>
      <h2>{resposta2}</h2>
      </div>

    </>
  )
}

export default App
