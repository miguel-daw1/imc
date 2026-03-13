import { Form } from "./Components"
import { useIMC } from "./Hooks"
function App() {
  const {peso,estatura,setEstatura, setPeso, imc}= useIMC()
  return (
    <>
    <Form
    peso={peso}
    estatura={estatura}
    cambioPeso={setPeso}
    cambioEstatura={setEstatura}
    imc={imc}

    />
    </>
  )
}

export default App
