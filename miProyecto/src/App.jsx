import { useState } from "react"
import Header from "./components/Header"
import Filtros from "./components/Filtros"
import CardContainer from "./components/CardsContainer"

function App() {
  const [filtro, setFiltro] = useState('All')
  return (
    <>
      <main className="gradiente-claro dark:gradiente-oscuro min-h-screen flex flex-col items-center">
        <section className="w-[343px] my-6 md:w-[672px] xl:w-[1170px]">
          <Header />
          <Filtros filtro={filtro} setFiltro= {setFiltro}/>
          <CardContainer filtro={filtro}/>
        </section>
        
      </main>
    </>
  )
}

export default App
