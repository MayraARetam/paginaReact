import { useState } from "react"
import data from "../../data.json"
import Card from "./Card"

const CardsContainer = ({filtro}) => {
  const [extensiones, setExtensiones] = useState(data);

  let extensionesFiltradas = [];

  if(filtro === 'Inactive'){
    extensionesFiltradas = extensiones.filter(extension=>!extension.isActive)
  } else if(filtro === 'Active'){
    extensionesFiltradas = extensiones.filter(extension=>extension.isActive)
  } else{
    extensionesFiltradas = extensiones;
  }
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
     {
      extensionesFiltradas.map(extension => (
      <Card 
      key={extension.name} 
      {...extension}
      extensiones={extensiones}
      setExtensiones={setExtensiones}
      />))
     }
    </div>
  )
}

export default CardsContainer
