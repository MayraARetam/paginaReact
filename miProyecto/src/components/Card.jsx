import {Toggle} from "rsuite"
import "rsuite/Toggle/styles/index.css"
import Boton from "../components/Boton"

const Card = ({logo, name, description, isActive, extensiones, setExtensiones}) => {
  const onToggle = () =>{
    const extensionActual = extensiones.filter(extension => extension.name === name)[0];

    const actualizarExtension = {...extensionActual, isActive: !extensionActual.isActive}
    
    const newExtensiones = extensiones.map(extension => {
      if(extension.name === name){
        extension = {...actualizarExtension}
      }
      return extension;
    })

    setExtensiones(newExtensiones);
  }

  const remover = () => {
    const filtroExtensiones = extensiones.filter(extension => extension.name !== name);
    setExtensiones(filtroExtensiones);
  }
  return (
    <div className="bg-neutral-50 rounded-lg p-4 shadow-2xl dark:bg-neutral-800">
      <div className="flex gap-4 items-start mb-6">
          <img src={logo} alt="Logo" />
            <div className="text-[1.25rem] font-bold mb-2">
              <h2 className="text-[1.25rem] font-bold mb-2 dark:text-neutral-50">{name}</h2>
              <p className="text-neutral-600 text-[15px] dark:text-neutral-300">{description}</p>
            </div>
      </div>
     <div className="flex items-center justify-between">
      <Boton handleClick={remover} textSmall>Remove</Boton>
      <Toggle onClick={onToggle} checked={isActive} color="red" />
     </div>
  
    </div>
  )
}

export default Card
