import "./Form.css"

interface Props{
    peso:number,
    cambioPeso:(valor:number)=>void,
    estatura:number,
    cambioEstatura:(valor:number)=>void,
    imc:number
}
function Form({peso,cambioPeso,cambioEstatura,estatura,imc}:Props) {
  return (
    <>
        <label htmlFor="Peso">Peso</label>
        <input 
            type="text"
            name="Peso"
            id="Peso"
            value={peso}
            onChange={(e)=>cambioPeso(e.target.value)}
             />

        <label htmlFor="Estatura">Estatura</label>
        <input type="text" id="Estatura"
        value={estatura}
        onChange={(e)=>cambioEstatura(e.target.value)}
        />

        <h1>{imc}</h1>
    </>
  )
}

export default Form
