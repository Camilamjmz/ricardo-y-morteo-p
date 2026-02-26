
import './App.css'
import Card from './components/card/card'
import usePersonaje from './hooks/usePersonaje'


function App() {
  const {personaje} = usePersonaje()

  return (
    <div className='cajita'>
      <h1>RICK Y MORTY :P</h1>

      {
      personaje.map((p)=>(
        <Card
        key={p.id}// key es obligatoria cuando usamos map en React
          // ayuda a React a identificar cada elemento de manera única
        imagen={p.imagen}
        nombre={p.nombre}
        estado={p.estado}
        />
        ))
      }
    </div>
  )
}


export default App
